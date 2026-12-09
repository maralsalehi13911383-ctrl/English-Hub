const SUPABASE_URL = "https://hnwvwnoxggpzevedopgj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_CGV_rM_Lnct68msuFWAy4w_IbcGK3wB";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
  console.error("Supabase SDK failed to load. Check the CDN request in the Network panel.");
  window.supabaseClient = null;
} else {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
}
