import { createContext, useContext, useEffect, useState, useRef, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AppRole = "admin" | "member";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  role: AppRole | null;
  isAdmin: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<AppRole | null>(null);
  const referrerRef = useRef(document.referrer || window.location.href);

  const sendLead = async (identifier: string) => {
    let phone = identifier;
    let comment = "";

    const onboardingRaw = localStorage.getItem("onboardingData");
    if (onboardingRaw) {
      try {
        const parsed = JSON.parse(onboardingRaw);
        if (typeof parsed?.phone === "string" && parsed.phone.trim()) {
          phone = parsed.phone;
        }
        // Filter out empty/null/default values so CRM only sees actual answers
        const filtered: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(parsed)) {
          if (value === null || value === undefined || value === "") continue;
          if (Array.isArray(value) && value.length === 0) continue;
          if (key === "skipName" || key === "password") continue;
          filtered[key] = value;
        }
        comment = JSON.stringify(filtered, null, 2);
      } catch {
        // Do not block lead sending if localStorage payload is malformed
        comment = onboardingRaw;
      }
    }

    if (phone.endsWith("@phone.local")) {
      phone = phone.replace("@phone.local", "");
    }

    const payload = {
      phone,
      comment,
      referrer: referrerRef.current,
    };

    console.info("[send-lead] signup trigger", { hasPhone: Boolean(phone), hasComment: Boolean(comment) });

    try {
      const { error } = await supabase.functions.invoke("send-lead", {
        body: payload,
      });

      if (!error) return;
      console.warn("[send-lead] invoke failed, trying fetch fallback", error.message);
    } catch (invokeError) {
      console.warn("[send-lead] invoke threw, trying fetch fallback", invokeError);
    }

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
      const {
        data: { session },
      } = await supabase.auth.getSession();

      await fetch(`${supabaseUrl}/functions/v1/send-lead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
          ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Failed to send lead:", err);
    }
  };

  const fetchUserRole = async (userId: string) => {
    const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId).maybeSingle();

    if (data && !error) {
      setRole(data.role as AppRole);
    } else {
      setRole("member");
    }
  };

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        setTimeout(() => {
          fetchUserRole(session.user.id);
        }, 0);
      } else {
        setRole(null);
      }

      setLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchUserRole(session.user.id);
      }

      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName?: string) => {
    const redirectUrl = `${window.location.origin}/`;

    // Fire-and-forget: never block signup, never swallow errors silently
    sendLead(email).catch((err) => console.error("[send-lead] fire-and-forget error", err));
    console.log("2", email);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          display_name: displayName || email.split("@")[0],
        },
      },
    });

    return { error: error as Error | null };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { error: error as Error | null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        role,
        isAdmin: role === "admin",
        signUp,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
