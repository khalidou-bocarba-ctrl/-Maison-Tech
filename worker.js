export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/diagnostic") {
      return Response.json({
        worker: "active",
        supabaseUrlPresent: Boolean(env.SUPABASE_URL),
        supabaseKeyPresent: Boolean(env.SUPABASE_ANON_KEY)
      });
    }

    return Response.json({ message: "MAISON LUXE API active" });
  }
};