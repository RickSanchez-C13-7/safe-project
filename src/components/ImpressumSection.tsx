import React from "react";
import {
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Info,
  Camera,
  Scale,
  Gavel,
  Globe,
  Ban,
} from "lucide-react";

const contactDetails = [
  {
    label: "Anschrift",
    value: [
      "SAFE Lounge GmbH",
      "Platzhalterstraße 1",
      "D-38100 Braunschweig",
    ],
    icon: <MapPin className="w-5 h-5" />, 
  },
  {
    label: "Telefon",
    value: ["+49 (0)531 000000"],
    icon: <Phone className="w-5 h-5" />,
    link: "tel:+49531000000",
  },
  {
    label: "E-Mail",
    value: ["hello@safe-lounge.de"],
    icon: <Mail className="w-5 h-5" />,
    link: "mailto:hello@safe-lounge.de",
  },
];

const onlinePresences = [
  "https://safe-lounge.de",
  "https://instagram.com/safe_lounge_bs",
  "https://facebook.com/safeloungebraunschweig",
  "https://safe.heymenue.de",
];

const legalDetails = [
  { label: "Geschäftsführung", value: "SAFE Management Team" },
  { label: "Handelsregister", value: "Amtsgericht Braunschweig, HRB 00000 (Platzhalter)" },
  { label: "USt-IdNr.", value: "DE000000000 (Platzhalter)" },
  { label: "Finanzamt", value: "Braunschweig" },
  { label: "Aufsichtsbehörde", value: "Gewerbeaufsicht Braunschweig" },
  { label: "Verantwortlich i.S.d. § 55 RStV", value: "SAFE Lounge GmbH" },
];

const policyNotice = [
  "Die SAFE Lounge widerspricht der Nutzung veröffentlichter Kontakte zu Werbezwecken gemäß §7 UWG.",
  "Bitte nutzen Sie unsere offiziellen Channels für Kooperationsanfragen und entfernen Sie uns aus Spam-Verteilern.",
  "Bei wiederholten unverlangten Zusendungen behalten wir uns rechtliche Schritte vor.",
];

const liabilityClausesDE = [
  "Die SAFE Lounge GmbH übernimmt keine Gewähr für Aktualität, Vollständigkeit oder Qualität der bereitgestellten Inhalte. Änderungen am Angebot bleiben vorbehalten.",
  "Für direkte oder indirekte Verweise auf externe Websites haftet die SAFE Lounge nur, sofern sie Kenntnis von rechtswidrigen Inhalten erlangt und deren Nutzung technisch zumutbar verhindert.",
  "Wir achten auf Urheber- und Kennzeichenrechte und kennzeichnen Marken Dritter. Eigene Inhalte dürfen nur nach schriftlicher Freigabe genutzt werden.",
  "Die Eingabe personenbezogener Daten erfolgt freiwillig. Einige Services stehen anonymisiert oder pseudonymisiert zur Verfügung.",
  "Sollten Passagen des Haftungsausschlusses der Rechtslage nicht entsprechen, bleiben übrige Bestimmungen hiervon unberührt.",
];

const liabilityClausesEN = [
  "SAFE Lounge GmbH does not guarantee the topicality, completeness or quality of provided information and reserves the right to adapt content without notice.",
  "We are not liable for third-party content linked on this site unless we gain knowledge of unlawful material and technically prevent its use.",
  "Any duplication of SAFE Lounge media requires prior written approval.",
  "Submission of personal data is voluntary; selected services may be used anonymously or under pseudonyms.",
  "If individual provisions of this disclaimer are ineffective, the remaining sections remain unaffected.",
];

const priceNotes = [
  "Alle Preise verstehen sich in EURO (€) inkl. Service & gesetzlicher MwSt. Änderungen vorbehalten.",
  "Signature-Angebote, Events und Package-Deals sind limitiert und gelten, solange Slots verfügbar sind.",
  "Digitale Darstellungen können von den tatsächlichen Lounge-Arrangements abweichen.",
  "Es besteht kein Anspruch auf Leistungen, die ausschließlich online kommuniziert werden.",
];

