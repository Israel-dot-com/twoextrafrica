/**
 * WhatsApp Utility functions for Two Extra Africa
 */

// Replace this with the actual business WhatsApp number (e.g., "2348000000000" without the +)
export const WHATSAPP_PHONE_NUMBER = "2348142065440";

/**
 * Generates an encoded WhatsApp API link with a pre-filled message.
 * 
 * @param productName Optional. If provided, creates a high-conversion, dynamic order message.
 *                    If not, creates a standard inquiry message.
 * @returns Encoded WhatsApp URL
 */
export const generateWhatsAppLink = (productName?: string) => {
  let message = "Hello, I'm interested in your outfits. I'd like to make an inquiry.";

  if (productName) {
    message = `Hello, I'd like to order the ${productName} I saw on your website. I'm interested in a tailored fit. Please let me know the available fabric options and next steps.`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;
};
