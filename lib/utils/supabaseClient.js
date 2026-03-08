import { createClient } from '@supabase/supabase-js';
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

const isUrl = (string) => {
  try { return Boolean(new URL(string)); }
  catch (e) { return false; }
};

export const supabase = (supabaseUrl && supabaseKey && isUrl(supabaseUrl) && !supabaseUrl.includes('YOUR_SUPABASE')) 
  ? createClient(supabaseUrl, supabaseKey)
  : null;
