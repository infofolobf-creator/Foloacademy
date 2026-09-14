/**
 * FOLO Academy - WhatsApp Integration Module
 * Conversion Directe WhatsApp: +226 04 58 11 98
 */

export const WHATSAPP_PHONE_DISPLAY = '+226 04 58 11 98';
export const WHATSAPP_PHONE_RAW = '22604581198';

/**
 * Builds a direct WhatsApp enrollment link with pre-filled context
 */
export function createWhatsAppLink(title: string, format: string = 'présentiel'): string {
  const message = `Bonjour FOLO Academy, je souhaite m'inscrire à la formation "${title}" (${format}). Pourriez-vous me transmettre les modalités d'admission et le calendrier des sessions ?`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a general inquiry WhatsApp link
 */
export function createGeneralWhatsAppLink(customMessage?: string): string {
  const message =
    customMessage ||
    `Bonjour FOLO Academy, je souhaite obtenir des informations sur vos programmes de formation pour cadres et dirigeants.`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
