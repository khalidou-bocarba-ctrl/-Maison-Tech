
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Réponse aux requêtes OPTIONS
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204 });
    }

    // API des produits
    if (url.pathname === "/api/products") {
      if (request.method !== "GET") {
        return Response.json(
          { error: "Méthode non autorisée" },
          { status: 405 }
        );
      }

      if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
        return Response.json(
          { error: "Configuration Supabase manquante" },
          { status: 500 }
        );
      }

      const endpoint = new URL(
        "/rest/v1/products",
        env.SUPABASE_URL
      );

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

        const body = await response.text();

        return new Response(body, {
          status: response.status,
          headers: {
            "Content-Type":
              response.headers.get("Content-Type") ||
              "application/json",
            "Cache-Control": "no-store"
          }
        });

      } catch (error) {
        return Response.json(
          { error: "Connexion à Supabase impossible" },
          { status: 502 }
        );
      }
    }

    return Response.json(
      { error: "Route API introuvable" },
      { status: 404 }
    );
  }
};
