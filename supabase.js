import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://puydbewmskiltwtbohmq.supabase.co";

// Replace this placeholder with your actual Supabase Publishable Key
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable__gJT7fu-hq4BZ3Ou8iPbxw_cKGq3Kv0";

const supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log("BillSaathi Supabase client initialized.");