// Texty rozhraní v češtině a angličtině. Popisky míst jsou v data/mista.json.

const TEXTY = {
  cs: {
    preskocit: "Přeskočit na seznam míst",
    oAplikaci: "O aplikaci",
    mapa: "Mapa zajímavých míst",
    mojePoloha: "Ukázat moji polohu",
    polohaNejde: "Polohu se nepodařilo zjistit.",
    polohaDaleko: "Jste mimo Rakovnicko, vzdálenosti počítám od informačního centra.",
    zvetsitPanel: "Zvětšit panel",
    zmensitPanel: "Zmenšit panel",
    rakovnik: "Rakovník",
    mista: "Místa",
    okruhy: "Okruhy",
    prohlednoutMista: "Prohlédnout místa",
    vybratOkruh: "Vybrat okruh",
    castiPruvodce: "Části průvodce",
    vRakovniku: "V Rakovníku",
    naRakovnicku: "Na Rakovnicku",
    oblast: "Oblast",
    kategorie: "Kategorie",
    vse: "Vše",
    zpet: "Zpět",
    zavrit: "Zavřít",
    pesky: "Pěšky",
    naKole: "Na kole",
    zpusob: "Způsob",
    delkaOkruhu: "Délka okruhu",
    okruhyUvod: "Okruh začíná a končí tam, kde právě jste. Vyberte si pěší nebo cyklistický okruh a zvolte jeho délku.",
    zjistujiPolohu: "Zjišťuji vaši polohu, okruh začne u vás. Pokud se telefon zeptá, polohu prosím povolte.",
    vasePoloha: "Vaše poloha",
    navratNaStart: "Návrat na start",
    zacitUMe: "Začít u mě",
    startNeznamy: "Polohu se nepodařilo zjistit, okruh proto začíná u informačního centra.",
    startZakazano: "Aplikace nemá přístup k poloze, okruh proto začíná u informačního centra. Polohu povolíte v nastavení prohlížeče.",
    startVypnuto: "Poloha je vypnutá, okruh proto začíná u informačního centra.",
    startBezSite: "Cestu od vaší polohy se nepodařilo načíst, okruh proto začíná u informačního centra.",
    startDaleko: (d, kolo, zkusitKolo) => `Do centra Rakovníka je to od vás asi ${d}, ${kolo ? "" : "pěší "}okruh proto začíná u informačního centra.${zkusitKolo ? " Na kole může začít přímo u vás." : ""}`,
    okruhDelsi: (d) => `Okruh je delší, nejbližší zastávka je ${d} od vás.`,
    kratky: "Krátký",
    stredni: "Střední",
    dlouhy: "Dlouhý",
    odInfocentra: "od infocentra",
    odVas: "od vás",
    peskyKratce: "pěšky",
    naKoleKratce: "na kole",
    poslechnout: "Poslechnout",
    poslechnoutCesky: "Poslechnout česky",
    pozastavit: "Pozastavit",
    posunNahravky: "Posun v nahrávce",
    polohaNahravky: (ted, celkem) => `${ted} z ${celkem}`,
    zvukJenCesky: "Zvukový průvodce je zatím jen v češtině.",
    maZvuk: "Má zvukového průvodce",
    navigovat: "Navigovat",
    naMape: "Ukázat na mapě",
    foto: "Foto",
    zdroje: "Zdroje",
    kdysi: "Kdysi",
    dnes: "Dnes",
    srovnani: "Posuvník kdysi a dnes",
    srovnaniHodnota: (k) => `Kdysi ${k} %, dnes ${100 - k} %`,
    historickySnimek: "Historický snímek",
    dnesniSnimek: "Dnešní snímek",
    srovnaniNapoveda: "Táhněte posuvníkem a porovnejte minulost se současností.",
    zastavek: (n) => `${n} ${n === 1 ? "zastávka" : n < 5 ? "zastávky" : "zastávek"}`,
    naCeste: "na cestě",
    sProhlidkami: "i s prohlídkami",
    jinaVarianta: "Jiná varianta",
    spustitPruvodce: "Spustit průvodce",
    ukoncit: "Ukončit",
    predchozi: "Předchozí",
    dalsi: "Další",
    zastavkaZ: (i, n) => `Zastávka ${i} z ${n}`,
    navratKInfocentru: "Návrat k infocentru",
    cil: "Cíl",
    hotovo: "Okruh je u konce. Děkujeme za návštěvu Rakovníka.",
    nicNenalezeno: "V téhle kategorii tu nic není.",
    okruhNejde: "Pro tuhle délku se okruh nepodařilo sestavit.",
    nacitam: "Načítám…",
    infocentrum: "Informační centrum",
    start: "Start",
    oAplikaciNadpis: "O aplikaci",
    oAplikaciText: "Poznej Rakovnicko je bezplatný průvodce po Rakovníku a okolí. Vytvořil ho Daniel Jakubský. S historickými fotkami a ověřením informací pomohl místní nadšenec historie Jiří Petrbok. Je to soukromý projekt, ne oficiální web města.",
    oAplikaciZdroje: "Texty vycházejí hlavně z materiálů Městského informačního centra Rakovník, z Wikipedie a z Památkového katalogu. Většina historických snímků je z archivu Jiřího Petrboka, několik starších podob vytvořil s pomocí AI. Dnešní fotky jsou převážně z Wikimedia Commons pod volnými licencemi a pro aplikaci jsou zmenšené nebo oříznuté. Autory najdete níže u jednotlivých míst.",
    navstevyInfo: "Aplikace počítá, kolikrát ji lidé za hodinu otevřou. Do tabulky autora u Googlu se zapisuje jen den, hodina a počet, žádné údaje o vás ani o vaší poloze.",
    mapovaData: "Mapa: © přispěvatelé OpenStreetMap, OpenFreeMap. Trasy: OSRM (FOSSGIS), síť cest Overture Maps z dat OpenStreetMap. Písmo: Literata (TypeTogether).",
    polohaInfo: "Okruh od vaší polohy se počítá přímo ve vašem zařízení, poloha se nikam neposílá.",
    zvukInfo: "Hlas zvukového průvodce: česky ElevenLabs, anglicky Kokoro.",
    autoriFotek: "Autoři fotografií",
    odVasDelka: (d) => `${d} od vás`,
    odStartu: (d, kolo) => `${d} ${kolo ? "na kole" : "pěšky"} od infocentra`,
    odPredchozi: (d, kolo, start) => `${d} ${kolo ? "na kole" : "pěšky"} ${{ start: "od startu", infocentrum: "od infocentra" }[start] ?? "od předchozí zastávky"}`,
    zpetNaStart: (d, kolo) => `Zpátky na start je to ${d} ${kolo ? "na kole" : "pěšky"}.`,
    zpetKInfocentru: (d, kolo) => `Zpátky k infocentru je to ${d} ${kolo ? "na kole" : "pěšky"}.`,
    souhrnCasu: (pohyb, celkem, kolo) => `${pohyb} ${kolo ? "jízdy" : "chůze"}, ${celkem} i s prohlídkami`,
    dalsiZastavka: "Další zastávka",
    kCili: "Do cíle",
    zvukNejde: "Zvuk se nepodařilo přehrát.",
    adresa: "Adresa",
    oteviraciDoba: "Kde začít",
    nacteniSelhalo: "Aplikaci se nepodařilo načíst. Zkuste stránku obnovit.",
  },
  en: {
    preskocit: "Skip to the list of places",
    oAplikaci: "About",
    mapa: "Map of places of interest",
    mojePoloha: "Show my location",
    polohaNejde: "Your location could not be found.",
    polohaDaleko: "You are outside the Rakovník area, so distances are measured from the information centre.",
    zvetsitPanel: "Expand panel",
    zmensitPanel: "Collapse panel",
    rakovnik: "Rakovník",
    mista: "Places",
    okruhy: "Routes",
    prohlednoutMista: "See the places",
    vybratOkruh: "Choose a route",
    castiPruvodce: "Guide sections",
    vRakovniku: "In Rakovník",
    naRakovnicku: "Around Rakovník",
    oblast: "Area",
    kategorie: "Category",
    vse: "All",
    zpet: "Back",
    zavrit: "Close",
    pesky: "On foot",
    naKole: "By bike",
    zpusob: "Mode",
    delkaOkruhu: "Route length",
    okruhyUvod: "Routes start and end where you are right now. Choose how and how far you want to go.",
    zjistujiPolohu: "Finding your location so the route can start with you. If your phone asks, please allow it.",
    vasePoloha: "Your location",
    navratNaStart: "Back to the start",
    zacitUMe: "Start from me",
    startNeznamy: "Your location could not be found, so the route starts at the information centre.",
    startZakazano: "The app has no access to your location, so the route starts at the information centre. You can allow it in your browser settings.",
    startVypnuto: "Location is turned off, so the route starts at the information centre.",
    startBezSite: "The way from your location could not be loaded, so the route starts at the information centre.",
    startDaleko: (d, kolo, zkusitKolo) => `You are about ${d} from the centre of Rakovník, so the ${kolo ? "" : "walking "}route starts at the information centre.${zkusitKolo ? " A bike route can start right where you are." : ""}`,
    okruhDelsi: (d) => `The route is longer as the nearest stop is ${d} away.`,
    kratky: "Short",
    stredni: "Medium",
    dlouhy: "Long",
    odInfocentra: "from the info centre",
    odVas: "from you",
    peskyKratce: "on foot",
    naKoleKratce: "by bike",
    poslechnout: "Listen",
    poslechnoutCesky: "Listen in Czech",
    pozastavit: "Pause",
    posunNahravky: "Seek in the recording",
    polohaNahravky: (ted, celkem) => `${ted} of ${celkem}`,
    zvukJenCesky: "This recording is only in Czech for now.",
    maZvuk: "Has an audio guide",
    navigovat: "Directions",
    naMape: "Show on map",
    foto: "Photo",
    zdroje: "Sources",
    kdysi: "Then",
    dnes: "Now",
    srovnani: "Then and now slider",
    srovnaniHodnota: (k) => `Then ${k} %, now ${100 - k} %`,
    historickySnimek: "Historical image",
    dnesniSnimek: "Today's photo",
    srovnaniNapoveda: "Drag the slider to compare the past with today.",
    zastavek: (n) => `${n} ${n === 1 ? "stop" : "stops"}`,
    naCeste: "on the move",
    sProhlidkami: "including visits",
    jinaVarianta: "Another option",
    spustitPruvodce: "Start the guide",
    ukoncit: "End",
    predchozi: "Previous",
    dalsi: "Next",
    zastavkaZ: (i, n) => `Stop ${i} of ${n}`,
    navratKInfocentru: "Back to the info centre",
    cil: "Finish",
    hotovo: "That's the end of the route. Thank you for visiting Rakovník.",
    nicNenalezeno: "Nothing in this category here.",
    okruhNejde: "No route could be put together for this length.",
    nacitam: "Loading…",
    infocentrum: "Information centre",
    start: "Start",
    oAplikaciNadpis: "About this app",
    oAplikaciText: "Poznej Rakovnicko (Czech for “Discover the Rakovník region”) is a free guide to Rakovník and its surroundings, created by Daniel Jakubský. Local history enthusiast Jiří Petrbok helped with the historical photos and with checking the facts. It is a private project, not the town's official website.",
    oAplikaciZdroje: "The texts draw mainly on material from the Rakovník Town Information Centre, Wikipedia and the Czech Heritage Catalogue. Most historical pictures come from Jiří Petrbok's archive; he made a few of the older views with the help of AI. Most present-day photos come from Wikimedia Commons under free licences and have been resized or cropped for the app. Authors are listed below for each place.",
    navstevyInfo: "The app counts how many times it is opened each hour. Only the day, hour and count are saved in the author's Google spreadsheet, with no details about you or your location.",
    mapovaData: "Map: © OpenStreetMap contributors, OpenFreeMap. Routing: OSRM (FOSSGIS), path network by Overture Maps from OpenStreetMap data. Typeface: Literata (TypeTogether).",
    polohaInfo: "Routes from your location are worked out on your device. Your location is not sent anywhere.",
    zvukInfo: "Audio guide voices: Kokoro (English), ElevenLabs (Czech).",
    autoriFotek: "Photo credits",
    odVasDelka: (d) => `${d} from you`,
    odStartu: (d, kolo) => `${d} ${kolo ? "ride" : "walk"} from the info centre`,
    odPredchozi: (d, kolo, start) => `${d} ${kolo ? "by bike" : "on foot"} from ${{ start: "the start", infocentrum: "the info centre" }[start] ?? "the previous stop"}`,
    zpetNaStart: (d, kolo) => `It's ${d} ${kolo ? "by bike" : "on foot"} back to the start.`,
    zpetKInfocentru: (d, kolo) => `It's ${d} ${kolo ? "by bike" : "on foot"} back to the info centre.`,
    souhrnCasu: (pohyb, celkem, kolo) => `${pohyb} ${kolo ? "riding" : "walking"}, ${celkem} with visits`,
    dalsiZastavka: "Next stop",
    kCili: "To the finish",
    zvukNejde: "The audio could not be played.",
    adresa: "Address",
    oteviraciDoba: "Where to start",
    nacteniSelhalo: "The app could not load. Please try refreshing the page.",
  },
};

