import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { getStoredReferrer } from "@/lib/referrer";
import { getQuizAnswers, clearQuizAnswers } from "@/lib/quizAnswers";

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
  sendLead: (identifier: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<AppRole | null>(null);

  const sendLead = async (identifier: string) => {
    let phone = identifier;

    // Read phone from onboardingData if available
    const onboardingRaw = localStorage.getItem("onboardingData");
    if (onboardingRaw) {
      try {
        const parsed = JSON.parse(onboardingRaw);
        if (typeof parsed?.phone === "string" && parsed.phone.trim()) {
          phone = parsed.phone;
        }
      } catch {
        // ignore
      }
    }

    if (phone.endsWith("@phone.local")) {
      phone = phone.replace("@phone.local", "");
    }

    // Read quiz answers from localStorage (saved by step components)
    const quizAnswers = getQuizAnswers();
    const comment = quizAnswers.length > 0 ? JSON.stringify(quizAnswers) : "";

    const payload = {
      phone,
      comment,
      referrer: getStoredReferrer(),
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
        sendLead,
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