const ImpressumSection = () => {
  return (
    <section
      id="impressum"
      className="w-full py-16 sm:py-20 bg-gradient-to-br from-secondary/40 via-background to-primary/10"
    >
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="restaurant-chip mx-auto mb-4">
            <span>Impressum & Rechtliches</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Transparenz für unsere Gäste
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Die folgenden Angaben gelten für sämtliche Online-Präsenzen der SAFE Lounge GmbH.
            Wir nehmen Informationspflichten, Datenschutz sowie die Wahrung Ihrer Rechte sehr ernst.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass-card-enhanced p-6 sm:p-8 h-full flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Info className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-primary">Kontakt</h3>
            </div>
            <div className="space-y-6">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    {detail.icon}
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">
                      {detail.label}
                    </p>
                    {detail.value.map((line) => (
                      <p key={line} className="text-base text-foreground">
                        {detail.link ? (
                          <a
                            href={detail.link}
                            className="hover:text-primary transition-colors"
                          >
                            {line}
                          </a>
                        ) : (
                          line
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-accent/40 bg-accent/10 p-5">
              <h4 className="text-sm uppercase tracking-wide text-accent font-semibold mb-2">
                Wichtiger Hinweis
              </h4>
              <p className="text-sm text-foreground">
                Event-, Booth- und VIP-Reservierungen erfolgen bevorzugt telefonisch oder über unser Concierge-Formular. Schriftliche Anfragen gelten erst nach Rückbestätigung.
              </p>
            </div>

            <div className="glass-card-enhanced p-5 space-y-3">
              <div className="flex items-center gap-3 text-primary">
                <Globe className="w-5 h-5" />
                <h4 className="text-sm uppercase tracking-wide font-semibold">
                  Online-Präsenzen
                </h4>
              </div>
              <ul className="space-y-2 text-sm text-foreground">
                {onlinePresences.map((url) => (
                  <li key={url}>
                    <a
                      href={url}
                      className="hover:text-primary transition-colors"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-card-enhanced p-6 sm:p-8 h-full flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-primary">Rechtliche Angaben</h3>
            </div>
            <div className="grid gap-4">
              {legalDetails.map((detail) => (
                <div key={detail.label} className="flex flex-col">
                  <span className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">
                    {detail.label}
                  </span>
                  <span className="text-base text-foreground">{detail.value}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Gavel className="w-4 h-4" />
                <span className="text-sm font-semibold uppercase tracking-wide">
                  Verantwortlich für den Inhalt gemäß § 6 MDStV
                </span>
              </div>
              <p className="text-base text-foreground">SAFE Lounge GmbH</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Unverlangt zugesandte Marketing-Anfragen, Fax- oder E-Mail-Kampagnen werden ohne Antwort gelöscht. Bei wiederholten Verstößen behalten wir uns rechtliche Schritte vor.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-12">
          <div className="glass-card-enhanced p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-primary">Rechtshinweis</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              © {new Date().getFullYear()} SAFE Lounge GmbH, Alle Rechte vorbehalten. Reproduktionen oder Veröffentlichungen – auch auszugsweise – bedürfen der schriftlichen Zustimmung.
            </p>
            <div className="rounded-lg bg-secondary/60 border border-secondary/60 p-5">
              <h4 className="text-sm uppercase tracking-wide text-muted-foreground font-semibold mb-3">
                Hinweise zur Datennutzung
              </h4>
              <ul className="space-y-2 text-sm text-foreground leading-relaxed">
                {policyNotice.map((note) => (
                  <li key={note} className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-2 text-sm text-muted-foreground">
                <Ban className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <p>
                  Bitte senden Sie uns keine unaufgeforderten Werbematerialien. Bei Missbrauch der Kontaktdaten behalten wir uns Abmahnungen vor.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card-enhanced p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Camera className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-primary">Sicherheit & Datenschutz</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Zum Schutz von Gästen und Crew setzen wir in ausgewählten Zonen Videoüberwachung ein. Inhalte werden sorgfältig kuratiert; dennoch übernehmen wir keine Haftung für Schäden, die durch Vertrauen auf diese Angaben entstehen.
            </p>
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-5">
              <h4 className="text-sm uppercase tracking-wide text-primary font-semibold mb-3">
                Haftungsausschluss (DE)
              </h4>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground leading-relaxed">
                {liabilityClausesDE.map((clause) => (
                  <li key={clause}>{clause}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="glass-card-enhanced mt-8 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <Info className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-semibold text-primary">Disclaimer (English)</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The following information applies to all domains operated by SAFE Lounge GmbH. Please reach out directly if you suspect any infringement so we can resolve the matter promptly.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground leading-relaxed">
            {liabilityClausesEN.map((clause) => (
              <li key={clause}>{clause}</li>
            ))}
          </ol>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The time-consuming involvement of a lawyer for a cost-based warning does not reflect our actual or presumed intent.
          </p>
        </div>

        <div className="glass-card-enhanced mt-8 p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-semibold text-primary">Preise & Verfügbarkeit</h3>
          <ul className="space-y-2 text-sm text-foreground leading-relaxed">
            {priceNotes.map((note) => (
              <li key={note} className="flex gap-2">
                <span className="text-primary">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Unsere Webpräsenz ist Teil des World-Wide-Webs und mit externen Seiten verknüpft, deren Inhalte sich jederzeit ändern können. Beim Öffnen externer Links wird ein neues Fenster angezeigt.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpressumSection;
