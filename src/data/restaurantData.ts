export type MenuCategoryId =
  | 'suppen'
  | 'kleiner-hunger'
  | 'fisch'
  | 'schnitzel'
  | 'fleisch-steak'
  | 'gefluegel-pasta'
  | 'kinderkarte'
  | 'nachtisch';

export type DietaryTag = 'fisch' | 'vegetarisch' | 'vegan' | 'haus-spezialitaet';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategoryId;
  tags?: DietaryTag[];
  highlight?: boolean;
  photo?: string;
}

export const CATEGORY_DEFAULT_PHOTO: Record<MenuCategoryId, { src: string; caption: string }> = {
  fisch: {
    src: './images/dish-fischpfanne.jpg',
    caption: 'Fischpfanne „Schmuggler“ — drei gebratene Fischfilets mit Bratkartoffeln',
  },
  schnitzel: {
    src: './images/dish-hafenschnitzel.jpg',
    caption: 'Siedlungs- & Hafenschnitzel mit Speck, Zwiebeln und Champignons',
  },
  'fleisch-steak': {
    src: './images/dish-rumpsteak.jpg',
    caption: 'Rumpsteak ca. 220 g — auf den Punkt gebraten mit Bratkartoffeln',
  },
  'kleiner-hunger': {
    src: './images/dish-matjestatar.jpg',
    caption: 'Frischer Matjes — klassisch norddeutsch serviert',
  },
  suppen: {
    src: './images/interior-napkin-detail.jpg',
    caption: 'Wärmende Insel-Suppen zum Auftakt',
  },
  'gefluegel-pasta': {
    src: './images/interior-warm-tables.jpg',
    caption: 'Von Land und Meer — frisch aus der Kombüse',
  },
  kinderkarte: {
    src: './images/interior-long-table.jpg',
    caption: 'Familienfreundlich seit Generationen',
  },
  nachtisch: {
    src: './images/interior-rose-table.jpg',
    caption: 'Etwas Süßes zum Ausklang des Abends',
  },
};

export const DISH_PHOTO_MAP: Record<string, { src: string; caption: string }> = {
  'fischpfanne-schmuggler': {
    src: './images/dish-fischpfanne.jpg',
    caption: 'Fischpfanne „Schmuggler“ mit Kräuterbutter und Bratkartoffeln',
  },
  'kutterscholle-finkenwerder': {
    src: './images/dish-scholle.jpg',
    caption: 'Frische Nordsee-Kutterscholle, goldbraun gebraten',
  },
  'kutterscholle-muellerin': {
    src: './images/dish-scholle.jpg',
    caption: 'Große Kutterscholle „Müllerin Art“ mit zerlassener Butter',
  },
  'schollenfilet-jan-rass': {
    src: './images/dish-scholle.jpg',
    caption: 'Schollenfilet „Jan Rass“ in feiner Eihülle',
  },
  'matjes-seemann': {
    src: './images/dish-matjestatar.jpg',
    caption: 'Nordische Matjes-Spezialitäten aus der Kombüse',
  },
  'matjestopf': {
    src: './images/dish-matjestatar.jpg',
    caption: 'Matjestopf „Großmütterchen“ mit Äpfeln und Zwiebeln',
  },
  'siedlungs-schnitzel': {
    src: './images/dish-hafenschnitzel.jpg',
    caption: 'Siedlungs-Schnitzel mit Speck, Zwiebeln und Champignons',
  },
  'norderneyer-schnitzel': {
    src: './images/dish-hafenschnitzel.jpg',
    caption: 'Norderneyer Schnitzel aus der Pfanne',
  },
  'puszta-schnitzel': {
    src: './images/dish-schnitzel.jpg',
    caption: 'Puszta-Schnitzel mit würziger Paprikasauce und Pommes frites',
  },
  'schnitzel-jaeger': {
    src: './images/dish-schnitzel.jpg',
    caption: 'Schnitzel „Jäger Art“ vom Schweinerücken',
  },
  'schnitzel-wiener': {
    src: './images/dish-schnitzel.jpg',
    caption: 'Klassisches Schnitzel „Wiener Art“',
  },
  'rumpsteak-schmuggler': {
    src: './images/dish-rumpsteak.jpg',
    caption: 'Rumpsteak „Schmuggler“ (ca. 220 g) mit Bratkartoffeln',
  },
  'rumpsteak-klassisch': {
    src: './images/dish-rumpsteak.jpg',
    caption: 'Rumpsteak mit Kräuterbutter und Bratkartoffeln',
  },
  'rumpsteak-mexiko': {
    src: './images/dish-rumpsteak.jpg',
    caption: 'Rumpsteak „Mexiko“ mit Pfeffersauce',
  },
  'norderneyer-grillteller': {
    src: './images/dish-rumpsteak.jpg',
    caption: 'Norderneyer Grillteller auf Bratkartoffeln',
  },
};

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  nauticalCode: string;
}

