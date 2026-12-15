
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "https://luxury-store.njvfx4yq9d.workers.dev",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/products" && request.method === "GET") {
      if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
        return Response.json(
          { error: "Configuration manquante" },
          { status: 500, headers: cors }
        );
      }

      const endpoint = new URL("/rest/v1/products", env.SUPABASE_URL);
      endpoint.searchParams.set(
        "select",
        "id,name,description,price,image_url,category,stock,active"
      );
      endpoint.searchParams.set("active", "eq.true");
      endpoint.searchParams.set("order", "created_at.desc");

      try {
        const response = await fetch(endpoint, {
          headers: {
            apikey: env.SUPABASE_ANON_KEY,
            Authorization: `Bearer ${env.SUPABASE_ANON_KEY}`
          }
        });

        const data = await response.json();

        return Response.json(data, {
          status: response.status,
          headers: cors
        });
      } catch {
        return Response.json(
          { error: "Erreur de connexion à Supabase" },
          { status: 502, headers: cors }
        );
      }
    }

    return Response.json(
      { message: "MAISON LUXE API active" },
      { headers: cors }
    );
  }
};
