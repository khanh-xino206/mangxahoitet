import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

let parsedUrl = null;
if (supabaseUrl) {
  try {
    parsedUrl = new URL(supabaseUrl);
  } catch {
    parsedUrl = null;
  }
}

const isValidUrl = parsedUrl && ["http:", "https:"].includes(parsedUrl.protocol);

export const supabaseConfigError =
  !supabaseUrl || !supabaseAnonKey
    ? "Thiếu VITE_SUPABASE_URL hoặc VITE_SUPABASE_ANON_KEY. Hãy cấu hình tệp .env.local theo hướng dẫn trong README."
    : !isValidUrl
      ? "VITE_SUPABASE_URL không phải địa chỉ hợp lệ."
      : "";

export const supabase = supabaseConfigError
  ? null
  : createClient(supabaseUrl, supabaseAnonKey);
