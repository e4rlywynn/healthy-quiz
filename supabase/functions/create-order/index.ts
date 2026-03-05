const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

type CreateOrderRequest = {
  name?: string;
  phone?: string;
  country_code?: string;
  base_url?: string;
  referrer?: string;
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = (await req.json()) as CreateOrderRequest;
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const countryCodeRaw = typeof body?.country_code === "string" ? body.country_code.trim() : "";
    const countryCode = countryCodeRaw.toUpperCase();
    const baseUrl = typeof body?.base_url === "string" ? body.base_url.trim() : "";
    const referrer = typeof body?.referrer === "string" ? body.referrer.trim() : "";

    if (!phone) {
      return new Response(JSON.stringify({ error: "phone is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!/^[A-Z]{2}$/.test(countryCode)) {
      return new Response(JSON.stringify({ error: "country_code must be ISO 3166-1 alpha-2" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const endpoint = Deno.env.get("CREATE_ORDER_API_ENDPOINT");
    const apiKey = Deno.env.get("CREATE_ORDER_API_KEY");
    const offerId = Deno.env.get("CREATE_ORDER_OFFER_ID");
    const price = Deno.env.get("CREATE_ORDER_PRICE");

    if (!endpoint || !apiKey || !offerId || !price) {
      console.error("[create-order] missing required env vars");
      return new Response(JSON.stringify({ error: "server configuration is missing" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const upstreamBody = new URLSearchParams();
    upstreamBody.set("api_key", apiKey);
    upstreamBody.set("phone", phone);
    upstreamBody.set("offer_id", offerId);
    upstreamBody.set("country_code", countryCode);
    upstreamBody.set("price", price);
    if (name) upstreamBody.set("name", name);
    if (baseUrl) upstreamBody.set("base_url", baseUrl);
    if (referrer) upstreamBody.set("referrer", referrer);

    const upstreamResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: upstreamBody.toString(),
    });

    let upstreamPreview: unknown = null;
    try {
      upstreamPreview = await upstreamResponse.json();
    } catch {
      upstreamPreview = await upstreamResponse.text();
    }

    if (!upstreamResponse.ok) {
      console.error("[create-order] upstream failed", upstreamResponse.status, upstreamPreview);
      return new Response(
        JSON.stringify({ error: "upstream request failed", status: upstreamResponse.status }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, upstream: upstreamPreview }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("[create-order] error", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
