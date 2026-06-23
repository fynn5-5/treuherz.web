import type { Metadata } from "next"
import { LegalPage, P, Sub, Text } from "@/components/layout/LegalPage"

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung von Treuherz gemäß DSGVO.",
}

export default function DatenschutzPage() {
  return (
    <LegalPage eyebrow="DSGVO" title="Datenschutzerklärung">
      <Text>
        Der Schutz deiner persönlichen Daten ist uns wichtig. Wir
        verarbeiten personenbezogene Daten gemäß DSGVO und BDSG.
      </Text>

      <Sub>1. Verantwortlicher</Sub>
      <Text>
        <P>[Name]</P>, <P>[Anschrift]</P>, E-Mail: <P>[E-Mail]</P>
      </Text>

      <Sub>2. Hosting / Shop-System (Shopify)</Sub>
      <Text>
        Unser Shop wird bei <strong>Shopify International Ltd.</strong>{" "}
        gehostet. Beim Besuch werden technisch notwendige Daten (z. B.
        IP-Adresse, Browser, Zeitpunkt) verarbeitet. Rechtsgrundlage:
        Art. 6 Abs. 1 lit. f DSGVO.
      </Text>

      <Sub>3. Cookies & Einwilligung</Sub>
      <Text>
        Nicht notwendige Cookies setzen wir nur mit deiner Einwilligung
        über unser Consent-Banner (Art. 6 Abs. 1 lit. a DSGVO).
      </Text>

      <Sub>4. Bestellung & Zahlungsabwicklung</Sub>
      <Text>
        Zur Vertragserfüllung verarbeiten wir die von dir angegebenen
        Daten (Name, Adresse, E-Mail, Bestelldaten). Rechtsgrundlage:
        Art. 6 Abs. 1 lit. b DSGVO. Zahlungsdaten werden von{" "}
        <P>[PayPal, Klarna, Shopify Payments]</P> verarbeitet.
      </Text>

      <Sub>5. Newsletter (Double-Opt-in)</Sub>
      <Text>
        Wenn du dich anmeldest, verarbeiten wir deine E-Mail-Adresse zum
        Versand per <P>[Klaviyo / Shopify Email]</P>. Rechtsgrundlage:
        Art. 6 Abs. 1 lit. a DSGVO. Abmeldung jederzeit möglich.
      </Text>

      <Sub>6. Reichweitenmessung & Marketing</Sub>
      <Text>
        Nach deiner Einwilligung nutzen wir ggf.{" "}
        <P>[Meta-Pixel, Google Analytics 4, TikTok-Pixel]</P>.
        Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.
      </Text>

      <Sub>7. Deine Rechte</Sub>
      <Text>
        Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16),
        Löschung (Art. 17), Einschränkung (Art. 18),
        Datenübertragbarkeit (Art. 20) sowie Widerspruch (Art. 21).
        Kontakt: <P>[E-Mail]</P>.
      </Text>
    </LegalPage>
  )
}
