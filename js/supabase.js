/* =============================================================
   CONFIGURAÇÃO DO SUPABASE
   -------------------------------------------------------------
   Substitua os dois valores abaixo pelos dados do SEU projeto:

   1. SUPABASE_URL       -> Configurações do projeto > Data API > Project URL
   2. SUPABASE_ANON_KEY  -> Configurações do projeto > API Keys > anon / public

   IMPORTANTE:
   - Use SOMENTE a chave pública (anon / public).
   - NUNCA coloque a "service_role key" aqui. Ela é secreta.
   - Enquanto os valores estiverem como placeholder, a aplicação
     funciona em MODO DEMONSTRAÇÃO com dados de exemplo em memória.
   ============================================================= */

const SUPABASE_URL = 'https://biibeiiblategksiothd.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpaWJlaWlibGF0ZWdrc2lvdGhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NDk1NzAsImV4cCI6MjExMTAyNTU3MH0.hxbD_uQ6hOpVEKXGWwhyj4n7oau840Y4WjXmEod0aPg';

/* Detecta se o Supabase foi configurado (não está com placeholder). */
const SUPABASE_CONFIGURADO =
  !SUPABASE_URL.includes('SEU-PROJETO') &&
  !SUPABASE_ANON_KEY.includes('SUA_CHAVE');

/* Cria o cliente apenas se estiver configurado e a biblioteca carregada. */
let supabaseClient = null;
if (SUPABASE_CONFIGURADO && window.supabase) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
