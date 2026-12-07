/* bunka.world – data: filter categories and objects.
   To add a place, append an object to OBJECTS. `cats` uses "era:type" keys
   from CATEGORIES (or just "other" for the top-level Other group). */

const CATEGORIES = [
  { id: "ww1",  label: { cs: "První světová válka", en: "First World War" },
    types: ["museum", "monument", "event"] },
  { id: "ww2",  label: { cs: "Druhá světová válka", en: "Second World War" },
    types: ["museum", "monument", "event", "bunker", "shelter", "other"] },
  { id: "cold", label: { cs: "Studená válka", en: "Cold War" },
    types: ["museum", "monument", "event", "bunker", "shelter", "command", "ammo", "other"] },
  { id: "other", label: { cs: "Ostatní", en: "Other" }, types: [] }
];

const TYPE_LABELS = {
  museum:   { cs: "Muzeum", en: "Museum" },
  monument: { cs: "Památník", en: "Monument" },
  event:    { cs: "Událost", en: "Event" },
  bunker:   { cs: "Bunkr", en: "Bunker" },
  shelter:  { cs: "Kryt", en: "Shelter" },
  command:  { cs: "Velitelské stanoviště", en: "Command center" },
  ammo:     { cs: "Sklad munice", en: "Ammunition depot" },
  other:    { cs: "Ostatní", en: "Other" }
};

