import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    // Verify caller is admin
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user: caller } } = await userClient.auth.getUser();
    if (!caller) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // Check admin role
    const { data: roleData } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", caller.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleData) {
      return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const url = new URL(req.url);
    const action = url.searchParams.get("action");

    // LIST USERS
    if (req.method === "GET" && action === "list") {
      const page = parseInt(url.searchParams.get("page") || "1");
      const perPage = parseInt(url.searchParams.get("perPage") || "50");
      const search = url.searchParams.get("search") || "";

      const { data: authUsers, error: listError } = await supabaseAdmin.auth.admin.listUsers({
        page,
        perPage,
      });

      if (listError) throw listError;

      // Get profiles, subscriptions, roles
      const userIds = authUsers.users.map((u) => u.id);

      const [profilesRes, subsRes, rolesRes] = await Promise.all([
        supabaseAdmin.from("profiles").select("*").in("user_id", userIds),
        supabaseAdmin.from("subscriptions").select("*").in("user_id", userIds),
        supabaseAdmin.from("user_roles").select("*").in("user_id", userIds),
      ]);

      const profilesMap = new Map((profilesRes.data || []).map((p) => [p.user_id, p]));
      const subsMap = new Map<string, any[]>();
      for (const s of subsRes.data || []) {
        if (!subsMap.has(s.user_id)) subsMap.set(s.user_id, []);
        subsMap.get(s.user_id)!.push(s);
      }
      const rolesMap = new Map((rolesRes.data || []).map((r) => [r.user_id, r.role]));

      let users = authUsers.users.map((u) => {
        const profile = profilesMap.get(u.id);
        const subs = subsMap.get(u.id) || [];
        const activeSub = subs.find((s) => s.status === "active" && new Date(s.expires_at) > new Date());
        return {
          id: u.id,
          email: u.email,
          phone: u.phone,
          created_at: u.created_at,
          last_sign_in_at: u.last_sign_in_at,
          display_name: profile?.display_name || u.user_metadata?.display_name || null,
          avatar_url: profile?.avatar_url || null,
          role: rolesMap.get(u.id) || "member",
          has_premium: !!activeSub,
          subscription: activeSub || null,
        };
      });

      // Search filter (server-side)
      if (search) {
        const q = search.toLowerCase();
        users = users.filter(
          (u) =>
            (u.email && u.email.toLowerCase().includes(q)) ||
            (u.display_name && u.display_name.toLowerCase().includes(q)) ||
            (u.phone && u.phone.includes(q))
        );
      }

      return new Response(
        JSON.stringify({ users, total: authUsers.users.length }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // MANAGE SUBSCRIPTION
    if (req.method === "POST" && action === "subscription") {
      const { userId, operation, plan, days } = await req.json();

      if (operation === "activate") {
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + (days || 30));

        // Deactivate existing
        await supabaseAdmin
          .from("subscriptions")
          .update({ status: "cancelled" })
          .eq("user_id", userId)
          .eq("status", "active");

        // Create new
        const { error } = await supabaseAdmin.from("subscriptions").insert({
          user_id: userId,
          plan: plan || "monthly",
          status: "active",
          started_at: new Date().toISOString(),
          expires_at: expiresAt.toISOString(),
        });

        if (error) throw error;
        return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      if (operation === "deactivate") {
        const { error } = await supabaseAdmin
          .from("subscriptions")
          .update({ status: "cancelled" })
          .eq("user_id", userId)
          .eq("status", "active");

        if (error) throw error;
        return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      return new Response(JSON.stringify({ error: "Invalid operation" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // UPDATE USER
    if (req.method === "POST" && action === "update") {
      const { userId, displayName, email } = await req.json();

      if (displayName !== undefined) {
        await supabaseAdmin
          .from("profiles")
          .update({ display_name: displayName })
          .eq("user_id", userId);
      }

      if (email) {
        await supabaseAdmin.auth.admin.updateUserById(userId, { email });
      }

      return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // DELETE USER
    if (req.method === "POST" && action === "delete") {
      const { userId } = await req.json();
      const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
      if (error) throw error;
      return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    return new Response(JSON.stringify({ error: "Unknown action" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (error) {
    console.error("Admin users error:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
