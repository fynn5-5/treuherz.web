import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage, P, Sub, Text } from "@/components/layout/LegalPage"

export const metadata: Metadata = {
  title: "AGB",
  description: "Allgemeine Geschäftsbedingungen von Treuherz.",
}

export default function AgbPage() {
  return (
    <LegalPage
      eyebrow="Vertragsbedingungen"
      title="Allgemeine Geschäftsbedingungen"
    >
      <Sub>§ 1 Geltungsbereich & Anbieter</Sub>
      <Text>
        Diese AGB gelten für alle Bestellungen über unseren Onlineshop
        zwischen <P>[Anbieter/Firmenname]</P> (&bdquo;wir&ldquo;) und dir
        als Kund:in.
      </Text>

      <Sub>§ 2 Vertragsschluss</Sub>
      <Text>
        Die Produktdarstellung im Shop ist kein bindendes Angebot. Mit
        Klick auf <strong>&bdquo;zahlungspflichtig bestellen&ldquo;</strong>{" "}
        gibst du ein verbindliches Angebot ab. Der Vertrag kommt mit
        unserer Auftragsbestätigung bzw. Versand zustande.
      </Text>

      <Sub>§ 3 Preise & Versandkosten</Sub>
      <Text>
        Alle Preise verstehen sich inkl. gesetzlicher MwSt. Ab einem
        Bestellwert von <P>[39 €]</P> liefern wir versandkostenfrei.
      </Text>

      <Sub>§ 4 Zahlung</Sub>
      <Text>
        Zahlungsarten: <P>[PayPal, Klarna, Kreditkarte, …]</P>.
      </Text>

      <Sub>§ 5 Lieferung & Lieferzeit</Sub>
      <Text>
        Die Lieferung erfolgt aus unserem EU-Lager. Voraussichtliche
        Lieferzeit: <P>[3–8 Werktage]</P>.
      </Text>

      <Sub>§ 6 Eigentumsvorbehalt</Sub>
      <Text>
        Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.
      </Text>

      <Sub>§ 7 Widerrufsrecht</Sub>
      <Text>
        Als Verbraucher:in steht dir ein gesetzliches Widerrufsrecht zu.
        Details in der{" "}
        <Link
          href="/widerruf"
          className="font-medium text-terra hover:underline"
        >
          Widerrufsbelehrung
        </Link>
        .
      </Text>

      <Sub>§ 8 Gewährleistung</Sub>
      <Text>Es gilt das gesetzliche Mängelhaftungsrecht.</Text>

      <Sub>§ 9 Streitbeilegung</Sub>
      <Text>
        OS-Plattform:{" "}
        <a
          href="https://ec.europa.eu/consumers/odr/"
          className="font-medium text-terra hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          ec.europa.eu/consumers/odr
        </a>
      </Text>
    </LegalPage>
  )
}
