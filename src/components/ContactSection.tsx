import { useState } from 'react';
import {
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { RESTAURANT, getKitchenStatus } from '../data/restaurantData';

export function ContactSection() {
  const status = getKitchenStatus();
  const [mapLoaded, setMapLoaded] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [guestCount, setGuestCount] = useState('4');
  const [note, setNote] = useState('');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Anfrage Restaurant Schmuggler${visitDate ? ` — ${visitDate}` : ''}`,
    );
    const body = encodeURIComponent(
      [
        'Hallo liebes Schmuggler-Team,',
        '',
        `Name: ${guestName || '—'}`,
        `Wunschdatum: ${visitDate || '—'}`,
        `Personenzahl: ${guestCount}`,
        `Nachricht / Wunschzeit: ${note || '—'}`,
        '',
        'Vielen Dank und viele Grüße!',
      ].join('\n'),
    );
    return `mailto:${RESTAURANT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontakt" className="linen-texture py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#966D34]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Kontakt &amp; Anfahrt</span>
          </div>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-[#0F2438] sm:text-5xl">
            Wir freuen uns auf Ihren Besuch
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4C5A68] sm:text-base">
            Sie finden uns mitten in der ruhigen Nordhelmsiedlung im Birkenweg 24. Tischreservierungen
            nehmen wir am schnellsten und verbindlichsten telefonisch entgegen.
          </p>
        </div>

        {/* Main Contact & Hours Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Reservation & Kitchen Hours */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Phone Reservation Highlight Card */}
            <div className="rounded-2xl bg-[#0F2438] p-7 text-[#FAF8F4] shadow-[0_18px_45px_rgba(15,36,56,0.18)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A866]">
                  Tischreservierung &amp; Abholung
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    status.isOpen
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-[#D4A866]/20 text-[#E7C996]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-[#D4A866]'
                    }`}
                  />
                  {status.badgeText}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/80">
                Gerne reservieren wir Ihren Wunschplatz telefonisch oder nehmen Ihre Bestellung zum
                Abholen entgegen:
              </p>

              <a
                href={RESTAURANT.phoneHref}
                className="mt-5 flex items-center justify-center gap-3 rounded-full bg-[#B88B4A] px-6 py-4 text-base font-bold tracking-wide text-[#091724] shadow-lg transition hover:bg-[#D4A866]"
              >
                <Phone className="h-5 w-5" />
                <span>{RESTAURANT.phoneDisplay}</span>
              </a>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#FAF8F4]/12 pt-4 text-xs text-[#FAF8F4]/70">
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#D4A866]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4A866]" />
                  <span>{RESTAURANT.email}</span>
                </a>
                <span>Fax: {RESTAURANT.faxDisplay}</span>
              </div>
            </div>

            {/* Kitchen Hours & Seasonal Calendar */}
            <div className="rounded-2xl border border-[#0F2438]/12 bg-[#FAF8F4] p-7 shadow-[0_12px_30px_rgba(15,36,56,0.06)]">
              <div className="flex items-center gap-2.5 text-[#0F2438]">
                <Clock className="h-5 w-5 text-[#966D34]" />
                <h3 className="font-serif text-2xl font-semibold">Küchenzeiten</h3>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[#0F2438]/8 pb-2.5">
                  <span className="font-medium text-[#1A232C]">Mittagsküche</span>
                  <span className="font-semibold text-[#0F2438]">11:30 – 13:30 Uhr</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#0F2438]/8 pb-2.5">
                  <span className="font-medium text-[#1A232C]">Abendküche</span>
                  <span className="font-semibold text-[#0F2438]">17:00 – 21:00 Uhr</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#1A232C]">Regulärer Ruhetag</span>
                  <span className="font-semibold text-[#966D34]">Mittwoch</span>
                </div>
              </div>

              {/* Official Seasonal & Holiday Schedule */}
              <div className="mt-5 rounded-xl border border-[#B88B4A]/30 bg-[#EFEAE0]/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5522]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Aktuelle Saison- &amp; Feiertagszeiten</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#4C5A68]">
                  <li>
                    <strong className="text-[#1A232C]">Bis 23. Dezember 2026:</strong> Donnerstag bis
                    Montag geöffnet · Dienstag &amp; Mittwoch Ruhetag
                  </li>
                  <li>
                    <strong className="text-[#1A232C]">24. &amp; 25. Dezember:</strong> Heiligabend
                    und 1. Weihnachtstag geschlossen
                  </li>
                  <li>
                    <strong className="text-[#1A232C]">26. Dezember – 6. Januar:</strong> durchgehend
                    geöffnet
                  </li>
                  <li>
                    <strong className="text-[#1A232C]">10. Januar – 10. Februar:</strong> Betriebsruhe
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Privacy-First Map + Group/Email Inquiry Helper */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* DSGVO 2-Click Google Maps Card */}
            <div className="overflow-hidden rounded-2xl border border-[#0F2438]/12 bg-[#FAF8F4] shadow-[0_12px_30px_rgba(15,36,56,0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F2438]/10 px-6 py-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F2438]">
                    {RESTAURANT.fullName}
                  </h3>
                  <p className="text-xs text-[#4C5A68]">
                    {RESTAURANT.street}, {RESTAURANT.postalCity} · {RESTAURANT.coordinates}
                  </p>
                </div>
                <a
                  href={RESTAURANT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0F2438]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0F2438] transition hover:border-[#0F2438] hover:bg-[#0F2438] hover:text-[#FAF8F4]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Route planen</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative h-[320px] w-full bg-[#0F2438]">
                {mapLoaded ? (
                  <iframe
                    title="Standort Restaurant Schmuggler, Birkenweg 24, Norderney"
                    src={RESTAURANT.googleMapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center text-[#FAF8F4]">
                    <img
                      src="./images/terrace.jpg"
                      alt="Terrasse und Eingang Restaurant Schmuggler Norderney"
                      className="absolute inset-0 h-full w-full object-cover opacity-25"
                      loading="lazy"
                    />
                    <div className="chart-grid absolute inset-0 bg-[#0F2438]/80" />

                    <div className="relative z-10 max-w-md">
                      <img
                        src="./images/norderney-silhouette.png"
                        alt="Inselumriss Norderney"
                        className="mx-auto mb-3 h-10 w-auto opacity-85"
                        loading="lazy"
                      />
                      <p className="font-serif text-2xl font-semibold text-[#FAF8F4]">
                        Birkenweg 24 · Nordhelmsiedlung
                      </p>
                      <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#FAF8F4]/75">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4A866]" />
                        <span>
                          Datenschutz-Hinweis: Erst beim Klick wird die interaktive Karte von Google
                          Maps geladen.
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setMapLoaded(true)}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#B88B4A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#091724] transition hover:bg-[#D4A866] cursor-pointer"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Interaktive Karte laden</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Optional E-Mail Request Helper (no fake backend) */}
            <div className="rounded-2xl border border-[#0F2438]/12 bg-[#FAF8F4] p-6 shadow-[0_12px_30px_rgba(15,36,56,0.06)] sm:p-7">
              <h3 className="font-serif text-2xl font-semibold text-[#0F2438]">
                Gruppenanfrage oder Nachricht per E-Mail
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4C5A68]">
                Für kurzfristige Tischreservierungen rufen Sie uns bitte direkt an. Für Feiern,
                größere Gruppen oder allgemeine Fragen erstellen Sie hier eine vorausgefüllte E-Mail
                an <span className="font-medium text-[#0F2438]">{RESTAURANT.email}</span>.
              </p>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
                <div>
                  <label htmlFor="guestName" className="block text-xs font-medium text-[#4C5A68]">
                    Ihr Name
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Vor- und Nachname"
                    className="mt-1 w-full rounded-lg border border-[#0F2438]/15 bg-white px-3.5 py-2 text-sm text-[#1A232C] focus:border-[#0F2438] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="visitDate" className="block text-xs font-medium text-[#4C5A68]">
                    Wunschdatum
                  </label>
                  <input
                    id="visitDate"
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#0F2438]/15 bg-white px-3.5 py-2 text-sm text-[#1A232C] focus:border-[#0F2438] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="guestCount" className="block text-xs font-medium text-[#4C5A68]">
                    Personen
                  </label>
                  <select
                    id="guestCount"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#0F2438]/15 bg-white px-3.5 py-2 text-sm text-[#1A232C] focus:border-[#0F2438] focus:outline-none"
                  >
                    {['2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} Personen
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3.5">
                <label htmlFor="guestNote" className="block text-xs font-medium text-[#4C5A68]">
                  Wunschzeit oder Anmerkung
                </label>
                <input
                  id="guestNote"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="z. B. 18:30 Uhr, Kinderstuhl benötigt, Familienfeier…"
                  className="mt-1 w-full rounded-lg border border-[#0F2438]/15 bg-white px-3.5 py-2 text-sm text-[#1A232C] focus:border-[#0F2438] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F2438] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:bg-[#16314A]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4A866]" />
                  <span>E-Mail-Programm öffnen</span>
                </a>
                <span className="text-[11px] text-[#7B8894]">
                  Keine Datenweitergabe an Dritte · Öffnet direkt Ihr E-Mail-Programm
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
