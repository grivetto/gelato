/* ==========================================================================
   GELATERIA D'ANTAN RESTYLING - INTERACTIVE JAVASCRIPT & I18N (IT / ES / EN)
   ========================================================================== */

// --- STATE MANAGEMENT ---
let currentTheme = 'modern';
let currentLang = 'it';
let activeScoops = []; // Tracks flavor key for [bottom, mid, top]
let canvasAnimId = null;

// --- I18N DICTIONARIES ---
const I18N = {
  it: {
    page_title: "Gelateria d'Antan Torino | Tre Coni Gambero Rosso",
    dock_title: "Seleziona Stile",
    dock_sub: "Scegli tra i 3 restyling della Gelateria d'Antan",
    theme_modern: "Moderno",
    theme_futuristic: "Futuristico",
    theme_retro: "Retrò",
    city: "Torino",
    nav_about: "Chi Siamo",
    nav_shop: "La Gelateria",
    nav_services: "Servizi",
    nav_contact: "Contatti",
    hero_badge: "Tre Coni Gambero Rosso",
    hero_title: "Il Gelato è la mia passione e lo faccio molto bene!",
    hero_desc: "Mi chiamo Nicolò Arietti e unisco artigianalità e sperimentazione per creare un gelato unico nel suo genere.",
    cta_visit: "Vieni a trovarci",
    cta_discover: "Scopri la produzione",
    award_1_title: "Tre Coni Gambero Rosso",
    award_1_desc: "Riconosciuti tra le migliori gelaterie d'Italia",
    award_2_title: "Ingredienti Locali",
    award_2_desc: "Materie prime selezionate e di stagione",
    award_3_title: "Cura Intolleranze",
    award_3_desc: "Ampia scelta senza lattosio e gluten free",
    prod_sub: "Alta Qualità",
    prod_title: "La Nostra Produzione",
    prod_desc: "Ogni nostra creazione nasce da ingredienti freschissimi, rispetto per la stagionalità e un tocco di innovazione gastronomica.",
    card_1_title: "Gelato Artigianale & Gastronomico",
    card_1_desc: "Il classico gelato italiano interpretato con creatività e il nostro gelato gastronomico pensato per abbinamenti salati e alta cucina.",
    card_2_title: "Torte Gelato & Semifreddi",
    card_2_desc: "Basi di soffice pan di spagna combinate con mousse e semifreddi d'eccellenza, ideali per compleanni ed eventi speciali.",
    card_2_cta: "Ordina ora →",
    card_3_title: "Le Monoporzioni Perfette",
    card_3_desc: "Piccoli capolavori di pasticceria fredda: un cuore di pan di spagna racchiuso in glasse gourmet e gusti gelato d'autore.",
    card_4_title: "Pasticceria Secca & Granite",
    card_4_desc: "Pasticceria secca artigianale dal forno Favro di Susa e granite siciliane con vera frutta fresca per rinfrescare l'estate.",
    srv_sub: "Oltre il cono",
    srv_title: "I Nostri Servizi",
    srv_1_title: "Corsi di Gelateria",
    srv_1_desc: "Condividiamo l'arte del gelato artigianale attraverso corsi dedicati ad appassionati e aspiranti professionisti del settore.",
    srv_2_title: "Catering per Eventi",
    srv_2_desc: "Portiamo il nostro carretto di gelato o postazioni buffet nei tuoi momenti più importanti: matrimoni, feste private e aziendali.",
    srv_3_title: "Produzione Conto Terzi",
    srv_3_desc: "Sviluppiamo ricette e produciamo gelato artigianale in esclusiva per ristoranti stellati, bistrot e catene di ristorazione.",
    lab_sub: "Il Laboratorio di Nicolò",
    lab_title: "Crea il tuo Abbinamento",
    lab_desc: "Sperimenta con i gusti simbolo della Gelateria d'Antan e crea la tua combinazione ideale.",
    lab_select: "Seleziona Gusto",
    fl_1: "Cioccolato Fondente",
    fl_2: "Pistacchio di Bronte",
    fl_3: "Crema all'Uovo Classica",
    fl_4: "Fragolina di Bosco",
    fl_5: "Nocciola Trilobata",
    lab_cone_prefix: "Il tuo cono:",
    lab_pairing: "Accostamento:",
    lab_empty: "Scegli un gusto per iniziare ad assemblare!",
    since_2008: "Dal 2008",
    about_sub: "La Nostra Storia",
    about_title: "L'Artigiano del Gelato",
    about_p1: "Mi chiamo Nicolò Arietti e da quando ho memoria faccio la cosa più buona e golosa che esista... il Gelato!",
    about_p2: "La mia avventura ufficiale inizia il 1° maggio del 2008 con l'apertura di <strong>Gelati d'Antan</strong> a Torino. La mia filosofia si fonda sull'eliminazione dei semilavorati e sulla ricerca ossessiva delle migliori materie prime.",
    about_p3: "Questo rigore ci ha portato ad essere insigniti dei prestigiosi <strong>Tre Coni del Gambero Rosso</strong>, un sigillo che premia la nostra dedizione, la nostra creatività e la nostra passione quotidiana.",
    stat_years: "Anni di Attività",
    stat_natural: "Naturale",
    stat_cones_num: "3 Coni",
    contact_sub: "Vieni a trovarci",
    contact_title: "Informazioni & Contatti",
    lbl_address: "Indirizzo",
    lbl_phone: "Telefono",
    google_review: "Lascia Recensione Google",
    hours_title: "Orari di Apertura",
    day_mon: "Lunedì",
    day_tue: "Martedì",
    day_wed: "Mercoledì",
    day_thu: "Giovedì",
    day_fri: "Venerdì",
    day_sat: "Sabato",
    day_sun: "Domenica",
    footer_tagline: "Il vero gelato artigianale a Torino.",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    footer_copy: "&copy; 2026 Gelateria d'Antan. Tutti i diritti riservati.",
    themes: {
      modern: {
        title: "Estetica Editoriale & Minimalista",
        text: "Layout spazioso con contrasti tipografici sofisticati (Serif elegante e Sans-Serif geometrico). Palette colori ispirata a tonalità organiche e terracotta. Micro-interazioni fluide per valorizzare l'artigianalità contemporanea."
      },
      futuristic: {
        title: "Laboratorio Cryo-Gelato (Alchimia del Freddo)",
        text: "Esperienza digitale in Dark Mode. Dettagli HUD (Heads-Up Display), retroilluminazione neon cyan e magenta, e font tech futuristici. Sfondo animato a particelle per rievocare la criogenizzazione del gelato."
      },
      retro: {
        title: "La Dolce Vita (Ambiance Anni '50/'60)",
        text: "Un viaggio nel tempo nella riviera italiana di metà secolo. Tonalità pastello calde (pistacchio, fragola, crema), contorni marcati, ombre piatte e spesse tipiche dei manifesti vintage. Tipografia classica d'epoca."
      }
    },
    flavors: {
      "Fondente d'Antan": { name: "Fondente d'Antan", desc: "cacao intenso, note calde di rum e scorza d'arancia" },
      "Pistacchio Puro": { name: "Pistacchio Puro", desc: "pistacchio di Bronte tostato a pietra con pizzico di sale di Cervia" },
      "Crema di Nicolò": { name: "Crema di Nicolò", desc: "crema all'uovo tradizionale aromatizzata con scorza di limone e vaniglia Bourbon" },
      "Fragola di Bosco": { name: "Fragola di Bosco", desc: "sorbetto fresco di fragoline di bosco piemontesi, 100% vegan" },
      "Nocciola Piemonte": { name: "Nocciola Piemonte", desc: "nocciola Tonda Gentile Trilobata IGP delle Langhe tostata" }
    }
  },
  es: {
    page_title: "Gelateria d'Antan Turín | Tres Conos Gambero Rosso",
    dock_title: "Seleccionar Estilo",
    dock_sub: "Elige entre los 3 rediseños de Gelateria d'Antan",
    theme_modern: "Moderno",
    theme_futuristic: "Futurista",
    theme_retro: "Retro",
    city: "Turín",
    nav_about: "Quiénes Somos",
    nav_shop: "La Heladería",
    nav_services: "Servicios",
    nav_contact: "Contacto",
    hero_badge: "Tres Conos Gambero Rosso",
    hero_title: "¡El helado es mi pasión y lo hago muy bien!",
    hero_desc: "Me llamo Nicolò Arietti y combino artesanía y experimentación para crear un helado único en su género.",
    cta_visit: "Ven a visitarnos",
    cta_discover: "Descubre la producción",
    award_1_title: "Tres Conos Gambero Rosso",
    award_1_desc: "Reconocidos entre las mejores heladerías de Italia",
    award_2_title: "Ingredientes Locales",
    award_2_desc: "Materias primas seleccionadas y de temporada",
    award_3_title: "Cuidado de Intolerancias",
    award_3_desc: "Amplia selección sin lactosa y sin gluten",
    prod_sub: "Alta Calidad",
    prod_title: "Nuestra Producción",
    prod_desc: "Cada una de nuestras creaciones nace de ingredientes fresquísimos, respeto por la estacionalidad y un toque de innovación gastronómica.",
    card_1_title: "Helado Artesanal y Gastronómico",
    card_1_desc: "El clásico gelato italiano reinterpretado con creatividad y nuestro helado gastronómico pensado para maridajes salados y alta cocina.",
    card_2_title: "Tartas Heladas y Semifríos",
    card_2_desc: "Bases de esponjoso bizcocho combinadas con mousses y semifríos de excelencia, ideales para cumpleaños y eventos especiales.",
    card_2_cta: "Pedir ahora →",
    card_3_title: "Monoporciones Perfectas",
    card_3_desc: "Pequeñas obras maestras de pastelería fría: un corazón de bizcocho envuelto en glaseados gourmet y sabores de autor.",
    card_4_title: "Pastelería Seca y Granizados",
    card_4_desc: "Pastelería artesanal del horno Favro de Susa y granizados sicilianos con fruta fresca auténtica para refrescar el verano.",
    srv_sub: "Más allá del cono",
    srv_title: "Nuestros Servicios",
    srv_1_title: "Cursos de Heladería",
    srv_1_desc: "Compartimos el arte del gelato artesanal mediante cursos dedicados a aficionados y futuros profesionales del sector.",
    srv_2_title: "Catering para Eventos",
    srv_2_desc: "Llevamos nuestro carrito de helados o estaciones buffet a tus momentos más especiales: bodas, fiestas privadas y eventos de empresa.",
    srv_3_title: "Producción a Medida",
    srv_3_desc: "Desarrollamos recetas y elaboramos helado artesanal en exclusiva para restaurantes con estrella Michelin, bistrós y grupos de restauración.",
    lab_sub: "El Obrador de Nicolò",
    lab_title: "Crea tu Combinación",
    lab_desc: "Experimenta con los sabores icónicos de Gelateria d'Antan y diseña tu combinación ideal.",
    lab_select: "Elige un Sabor",
    fl_1: "Chocolate Negro",
    fl_2: "Pistacho de Bronte",
    fl_3: "Crema Clásica al Huevo",
    fl_4: "Fresa del Bosque",
    fl_5: "Avellana del Piamonte",
    lab_cone_prefix: "Tu cono:",
    lab_pairing: "Maridaje:",
    lab_empty: "¡Elige un sabor arriba para empezar!",
    since_2008: "Desde 2008",
    about_sub: "Nuestra Historia",
    about_title: "El Artesano del Helado",
    about_p1: "Me llamo Nicolò Arietti y desde que tengo memoria hago la cosa más deliciosa y golosa que existe... ¡el Helado!",
    about_p2: "Mi aventura oficial comenzó el 1 de mayo de 2008 con la apertura de <strong>Gelati d'Antan</strong> en Turín. Mi filosofía se basa en eliminar los semielaborados y en la búsqueda obsesiva de las mejores materias primas.",
    about_p3: "Este rigor nos ha llevado a recibir los prestigiosos <strong>Tres Conos de Gambero Rosso</strong>, un sello que premia nuestra dedicación, creatividad y pasión diaria.",
    stat_years: "Años de Trayectoria",
    stat_natural: "Natural",
    stat_cones_num: "3 Conos",
    contact_sub: "Ven a visitarnos",
    contact_title: "Información y Contacto",
    lbl_address: "Dirección",
    lbl_phone: "Teléfono",
    google_review: "Dejar Reseña en Google",
    hours_title: "Horario de Apertura",
    day_mon: "Lunes",
    day_tue: "Martes",
    day_wed: "Miércoles",
    day_thu: "Jueves",
    day_fri: "Viernes",
    day_sat: "Sábado",
    day_sun: "Domingo",
    footer_tagline: "El auténtico gelato artesanal en Turín.",
    privacy: "Política de Privacidad",
    cookies: "Política de Cookies",
    footer_copy: "&copy; 2026 Gelateria d'Antan. Todos los derechos reservados.",
    themes: {
      modern: {
        title: "Estética Editorial y Minimalista",
        text: "Diseño amplio con contrastes tipográficos sofisticados (Serif elegante y Sans-Serif geométrica). Paleta inspirada en tonos orgánicos y terracota con microinteracciones fluidas."
      },
      futuristic: {
        title: "Laboratorio Cryo-Gelato (Alquimia del Frío)",
        text: "Experiencia digital en Dark Mode. Detalles HUD, retroiluminación neón cian y magenta y tipografía futurista. Fondo animado de partículas evocando la criogenización del helado."
      },
      retro: {
        title: "La Dolce Vita (Ambiente Años 50/60)",
        text: "Un viaje en el tiempo a la Riviera italiana de mediados de siglo. Tonos pastel cálidos (pistacho, fresa, crema), contornos definidos y sombras de cartel vintage."
      }
    },
    flavors: {
      "Fondente d'Antan": { name: "Chocolate Negro d'Antan", desc: "cacao intenso, notas cálidas de ron y piel de naranja" },
      "Pistacchio Puro": { name: "Pistacho Puro", desc: "pistacho de Bronte tostado a la piedra con una pizca de sal de Cervia" },
      "Crema di Nicolò": { name: "Crema de Nicolò", desc: "crema tradicional al huevo aromatizada con ralladura de limón y vainilla Bourbon" },
      "Fragola di Bosco": { name: "Fresa del Bosque", desc: "sorbete fresco de fresas silvestres del Piamonte, 100% vegano" },
      "Nocciola Piemonte": { name: "Avellana del Piamonte", desc: "avellana Tonda Gentile Trilobata IGP de las Langhe tostada" }
    }
  },
  en: {
    page_title: "Gelateria d'Antan Turin | Three Cones Gambero Rosso",
    dock_title: "Select Style",
    dock_sub: "Choose among the 3 restylings of Gelateria d'Antan",
    theme_modern: "Modern",
    theme_futuristic: "Futuristic",
    theme_retro: "Retro",
    city: "Turin",
    nav_about: "About Us",
    nav_shop: "The Gelateria",
    nav_services: "Services",
    nav_contact: "Contact",
    hero_badge: "Three Cones Gambero Rosso",
    hero_title: "Gelato is my passion and I make it extraordinarily well!",
    hero_desc: "My name is Nicolò Arietti and I blend craftsmanship with experimentation to create one-of-a-kind artisanal gelato.",
    cta_visit: "Visit us",
    cta_discover: "Explore production",
    award_1_title: "Three Cones Gambero Rosso",
    award_1_desc: "Recognized among Italy's finest gelaterias",
    award_2_title: "Local Ingredients",
    award_2_desc: "Hand-selected seasonal raw materials",
    award_3_title: "Dietary Care",
    award_3_desc: "Wide lactose-free and gluten-free selection",
    prod_sub: "High Quality",
    prod_title: "Our Production",
    prod_desc: "Every creation starts from the freshest ingredients, respect for seasonality, and a touch of gastronomic innovation.",
    card_1_title: "Artisanal & Gastronomic Gelato",
    card_1_desc: "Classic Italian gelato reimagined with creativity alongside savory gastronomic gelato crafted for fine dining pairings.",
    card_2_title: "Gelato Cakes & Semifreddi",
    card_2_desc: "Soft sponge bases paired with fine mousses and semifreddi, ideal for birthdays and special celebrations.",
    card_2_cta: "Order now →",
    card_3_title: "Perfect Single Portions",
    card_3_desc: "Miniature cold-pastry masterpieces: a sponge heart wrapped in gourmet glazes and signature gelato flavors.",
    card_4_title: "Dry Pastries & Granitas",
    card_4_desc: "Artisanal biscuits from Forno Favro in Susa and authentic Sicilian granitas with fresh seasonal fruit.",
    srv_sub: "Beyond the cone",
    srv_title: "Our Services",
    srv_1_title: "Gelato Courses",
    srv_1_desc: "We share the craft of artisanal gelato through courses tailored for enthusiasts and aspiring professionals.",
    srv_2_title: "Event Catering",
    srv_2_desc: "We bring our gelato cart or buffet stations to your most important moments: weddings, private parties, and corporate events.",
    srv_3_title: "Private Label Production",
    srv_3_desc: "We develop bespoke recipes and craft exclusive artisanal gelato for Michelin-starred restaurants, bistros, and hospitality groups.",
    lab_sub: "Nicolò's Laboratory",
    lab_title: "Build Your Pairing",
    lab_desc: "Experiment with Gelateria d'Antan's signature flavors and craft your ideal combination.",
    lab_select: "Select Flavor",
    fl_1: "Dark Chocolate",
    fl_2: "Bronte Pistachio",
    fl_3: "Classic Egg Custard",
    fl_4: "Wild Strawberry",
    fl_5: "Piedmont Hazelnut",
    lab_cone_prefix: "Your cone:",
    lab_pairing: "Pairing:",
    lab_empty: "Pick a flavor above to start building!",
    since_2008: "Since 2008",
    about_sub: "Our Story",
    about_title: "The Gelato Artisan",
    about_p1: "My name is Nicolò Arietti and for as long as I can remember I've been making the most delicious treat in the world... Gelato!",
    about_p2: "My official journey began on May 1st, 2008 with the opening of <strong>Gelati d'Antan</strong> in Turin. My philosophy eliminates industrial bases in favor of an obsessive quest for the finest raw ingredients.",
    about_p3: "This dedication earned us the prestigious <strong>Three Cones from Gambero Rosso</strong>, celebrating our daily commitment, creativity, and passion.",
    stat_years: "Years of Craft",
    stat_natural: "Natural",
    stat_cones_num: "3 Cones",
    contact_sub: "Visit us",
    contact_title: "Info & Contact",
    lbl_address: "Address",
    lbl_phone: "Phone",
    google_review: "Leave a Google Review",
    hours_title: "Opening Hours",
    day_mon: "Monday",
    day_tue: "Tuesday",
    day_wed: "Wednesday",
    day_thu: "Thursday",
    day_fri: "Friday",
    day_sat: "Saturday",
    day_sun: "Sunday",
    footer_tagline: "Authentic artisanal gelato in Turin.",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    footer_copy: "&copy; 2026 Gelateria d'Antan. All rights reserved.",
    themes: {
      modern: {
        title: "Editorial & Minimalist Aesthetic",
        text: "Spacious layout with refined typographic contrasts (elegant Serif and geometric Sans-Serif), organic terracotta palette, and smooth micro-interactions."
      },
      futuristic: {
        title: "Cryo-Gelato Lab (Alchemy of Cold)",
        text: "Dark Mode digital experience featuring HUD accents, cyan and magenta neon glow, futuristic typography, and an animated particle backdrop."
      },
      retro: {
        title: "La Dolce Vita ('50s/'60s Ambiance)",
        text: "A nostalgic trip to mid-century Italian Riviera with warm pastel hues (pistachio, strawberry, custard), crisp outlines, and vintage poster shadows."
      }
    },
    flavors: {
      "Fondente d'Antan": { name: "Dark Chocolate d'Antan", desc: "intense cocoa, warm rum notes, and orange zest" },
      "Pistacchio Puro": { name: "Pure Pistachio", desc: "stone-roasted Bronte pistachio with a pinch of Cervia sea salt" },
      "Crema di Nicolò": { name: "Nicolò's Custard", desc: "traditional egg custard infused with lemon zest and Bourbon vanilla" },
      "Fragola di Bosco": { name: "Wild Strawberry", desc: "fresh Piedmontese wild strawberry sorbet, 100% vegan" },
      "Nocciola Piemonte": { name: "Piedmont Hazelnut", desc: "roasted Tonda Gentile Trilobata PGI hazelnuts from the Langhe" }
    }
  },
  fr: {
    page_title: "Gelateria d'Antan Turin | Trois Cônes Gambero Rosso",
    dock_title: "Choisir le Style",
    dock_sub: "Choisissez parmi les 3 refontes de Gelateria d'Antan",
    theme_modern: "Moderne",
    theme_futuristic: "Futuriste",
    theme_retro: "Rétro",
    city: "Turin",
    nav_about: "À Propos",
    nav_shop: "La Glacerie",
    nav_services: "Services",
    nav_contact: "Contact",
    hero_badge: "Trois Cônes Gambero Rosso",
    hero_title: "La glace est ma passion et je la fais avec excellence !",
    hero_desc: "Je m’appelle Nicolò Arietti et j’unis savoir-faire artisanal et créativité pour créer un gelato unique en son genre.",
    cta_visit: "Nous rendre visite",
    cta_discover: "Découvrir la fabrication",
    award_1_title: "Trois Cônes Gambero Rosso",
    award_1_desc: "Reconnus parmi les meilleurs glaciers d’Italie",
    award_2_title: "Ingrédients Locaux",
    award_2_desc: "Matières premières sélectionnées et de saison",
    award_3_title: "Soins & Intolérances",
    award_3_desc: "Large choix sans lactose et sans gluten",
    prod_sub: "Haute Qualité",
    prod_title: "Notre Production",
    prod_desc: "Chaque création naît d’ingrédients ultra-frais, du respect des saisons et d’une touche d’innovation gastronomique.",
    card_1_title: "Gelato Artisanal & Gastronomique",
    card_1_desc: "Le grand classique italien revisité avec créativité ainsi que nos glaces gastronomiques conçues pour la haute cuisine.",
    card_2_title: "Gâteaux Glacés & Semifreddi",
    card_2_desc: "Génoise moelleuse associée à des mousses et semifreddi d’exception, parfaits pour anniversaires et réceptions.",
    card_2_cta: "Commander →",
    card_3_title: "Monoportions Parfaites",
    card_3_desc: "Petits chefs-d’œuvre de pâtisserie glacée : cœur de génoise enrobé de glaçages gourmets et parfums signatures.",
    card_4_title: "Biscuits Secs & Granités",
    card_4_desc: "Biscuits artisanaux du four Favro de Susa et granités siciliens aux vrais fruits frais pour rafraîchir l’été.",
    srv_sub: "Au-delà du cornet",
    srv_title: "Nos Services",
    srv_1_title: "Cours de Glacerie",
    srv_1_desc: "Nous partageons l’art du gelato artisanal lors d’ateliers dédiés aux passionnés et futurs professionnels.",
    srv_2_title: "Traiteur Événementiel",
    srv_2_desc: "Nous apportons notre chariot à glaces ou buffets lors de vos moments précieux : mariages, fêtes privées et entreprises.",
    srv_3_title: "Production Sur Mesure",
    srv_3_desc: "Nous concevons des recettes exclusives de glaces artisanales pour restaurants étoilés, bistrots et groupes hôteliers.",
    lab_sub: "Le Laboratoire de Nicolò",
    lab_title: "Composez Votre Accord",
    lab_desc: "Expérimentez les parfums emblématiques de Gelateria d'Antan et créez votre combinaison idéale.",
    lab_select: "Choisir un Parfum",
    fl_1: "Chocolat Noir",
    fl_2: "Pistache de Bronte",
    fl_3: "Crème aux Œufs Classique",
    fl_4: "Fraise des Bois",
    fl_5: "Noisette du Piémont",
    lab_cone_prefix: "Votre cornet :",
    lab_pairing: "Accord :",
    lab_empty: "Choisissez un parfum ci-dessus pour commencer !",
    since_2008: "Depuis 2008",
    about_sub: "Notre Histoire",
    about_title: "L’Artisan Glacier",
    about_p1: "Je m’appelle Nicolò Arietti et depuis toujours je prépare la chose la plus gourmande qui existe... le Gelato !",
    about_p2: "Mon aventure officielle a débuté le 1er mai 2008 avec l’ouverture de <strong>Gelati d'Antan</strong> à Turin. Ma philosophie bannit les bases industrielles au profit des meilleures matières premières.",
    about_p3: "Cette exigence nous a valu les prestigieux <strong>Trois Cônes du Gambero Rosso</strong>, récompensant notre dévouement, notre créativité et notre passion quotidienne.",
    stat_years: "Ans de Savoir-Faire",
    stat_natural: "Naturel",
    stat_cones_num: "3 Cônes",
    contact_sub: "Nous rendre visite",
    contact_title: "Infos & Contact",
    lbl_address: "Adresse",
    lbl_phone: "Téléphone",
    google_review: "Laisser un Avis Google",
    hours_title: "Horaires d’Ouverture",
    day_mon: "Lundi",
    day_tue: "Mardi",
    day_wed: "Mercredi",
    day_thu: "Jeudi",
    day_fri: "Vendredi",
    day_sat: "Samedi",
    day_sun: "Dimanche",
    footer_tagline: "Le véritable gelato artisanal à Turin.",
    privacy: "Confidentialité",
    cookies: "Politique Cookies",
    footer_copy: "&copy; 2026 Gelateria d'Antan. Tous droits réservés.",
    themes: {
      modern: {
        title: "Esthétique Éditoriale & Minimaliste",
        text: "Mise en page aérée aux contrastes typographiques raffinés (Serif élégante et Sans-Serif géométrique) et palette organique terre cuite."
      },
      futuristic: {
        title: "Laboratoire Cryo-Gelato (Alchimie du Froid)",
        text: "Expérience digitale en Dark Mode, détails HUD, néons cyan et magenta, typographie futuriste et fond animé de particules."
      },
      retro: {
        title: "La Dolce Vita (Ambiance Années 50/60)",
        text: "Un voyage nostalgique sur la Riviera italienne : teintes pastel chaleureuses (pistache, fraise, crème), contours marqués et esprit affiche vintage."
      }
    },
    flavors: {
      "Fondente d'Antan": { name: "Chocolat Noir d'Antan", desc: "cacao intense, notes chaleureuses de rhum et zeste d’orange" },
      "Pistacchio Puro": { name: "Pistache Pure", desc: "pistache de Bronte torréfiée sur pierre et pointe de sel de Cervia" },
      "Crema di Nicolò": { name: "Crème de Nicolò", desc: "crème traditionnelle aux œufs infusée au zeste de citron et vanille Bourbon" },
      "Fragola di Bosco": { name: "Fraise des Bois", desc: "sorbet frais aux fraises des bois du Piémont, 100 % végan" },
      "Nocciola Piemonte": { name: "Noisette du Piémont", desc: "noisette Tonda Gentile Trilobata IGP des Langhe torréfiée" }
    }
  }
};

function getInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (I18N[urlLang]) return urlLang;
    const saved = (localStorage.getItem('gelato_lang') || '').toLowerCase();
    if (I18N[saved]) return saved;
  } catch (e) {}
  return 'it';
}

function setLanguage(lang) {
  if (!I18N[lang]) lang = 'it';
  currentLang = lang;
  try { localStorage.setItem('gelato_lang', lang); } catch (e) {}
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  renderThemeDetails(currentTheme);
  updateMixerVisual();
}

// --- DYNAMIC FONT REGISTRY ---
const themeFonts = {
  modern: 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap',
  futuristic: 'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Grotesk:wght@300;400;600;700&display=swap',
  retro: 'https://fonts.googleapis.com/css2?family=Italiana&family=Lora:ital,wght@0,400;0,600;1,400&display=swap'
};

const fontLinks = {};

function loadThemeFonts(theme) {
  if (fontLinks[theme]) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = themeFonts[theme];
  document.head.appendChild(link);
  fontLinks[theme] = link;
}

function renderThemeDetails(theme) {
  const detailsContainer = document.getElementById('theme-details');
  const tInfo = I18N[currentLang].themes[theme];
  if (detailsContainer && tInfo) {
    detailsContainer.innerHTML = `
      <span class="theme-desc-title">${tInfo.title}</span>
      <p class="theme-desc-text">${tInfo.text}</p>
    `;
  }
}

