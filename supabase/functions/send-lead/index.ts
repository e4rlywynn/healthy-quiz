const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { phone, comment, referrer } = await req.json();

    // Extract IP from headers (similar to PHP getIp logic)
    const ipHeaders = [
      'x-forwarded-for',
      'cf-connecting-ip',
      'x-real-ip',
    ];

    let ip = '';
    for (const header of ipHeaders) {
      const val = req.headers.get(header);
      if (val) {
        // Take first IP from comma-separated list
        ip = val.split(',')[0].trim();
        break;
      }
    }

    const body = new URLSearchParams({
      phone: phone || '',
      comment: comment || '',
      referrer: referrer || '',
      ip: ip || '',
    });

    console.log('Sending lead:', { phone, ip, referrer: referrer?.substring(0, 100) });

    const response = await fetch('https://ctr-localhost.org/yuriy1/CD-3052/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });

    const responseText = await response.text();
    console.log('Lead API response:', response.status, responseText.substring(0, 200));

    return new Response(
      JSON.stringify({ success: true, status: response.status }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Send lead error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