export interface SignatureDish {
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  menuCategory: MenuCategoryId;
}

export interface CrewMember {
  name: string;
  nauticalRank: string;
  image: string;
}

export interface GuestReview {
  title: string;
  quote: string;
  author: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'ambiente' | 'kombuese' | 'details';
  span?: 'wide' | 'tall' | 'normal';
}

export const RESTAURANT = {
  name: 'Schmuggler',
  fullName: 'Restaurant „Schmuggler“',
  owner: 'Michael Kleimann',
  foundedYear: 1973,
  yearsActive: 53,
  tagline: 'Maritimes Insel-Restaurant',
  district: 'Nordhelmsiedlung · Norderney',
  street: 'Birkenweg 24',
  postalCity: '26548 Norderney',
  coordinates: '53° 42′ 33″ N · 7° 10′ 11″ E',
  phoneDisplay: '04932 / 3568',
  phoneHref: 'tel:+4949323568',
  faxDisplay: '04932 / 83521',
  email: 'anfrage@oldsmuggler-norderney.de',
  vatId: '62-122-00851',
  voucherShopUrl: 'https://schmuggler-norderney.de/produkt/schmuggler-gutschein/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Restaurant+Schmuggler+Birkenweg+24+26548+Norderney',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22466.660641696824!2d7.1696789030001975!3d53.70905536044381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b60ff2141d50e9%3A0xae7b65597a5d02a7!2sSchmuggler%20Inh.%20Michael%20Kleimann!5e0!3m2!1sde!2sde!4v1586336757278!5m2!1sde!2sde',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'suppen',
    label: 'Suppen',
    subtitle: 'Wärmende Insel-Klassiker zum Auftakt',
    nauticalCode: '01',
  },
  {
    id: 'kleiner-hunger',
    label: 'Kleiner Hunger & Salate',
    subtitle: 'Matjes, frische Salate, vegetarische & vegane Gerichte',
    nauticalCode: '02',
  },
  {
    id: 'fisch',
    label: 'Aus der Nordsee',
    subtitle: 'Frische Kutterscholle, Fischpfanne, Pannfisch & Matjes',
    nauticalCode: '03',
  },
  {
    id: 'schnitzel',
    label: 'Schnitzel',
    subtitle: 'Zarte Schnitzel vom Schweinerücken — klassisch bis nordisch',
    nauticalCode: '04',
  },
  {
    id: 'fleisch-steak',
    label: 'Steaks & Fleisch',
    subtitle: 'Rumpsteak (ca. 220 g), Schweinemedaillons & Grillteller',
    nauticalCode: '05',
  },
  {
    id: 'gefluegel-pasta',
    label: 'Geflügel & Pasta',
    subtitle: 'Aromatische Kombinationen von Land und Meer',
    nauticalCode: '06',
  },
  {
    id: 'kinderkarte',
    label: 'Kinderkarte',
    subtitle: 'Für junge Seeräuber und kleine Matrosen',
    nauticalCode: '07',
  },
  {
    id: 'nachtisch',
    label: 'Nachtisch',
    subtitle: 'Etwas Süßes zum Abschluss',
    nauticalCode: '08',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Suppen
  {
    id: 'krabbensuppe',
    name: 'Krabbensuppe „Greetsieler Art“',
    description: 'Cremige Nordsee-Suppe mit feinen Nordseekrabben.',
    category: 'suppen',
    tags: ['fisch', 'haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'fischsuppe',
    name: 'Norderneyer Fischsuppe',
    description: 'Pikant gewürzt und mit einem Hauch Pernod verfeinert.',
    category: 'suppen',
    tags: ['fisch'],
  },
  {
    id: 'gulaschsuppe',
    name: 'Gulaschsuppe',
    description: 'Herzhaft gekocht, serviert mit knusprigem Baguette.',
    category: 'suppen',
  },
  {
    id: 'zwiebelsuppe',
    name: 'Französische Zwiebelsuppe',
    description: 'Mit goldbraunen Croutons und herzhaftem Käse überbacken.',
    category: 'suppen',
    tags: ['vegetarisch'],
  },

  // Für den kleinen Hunger
  {
    id: 'matjes-seemann',
    name: '2 Matjesfilets „Seemanns Art“',
    description: 'Zarte Matjesfilets mit frischen Zwiebelringen und knusprigen Bratkartoffeln.',
    category: 'kleiner-hunger',
    tags: ['fisch'],
  },
  {
    id: 'duenengruss',
    name: '„Dünengruß“',
    description:
      'Kleines Schweinerückensteak mit Champignons, geschmorten Zwiebeln, Sauce Béarnaise, Salatgarnitur und Baguette.',
    category: 'kleiner-hunger',
    tags: ['haus-spezialitaet'],
  },
  {
    id: 'salat-maison',
    name: 'Salat „Maison“',
    description:
      'Gemischter Salat mit gebratenen Hähnchenbruststreifen und Vinaigrette — auf Wunsch auch vegan mit Falafel.',
    category: 'kleiner-hunger',
    tags: ['vegan'],
  },
  {
    id: 'salat-schmuggler',
    name: 'Salat „Schmuggler“',
    description:
      'Frische Salate der Saison mit Nordseekrabben, Thunfisch, Zwiebeln und feiner Vinaigrette.',
    category: 'kleiner-hunger',
    tags: ['fisch', 'haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'backkartoffeln',
    name: 'Backkartoffeln',
    description: 'Ofenwarme Backkartoffeln mit frischem Kräuterquark und Salatgarnitur.',
    category: 'kleiner-hunger',
    tags: ['vegetarisch'],
  },
  {
    id: 'sellerieschnitzel',
    name: 'Sellerieschnitzel „Bretonische Art“',
    description: 'Knusprig paniert, mit Käse gefüllt, dazu Sauce Béarnaise und Salatgarnitur.',
    category: 'kleiner-hunger',
    tags: ['vegetarisch'],
  },
  {
    id: 'linsen-curry',
    name: 'Rotes Linsen-Curry',
    description: 'Aromatisch gewürztes rotes Linsen-Curry, serviert mit lockerem Reis.',
    category: 'kleiner-hunger',
    tags: ['vegan', 'vegetarisch'],
  },

  // Fisch
  {
    id: 'fischpfanne-schmuggler',
    name: 'Fischpfanne „Schmuggler“',
    description:
      'Drei gebratene Fischfilets mit aromatischer Kräuterbutter, goldbraunen Bratkartoffeln und frischem Salat.',
    category: 'fisch',
    tags: ['fisch', 'haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'kutterscholle-finkenwerder',
    name: 'Kutterscholle „Finkenwerder Art“',
    description:
      'Frische Nordsee-Kutterscholle mit knusprig gebratenem Speck und Zwiebeln, dazu Bratkartoffeln und Salat.',
    category: 'fisch',
    tags: ['fisch', 'haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'kutterscholle-muellerin',
    name: 'Große Kutterscholle „Müllerin Art“',
    description: 'Goldbraun gebraten, serviert mit Salzkartoffeln, zerlassener Butter und Salat.',
    category: 'fisch',
    tags: ['fisch'],
  },
  {
    id: 'schollenfilet-jan-rass',
    name: 'Schollenfilet „Jan Rass“',
    description: 'In feiner Eihülle gebraten, dazu Kardinalsauce, Salzkartoffeln und Salat.',
    category: 'fisch',
    tags: ['fisch', 'haus-spezialitaet'],
  },
  {
    id: 'pannfisch',
    name: 'Pannfisch',
    description:
      'Zartes Seelachsfilet direkt in der Pfanne serviert, mit hausgemachter Senfsauce, Bratkartoffeln und Salat.',
    category: 'fisch',
    tags: ['fisch'],
  },
  {
    id: 'matjestopf',
    name: 'Matjestopf „Großmütterchen“',
    description:
      'In milder Sahnesauce mit Äpfeln, Zwiebeln und Ananasstückchen, dazu Salzkartoffeln und Salat.',
    category: 'fisch',
    tags: ['fisch'],
  },
  {
    id: 'seelachs-leuchtturm',
    name: 'Seelachs „Leuchtturm“',
    description: 'Mit frischen Champignons in feiner Weißweinsauce, dazu Salzkartoffeln und Salat.',
    category: 'fisch',
    tags: ['fisch'],
  },
  {
    id: 'goldbarschfilet',
    name: 'Goldbarschfilet „Müllerin Art“',
    description: 'Zart gebratenes Goldbarschfilet mit Salzkartoffeln und frischem Salat.',
    category: 'fisch',
    tags: ['fisch'],
  },

  // Schnitzel vom Schweinerücken
  {
    id: 'siedlungs-schnitzel',
    name: 'Siedlungs-Schnitzel',
    description:
      'Unser Klassiker aus der Nordhelmsiedlung mit Speck, Zwiebeln und Champignons, dazu Bratkartoffeln und Salat.',
    category: 'schnitzel',
    tags: ['haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'norderneyer-schnitzel',
    name: 'Norderneyer Schnitzel',
    description: 'Knuspriges Schnitzel mit Spiegelei, Bratkartoffeln und feinem Gemüse.',
    category: 'schnitzel',
    tags: ['haus-spezialitaet'],
  },
  {
    id: 'schnitzel-wiener',
    name: 'Schnitzel „Wiener Art“',
    description: 'Zartes Schnitzel vom Schweinerücken mit Pommes frites und gemischtem Salat.',
    category: 'schnitzel',
  },
  {
    id: 'schnitzel-jaeger',
    name: 'Schnitzel „Jäger Art“',
    description: 'Mit herzhafter Champignonsauce, Pommes frites und gemischtem Salat.',
    category: 'schnitzel',
  },
  {
    id: 'puszta-schnitzel',
    name: 'Puszta-Schnitzel',
    description: 'Mit würziger Paprikasauce, Pommes frites und gemischtem Salat.',
    category: 'schnitzel',
  },
  {
    id: 'cordon-bleu',
    name: 'Cordon Bleu',
    description:
      'Gefüllt mit Kochschinken und Käse, serviert mit Kroketten, Gemüse und Sauce Hollandaise.',
    category: 'schnitzel',
  },

  // Fleisch & Rumpsteak
  {
    id: 'rumpsteak-schmuggler',
    name: 'Rumpsteak „Schmuggler“ (ca. 220 g)',
    description:
      'Saftig gebratenes Rumpsteak mit Speckwürfeln, Zwiebeln und Champignons, Bratkartoffeln und gemischtem Salat.',
    category: 'fleisch-steak',
    tags: ['haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'rumpsteak-klassisch',
    name: 'Rumpsteak (ca. 220 g)',
    description: 'Perfekt auf den Punkt gebraten mit Kräuterbutter, Bratkartoffeln und gemischtem Salat.',
    category: 'fleisch-steak',
  },
  {
    id: 'rumpsteak-mexiko',
    name: 'Rumpsteak „Mexiko“ (ca. 220 g)',
    description: 'Mit pikanter Pfeffersauce, dazu goldbraune Kroketten und gemischter Salat.',
    category: 'fleisch-steak',
  },
  {
    id: 'norderneyer-grillteller',
    name: '„Norderneyer Grillteller“',
    description:
      'Drei kleine verschiedene Steaks auf Bratkartoffeln mit frischen Champignons, Sauce Hollandaise und Gemüse.',
    category: 'fleisch-steak',
    tags: ['haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'schweinemedaillons-jacqueline',
    name: 'Schweinemedaillons „Jacqueline“',
    description: 'Mit Pfirsich und Mandelhollandaise überbacken, dazu Pommes frites und Salat.',
    category: 'fleisch-steak',
  },
  {
    id: 'schweinesteak-bauern',
    name: 'Schweinesteak „Bauern Art“',
    description: 'Mit Speck, Zwiebeln und Champignons, dazu Bratkartoffeln und Salat.',
    category: 'fleisch-steak',
  },

  // Geflügel & Pasta
  {
    id: 'land-und-meer',
    name: '„Land und Meer“',
    description:
      'Kurze Makkaroni mit Streifen vom Rumpsteak und Gambas in pikanter Hummerkrabbensauce mit Knoblauch, mit Käse überbacken, dazu Salat.',
    category: 'gefluegel-pasta',
    tags: ['fisch', 'haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'haehnchen-klassisch',
    name: 'Hähnchenbrustfilet',
    description: 'Zart gebraten mit Kräuterbutter, Pommes frites und frischem Salat.',
    category: 'gefluegel-pasta',
  },
  {
    id: 'haehnchen-calypso',
    name: 'Hähnchenbrustfilet „Calypso“',
    description: 'Mit fruchtiger Curryfrüchtesauce und Kroketten, dazu ein frischer Salat.',
    category: 'gefluegel-pasta',
  },

  // Kinderkarte
  {
    id: 'schmugglersohn',
    name: 'Schmugglersohn',
    description: '4 Minibratwürste mit Pommes frites.',
    category: 'kinderkarte',
  },
  {
    id: 'inselgaukler',
    name: 'Inselgaukler',
    description: 'Knusprige Chicken-Crossies mit Pommes frites und Buttererbsen.',
    category: 'kinderkarte',
  },
  {
    id: 'pirat-triefendes-auge',
    name: 'Pirat Triefendes Auge',
    description: 'Goldbraune Fischstäbchen mit Pommes frites und Salatgarnitur.',
    category: 'kinderkarte',
    tags: ['fisch'],
  },
  {
    id: 'moorhexe',
    name: 'Moorhexe',
    description: 'Kleines Schweineschnitzel mit Pommes frites.',
    category: 'kinderkarte',
  },
  {
    id: 'mikomak',
    name: 'Mikomak',
    description: 'Penne mit fruchtiger Tomatensauce.',
    category: 'kinderkarte',
    tags: ['vegetarisch'],
  },
  {
    id: 'kaeptn-hakenhand',
    name: 'Käpt’n Hakenhand',
    description: 'Mildes Goldbarschfilet mit Salzkartoffeln und Salatgarnitur.',
    category: 'kinderkarte',
    tags: ['fisch'],
  },
  {
    id: 'pinocchio-eis',
    name: 'Pinocchio & Kugel Eis',
    description:
      '2 Kugeln Eis mit Schokoladensauce und Schokolinsen — oder einzeln als Kugel Erdbeer, Schokolade oder Vanille.',
    category: 'kinderkarte',
    tags: ['vegetarisch'],
  },

  // Nachtisch
  {
    id: 'schokoladenkuechlein',
    name: 'Warmes Schokoladenküchlein',
    description: 'Mit cremigem Vanilleeis und nordischer Sanddornsauce.',
    category: 'nachtisch',
    tags: ['vegetarisch', 'haus-spezialitaet'],
    highlight: true,
  },
  {
    id: 'rote-gruetze',
    name: 'Rote Grütze',
    description: 'Norddeutscher Klassiker, wahlweise mit Vanilleeis oder frischer Sahne.',
    category: 'nachtisch',
    tags: ['vegetarisch'],
  },
  {
    id: 'apfelstrudel',
    name: 'Warmer Apfelstrudel',
    description: 'Ofenwarm serviert mit Vanilleeis und geschlagener Sahne.',
    category: 'nachtisch',
    tags: ['vegetarisch'],
  },
  {
    id: 'coupe-daenemark',
    name: 'Coupe Dänemark',
    description: 'Vanilleeis mit warmer Schokoladensauce und Sahne.',
    category: 'nachtisch',
    tags: ['vegetarisch'],
  },
  {
    id: 'gemischtes-eis',
    name: 'Gemischtes Eis mit Sahne',
    description: 'Drei Kugeln Eis nach Wahl mit frischer Sahne.',
    category: 'nachtisch',
    tags: ['vegetarisch'],
  },
];

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'sig-fischpfanne',
    title: 'Fischpfanne „Schmuggler“',
    kicker: 'Hausspezialität aus der Pfanne',
    description:
      'Drei frisch gebratene Fischfilets mit Kräuterbutter, goldbraunen Bratkartoffeln und knackigem Salat — unser herzhaftes Festmahl aus der Nordsee.',
    image: './images/dish-fischpfanne.jpg',
    menuCategory: 'fisch',
  },
  {
    id: 'sig-scholle',
    title: 'Kutterscholle',
    kicker: 'Friesischer Klassiker',
    description:
      'Ob „Finkenwerder Art“ mit Speck und Zwiebeln oder klassisch „Müllerin Art“ mit zerlassener Butter — fangfrisch und goldbraun gebraten.',
    image: './images/dish-scholle.jpg',
    menuCategory: 'fisch',
  },
  {
    id: 'sig-matjestatar',
    title: 'Matjestatar',
    kicker: 'Nordische Delikatesse',
    description:
      'Fein gehackter Matjes mit Zwiebeln, Gewürzgurken, Äpfeln, Kapern und sahniger Senf-Kräuter-Sauce — perfekt auf kräftigem Schwarzbrot.',
    image: './images/dish-matjestatar.jpg',
    menuCategory: 'kleiner-hunger',
  },
  {
    id: 'sig-rumpsteak',
    title: 'Steakvariationen',
    kicker: 'Ca. 220 g · Auf den Punkt',
    description:
      'Erstklassiges Rumpsteak, kräftig im Geschmack — wahlweise mit Kräuterbutter, Pfeffersauce oder „Schmuggler Art“ mit Speck, Zwiebeln & Champignons.',
    image: './images/dish-rumpsteak.jpg',
    menuCategory: 'fleisch-steak',
  },
  {
    id: 'sig-hafenschnitzel',
    title: 'Siedlungs- & Hafenschnitzel',
    kicker: 'Deftig & knusprig',
    description:
      'Zartes Schnitzel in goldener Panade, verfeinert mit Speck, Zwiebeln und Champignons — serviert mit Bratkartoffeln und frischem Salat.',
    image: './images/dish-hafenschnitzel.jpg',
    menuCategory: 'schnitzel',
  },
  {
    id: 'sig-schnitzel',
    title: 'Schnitzelvariationen',
    kicker: 'Gutbürgerliche Küche',
    description:
      'Vom klassischen Schnitzel „Wiener Art“ über „Jäger Art“ und Puszta-Schnitzel bis hin zum Norderneyer Schnitzel mit Spiegelei.',
    image: './images/dish-schnitzel.jpg',
    menuCategory: 'schnitzel',
  },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    name: 'Michael Kleimann',
    nauticalRank: 'Kapitän',
    image: './images/crew-michael.jpg',
  },
  {
    name: 'Rene Welzin',
    nauticalRank: 'Erster Offizier',
    image: './images/crew-rene.jpg',
  },
  {
    name: 'Nadine Krebs',
    nauticalRank: 'Bootsmann',
    image: './images/crew-nadine.jpg',
  },
  {
    name: 'Siggi Kitzelmann',
    nauticalRank: 'Der Kiel',
    image: './images/crew-siggi.jpg',
  },
  {
    name: 'Zaher Aman',
    nauticalRank: 'Smutje',
    image: './images/crew-zaher.jpg',
  },
  {
    name: 'Leonie Welzin',
    nauticalRank: 'Stewardess',
    image: './images/crew-leonie.jpg',
  },
  {
    name: 'Sandra Franz',
    nauticalRank: 'Stewardess',
    image: './images/crew-sandra.jpg',
  },
  {
    name: 'Ela Rass',
    nauticalRank: 'Matrosin',
    image: './images/crew-ela.jpg',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    title: '„Essen wie bei Muttern“',
    quote:
      'Sehr freundliches Personal. Essen war sehr lecker. Wir hatten Steak und Fisch.',
    author: 'Petra Rost',
    rating: 5,
  },
  {
    title: '„Klasse Service und leckeres Essen“',
    quote:
      'Alles super, sehr lecker und super Atmosphäre. Kommen gerne nächstes Mal wieder.',
    author: 'Katja Leder',
    rating: 5,
  },
  {
    title: '„Dass es so etwas noch gibt“',
    quote:
      'Wir haben unser Essen abgeholt. Alle Gerichte — Pasta, Fischteller und Hähnchen — waren sehr lecker. Wir kommen gerne wieder!',
    author: 'Peter Müller',
    rating: 5,
  },
  {
    title: '„Einfach Klasse“',
    quote:
      'Wunderbare Inselkneipe mit großartigen Getränken und Essen. Maritimes Flair, gemütlich, immer wieder gerne!',
    author: 'Esme Weatherwax',
    rating: 5,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    src: './images/interior-hall.jpg',
    alt: 'Gemütlicher Gastraum im Restaurant Schmuggler mit Holzvertäfelung und maritimen Gemälden',
    caption: 'Traditioneller Gastraum mit dunklem Holz und Seefahrt-Gemälden',
    category: 'ambiente',
    span: 'wide',
  },
  {
    id: 'g-2',
    src: './images/interior-bell.jpg',
    alt: 'Polierte Messing-Schiffsglocke am Fenster im Restaurant Schmuggler',
    caption: 'Messing-Schiffsglocke am Fensterplatz',
    category: 'details',
  },
  {
    id: 'g-3',
    src: './images/terrace.jpg',
    alt: 'Überdachte Außenterrasse des Restaurants Schmuggler im Grünen',
    caption: 'Geschützte Außenterrasse in der Nordhelmsiedlung',
    category: 'ambiente',
  },
  {
    id: 'g-4',
    src: './images/dish-fischpfanne.jpg',
    alt: 'Fischpfanne Schmuggler mit drei gebratenen Fischfilets und Bratkartoffeln',
    caption: 'Fischpfanne „Schmuggler“ mit Bratkartoffeln',
    category: 'kombuese',
  },
  {
    id: 'g-5',
    src: './images/interior-warm-tables.jpg',
    alt: 'Warm beleuchtete Holztische im maritimen Gastraum',
    caption: 'Warmes Abendlicht unter alten Schiffslampen',
    category: 'ambiente',
  },
  {
    id: 'g-6',
    src: './images/interior-lamp-mural.jpg',
    alt: 'Nautische Deckenlampe und Seemanns-Wandbild im Schmuggler',
    caption: 'Original-Seefahrtsdekoration seit 1973',
    category: 'details',
  },
  {
    id: 'g-7',
    src: './images/dish-scholle.jpg',
    alt: 'Goldbraun gebratene Nordsee-Kutterscholle mit Zitrone',
    caption: 'Frische Kutterscholle aus der Kombüse',
    category: 'kombuese',
  },
  {
    id: 'g-8',
    src: './images/interior-long-table.jpg',
    alt: 'Große Holztafel für Familien und Gruppen im Schmuggler Norderney',
    caption: 'Platz für die ganze Familie und gute Freunde',
    category: 'ambiente',
    span: 'wide',
  },
  {
    id: 'g-9',
    src: './images/interior-seagull-window.jpg',
    alt: 'Maritime Fensterdekoration mit Holzmöwe und Treibholz',
    caption: 'Liebevolle Insel-Details am Fenster',
    category: 'details',
  },
  {
    id: 'g-10',
    src: './images/dish-rumpsteak.jpg',
    alt: 'Gegrilltes Rumpsteak mit Bratkartoffeln und Salat',
    caption: 'Rumpsteak auf den Punkt gebraten',
    category: 'kombuese',
  },
  {
    id: 'g-11',
    src: './images/interior-booth.jpg',
    alt: 'Gemütliche Sitzecke mit gepolsterten Bänken',
    caption: 'Urige Nischen zum Verweilen',
    category: 'ambiente',
  },
  {
    id: 'g-12',
    src: './images/interior-napkin-detail.jpg',
    alt: 'Liebevoll eingedeckter Tisch im Restaurant Schmuggler',
    caption: 'Maritim gedeckte Tische',
    category: 'details',
  },
];

export const PARTNERS = [
  {
    name: 'Norderneyer Brauhaus',
    url: 'https://www.norderneyer-brauhaus.de/',
    logo: './images/partner-brauhaus.png',
    caption: 'Insel-Braukunst',
  },
  {
    name: 'ney.land',
    url: 'https://www.ney.land',
    logo: './images/partner-neyland.png',
    caption: 'Norderney erleben',
  },
  {
    name: 'Dönerey Norderney',
    url: 'https://www.doenerey.de',
    logo: './images/partner-doenerey.png',
    caption: 'Insel-Partner',
  },
];

export interface KitchenStatus {
  isOpen: boolean;
  badgeText: string;
  detailText: string;
}

/**
 * Evaluates current kitchen status in Europe/Berlin local time,
 * respecting the official seasonal calendar published on schmuggler-norderney.de.
 */
export function getKitchenStatus(now: Date = new Date()): KitchenStatus {
  const parts = new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const year = Number(get('year'));
  const month = Number(get('month'));
  const day = Number(get('day'));
  const hour = Number(get('hour'));
  const minute = Number(get('minute'));
  const weekday = get('weekday').replace('.', ''); // Mo, Di, Mi, Do, Fr, Sa, So
  const mins = hour * 60 + minute;

  // Christmas closure: Dec 24 & Dec 25
  if (month === 12 && (day === 24 || day === 25)) {
    return {
      isOpen: false,
      badgeText: 'Feiertagsruhe',
      detailText: 'Heiligabend & 1. Weihnachtstag geschlossen · Ab 26. Dez durchgehend geöffnet',
    };
  }

  // Winter break: Jan 10 – Feb 10
  if ((month === 1 && day >= 10) || (month === 2 && day <= 10)) {
    return {
      isOpen: false,
      badgeText: 'Betriebsruhe',
      detailText: 'Vom 10. Januar bis 10. Februar machen wir Betriebsruhe',
    };
  }

  // Holiday continuous opening: Dec 26 – Jan 6
  const isHolidayContinuous = (month === 12 && day >= 26) || (month === 1 && day <= 6);

  // Winter schedule until Dec 23, 2026: Tue & Wed closed
  const isWinterUntilDec23 = year === 2026 && (month < 12 || (month === 12 && day <= 23));

  const isClosedDay = isHolidayContinuous
    ? false
    : isWinterUntilDec23
      ? weekday === 'Di' || weekday === 'Mi'
      : weekday === 'Mi';

  if (isClosedDay) {
    return {
      isOpen: false,
      badgeText: 'Heute Ruhetag',
      detailText: isWinterUntilDec23
        ? 'Dienstag & Mittwoch Ruhetag · Küche Do–Mo 11:30–13:30 & 17:00–21:00 Uhr'
        : 'Mittwochs Ruhetag · Küche Do–Di 11:30–13:30 & 17:00–21:00 Uhr',
    };
  }

  const lunchOpen = mins >= 11 * 60 + 30 && mins < 13 * 60 + 30;
  const dinnerOpen = mins >= 17 * 60 && mins < 21 * 60;

  if (lunchOpen) {
    return {
      isOpen: true,
      badgeText: 'Kombüse geöffnet',
      detailText: 'Mittagsküche bis 13:30 Uhr · Abendküche ab 17:00 Uhr',
    };
  }
  if (dinnerOpen) {
    return {
      isOpen: true,
      badgeText: 'Kombüse geöffnet',
      detailText: 'Warme Küche heute bis 21:00 Uhr',
    };
  }
  if (mins < 11 * 60 + 30) {
    return {
      isOpen: false,
      badgeText: 'Öffnet 11:30 Uhr',
      detailText: 'Küche heute 11:30–13:30 Uhr & 17:00–21:00 Uhr',
    };
  }
  if (mins < 17 * 60) {
    return {
      isOpen: false,
      badgeText: 'Abendküche ab 17:00',
      detailText: 'Heute Abend wieder von 17:00 bis 21:00 Uhr geöffnet',
    };
  }
  return {
    isOpen: false,
    badgeText: 'Küche geschlossen',
    detailText: 'Küche täglich 11:30–13:30 & 17:00–21:00 Uhr (Ruhetage beachten)',
  };
}
