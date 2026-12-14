
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/products" && request.method === "GET") {
      if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
        return Response.json(
          { error: "Configuration Supabase manquante" },
          { status: 500, headers: corsHeaders }
        );
      }

      const response = await fetch(
        `${env.SUPABASE_URL}/rest/v1/products?select=id,name,description,price,image_url,category,stock,active&active=eq.true&order=created_at.desc`,
        {
          headers: {
            apikey: env.SUPABASE_ANON_KEY,
            Authorization: `Bearer ${env.SUPABASE_ANON_KEY}`
          }
        }
      );

      const data = await response.json();

      return Response.json(data, {
        status: response.status,
        headers: corsHeaders
      });
    }

    return Response.json(
      { message: "MAISON LUXE API active" },
      { headers: corsHeaders }
    );
  }
};
