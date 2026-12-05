import { VideoPackage, WHATSAPP_BASE_URL } from '../data/packages';

export interface ClientFormData {
  fullName: string;
  businessName: string;
  contactNumber: string;
}

export interface ClientFormErrors {
  fullName?: string;
  businessName?: string;
  contactNumber?: string;
}

export function validateClientForm(data: ClientFormData): ClientFormErrors {
  const errors: ClientFormErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const trimmedBusiness = data.businessName.trim();
  if (!trimmedBusiness) {
    errors.businessName = 'Please enter your business or company name.';
  } else if (trimmedBusiness.length < 2) {
    errors.businessName = 'Business name must be at least 2 characters.';
  }

  const trimmedPhone = data.contactNumber.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.contactNumber = 'Please enter your WhatsApp or contact number.';
  } else if (!/^[+\d\s()-]+$/.test(trimmedPhone) || digitsOnly.length < 7 || digitsOnly.length > 16) {
    errors.contactNumber = 'Please enter a valid phone number (7 to 16 digits).';
  }

  return errors;
}

export function buildWhatsAppMessage(
  client: ClientFormData,
  selectedPackage: VideoPackage
): string {
  return [
    'Hello VISIONCRAFT STUDIO,',
    '',
    'I would like to confirm my selected video package.',
    '',
    `Client Name: ${client.fullName.trim()}`,
    `Business Name: ${client.businessName.trim()}`,
    `Contact Number: ${client.contactNumber.trim()}`,
    `Selected Package: ${selectedPackage.videoCount} Videos`,
    `Total Package Price: ${selectedPackage.priceFormatted}`,
    '',
    'I am interested in proceeding with this package.',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(
  client: ClientFormData,
  selectedPackage: VideoPackage
): string {
  const message = buildWhatsAppMessage(client, selectedPackage);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
