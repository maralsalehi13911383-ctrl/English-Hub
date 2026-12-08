const SUPABASE_URL = "https://hnwvwnoxggpzevedopgj.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_CGV_rM_Lnct68msuFWAy4w_IbcGK3wB";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;
