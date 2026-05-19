import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

function criarClienteIndisponivel() {
  return new Proxy({}, {
    get() {
      throw new Error('Configure VITE_SUPABASE_URL e VITE_SUPABASE_KEY no arquivo .env.');
    },
  });
}

export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : criarClienteIndisponivel();