let jazyk = "cs";

export function nastavJazyk(j) {
  jazyk = TEXTY[j] ? j : "cs";
  document.documentElement.lang = jazyk;
  return jazyk;
}

export function aktualniJazyk() {
  return jazyk;
}

export function t(klic, ...args) {
  const hodnota = TEXTY[jazyk][klic] ?? TEXTY.cs[klic] ?? klic;
  return typeof hodnota === "function" ? hodnota(...args) : hodnota;
}

// Text z dat míst: {cs, en} s návratem k češtině.
export function z(obj) {
  if (!obj) return "";
  return obj[jazyk] ?? obj.cs ?? "";
}

export function delka(metry) {
  const f = new Intl.NumberFormat(jazyk === "cs" ? "cs-CZ" : "en-GB", { maximumFractionDigits: 1 });
  if (metry < 950) return `${Math.max(10, Math.round(metry / 10) * 10)} m`;
  return `${f.format(metry < 9950 ? Math.round(metry / 100) / 10 : Math.round(metry / 1000))} km`;
}

export function cas(minuty) {
  const m = Math.max(5, Math.round(minuty / 5) * 5);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), zbytek = m % 60;
  return zbytek ? `${h} h ${zbytek} min` : `${h} h`;
}

export function stopaz(sekundy) {
  const s = Math.max(0, Math.round(sekundy));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// Přeloží prvky s data-t (text) a data-t-label (aria-label).
export function prelozStranku(koren = document) {
  koren.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  koren.querySelectorAll("[data-t-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.tLabel)); });
}
