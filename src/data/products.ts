import type { ShopifyProduct } from "@/lib/shopify"

export interface LocalProduct {
  id: string
  handle: string
  name: string
  tagline: string
  description: string
  descriptionHtml: string
  bullets: string[]
  price: number
  compareAt?: number
  pet: "Hund" | "Katze" | "Hund & Katze"
  badge?: string
  gradient: string
  iconName: string
  art: "dog" | "cat"
  tags: string[]
}

export const products: LocalProduct[] = [
  {
    id: "kuehlmatte",
    handle: "kuehlmatte-frosty",
    name: "Kühlmatte »Frosty«",
    tagline: "Sofort-Erfrischung an heißen Tagen",
    description:
      "Selbstkühlendes Gel-Pad, das sich ganz ohne Strom oder Kühlschrank an die Körperwärme deines Lieblings anpasst. Einfach hinlegen – fertig.",
    descriptionHtml: `<p>Wenn die Temperaturen steigen, suchen unsere Lieblinge nach einem kühlen Plätzchen. Die »Frosty« Kühlmatte bietet genau das – ganz ohne Strom, Wasser oder Kühlschrank.</p>
<p>Das integrierte Kühlgel aktiviert sich durch das Körpergewicht und sorgt für ein angenehm erfrischendes Liegegefühl.</p>
<ul>
<li>Selbstkühlend – aktiviert sich durch Druck, kein Strom nötig</li>
<li>Pflegeleicht – einfach abwischen, schnell wieder einsatzbereit</li>
<li>Für jede Größe – in mehreren Maßen für Katze bis Hund</li>
<li>Vielseitig – für Körbchen, Boden, Auto oder unterwegs</li>
</ul>`,
    bullets: [
      "Aktiviert sich durch Druck – kein Strom nötig",
      "Robustes, abwischbares Material",
      "In mehreren Größen für jede Rasse",
    ],
    price: 34.9,
    compareAt: 49.9,
    pet: "Hund & Katze",
    badge: "Bestseller",
    gradient: "linear-gradient(145deg,#cfe3ef 0%,#9fc4d8 100%)",
    iconName: "snowflake",
    art: "dog",
    tags: ["bestseller", "sommer", "hund", "katze"],
  },
  {
    id: "trinkbrunnen",
    handle: "trinkbrunnen-quell",
    name: "Trinkbrunnen »Quell«",
    tagline: "Frisches, fließendes Wasser – den ganzen Tag",
    description:
      "Leises, fließendes Wasser lädt deinen Liebling zum Trinken ein. Mit Aktivkohle-Filter für sauberes, klares Wasser.",
    descriptionHtml: `<p>Viele Tiere trinken lieber aus fließendem Wasser. Der »Quell« Trinkbrunnen lädt mit sanftem Plätschern zum Trinken ein und hält das Wasser durch den Aktivkohle-Filter klar und frisch.</p>
<ul>
<li>Fließendes Wasser – lädt zum Trinken ein</li>
<li>Flüsterleise Pumpe – stört weder dich noch dein Tier</li>
<li>Filter im Abo – nie wieder ans Nachbestellen denken</li>
<li>2,5-l-Tank – reicht für mehrere Tage</li>
</ul>`,
    bullets: [
      "Flüsterleise Pumpe (unter 40 dB)",
      "Filter-Nachschub im Abo – nie wieder nachdenken",
      "2,5 l Tank für mehrere Tage",
    ],
    price: 39.9,
    compareAt: 54.9,
    pet: "Hund & Katze",
    gradient: "linear-gradient(145deg,#dceee0 0%,#a9cdb2 100%)",
    iconName: "droplet",
    art: "cat",
    tags: ["hund", "katze", "gesundheit"],
  },
  {
    id: "anti-schling-napf",
    handle: "schlemmer-napf-langsam",
    name: "Schlemmer-Napf »Langsam«",
    tagline: "Schluss mit dem Runterschlingen",
    description:
      "Das verspielte Labyrinth-Muster verwandelt jede Mahlzeit in eine kleine Suchaufgabe – dein Liebling frisst langsamer und beschäftigt sich nebenbei.",
    descriptionHtml: `<p>Manche Vierbeiner inhalieren ihr Futter förmlich. Das verspielte Labyrinth-Muster des »Langsam« Napfs macht aus jeder Mahlzeit eine kleine Suchaufgabe.</p>
<ul>
<li>Bremst das Schlingen – durch verwinkeltes Muster</li>
<li>Beschäftigung inklusive – kleine Futter-Challenge</li>
<li>Spülmaschinenfest – BPA-frei, einfach zu reinigen</li>
<li>Rutschfest – bleibt beim Fressen an Ort und Stelle</li>
</ul>`,
    bullets: [
      "Rutschfester Boden – bleibt an Ort und Stelle",
      "Spülmaschinenfest, BPA-frei",
      "Für Trocken- und Nassfutter geeignet",
    ],
    price: 24.9,
    compareAt: 34.9,
    pet: "Hund",
    gradient: "linear-gradient(145deg,#f3e6d4 0%,#e0c39a 100%)",
    iconName: "bowl",
    art: "dog",
    tags: ["hund", "fütterung"],
  },
  {
    id: "kuschelbett",
    handle: "kuschelbett-wolke",
    name: "Kuschelbett »Wolke«",
    tagline: "Der gemütlichste Platz im ganzen Haus",
    description:
      "Flauschiger Donut mit erhöhtem Rand zum Anschmiegen. Der weiche Stoff lädt zum Einkuscheln, Verkriechen und Wohlfühlen ein.",
    descriptionHtml: `<p>Ein weicher Donut zum Einkuscheln: Der erhöhte Rand der »Wolke« gibt Halt und Geborgenheit, der flauschige Stoff lädt zum Verkriechen ein.</p>
<ul>
<li>Erhöhter Rand – zum Anlehnen & Geborgenfühlen</li>
<li>Waschbarer Bezug – Hygiene leicht gemacht</li>
<li>Formstabile Füllung – behält dauerhaft ihre Form</li>
<li>Für Hund & Katze – in mehreren Größen</li>
</ul>`,
    bullets: [
      "Erhöhter Rand zum Anlehnen",
      "Boden mit waschbarem Bezug",
      "Extra-weiche, formstabile Füllung",
    ],
    price: 49.9,
    compareAt: 69.9,
    pet: "Hund & Katze",
    badge: "Liebling der Redaktion",
    gradient: "linear-gradient(145deg,#f6ddd2 0%,#e3a98f 100%)",
    iconName: "bed",
    art: "cat",
    tags: ["hund", "katze", "komfort", "beliebt"],
  },
  {
    id: "schnueffelspiel",
    handle: "schnueffelspiel-fummel",
    name: "Schnüffelspiel »Fummel«",
    tagline: "Gegen Langeweile an grauen Tagen",
    description:
      "Interaktives Spielzeug, das den natürlichen Spür- und Jagdtrieb weckt. Leckerli verstecken, suchen lassen – beschäftigt und macht müde.",
    descriptionHtml: `<p>Beschäftigung, die müde macht: Das »Fummel« Schnüffelspiel weckt den natürlichen Spür- und Suchtrieb.</p>
<ul>
<li>Fördert das Schnüffeln – artgerechte Beschäftigung</li>
<li>Schwierigkeit einstellbar – wächst mit deinem Tier</li>
<li>Faltbar & waschbar – platzsparend & hygienisch</li>
<li>Für Hund & Katze geeignet</li>
</ul>`,
    bullets: [
      "Fördert konzentriertes Beschäftigen",
      "Faltbar & leicht zu reinigen",
      "Schwierigkeit individuell einstellbar",
    ],
    price: 29.9,
    compareAt: 39.9,
    pet: "Hund & Katze",
    gradient: "linear-gradient(145deg,#e7e3f1 0%,#bdb1dd 100%)",
    iconName: "sparkle",
    art: "dog",
    tags: ["hund", "katze", "spielzeug"],
  },
  {
    id: "leuchthalsband",
    handle: "leuchthalsband-glow",
    name: "Leuchthalsband »Glow«",
    tagline: "Sichtbar unterwegs in der dunklen Jahreszeit",
    description:
      "Per USB aufladbares LED-Halsband mit drei Leuchtmodi. So bleibt dein Liebling beim Gassi-Gehen in der Dämmerung gut sichtbar.",
    descriptionHtml: `<p>Wenn es früh dunkel wird, sorgt das »Glow« Leuchthalsband für gute Sichtbarkeit beim Gassi-Gehen. USB-aufladbar, drei Leuchtmodi, wasserabweisend.</p>
<ul>
<li>USB-aufladbar – keine Batterien nötig</li>
<li>3 Leuchtmodi – Dauerlicht & Blinken, bis zu 8 h</li>
<li>Wasserabweisend – trotzt Regen & Pfützen</li>
<li>Längenverstellbar – passt vielen Größen</li>
</ul>`,
    bullets: [
      "USB-aufladbar – keine Batterien nötig",
      "3 Leuchtmodi, bis zu 8 h Laufzeit",
      "Wasserabweisend & längenverstellbar",
    ],
    price: 22.9,
    compareAt: 32.9,
    pet: "Hund",
    badge: "Herbst-Favorit",
    gradient: "linear-gradient(145deg,#e9e3d6 0%,#d8c08c 100%)",
    iconName: "bolt",
    art: "cat",
    tags: ["hund", "sicherheit", "herbst"],
  },
]

export const heroProduct = products[0]

function localToShopify(p: LocalProduct): ShopifyProduct {
  return {
    id: `gid://shopify/Product/${p.id}`,
    handle: p.handle,
    title: p.name,
    description: p.description,
    descriptionHtml: p.descriptionHtml,
    tags: p.tags,
    priceRange: {
      minVariantPrice: { amount: p.price.toString(), currencyCode: "EUR" },
      maxVariantPrice: { amount: p.price.toString(), currencyCode: "EUR" },
    },
    compareAtPriceRange: p.compareAt
      ? { minVariantPrice: { amount: p.compareAt.toString(), currencyCode: "EUR" } }
      : undefined,
    images: [],
    variants: [
      {
        id: `gid://shopify/ProductVariant/${p.id}`,
        title: "Standard",
        availableForSale: true,
        price: { amount: p.price.toString(), currencyCode: "EUR" },
        compareAtPrice: p.compareAt
          ? { amount: p.compareAt.toString(), currencyCode: "EUR" }
          : null,
        selectedOptions: [{ name: "Größe", value: "Standard" }],
      },
    ],
    featuredImage: null,
  }
}

export const mockProducts: ShopifyProduct[] = products.map(localToShopify)
