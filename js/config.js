/**
 * CONFIG — ponto único de configuração do funil.
 */
const HFP_CONFIG = {
  CHECKOUT_URL: 'https://pay.kiwify.com.br/dOngR7l',
  // Endpoint único do lead (nome + WhatsApp): Google Apps Script que grava na
  // planilha "Leads" e avisa por e-mail. Configurado em 07/12/2026.
  LEAD_ENDPOINT: 'https://script.google.com/macros/s/AKfycbz7p-x87UHkyC0aCRdiuP23CmSoR5RaoEeTuWg7mQ65Uy4OB0Vg0667zftyQIo90RTt/exec',
  STORAGE_NAMESPACE: 'hfp_quiz_v1',
  OFFER_COUNTDOWN_SECONDS: 14 * 60 + 10,
  ANALYTICS: {
    metaPixelId: null,
    tiktokPixelId: null,
    // A tag do GA4 é carregada de forma estática no <head> do index.html
    // (gtag.js), então este valor serve apenas como referência/documentação
    // — nenhum código depende dele para inicializar o Analytics.
    googleAnalyticsId: 'G-N3JG1H6KNG'
  }
};
