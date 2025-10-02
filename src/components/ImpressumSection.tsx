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
      "Mutter Habenicht",
      "Papenstieg 3",
      "D-38100 Braunschweig | Germany",
    ],
    icon: <MapPin className="w-5 h-5" />, 
  },
  {
    label: "Telefon",
    value: ["+49 (531) 45956"],
    icon: <Phone className="w-5 h-5" />,
    link: "tel:+4953145956",
  },
  {
    label: "E-Mail",
    value: ["mutter-habenicht@t-online.de"],
    icon: <Mail className="w-5 h-5" />,
    link: "mailto:mutter-habenicht@t-online.de",
  },
];

const onlinePresences = [
  "http://www.mutter-habenicht.de",
  "http://www.mutter-habenicht.com",
  "http://www.mutterhabenicht.de",
  "http://www.mutterhabenicht.com",
];

const legalDetails = [
  { label: "Inhaberin", value: "Heike Mutz" },
  { label: "Vertretungsberechtigte Geschäftsführerin", value: "Heike Mutz" },
  { label: "Finanzamt", value: "Braunschweig" },
  { label: "Umsatzsteuernummer", value: "14/123/12342" },
  { label: "Aufsichtsbehörde", value: "Ordnungsamt Braunschweig" },
  { label: "Registergericht", value: "Amtsgericht Braunschweig" },
];

const policyNotice = [
  "Der Eigentümer dieses Internetauftritts widerspricht ausdrücklich der Nutzung der veröffentlichten Kontaktdaten zu Marketingzwecken gemäß §28 und §29 BDSG.",
  "Bitte entfernen Sie unsere Kontaktdaten rechtzeitig aus Ihrem Verteiler, sofern Sie uns Werbematerial zugesandt haben.",
  "Bei wiederholter Zusendung unverlangter Werbung behalten wir uns eine sofortige und kostenpflichtige Abmahnung vor.",
];

const liabilityClausesDE = [
  "Mutter Habenicht übernimmt keinerlei Gewähr für die Aktualität, Korrektheit, Vollständigkeit oder Qualität der bereitgestellten Informationen. Alle Angebote sind freibleibend und unverbindlich und können ohne Ankündigung verändert, ergänzt oder gelöscht werden.",
  "Bei direkten oder indirekten Verweisen auf fremde Webseiten (\"Links\") haftet Mutter Habenicht nur, wenn rechtswidrige Inhalte bekannt sind und eine technische Verhinderung zumutbar wäre. Zum Zeitpunkt der Linksetzung waren keine illegalen Inhalte erkennbar.",
  "Mutter Habenicht ist bestrebt, Urheberrechte zu beachten und ausschließlich eigene oder lizenzfreie Inhalte zu verwenden. Genannte Marken- und Warenzeichen unterliegen den Rechten der jeweiligen Eigentümer.",
  "Sofern innerhalb des Angebots persönliche oder geschäftliche Daten eingegeben werden, erfolgt dies freiwillig. Dienste können soweit möglich auch anonym oder unter Pseudonym genutzt werden.",
  "Dieser Haftungsausschluss ist Teil des Internetangebotes. Sollten einzelne Formulierungen der geltenden Rechtslage nicht entsprechen, bleiben die übrigen Teile gültig.",
];

const liabilityClausesEN = [
  "Mutter Habenicht reserves the right not to be responsible for the topicality, correctness, completeness or quality of the information provided.",
  "Mutter Habenicht is not responsible for any content linked or referred to from this site unless in full knowledge of illegal content.",
  "Any duplication or use of material created by Mutter Habenicht requires prior written consent.",
  "The submission of personal or business data is voluntary.",
  "If sections of this disclaimer are not legal or correct, the remaining parts remain unaffected.",
];

const priceNotes = [
  "Alle Preise beziehen sich auf EURO (€) und sind Endpreise inklusive Bedienung und gesetzlicher Mehrwertsteuer.",
  "Tageskarten, Sonderaktionen sowie Speisen und Getränke sind nur erhältlich, solange der Vorrat reicht.",
  "Abweichungen zwischen der Internetpräsentation und dem Angebot vor Ort können nicht ausgeschlossen werden.",
  "Ansprüche, die sich auf Informationen aus dem Internetangebot beziehen, bestehen nicht.",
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
            Die folgenden Angaben gelten für sämtliche Online-Präsenzen von Mutter Habenicht.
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
                Reservierungen per E-Mail werden nicht bearbeitet. Bitte reservieren Sie ausschließlich telefonisch über die angegebene Rufnummer.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-white/60 p-5 space-y-3">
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
              <p className="text-base text-foreground">Heike Mutz</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Unverlangt zugesandte Marketing-E-Mails oder Faxe werden abgelehnt. Bei wiederholten Verstößen behalten wir uns rechtliche Schritte vor.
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
              © Copyright 1996 - Mutter Habenicht, 38100 Braunschweig | Germany. Alle Rechte vorbehalten.
              Reproduktionen, Vervielfältigungen oder Veröffentlichungen – auch auszugsweise – bedürfen der vorherigen schriftlichen Zustimmung.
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
                  Unverlangt zugesandte E-Mails oder Faxe zu Marketingzwecken werden als rechtswidrig betrachtet und rechtlich verfolgt.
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
              Zur Sicherheit unserer Gäste und Mitarbeiter wird Mutter Habenicht videoüberwacht. Die Inhalte wurden sorgfältig geprüft, dennoch übernehmen wir keine Haftung für Schäden, die durch Vertrauen auf diese Angaben entstehen.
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
            The following information applies to all domains associated with Mutter Habenicht. Please contact us promptly if you suspect any infringement of your rights so that we can resolve the issue directly.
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