function switchTheme(theme) {
  if (theme === currentTheme && document.body.classList.contains(`theme-${theme}`)) {
    renderThemeDetails(theme);
    return;
  }

  document.body.style.opacity = '0.3';

  setTimeout(() => {
    loadThemeFonts(theme);
    document.body.className = '';
    document.body.classList.add(`theme-${theme}`);
    currentTheme = theme;

    document.querySelectorAll('.dock-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-theme-${theme}`);
    if (activeBtn) activeBtn.classList.add('active');

    renderThemeDetails(theme);

    const canvas = document.getElementById('futuristic-bg');
    if (theme === 'futuristic') {
      canvas.style.display = 'block';
      startParticleAnimation();
    } else {
      canvas.style.display = 'none';
      stopParticleAnimation();
    }

    document.body.style.transition = 'opacity 0.4s ease';
    document.body.style.opacity = '1';
  }, 200);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
  loadThemeFonts('modern');
  currentLang = getInitialLanguage();
  initGelatoMixer();
  setLanguage(currentLang);
  renderThemeDetails('modern');
  setupMobileMenu();
});

// --- MOBILE MENU ---
function setupMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      toggle.classList.toggle('active');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        toggle.classList.remove('active');
      });
    });
  }
}

const style = document.createElement('style');
style.textContent = `
  @media (max-width: 768px) {
    .main-nav {
      display: none;
      position: absolute;
      top: var(--header-height);
      left: 0;
      width: 100%;
      background: var(--bg-surface);
      border-bottom: 2px solid var(--primary-color);
      padding: 20px 0;
      box-shadow: var(--shadow-md);
    }
    .main-nav.active {
      display: block;
      animation: fadeInNav 0.3s ease;
    }
    .main-nav ul {
      flex-direction: column;
      gap: 20px;
    }
    .mobile-menu-toggle.active span:nth-child(1) {
      transform: translateY(8px) rotate(45deg);
    }
    .mobile-menu-toggle.active span:nth-child(2) {
      opacity: 0;
    }
    .mobile-menu-toggle.active span:nth-child(3) {
      transform: translateY(-8px) rotate(-45deg);
    }
  }
  @keyframes fadeInNav {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// --- INTERACTIVE GELATO MIXER ---
function initGelatoMixer() {
  activeScoops = [
    { name: "Pistacchio Puro", color: "#9ab99c" },
    { name: "Nocciola Piemonte", color: "#e4d2cc" },
    { name: "Fondente d'Antan", color: "#3c2f2f" }
  ];
  updateMixerVisual();
}

function selectFlavor(btnElement) {
  const flavorName = btnElement.getAttribute('data-flavor');
  const color = btnElement.getAttribute('data-color');

  if (activeScoops.length >= 3) {
    activeScoops.shift();
  }
  activeScoops.push({ name: flavorName, color: color });

  document.querySelectorAll('.flavor-btn').forEach(btn => btn.classList.remove('active'));
  activeScoops.forEach(scoop => {
    const activeBtn = document.querySelector(`.flavor-btn[data-flavor="${scoop.name}"]`);
    if (activeBtn) activeBtn.classList.add('active');
  });

  updateMixerVisual();
}

function updateMixerVisual() {
  const scoopBottom = document.getElementById('scoop-bottom');
  const scoopMid = document.getElementById('scoop-mid');
  const scoopTop = document.getElementById('scoop-top');
  const textLabel = document.getElementById('selected-flavors-text');
  if (!textLabel) return;

  const elementMap = [scoopBottom, scoopMid, scoopTop];
  elementMap.forEach(el => {
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(20px)';
    }
  });

  activeScoops.forEach((scoop, index) => {
    const scoopEl = elementMap[index];
    if (scoopEl) {
      scoopEl.style.backgroundColor = scoop.color;
      scoopEl.style.color = scoop.color;
      setTimeout(() => {
        scoopEl.style.opacity = '1';
        scoopEl.style.transform = 'translateX(-50%) translateY(0)';
      }, index * 150);
    }
  });

  const dict = I18N[currentLang];
  if (activeScoops.length > 0) {
    const names = activeScoops.map(s => (dict.flavors[s.name] ? dict.flavors[s.name].name : s.name)).join(' + ');
    const details = activeScoops.map(s => (dict.flavors[s.name] ? dict.flavors[s.name].desc : '')).filter(Boolean).join(', ');
    textLabel.innerHTML = `${names}<br><span style="font-size: 0.85rem; font-weight: normal; color: var(--text-muted); display: block; margin-top: 8px;">${dict.lab_pairing} ${details}.</span>`;
  } else {
    textLabel.textContent = dict.lab_empty;
  }
}

// --- FUTURISTIC CANVAS PARTICLE SYSTEM ---
function startParticleAnimation() {
  const canvas = document.getElementById('futuristic-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particles = [];
  const maxParticles = 65;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.5 ? '#00f0ff' : '#ff007f';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function handleResize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', handleResize);

  function animate() {
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.02)';
    ctx.lineWidth = 1;
    const gridSize = 80;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${1 - dist / 100})`;
          ctx.stroke();
        }
      }
    }

    canvasAnimId = requestAnimationFrame(animate);
  }

  animate();

  canvas.cleanup = () => {
    window.removeEventListener('resize', handleResize);
  };
}

function stopParticleAnimation() {
  if (canvasAnimId) {
    cancelAnimationFrame(canvasAnimId);
    canvasAnimId = null;
  }
  const canvas = document.getElementById('futuristic-bg');
  if (canvas && canvas.cleanup) {
    canvas.cleanup();
  }
}
