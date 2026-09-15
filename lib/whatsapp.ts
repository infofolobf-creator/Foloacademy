/**
 * FOLO Academy - WhatsApp Integration Module
 * Canal commercial officiel : +226 04 58 11 98 (Fabrice)
 */

export const WHATSAPP_PHONE_DISPLAY = '+226 04 58 11 98';
export const WHATSAPP_PHONE_RAW = '22604581198';

/**
 * Builds a direct WhatsApp inquiry link contextualized with the course title
 * Format: "Bonjour Fabrice, je souhaite avoir des informations sur la formation [NOM DE LA FORMATION]."
 */
export function createWhatsAppLink(title: string, format?: string): string {
  const message = `Bonjour Fabrice, je souhaite avoir des informations sur la formation ${title}.`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds an inquiry & availability WhatsApp link for on-demand sessions
 */
export function createAvailabilityWhatsAppLink(title: string): string {
  const message = `Bonjour Fabrice, je souhaite me renseigner et exprimer mes disponibilités pour la formation "${title}".`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds an enrollment WhatsApp link for a specific course
 */
export function createEnrollmentWhatsAppLink(title: string): string {
  const message = `Bonjour Fabrice, je souhaite m'inscrire à la formation ${title}.`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a waitlist WhatsApp link for digital/distance courses in preparation
 */
export function createWaitlistWhatsAppLink(title: string): string {
  const message = `Bonjour Fabrice, je souhaite être informé du lancement de la formation en ligne "${title}".`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a general inquiry WhatsApp link
 */
export function createGeneralWhatsAppLink(customMessage?: string): string {
  const message =
    customMessage ||
    `Bonjour Fabrice, je souhaite avoir des informations sur les formations de FOLO Academy.`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a diagnostic result WhatsApp link
 * Format: "Bonjour FOLO Academy, je viens de faire le diagnostic. La formation recommandée est : [formation]. Je souhaite en savoir plus."
 */
export function createDiagnosticWhatsAppLink(formationTitle: string): string {
  const message = `Bonjour FOLO Academy, je viens de faire le diagnostic. La formation recommandée est : ${formationTitle}. Je souhaite en savoir plus.`;
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

