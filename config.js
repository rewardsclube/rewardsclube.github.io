// =====================================================================
//  Rewards — configuração do app do cliente
//  Preencha com os dados do Supabase (Project Settings › API Keys).
//  Use a chave "anon"/"publishable", NUNCA a "service_role"/"secret".
//  Enquanto SUPABASE_URL estiver vazio, o app mostra "em implantação".
// =====================================================================
window.REWARDS = {
  SUPABASE_URL: "",
  SUPABASE_KEY: "",
  // Link para baixar o instalador do Rewards (aparece depois que o lojista assina)
  DOWNLOAD_URL: "https://github.com/royalparafusos/rewardspublico/raw/main/Instalador-Rewards.zip",
  // Endereço deste site (para montar o link de consulta de cada loja)
  SITE_CLIENTE: "https://royalparafusos.github.io/rewardspublico/"
  // Nome, WhatsApp, Instagram, endereço e horário de cada loja vêm do programa (Configurações).
};
