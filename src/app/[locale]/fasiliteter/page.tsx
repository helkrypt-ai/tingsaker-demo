import { useTranslations, useLocale } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import {
  ShowerHead, Waves, Wifi, Baby, UtensilsCrossed, Shirt,
  Fish, Sailboat, TreePine, Dumbbell, Car, Leaf
} from "lucide-react";

const sections = [
  {
    title: { no: "Sanitær og bad", en: "Sanitation and bathrooms" },
    items: [
      { icon: ShowerHead, label: { no: "Varme dusjer", en: "Hot showers" }, desc: { no: "Ny servicebygning (2024)", en: "New service building (2024)" } },
      { icon: Baby, label: { no: "Familietoalett", en: "Family toilet" }, desc: { no: "Med stellerom for småbarn", en: "With baby changing facilities" } },
      { icon: Shirt, label: { no: "Vaskeri", en: "Laundry" }, desc: { no: "Vaskemaskin + tørketrommel (60 NOK/vask)", en: "Washing machine + dryer (NOK 60/wash)" } },
      { icon: Leaf, label: { no: "Miljøsertifisert", en: "Eco-certified" }, desc: { no: "GreenKey siden 2018", en: "GreenKey since 2018" } },
    ],
  },
  {
    title: { no: "Mat og drikke", en: "Food and drink" },
    items: [
      { icon: UtensilsCrossed, label: { no: "Kiosk", en: "Kiosk" }, desc: { no: "Åpen i sesongen – is, snacks, grillmat", en: "Open in season – ice cream, snacks, BBQ food" } },
      { icon: UtensilsCrossed, label: { no: "Matservering", en: "Food service" }, desc: { no: "Varme retter og kaffe i resepsjonen", en: "Hot meals and coffee in reception" } },
    ],
  },
  {
    title: { no: "Strand og vann", en: "Beach and water" },
    items: [
      { icon: Waves, label: { no: "Sandstrand", en: "Sandy beach" }, desc: { no: "Trygt badeområde for hele familien", en: "Safe swimming area for the whole family" } },
      { icon: Waves, label: { no: "Svaberg", en: "Rocky swimming" }, desc: { no: "Flate svaberg for bading og soling", en: "Flat rocks for swimming and sunbathing" } },
      { icon: Fish, label: { no: "Fiskebrygge", en: "Fishing pier" }, desc: { no: "Gratis fiske fra land", en: "Free fishing from shore" } },
      { icon: Sailboat, label: { no: "Utleie av båt og kajak", en: "Boat and kayak rental" }, desc: { no: "Robåt, motorbåt, kajak, SUP (150–500 NOK/t)", en: "Rowing boat, motorboat, kayak, SUP (NOK 150–500/h)" } },
    ],
  },
  {
    title: { no: "Aktiviteter og lek", en: "Activities and play" },
    items: [
      { icon: Baby, label: { no: "Lekeplass", en: "Playground" }, desc: { no: "Trampoline, klatrestativ, sandkasse", en: "Trampoline, climbing frame, sandpit" } },
      { icon: Baby, label: { no: "Hoppeborg", en: "Bouncy castle" }, desc: { no: "Stor hoppeborg for barn", en: "Large bouncy castle for children" } },
      { icon: Dumbbell, label: { no: "Volleyball og badminton", en: "Volleyball and badminton" }, desc: { no: "Baner tilgjengelig for alle gjester", en: "Courts available for all guests" } },
      { icon: Baby, label: { no: "TV-rom", en: "TV room" }, desc: { no: "Felles oppholdsrom med TV", en: "Communal lounge with TV" } },
    ],
  },
  {
    title: { no: "Natur og tur", en: "Nature and hiking" },
    items: [
      { icon: TreePine, label: { no: "Flørenesskogen", en: "Flørenesskogen forest" }, desc: { no: "3+ merkede turstier i naturreservat", en: "3+ marked trails in nature reserve" } },
      { icon: TreePine, label: { no: "Sykkelruter", en: "Cycling routes" }, desc: { no: "3+ ruter i nærområdet", en: "3+ routes in the area" } },
    ],
  },
  {
    title: { no: "Parkering og tilgjengelighet", en: "Parking and accessibility" },
    items: [
      { icon: Car, label: { no: "Gratis parkering", en: "Free parking" }, desc: { no: "1 plass per hytte inkludert", en: "1 space per cabin included" } },
      { icon: Wifi, label: { no: "Gratis WiFi", en: "Free WiFi" }, desc: { no: "I hele området", en: "Throughout the area" } },
    ],
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: locale === "no" ? "Fasiliteter | Tingsaker Familiecamping" : "Facilities | Tingsaker Family Camping",
  };
}

export default function FasiliteterPage() {
  const t = useTranslations("facilities");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://static.wixstatic.com/media/92b63b_cde470bcbee3491ab0eae291dd3738dc~mv2.jpg"
      />

      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section) => (
            <div key={section.title.no} className="mb-12 last:mb-0">
              <h2 className="font-heading text-2xl font-bold text-[var(--color-forest)] mb-6 pb-2 border-b border-[var(--color-border)]">
                {locale === "no" ? section.title.no : section.title.en}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label.no} className="flex items-start gap-4 p-4 bg-[var(--color-sand)] rounded-xl">
                      <div className="w-10 h-10 bg-[var(--color-teal)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[var(--color-teal)]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm text-[var(--color-forest)]">
                          {locale === "no" ? item.label.no : item.label.en}
                        </h3>
                        <p className="text-xs text-gray-600 mt-0.5">
                          {locale === "no" ? item.desc.no : item.desc.en}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
