import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { User as FirebaseUser } from 'firebase/auth';
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  LogOut,
  Phone,
  ShieldCheck,
  User,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  VIDEO_PACKAGES,
  VideoPackage,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/packages';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  ClientFormData,
  ClientFormErrors,
  validateClientForm,
} from '../utils/whatsapp';
import { googleSignIn, initAuth, logout } from '../services/googleAuth';
import {
  AuthRequiredError,
  createStudioContact,
  fetchGoogleContacts,
  fetchMyProfileContact,
  GoogleContactItem,
} from '../services/googleContacts';
import { GoogleSignInButton } from './GoogleSignInButton';
import {
  ContactsPickerModal,
  SaveStudioContactConfirmModal,
} from './GoogleContactsModal';
import { AnimatedPrice } from './MotionPrimitives';
import { WhatsAppIcon } from './SocialIcons';

interface OrderConfirmationSectionProps {
  selectedPackage: VideoPackage;
  onSelectPackage: (pkg: VideoPackage) => void;
}

export function OrderConfirmationSection({
  selectedPackage,
  onSelectPackage,
}: OrderConfirmationSectionProps) {
  const [formData, setFormData] = useState<ClientFormData>({
    fullName: '',
    businessName: '',
    contactNumber: '',
  });

  const [errors, setErrors] = useState<ClientFormErrors>({});
  const [touched, setTouched] = useState<Record<keyof ClientFormData, boolean>>({
    fullName: false,
    businessName: false,
    contactNumber: false,
  });

  const [confirmedUrl, setConfirmedUrl] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Google Contacts & Firebase Auth state
  const [needsAuth, setNeedsAuth] = useState(true);
  const [googleUser, setGoogleUser] = useState<FirebaseUser | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [contactsStatus, setContactsStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [contactsList, setContactsList] = useState<GoogleContactItem[]>([]);
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [contactsLoadError, setContactsLoadError] = useState<string | null>(null);

  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);
  const [isSavingStudioContact, setIsSavingStudioContact] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const businessNameRef = useRef<HTMLInputElement>(null);
  const contactNumberRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser) => {
        setGoogleUser(signedInUser);
        setNeedsAuth(false);
      },
      () => {
        setGoogleUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setContactsStatus(null);
    try {
      const result = await googleSignIn();
      setGoogleUser(result.user);
      setNeedsAuth(false);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Google sign-in could not be completed.';
      setContactsStatus({ type: 'error', text: message });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setGoogleUser(null);
    setNeedsAuth(true);
    setContactsList([]);
    setContactsStatus(null);
  };

  const applyContactToForm = (contact: Partial<GoogleContactItem>) => {
    const nextData: ClientFormData = {
      fullName: contact.fullName || formData.fullName,
      businessName: contact.businessName || formData.businessName,
      contactNumber: contact.phoneNumber || formData.contactNumber,
    };
    setFormData(nextData);
    setConfirmedUrl(null);

    const nextErrors = validateClientForm(nextData);
    setErrors((prev) => ({
      fullName: touched.fullName ? nextErrors.fullName : prev.fullName,
      businessName: touched.businessName ? nextErrors.businessName : prev.businessName,
      contactNumber: touched.contactNumber ? nextErrors.contactNumber : prev.contactNumber,
    }));
  };

  const handleUseMyProfile = async () => {
    setContactsStatus(null);
    try {
      const profile = await fetchMyProfileContact();
      applyContactToForm({
        fullName: profile.fullName || googleUser?.displayName || '',
        businessName: profile.businessName,
        phoneNumber: profile.phoneNumber,
      });
      setContactsStatus({
        type: 'success',
        text: 'Autofilled available details from your Google profile.',
      });
    } catch (err) {
      if (err instanceof AuthRequiredError) {
        setNeedsAuth(true);
      }
      setContactsStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to load your Google profile.',
      });
    }
  };

  const loadContactsAndOpenPicker = async () => {
    setIsPickerOpen(true);
    setIsLoadingContacts(true);
    setContactsLoadError(null);
    try {
      const list = await fetchGoogleContacts();
      setContactsList(list);
    } catch (err) {
      if (err instanceof AuthRequiredError) {
        setNeedsAuth(true);
        setIsPickerOpen(false);
        setContactsStatus({ type: 'error', text: err.message });
      } else {
        setContactsLoadError(
          err instanceof Error ? err.message : 'Failed to load Google Contacts.'
        );
      }
    } finally {
      setIsLoadingContacts(false);
    }
  };

  const handleConfirmSaveStudioContact = async () => {
    setIsSavingStudioContact(true);
    setContactsStatus(null);
    try {
      await createStudioContact({
        name: 'VISIONCRAFT STUDIO',
        organization: 'VISIONCRAFT STUDIO',
        title: 'Creative Video Production',
        phoneNumber: WHATSAPP_DISPLAY_NUMBER,
      });
      setIsConfirmSaveOpen(false);
      setContactsStatus({
        type: 'success',
        text: 'Saved VISIONCRAFT STUDIO (+92 301 5091216) to your Google Contacts.',
      });
    } catch (err) {
      setIsConfirmSaveOpen(false);
      if (err instanceof AuthRequiredError) {
        setNeedsAuth(true);
      }
      setContactsStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save contact to Google Contacts.',
      });
    } finally {
      setIsSavingStudioContact(false);
    }
  };

  const handleFieldChange = (field: keyof ClientFormData, value: string) => {
    const nextData = { ...formData, [field]: value };
    setFormData(nextData);
    if (confirmedUrl) {
      setConfirmedUrl(null);
    }

    if (touched[field]) {
      const nextErrors = validateClientForm(nextData);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleFieldBlur = (field: keyof ClientFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateClientForm(formData);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateClientForm(formData);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      businessName: true,
      contactNumber: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (validationErrors.businessName) {
        businessNameRef.current?.focus();
      } else if (validationErrors.contactNumber) {
        contactNumberRef.current?.focus();
      }
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(formData, selectedPackage);
    setConfirmedUrl(whatsappUrl);

    // Open WhatsApp cleanly via a programmatic anchor element (avoiding window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    const text = buildWhatsAppMessage(formData, selectedPackage);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const liveMessagePreview = buildWhatsAppMessage(
    {
      fullName: formData.fullName.trim() || '[Client Name]',
      businessName: formData.businessName.trim() || '[Business Name]',
      contactNumber: formData.contactNumber.trim() || '[Contact Number]',
    },
    selectedPackage
  );

  return (
    <section
      id="order-confirmation"
      className="border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Selected Package Summary */}
          <div className="lg:col-span-5 rounded-3xl p-[1.5px] bg-gradient-to-br from-[#F97316]/60 via-white/15 to-[#1E3A8A]/60 shadow-[0_24px_60px_-20px_rgba(4,11,22,0.45)]">
            <div className="rounded-[22.5px] bg-[#071224] p-6 sm:p-8 text-white">
              <p className="text-xs sm:text-sm font-semibold text-[#FB923C]">
                Step 02 · Selected Package Summary
              </p>

              {/* Quick Package Switcher Segmented Control */}
              <div
                role="group"
                aria-label="Quick package switcher"
                className="mt-4 grid grid-cols-4 gap-1 rounded-xl bg-white/10 p-1"
              >
                {VIDEO_PACKAGES.map((pkg) => {
                  const active = pkg.id === selectedPackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        onSelectPackage(pkg);
                        if (confirmedUrl) setConfirmedUrl(null);
                      }}
                      className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        active
                          ? 'bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {pkg.videoCount} Videos
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPackage.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
                    <span>
                      {selectedPackage.code}
                      {selectedPackage.featured ? ' · POPULAR CHOICE' : ''}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-200">{selectedPackage.tierTitle}</span>
                  </div>

                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                    {selectedPackage.label}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedPackage.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {selectedPackage.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" strokeWidth={2.2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-white/15 pt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm font-medium text-slate-300">
                        Total Package Price
                      </span>
                      <AnimatedPrice
                        value={selectedPackage.priceNumeric}
                        className="font-display text-3xl font-bold tracking-tight text-[#FB923C]"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 border-t border-white/10 pt-5 flex items-center justify-between gap-3 text-xs text-slate-300">
                <span>Studio WhatsApp Desk</span>
                <span className="font-semibold text-white tabular-nums">
                  {WHATSAPP_DISPLAY_NUMBER}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Client Information Form & WhatsApp Confirmation */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-24px_rgba(7,18,36,0.12)]">
            <p className="text-xs sm:text-sm font-medium text-[#EA580C]">
              Step 03 · Client Information
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1628]">
              Confirm Your Booking on WhatsApp
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Enter your details below to prepare your order summary and launch WhatsApp directly
              with VISIONCRAFT STUDIO.
            </p>

            {/* Google Contacts Quick Autofill & Studio Contact Save Bar */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              {needsAuth ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#0A1628]">
                      Google Contacts Integration
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Sign in with Google to autofill client info from your contacts or save our
                      studio number.
                    </p>
                  </div>
                  <GoogleSignInButton
                    onClick={handleGoogleLogin}
                    disabled={isLoggingIn}
                    label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-[#0A1628]">
                        {googleUser?.displayName || googleUser?.email || 'Google Account Connected'}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      <span>Google Contacts Ready</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleGoogleLogout}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0A1628] cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={loadContactsAndOpenPicker}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A1628] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#11223D] cursor-pointer min-h-[40px] whitespace-nowrap"
                    >
                      <Users className="h-3.5 w-3.5 text-[#F97316]" />
                      <span>Pick from Contacts</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleUseMyProfile}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 cursor-pointer min-h-[40px] whitespace-nowrap"
                    >
                      <UserCheck className="h-3.5 w-3.5 text-[#EA580C]" />
                      <span>Use My Profile</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsConfirmSaveOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#EA580C]/40 bg-[#FFF7ED] px-3.5 py-2 text-xs font-semibold text-[#C2410C] transition-colors hover:bg-[#FFEDD5] cursor-pointer min-h-[40px] whitespace-nowrap"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>Save Studio Contact</span>
                    </button>
                  </div>
                </div>
              )}

              {contactsStatus && (
                <p
                  role="status"
                  className={`mt-3 text-xs font-medium ${
                    contactsStatus.type === 'success' ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {contactsStatus.text}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              {/* Field 1: Full Name */}
              <div>
                <label
                  htmlFor="client-full-name"
                  className="block text-sm font-semibold text-[#0A1628]"
                >
                  Full Name <span className="text-[#EA580C]">*</span>
                </label>
                <div className="relative mt-2">
                  <User
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    ref={fullNameRef}
                    id="client-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    onBlur={() => handleFieldBlur('fullName')}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-[#0A1628] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 min-h-[48px] ${
                      errors.fullName
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-300 focus:border-[#EA580C] focus:ring-[#EA580C]/20'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p id="error-full-name" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Field 2: Business / Company Name */}
              <div>
                <label
                  htmlFor="client-business-name"
                  className="block text-sm font-semibold text-[#0A1628]"
                >
                  Business / Company Name <span className="text-[#EA580C]">*</span>
                </label>
                <div className="relative mt-2">
                  <Building2
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    ref={businessNameRef}
                    id="client-business-name"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    required
                    value={formData.businessName}
                    onChange={(e) => handleFieldChange('businessName', e.target.value)}
                    onBlur={() => handleFieldBlur('businessName')}
                    placeholder="Enter your business or company name"
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'error-business-name' : undefined}
                    className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-[#0A1628] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 min-h-[48px] ${
                      errors.businessName
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-300 focus:border-[#EA580C] focus:ring-[#EA580C]/20'
                    }`}
                  />
                </div>
                {errors.businessName && (
                  <p
                    id="error-business-name"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {errors.businessName}
                  </p>
                )}
              </div>

              {/* Field 3: WhatsApp / Contact Number */}
              <div>
                <label
                  htmlFor="client-contact-number"
                  className="block text-sm font-semibold text-[#0A1628]"
                >
                  WhatsApp / Contact Number <span className="text-[#EA580C]">*</span>
                </label>
                <div className="relative mt-2">
                  <Phone
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    ref={contactNumberRef}
                    id="client-contact-number"
                    name="contactNumber"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={formData.contactNumber}
                    onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                    onBlur={() => handleFieldBlur('contactNumber')}
                    placeholder="e.g. +92 300 1234567"
                    aria-invalid={Boolean(errors.contactNumber)}
                    aria-describedby={errors.contactNumber ? 'error-contact-number' : undefined}
                    className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-[#0A1628] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 min-h-[48px] ${
                      errors.contactNumber
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-300 focus:border-[#EA580C] focus:ring-[#EA580C]/20'
                    }`}
                  />
                </div>
                {errors.contactNumber && (
                  <p
                    id="error-contact-number"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {errors.contactNumber}
                  </p>
                )}
              </div>

              {/* Message Preview */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0A1628]">
                  <span>WhatsApp Message Preview</span>
                  <span className="text-slate-500 font-normal">
                    To: {WHATSAPP_DISPLAY_NUMBER}
                  </span>
                </div>
                <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600">
                  {liveMessagePreview}
                </pre>
              </div>

              {/* Primary Confirmation CTA */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-4 text-base font-bold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(234,88,12,0.55)] transition-all hover:brightness-110 active:scale-[0.99] min-h-[56px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1628] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span className="whitespace-nowrap">CONFIRM MY PACKAGE</span>
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-[#0A1628] shrink-0" />
                <span>
                  Opens WhatsApp directly with {selectedPackage.label} ({selectedPackage.priceFormatted})
                  pre-filled.
                </span>
              </p>
            </form>

            {/* Direct Link & Copy Fallback After Confirmation */}
            {confirmedUrl && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] p-4 sm:p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#0A1628]">
                      Order Summary Prepared for WhatsApp
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      If WhatsApp did not open automatically, use the direct launch button below.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={confirmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A1628] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#11223D] transition-colors whitespace-nowrap min-h-[40px]"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0A1628] hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#EA580C]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ContactsPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        contacts={contactsList}
        isLoading={isLoadingContacts}
        error={contactsLoadError}
        onRetry={loadContactsAndOpenPicker}
        onSelectContact={(contact) => {
          applyContactToForm(contact);
          setContactsStatus({
            type: 'success',
            text: `Autofilled details from ${contact.fullName || 'selected contact'}.`,
          });
        }}
      />

      <SaveStudioContactConfirmModal
        isOpen={isConfirmSaveOpen}
        isSaving={isSavingStudioContact}
        onCancel={() => setIsConfirmSaveOpen(false)}
        onConfirm={handleConfirmSaveStudioContact}
      />
    </section>
  );
}
