import { useEffect } from 'react';
import { X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';
import type { LegalModalType } from './Footer';

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1319]/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden border border-[#0B1319]/15 bg-[#FAFAF8] text-[#0B1319] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#0B1319]/10 px-6 py-4">
          <h2 id="legal-modal-title" className="font-serif text-3xl text-[#0B1319]">
            {type === 'impressum' ? 'Impressum' : 'Datenschutzerklärung'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fenster schließen"
            className="inline-flex h-9 w-9 items-center justify-center text-[#0B1319]/60 transition hover:text-[#0B1319] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#0B1319]/72">
          {type === 'impressum' ? (
            <>
              <div>
                <h3 className="font-medium text-[#0B1319]">Angaben gemäß § 5 DDG / TMG</h3>
                <p className="mt-1.5">
                  {RESTAURANT.owner} · {RESTAURANT.fullName}
                  <br />
                  {RESTAURANT.street}, {RESTAURANT.postalCity}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">Kontakt</h3>
                <p className="mt-1.5">
                  Telefon: {RESTAURANT.phoneDisplay} · Telefax: {RESTAURANT.faxDisplay}
                  <br />
                  E-Mail: {RESTAURANT.email}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">Umsatzsteuer-ID</h3>
                <p className="mt-1.5">
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: {RESTAURANT.vatId}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">
                  Verantwortlich nach § 18 Abs. 2 MStV
                </h3>
                <p className="mt-1.5">
                  {RESTAURANT.fullName}, Inh. {RESTAURANT.owner}, {RESTAURANT.street},{' '}
                  {RESTAURANT.postalCity}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">Verbraucherstreitbeilegung</h3>
                <p className="mt-1.5">
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-medium text-[#0B1319]">1. Datenschutz auf einen Blick</h3>
                <p className="mt-1.5">
                  Diese Website verzichtet auf Tracking-Cookies und bindet externe Karteninhalte
                  (Google Maps) erst nach Ihrer ausdrücklichen Einwilligung per Klick ein.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">2. Verantwortliche Stelle</h3>
                <p className="mt-1.5">
                  {RESTAURANT.owner}, {RESTAURANT.fullName}, {RESTAURANT.street},{' '}
                  {RESTAURANT.postalCity} · Tel. {RESTAURANT.phoneDisplay} · {RESTAURANT.email}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">3. Hosting &amp; externe Dienste</h3>
                <p className="mt-1.5">
                  Beim Aufruf der statischen Website werden technisch notwendige Server-Log-Daten
                  verarbeitet (Art. 6 Abs. 1 lit. f DSGVO). Google Maps wird erst nach aktivem Klick
                  auf „Karte laden“ geladen (Art. 6 Abs. 1 lit. a DSGVO).
                </p>
              </div>
              <div>
                <h3 className="font-medium text-[#0B1319]">4. Ihre Rechte gemäß DSGVO</h3>
                <p className="mt-1.5">
                  Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung
                  der Verarbeitung, Datenübertragbarkeit sowie Beschwerde bei der zuständigen
                  Aufsichtsbehörde.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
