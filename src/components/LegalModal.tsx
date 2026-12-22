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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091724]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-[#FAF8F4] text-[#1A232C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0F2438]/12 bg-[#0F2438] px-6 py-4 text-[#FAF8F4]">
          <h2 id="legal-modal-title" className="font-serif text-2xl font-semibold">
            {type === 'impressum' ? 'Impressum' : 'Datenschutzerklärung'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fenster schließen"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F4]/25 text-[#FAF8F4] transition hover:border-[#D4A866] hover:text-[#D4A866] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#4C5A68] space-y-5">
          {type === 'impressum' ? (
            <>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  Angaben gemäß § 5 DDG / TMG
                </h3>
                <p className="mt-2">
                  {RESTAURANT.owner}
                  <br />
                  {RESTAURANT.fullName}
                  <br />
                  {RESTAURANT.street}
                  <br />
                  {RESTAURANT.postalCity}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">Kontakt</h3>
                <p className="mt-2">
                  Telefon: {RESTAURANT.phoneDisplay}
                  <br />
                  Telefax: {RESTAURANT.faxDisplay}
                  <br />
                  E-Mail: {RESTAURANT.email}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  Umsatzsteuer-ID
                </h3>
                <p className="mt-2">
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
                  <br />
                  {RESTAURANT.vatId}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
                </h3>
                <p className="mt-2">
                  {RESTAURANT.fullName}
                  <br />
                  Inh.: {RESTAURANT.owner}
                  <br />
                  {RESTAURANT.street}, {RESTAURANT.postalCity}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  Verbraucherstreitbeilegung / Universalschlichtungsstelle
                </h3>
                <p className="mt-2">
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  Haftung für Inhalte, Links &amp; Urheberrecht
                </h3>
                <p className="mt-2">
                  Als Diensteanbieter sind wir nach den allgemeinen Gesetzen für eigene Inhalte auf
                  diesen Seiten verantwortlich. Für Inhalte verlinkter externer Websites Dritter
                  übernehmen wir keine Gewähr; hierfür ist stets der jeweilige Anbieter oder Betreiber
                  verantwortlich. Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                  diesen Seiten unterliegen dem deutschen Urheberrecht.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  1. Datenschutz auf einen Blick
                </h3>
                <p className="mt-2">
                  Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Diese Website verzichtet
                  auf unnötige Tracking-Cookies und bindet Drittanbieter-Karten (Google Maps) erst
                  nach Ihrer ausdrücklichen Einwilligung per Klick ein.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  2. Verantwortliche Stelle
                </h3>
                <p className="mt-2">
                  {RESTAURANT.owner} · {RESTAURANT.fullName}
                  <br />
                  {RESTAURANT.street}, {RESTAURANT.postalCity}
                  <br />
                  Telefon: {RESTAURANT.phoneDisplay} · E-Mail: {RESTAURANT.email}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  3. Hosting &amp; Server-Log-Dateien
                </h3>
                <p className="mt-2">
                  Beim Aufruf dieser statischen Website werden durch den Hosting-Anbieter automatisch
                  technische Zugriffsdaten (z. B. Browsertyp, Betriebssystem, Zeitpunkt des Abrufs und
                  IP-Adresse) verarbeitet, um eine sichere und fehlerfreie Bereitstellung der Website
                  gemäß Art. 6 Abs. 1 lit. f DSGVO zu gewährleisten.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  4. Externe Dienste (Google Maps &amp; Gutschein-Shop)
                </h3>
                <p className="mt-2">
                  Die interaktive Google-Maps-Karte wird erst geladen, wenn Sie aktiv auf
                  „Interaktive Karte laden“ klicken (Art. 6 Abs. 1 lit. a DSGVO). Beim Besuch
                  externer Links (wie dem Gutschein-Shop oder Partner-Websites) gelten die
                  Datenschutzbestimmungen der jeweiligen Anbieter.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F2438]">
                  5. Ihre Rechte gemäß DSGVO
                </h3>
                <p className="mt-2">
                  Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Herkunft, Empfänger
                  und Zweck Ihrer gespeicherten personenbezogenen Daten sowie ein Recht auf
                  Berichtigung, Sperrung, Einschränkung der Verarbeitung, Datenübertragbarkeit oder
                  Löschung dieser Daten. Außerdem steht Ihnen ein Beschwerderecht bei der zuständigen
                  Aufsichtsbehörde zu.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
