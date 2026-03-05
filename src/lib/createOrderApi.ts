type CreateOrderPayload = {
  name: string;
  phone: string;
};

async function getCountryFromIp(): Promise<string | null> {
  try {
    const response = await fetch("https://ipapi.co/json/", {
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    const countryCode = typeof data?.country_code === "string" ? data.country_code.toUpperCase() : null;
    if (countryCode && /^[A-Z]{2}$/.test(countryCode)) return countryCode;
    return null;
  } catch {
    return null;
  }
}

async function resolveCountryCode(): Promise<string> {
  const ipCountry = await getCountryFromIp();
  if (ipCountry) return ipCountry;
  return "US";
}

export async function sendCreateOrderApi(payload: CreateOrderPayload): Promise<void> {
  const { supabase } = await import("@/integrations/supabase/client");

  const countryCode = await resolveCountryCode();

  const requestBody = {
    name: payload.name,
    phone: payload.phone,
    country_code: countryCode,
    base_url: window.location.origin,
    referrer: document.referrer || "",
  };

  try {
    const { error, data } = await supabase.functions.invoke("create-order", {
      body: requestBody,
    });

    if (error) {
      console.warn("[create-order-api] function invoke failed", error.message);
      return;
    }
    console.info("[create-order-api] success", data ?? null);
  } catch (error) {
    console.warn("[create-order-api] request error", error);
  }
}