const OBJECTS = [
  {
    id: "drnov",
    name: "Bunkr Drnov",
    address: "Podlešín, 27325 Podlešín",
    lat: 50.2292175, lng: 14.1598017,
    web: "bunkr-drnov.cz",
    img: "img/drnov.jpg",
    cats: ["cold:command", "cold:museum", "cold:bunker"],
    desc: {
      cs: [
        "Objekt byl postaven v letech 1981 až 1984. Dne 1. května 1985 začíná armáda objekt aktivně používat. Až do konce provozu v roce 2003 se odsud nepřetržitě zajišťovala bezpečnost vzdušného prostoru nejen nad Prahou, ale nad celou západní částí republiky. Provoz objektu byl ukončen po vstupu republiky do NATO. Po roce 2003 následuje odtajnění a převod objektu spolku okolních obcí. V roce 2009 začíná občanské sdružení Bunkr Drnov s přípravami pro zpřístupnění objektu veřejnosti, v roce 2014 se Muzeum protivzdušné obrany Bunkr Drnov otevírá veřejnosti.",
        "Celý několikapatrový objekt je vybaven původním technickým zařízením, které je zcela unikátní a velmi dobře zachovalé. V části objektu, která prošla rekonstrukcí, je umístěna expozice raketové techniky. V současné době si zde návštěvníci mohou zblízka prohlédnout sovětské rakety systémů S-75 Volchov a Dvina, S-125 Něva, S-200 Vega a 2K12 Kub. V expozici se nachází i pradědeček protivzdušných obranných prostředků - dvojkanón PLDvK vz. 53. Mimo toho jsou také vystaveny drobnější exponáty včetně protiletadlových raket OSA a STRELA či radiolokátoru P-19/IFF."
      ],
      en: [
        "The facility was built between 1981 and 1984. On May 1, 1985, the military began actively using the facility. Until it ceased operations in 2003, it continuously ensured the security of the airspace not only over Prague but over the entire western part of the country. Operations at the facility were terminated after the country joined NATO. After 2003, the facility was declassified and transferred to an association of neighboring municipalities. In 2009, the Bunkr Drnov civic association began preparations to open the facility to the public, and in 2014, the Bunkr Drnov Air Defense Museum opened its doors to the public.",
        "The entire multi-story building is equipped with its original technical equipment, which is completely unique and very well-preserved. The renovated section of the building houses an exhibition of missile technology. Currently, visitors can view up close Soviet missiles from the S-75 Volkhov and Dvina, S-125 Neva, S-200 Vega, and 2K12 Kub systems. The exhibition also features the “great-grandfather” of air defense systems—the PLDvK vz. 53 twin cannon. In addition, smaller exhibits are on display, including OSA and STRELA anti-aircraft missiles and the P-19/IFF radar."
      ]
    }
  },

  {
    id: "javor51",
    name: "Javor 51",
    address: "Míšov, 33563 Míšov",
    lat: 49.6262639, lng: 13.7077508,
    web: "atommuzeum.cz",
    img: "img/javor.jpg",
    cats: ["cold:ammo", "cold:museum", "cold:bunker"],
    desc: {
      cs: [
        "Skryty uprostřed krásných brdských lesů najdete dva jedinečné podzemní depoty neboli sklady - depot 10B a 10A. Pod stovkami tun betonu byly uskladněny desítky kusů jaderné munice, schopné zničit půlku Evropy, které by v případě jaderného konfliktu byly odpáleny z území bývalého Československa. Od roku 1968 do roku 1990 do superstřežené zóny depotu nebyl vpuštěn jediný občan Československa.",
        "Od června 2024 si můžete prohlédnout oba depoty 10B a 10A včetně kompletně dochovaného technického zázemí. V depotu 10B se ve čtyřech tématických sekcích  dozvíte zajímavé informace z dob studené války. Třeba jak vypadá interiér sila na odpálení jaderné rakety SS 18 Satan v Kazachstánu. Nahlédnete do útrob plutoniové implozivní bomby použité na Nagasaki, uvidíte, kde Američané ztratili před padesáti lety čtyři termojaderné jaderné pumy, dozvíte se kolik testů jaderných zbraní bylo provedeno."
      ],
      en: [
        "Hidden in the heart of the beautiful Brdy forests, you’ll find two unique underground depots—Depot 10B and Depot 10A. Hundreds of metric tons of concrete concealed dozens of nuclear munitions capable of destroying half of Europe, which, in the event of a nuclear conflict, would have been launched from the territory of the former Czechoslovakia. From 1968 to 1990, not a single Czechoslovak citizen was allowed into the heavily guarded zone of the depot.",
        "Starting in June 2024, you’ll be able to tour both Depots 10B and 10A, including their fully preserved technical facilities. In Depot 10B, four themed sections will provide you with fascinating insights into the Cold War era. For example, you’ll see what the interior of a silo for launching an SS-18 Satan nuclear missile in Kazakhstan looks like. You’ll get a glimpse inside the plutonium implosion bomb used on Nagasaki, see where the Americans lost four thermonuclear bombs fifty years ago, and learn how many nuclear weapons tests were conducted."
      ]
    }
  },

  {
    id: "mordove-rokle",
    name: "Mordové rokle",
    address: "Lipník",
    lat: 50.2600275, lng: 14.9151011,
    web: "mordoverokle.cz",
    img: "img/mordove.jpg",
    cats: ["cold:command", "cold:bunker", "cold:museum"],
    desc: {
      cs: [
        "Objekt V-521 sloužil jako „Kombinované velitelské stanoviště“ pro sovětské letectvo Střední skupiny vojsk, ale zároveň i pro protivzdušnou obranu. Charakter objektu byl zřejmě primárně obranný. Tomu nasvědčuje i fakt, že v objektu byla místnost pro prvky automatizovaného systému velení (ASV) zřejmě typu Vozduch v jeho modernější modifikaci. O přítomnosti příslušníků letectva svědčí dochované fotografie, které se poslední dobou vyskytují na ruské sociální síti Odnoklassniky. Pro úplnost dodejme, že podzemní velitelství „strategického letectva“, jehož charakter byl však útočný, se nacházelo poblíž obce Mladotice."
      ],
      en: [
        "Facility V-521 served as a “Combined Command Post” for the Soviet Air Force of the Central Military District, but also for air defense. The facility’s purpose was apparently primarily defensive. This is also suggested by the fact that the facility contained a room for components of an automated command system (ASV), likely a more modern version of the “Vozduch” system. The presence of Air Force personnel is evidenced by preserved photographs that have recently appeared on the Russian social network Odnoklassniki. For the sake of completeness, we should add that the underground headquarters of the “strategic air force”—which, however, was offensive in nature—was located near the village of Mladotice."
      ]
    }
  },

  {
    id: "bezovka",
    name: "Bunkr Bezovka",
    address: "Praha - Žižkov",
    lat: 50.0842500, lng: 14.4580667,
    web: "bunkrbezovka.eu",
    img: "img/bezovka.jpg",
    cats: ["cold:bunker", "cold:museum"],
    desc: {
      cs: [
        "Protiatomový kryt je komplex v podzemí Parukářky (vrchu Sv. Kříže) na pražském Žižkově.Komplex byl vybudován v letech 1950-1955 a počítal s ukrytím přibližně 5 000 osob. Do krytu vede pětice přístupových chodeb a dvě odvětrávací věže, použitelné též jako nouzový východ. Komplex je vybaven vlastním zdrojem elektřiny, vody a vzduchotechnikou. Kryt je dodnes součástí integrovaného záchranného systému obyvatelstva vrámci CO a po systému Pražského metra je největším úkrytem co do počtu osob s kapacitou až 2500 osob 1os/m2 (maximálně 5000 osob 2os/m2). V dalších částech se dneska nachází sklady pro Záchranný Zbor Města či místnosti pro použítí Policie ČR. Také se zde z důvodu unikátního interiéru natáčeli i některé známé či méně známé filmy, reklamy a videoklipy."
      ],
      en: [
        "The nuclear fallout shelter is a complex located underground at Parukářka (Sv. Kříže Hill) in Prague’s Žižkov district. The complex was built between 1950 and 1955 and was designed to shelter approximately 5,000 people. Five access tunnels and two ventilation towers—which can also be used as emergency exits—lead into the shelter. The complex is equipped with its own power supply, water supply, and ventilation system. To this day, the shelter remains part of the integrated civil defense system under the Civil Defense (CO) framework and, after the Prague Metro system, is the largest shelter in terms of capacity, accommodating up to 2,500 people at 1 person per square meter (or a maximum of 5,000 people at 2 people per square meter). Other sections of the complex currently house storage facilities for the City Rescue Corps and rooms used by the Czech Police. Due to its unique interior, the site has also served as a filming location for several well-known and lesser-known films, commercials, and music videos."
      ]
    }
  },

  {
    id: "folimanka",
    name: "Kryt Folimanka",
    address: "Pod Karlovem, 12000 Praha",
    lat: 50.0678014, lng: 14.4324194,
    web: "krytfolimanka.cz",
    img: "img/folimanka.jpg",
    cats: ["cold:shelter", "cold:museum"],
    desc: {
      cs: [
        "Podzemní kryt Folimanka vznikl na přelomu padesátých a šedesátých let 20. století, v době takzvané „studené války“. Byl budován a následně veden v režimu přísně tajné. V roce 1994 byl převeden pod hl. m. Prahu (respektive MČ Prahu 2), která ho v roce 2014 zpřístupnila veřejnosti."
      ],
      en: [
        "The Folimanka underground shelter was built at the turn of the 1950s and 1960s, during the so-called “Cold War.” It was constructed and subsequently operated under a top-secret classification. In 1994, it was transferred to the City of Prague (specifically the Prague 2 municipal district), which opened it to the public in 2014."
      ]
    }
  },

  {
    id: "kbely",
    name: "Letecké Muzeum Kbely",
    address: "Mladoboleslavská, 19217 Praha",
    lat: 50.1252872, lng: 14.5369508,
    web: "vhu.cz",
    img: "img/vhu.jpg",
    cats: ["ww1:museum", "ww2:museum", "cold:museum"],
    desc: {
      cs: [
        "-"
      ],
      en: [
        "-"
      ]
    }
  },

  {
    id: "zizkov",
    name: "Armádní Muzeum Žižkov",
    address: "U památníku 1600/2",
    lat: 50.0875933, lng: 14.4449578,
    web: "vhu.cz",
    img: "img/vhu2.jpg",
    cats: ["ww1:museum", "ww2:museum", "cold:museum"],
    desc: {
      cs: [
        "Armádní muzeum je umístěno v Praze na Žižkově v historických budovách Památníku osvobození. Muzeum Památníku osvobození bylo pro veřejnost otevřeno v roce 1932, v letech 2018-2022 prošel celý komplex budov generální rekonstrukcí, při které byly také vytvořeny zcela nové expozice. Ty mapují v sedmi samostatných částech vojenské dějiny českého území od počátků až po dnešek, značný prostor je také věnován české státnosti."
      ],
      en: [
        "The Army Museum is located in Prague’s Žižkov district in the historic buildings of the Liberation Memorial. The Liberation Memorial Museum opened to the public in 1932; between 2018 and 2022, the entire complex underwent a major renovation, during which entirely new exhibits were created. These exhibits, divided into seven separate sections, trace the military history of the Czech lands from its beginnings to the present day, with considerable space also devoted to Czech statehood."
      ]
    }
  },

  {
    id: "hotel",
    name: "Muzeum Studené Války",
    address: "Václavské náměstí 818/45",
    lat: 50.0811958, lng: 14.428549,
    web: "www.muzeum-studene-valky.cz",
    img: "img/hotel.jpg",
    cats: ["cold:bunker", "cold:museum"],
    desc: {
      cs: [
        "Hotel Jalta byl vybudován na místě domu, který byl poničen při náletu amerických bombardérů na jaře 1945. Dům byl strhnut a na jeho místě v roce 1953 začal růst hotel Jalta s utajovaným protiatomovým krytem. Hotel vznikl na přání prezidenta Československé republiky Antonína Zápotockého a s architektem Antonínem Tenzerem byl vystavěný ve stylu tzv. Stalinova baroka. Kryt byl po dlouhá léta v naprostém utajení před veřejností i personálem hotelu. Po revoluci byl režim komunistické strany oslabený a i kryt získal nového majitele v podobě civilní obrany hl. m. Prahy, která zde působila do roku 1997. V tom roce byl kryt, poprvé předán majiteli Hotelu a zpřístupněn tak alespoň personálu."
      ],
      en: [
        "The Jalta Hotel was built on the site of a house that was destroyed during an air raid by American bombers in the spring of 1945. The house was demolished, and in 1953, construction began on the Jalta Hotel, which included a secret fallout shelter. The hotel was commissioned by Antonín Zápotocký, President of the Czechoslovak Republic, and was designed by architect Antonín Tenzer in the so-called “Stalinist Baroque” style. For many years, the shelter remained a complete secret from both the public and the hotel staff. After the revolution, the Communist Party’s regime was weakened, and the shelter gained a new owner in the form of the Prague Civil Defense Authority, which operated there until 1997. That year, the shelter was handed over to the hotel’s owner for the first time and thus made accessible, at least to the staff."
      ]
    }
  },

  {
    id: "10z",
    name: "Kryt 10-Z",
    address: "Husova, 60200 Brno",
    lat: 49.1940100, lng: 16.6043428,
    web: "www.10-z.cz",
    img: "img/10z.jpg",
    cats: ["cold:shelter", "cold:museum"],
    desc: {
      cs: [
        "Objekt předala Armáda České republiky v roce 1993 Magistrátu města Brna. Protiatomový kryt postupně chátral, přestal být pravidelně větrán, proti nezvaným návštěvníkům byly zabezpečeny jeho vstupy. V roce 2014 podepsal magistrát smlouvu o využití krytu s obecně prospěšnou společností, která připravuje zpřístupnění 10-Z. Hlavním smyslem projektu je učinit z původně vojenského prostoru místo setkávání a interaktivní expozici."
      ],
      en: [
        "The Czech Army handed the facility over to the Brno City Council in 1993. The fallout shelter gradually fell into disrepair; it was no longer regularly ventilated, and its entrances were secured against unauthorized visitors. In 2014, the City Council signed an agreement regarding the use of the shelter with a nonprofit organization that is preparing to open 10-Z to the public. The main purpose of the project is to transform the formerly military site into a meeting place and an interactive exhibition."
      ]
    }
  },

  {
    id: "doprava",
    name: "Kryt Ministerstva Dopravy",
    address: "nábřeží Ludvíka Svobody 1222/12",
    lat: 50.0933525, lng: 14.4343594,
    web: "-",
    img: "img/doprava.jpg",
    cats: ["cold:shelter"],
    desc: {
      cs: [
        "Velký podzemní kryt nebyl součástí původního projektu profesora Antonína Engela. Představitelé státu jej nechali rychle vybudovat těsně před 2. světovou válkou. Skládá se z několika místností a je schovaný v jižním předpolí budovy pod kopcem navezené hlíny.",
        "Totalitní období v současnosti připomíná dvou set kilogramový stůl Gustáva Husáka, který ministerstvo v krytu uchovává jako historický artefakt. Ministerstvo uvažuje, že by v budoucnu kryt proměnilo na historickou expozici."
      ],
      en: [
        "The large underground shelter was not part of Professor Antonín Engel’s original design. Government officials had it built quickly just before World War II. It consists of several rooms and is hidden in the southern forecourt of the building beneath a mound of earth.",
        "Today, the totalitarian era is commemorated by Gustáv Husák’s 200-kilogram table, which the ministry keeps in the bunker as a historical artifact. The ministry is considering turning the bunker into a historical exhibition in the future."
      ]
    }
  },

  {
    id: "pardubice",
    name: "Kryt Erno Košťála",
    address: "Erno Košťála 1012",
    lat: 50.0429722, lng: 15.8136844,
    web: "-",
    img: "img/pardubice.jpg",
    cats: ["cold:shelter"],
    desc: {
      cs: [
        "Kromě samotného objektu, který patří mezi nejmodernější stavby civilní ochrany na území města (zcela dokončen byl v roce 1994), je možné zhlédnout nejen všechny jeho technologické části, ale současně v něm umístěnou expozici, která je věnována problematice ochrany obyvatelstva. Zájemci se mohou seznámit nejen se stálým úkrytem jako takovým, ale také s tím, jaká rizika se nachází na území města, jak se na ně mohou připravit, jak se před nimi mohou chránit (chránit své zdraví a život) a v neposlední řadě s tím, kde najdou všechny nezbytné informace."
      ],
      en: [
        "In addition to the facility itself—which is one of the most modern civil defense structures in the city (it was fully completed in 1994)—visitors can explore not only all of its technical components but also the exhibition housed there, which is dedicated to civil protection. Visitors can learn not only about the permanent shelter itself, but also about the risks present in the city, how to prepare for them, how to protect themselves from them (safeguarding their health and lives), and, last but not least, where to find all the necessary information."
      ]
    }
  },

  {
    id: "valtice",
    name: "Muzeum železné opony Valtice",
    address: "Valtice, 69142 Valtice",
    lat: 48.7387008, lng: 16.7330897,
    web: "www.muzeumopony.cz",
    img: "img/valtice.jpg",
    cats: ["cold:museum", "cold:other"],
    desc: {
      cs: [
        "Muzeum železné opony ve Valticích prezentuje mnohaletou historii služby na státní hranici se zvláštním důrazem na období mezi léty 1951 až 1989, kdy zde službu vykonávala pohraniční stráž, a kdy byla vynakládána snaha o absolutní neprostupnost státní hranice doveden za využití ženijně technických zařízení, tedy takzvané železné opony, téměř k dokonalosti."
      ],
      en: [
        "The Iron Curtain Museum in Valtice presents the long history of service along the state border, with a special focus on the period from 1951 to 1989, when the border guard served here and efforts were made to ensure the state border was absolutely impenetrable through the use of engineering and technical equipment—the so-called Iron Curtain— to near perfection."
      ]
    }
  },

  {
    id: "muzeummilovice",
    name: "Muzeum vojenského prostoru Milovice",
    address: "Nám. 30. června 507, 28924 Milovice",
    lat: 50.2290708, lng: 14.8772000,
    web: "muzeum-milovice.cz",
    img: "img/mmilovice.jpg",
    cats: ["cold:museum"],
    desc: {
      cs: [
        "Muzeum vojenského prostoru v Milovicích vzniklo s cílem představit návštěvníkům jedinečný příběh lokality bývalého Vojenského újezdu Mladá a přiblížit jim, jak přítomnost vojenského cvičiště ovlivňovala život místních obyvatel. Vytvořením muzea se zároveň usiluje o zachování a prezentaci historie vojenství a vojenských konfliktů v této oblasti od roku 1904 do roku 1991. Expozice zahrnuje vojenskou techniku, uniformy, výstroj, fotografie a další artefakty, které poskytují návštěvníkům komplexní pohled na vývoj a dění spojené s vojenským prostorem u Milovic. Muzeum má za cíl osvětlovat minulost a přispět k lepšímu porozumění vojenské historii daného regionu."
      ],
      en: [
        "The Milovice Military Area Museum was established with the goal of presenting visitors with the unique history of the former Mladá Military Training Area and illustrating how the presence of the military training area influenced the lives of local residents. The museum also seeks to preserve and showcase the history of military affairs and conflicts in this region from 1904 to 1991. The exhibition features military equipment, uniforms, gear, photographs, and other artifacts that provide visitors with a comprehensive view of the development and events associated with the military area near Milovice. The museum aims to shed light on the past and contribute to a better understanding of the region’s military history."
      ]
    }
  },

  {
    id: "palac",
    name: "Petschkův palác",
    address: "Politických vězňů 931/20",
    lat: 50.0813919, lng: 14.4312322,
    web: "-",
    img: "img/palac.jpg",
    cats: ["ww2:monument", "ww2:other"],
    desc: {
      cs: [
        "Objekt je pro veřejnost standartně otevřen každý rok 28. října."
      ],
      en: [
        "The facility is typically open to the public every year on October 28."
      ]
    }
  },

  {
    id: "vitkov",
    name: "Národní památník na Vítkově",
    address: "U památníku 1900",
    lat: 50.0884408, lng: 14.4496864,
    web: "www.vhu.cz",
    img: "img/vitkov.jpg",
    cats: ["ww1:monument"],
    desc: {
      cs: [
        "Národní památník na Vítkově byl vystavěn v letech 1928–1933 podle návrhu architekta Jana Zázvorky k poctě československých legionářů. Do roku 1938 probíhaly práce na umělecké výzdobě a interiéru památníku. Slavnostní otevření Památníku národního osvobození bylo plánováno na 20. výročí vzniku republiky 28. října 1938 a mělo být spojeno s vojenskou přehlídkou, jež měla demonstrovat odhodlání bránit naši zemi. Vzhledem k důsledkům mnichovské dohody k tomu již nedošlo.",
        "Veřejnosti je přístupna Slavnostní síň, Prezidentský salonek, hrob Neznámého vojína a prostory nové expozice Symboly státnosti v prostorách Ústřední síně, Kaple padlých a kolumbária. Prostory bývalého mauzolea jsou pro veřejnost v současnosti uzavřeny."
      ],
      en: [
        "The National Memorial at Vítkov was built between 1928 and 1933 based on a design by architect Jan Zázvorka to honor Czechoslovak legionnaires. Work on the memorial’s artistic decoration and interior continued until 1938. The grand opening of the National Liberation Memorial was planned for the 20th anniversary of the founding of the republic on October 28, 1938, and was to be accompanied by a military parade intended to demonstrate the determination to defend our country. Due to the consequences of the Munich Agreement, this never took place.",
        "The Ceremonial Hall, the Presidential Lounge, the Tomb of the Unknown Soldier, and the new exhibition “Symbols of Statehood” in the Central Hall, the Chapel of the Fallen, and the columbariums are open to the public. The former mausoleum is currently closed to the public."
      ]
    }
  },

  {
    id: "lidice",
    name: "Lidice",
    address: "Tokajická 152",
    lat: 50.1444956, lng: 14.2008483,
    web: "www.lidice-memorial.cz/",
    img: "img/lidice.jpg",
    cats: ["ww2:monument", "ww2:event"],
    desc: {
      cs: [
        "Památník Lidice připomínající vyhlazení Lidic nacisty za druhé světové války byl zbudován v místech nad bývalou obcí Lidice u příležitosti dvacátého výročí události v roce 1962. Památník tvoří kruhový objekt, v jehož ochozech se nachází muzeum zrekonstruované v roce 2006 do moderní podoby, které získalo mnoho ocenění, mimo jiné cenou za nejlepší interiér."
      ],
      en: [
        "The Lidice Memorial, commemorating the Nazi massacre of Lidice during World War II, was built on the site above the former village of Lidice to mark the 20th anniversary of the event in 1962. The memorial consists of a circular structure; its galleries house a museum that was renovated in 2006 to give it a modern look and has won numerous awards, including a prize for best interior design."
      ]
    }
  },

  {
    id: "visnovka",
    name: "Podzemí Višnovka",
    address: "-",
    lat: 50.1150231, lng: 14.5267731,
    web: "-",
    img: "img/visnovka.jpg",
    cats: ["ww2:shelter"],
    desc: {
      cs: [
        "Původní uhelné doly pod letištěm byly v roce 1944 přestavěny, aby sloužily jako velitelství letiště. Do areálu se vstupuje nezabezpečeným uhelným tunelem vyraženým v vrstvách pískovce a jílovce. Tunel ústí do Německé síně, v níž se nacházejí poškozené reliéfy vojáků v přilbách. Vpravo jsou tři menší místnosti; vlevo jsou vchody do souběžné Bahnové síně. Z Německé síně vede železobetonová chodba dále nahoru po lomovém schodišti, kde původně ústila do areálu letiště Kbely – pravděpodobně do oblastí, které byly podle výpovědí očitých svědků z konce 60. a počátku 70. let zasypány různým přebytečným a nezaúčtovaným materiálem."
      ],
      en: [
        "The original coal mines beneath the airfield were converted in 1944 to serve as the airfield headquarters. The complex is accessible via an unsecured coal tunnel carved through layers of sandstone and claystone. The tunnel opens into the German Hall, which features damaged reliefs of soldiers in helmets. On the right are three smaller rooms; on the left are the entrances to the parallel Bahn Hall. From the German Hall, a reinforced concrete passageway continues upward via a quarry staircase, where it originally led to the Kbely Airport site—presumably in areas that, according to eyewitness accounts from the late 1960s and early 1970s, were filled in with various surplus, unaccounted-for materials."
      ]
    }
  },
];


