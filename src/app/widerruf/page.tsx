import type { Metadata } from "next"
import { LegalPage, P, Sub, Text } from "@/components/layout/LegalPage"

export const metadata: Metadata = {
  title: "Widerrufsbelehrung",
  description: "Widerrufsbelehrung für Verbraucher:innen von Treuherz.",
}

export default function WiderrufPage() {
  return (
    <LegalPage eyebrow="Verbraucher:innen" title="Widerrufsbelehrung">
      <Sub>Widerrufsrecht</Sub>
      <Text>
        Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen
        diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn
        Tage ab dem Tag, an dem du oder ein:e von dir benannte:r Dritte:r
        die Waren in Besitz genommen hast/hat.
      </Text>
      <Text>
        Um dein Widerrufsrecht auszuüben, musst du uns (<P>[Name]</P>,{" "}
        <P>[Anschrift]</P>, <P>[E-Mail]</P>, <P>[Telefon]</P>) mittels
        einer eindeutigen Erklärung informieren. Zur Wahrung der
        Widerrufsfrist reicht es, dass du die Mitteilung vor Ablauf der
        Frist absendest.
      </Text>

      <Sub>Folgen des Widerrufs</Sub>
      <Text>
        Wenn du diesen Vertrag widerrufst, haben wir dir alle Zahlungen
        unverzüglich und spätestens binnen vierzehn Tagen zurückzuzahlen.
        Wir verwenden dasselbe Zahlungsmittel, das du bei der
        ursprünglichen Transaktion eingesetzt hast.
      </Text>
      <Text>
        Wir können die Rückzahlung verweigern, bis wir die Waren wieder
        zurückerhalten haben. Du trägst die unmittelbaren Kosten der
        Rücksendung.
      </Text>

      <Sub>Muster-Widerrufsformular</Sub>
      <div className="rounded-2xl border border-sand-deep bg-sand p-5 text-sm leading-relaxed text-ink-soft">
        <p className="mb-3 text-ink">
          (Wenn du den Vertrag widerrufen willst, fülle dieses Formular
          aus und sende es zurück.)
        </p>
        <p>
          — An <P>[Name, Anschrift, E-Mail]</P>:
        </p>
        <p className="mt-2">
          — Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*)
          abgeschlossenen Vertrag über den Kauf der folgenden Waren (*):
        </p>
        <p className="mt-2">— Bestellt am (*)/erhalten am (*):</p>
        <p>— Name des/der Verbraucher(s):</p>
        <p>— Anschrift des/der Verbraucher(s):</p>
        <p>— Unterschrift (nur bei Mitteilung auf Papier):</p>
        <p>— Datum:</p>
        <p className="mt-2 text-xs">(*) Unzutreffendes streichen.</p>
      </div>
    </LegalPage>
  )
}
