
const SUPABASE_URL = "https://rztiecnobpbuqqwnnbbs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable__ASThquXbTpRGfgP1uf_vg_VQt0iKFY";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
