import { useMemo, useState } from 'react';
import { Building2, Check, Loader2, Phone, Search, User, UserPlus, X } from 'lucide-react';
import { GoogleContactItem } from '../services/googleContacts';
import { WHATSAPP_DISPLAY_NUMBER } from '../data/packages';

interface ContactsPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: GoogleContactItem[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onSelectContact: (contact: GoogleContactItem) => void;
}

export function ContactsPickerModal({
  isOpen,
  onClose,
  contacts,
  isLoading,
  error,
  onRetry,
  onSelectContact,
}: ContactsPickerModalProps) {
  const [query, setQuery] = useState('');

  const filteredContacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.businessName.toLowerCase().includes(q) ||
        c.phoneNumber.toLowerCase().includes(q)
    );
  }, [contacts, query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contacts-picker-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1A]/70 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h3
              id="contacts-picker-title"
              className="font-display text-xl font-bold text-[#0A1628]"
            >
              Select from Google Contacts
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Choose a contact to autofill the client information fields.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contacts dialog"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0A1628] cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-200 px-6 py-3 bg-[#F8FAFC]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contacts by name, company, or phone..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
              <Loader2 className="h-6 w-6 animate-spin text-[#EA580C]" />
              <p className="mt-3 text-sm font-medium">Loading your Google Contacts...</p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
              <p className="text-sm font-medium text-red-700">{error}</p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#0A1628] px-4 py-2 text-xs font-semibold text-white hover:bg-[#11223D] cursor-pointer"
              >
                Try Again
              </button>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              {contacts.length === 0
                ? 'No contacts with names or phone numbers were found in this Google account.'
                : 'No contacts match your search.'}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredContacts.map((contact) => (
                <li key={contact.resourceName}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectContact(contact);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-[#FFF7ED]/70 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-semibold text-[#0A1628] truncate">
                        <User className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
                        <span className="truncate">{contact.fullName || 'Unnamed Contact'}</span>
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        {contact.businessName && (
                          <span className="inline-flex items-center gap-1 truncate">
                            <Building2 className="h-3 w-3 shrink-0" />
                            <span>{contact.businessName}</span>
                          </span>
                        )}
                        {contact.phoneNumber && (
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Phone className="h-3 w-3 shrink-0" />
                            <span>{contact.phoneNumber}</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#0A1628] shrink-0">
                      Use
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

interface SaveStudioContactConfirmModalProps {
  isOpen: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function SaveStudioContactConfirmModal({
  isOpen,
  isSaving,
  onCancel,
  onConfirm,
}: SaveStudioContactConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-contact-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1A]/70 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A1628] text-white shrink-0">
            <UserPlus className="h-5 w-5 text-[#F97316]" />
          </span>
          <div>
            <h3
              id="save-contact-confirm-title"
              className="font-display text-xl font-bold text-[#0A1628]"
            >
              Add VISIONCRAFT STUDIO to Google Contacts?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Confirming will create a new contact entry in your Google Contacts with the agency
              details below:
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-500">Name</span>
            <span className="font-semibold text-[#0A1628]">VISIONCRAFT STUDIO</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-500">Organization</span>
            <span className="font-medium text-[#0A1628]">Creative Video Production</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-500">WhatsApp Number</span>
            <span className="font-semibold text-[#0A1628] tabular-nums">
              {WHATSAPP_DISPLAY_NUMBER}
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer min-h-[44px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C] disabled:opacity-60 cursor-pointer min-h-[44px]"
          >
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                <span>Confirm &amp; Save Contact</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
