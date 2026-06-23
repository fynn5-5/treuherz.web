import type { Metadata } from "next"
import { LegalPage, P, Sub, Text } from "@/components/layout/LegalPage"

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von Treuherz gemäß § 5 DDG.",
}

export default function ImpressumPage() {
  return (
    <LegalPage eyebrow="§ 5 DDG" title="Impressum">
      <Sub>Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)</Sub>
      <Text>
        <P>[Firmenname / Vor- und Nachname]</P>
        <br />
        <P>[Straße und Hausnummer]</P>
        <br />
        <P>[PLZ und Ort]</P>
        <br />
        <P>[Land]</P>
      </Text>

      <Sub>Vertreten durch</Sub>
      <Text>
        <P>[Name der vertretungsberechtigten Person]</P>
      </Text>

      <Sub>Kontakt</Sub>
      <Text>
        Telefon: <P>[Telefonnummer]</P>
        <br />
        E-Mail: <P>[E-Mail-Adresse]</P>
      </Text>

      <Sub>Registereintrag (falls vorhanden)</Sub>
      <Text>
        Registergericht: <P>[z. B. Amtsgericht …]</P> · Registernummer:{" "}
        <P>[HRB …]</P>
      </Text>

      <Sub>Umsatzsteuer-ID</Sub>
      <Text>
        Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:{" "}
        <P>[DE………]</P>
      </Text>

      <Sub>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</Sub>
      <Text>
        <P>[Name]</P>, <P>[Anschrift wie oben]</P>
      </Text>

      <Sub>Verbraucherstreitbeilegung</Sub>
      <Text>
        Wir sind nicht bereit oder verpflichtet, an
        Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </Text>
    </LegalPage>
  )
}
