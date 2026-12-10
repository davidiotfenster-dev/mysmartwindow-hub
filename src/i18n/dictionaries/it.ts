import type { Dictionary } from './es'

const it: Dictionary = {
  meta: {
    title: 'IoT Fenster — Domotica per finestre, tapparelle e serramenti',
    description:
      'Ingegneria elettronica e IoT per i produttori di serramenti. Controlla tapparelle, finestre e tende da sole con Connect e l’app MySmartWindow.',
  },

  nav: {
    home: 'Home',
    recursos: 'Risorse',
    videos: 'Video',
    dispositivos: 'Dispositivi',
    ingenieria: 'Ingegneria',
    ecosistemas: 'Ecosistemi',
    distribuidores: 'Dove acquistare',
    noticias: 'Notizie',
    soporte: 'Supporto',
    app: 'App',
    contacto: 'Contatti',
    areaCliente: 'Area Cliente',
    menu: 'Menu',
    closeMenu: 'Chiudi menu',
    skipToContent: 'Vai al contenuto',
  },

  common: {
    search: 'Cerca',
    searchPlaceholder: 'Cerca un manuale, un video, un dispositivo…',
    close: 'Chiudi',
    viewAll: 'Vedi tutto',
    download: 'Scarica',
    open: 'Apri',
    preview: 'Anteprima',
    watch: 'Guarda il video',
    watchOnYoutube: 'Guarda su YouTube',
    readMore: 'Leggi di più',
    loading: 'Caricamento…',
    back: 'Indietro',
    new: 'Nuovo',
    filters: 'Filtri',
    clearFilters: 'Azzera filtri',
    results: 'risultati',
    result: 'risultato',
    noResults: 'Nessun risultato',
    noResultsHint: 'Prova con altri termini o rimuovi un filtro.',
    all: 'Tutti',
    category: 'Categoria',
    type: 'Tipo',
    device: 'Dispositivo',
    updated: 'Aggiornato',
    views: 'visualizzazioni',
    unavailable: 'Non disponibile',
    unavailableHint: 'Questo documento non è ancora pubblicato. Scrivici e te lo inviamo.',
    copyLink: 'Copia link',
    copied: 'Link copiato',
    grid: 'Griglia',
    list: 'Elenco',
    commandHint: 'per cercare',
  },

  hero: {
    badge: 'App MySmartWindow',
    title: 'Tutto quello che il tuo',
    titleAccent: 'Connect',
    titleEnd: 'può fare per te',
    subtitle:
      'Controlla le tue chiusure dove vuoi, quando vuoi e con chi vuoi. Abbiamo raccolto ogni manuale, video e scheda in un unico posto, finalmente ricercabile.',
    ctaPrimary: 'Esplora le risorse',
    ctaSecondary: 'Guarda i videotutorial',
    statManuals: 'Manuali',
    statVideos: 'Videotutorial',
    statCards: 'Schede passo passo',
    statCategories: 'Categorie',
    scroll: 'Scorri',
    blindUp: 'Alzare la tapparella',
    blindStop: 'Fermare la tapparella',
    blindDown: 'Abbassare la tapparella',
    blindToggle: 'Pulsar: alzare o abbassare la tapparella',
    ledToggle: 'Accendere o spegnere il LED del Pulsar',
    lockToggle: 'Bloccare o sbloccare il pulsante fisico',
  },

  pillars: {
    eyebrow: 'Il tuo ingresso nell’ecosistema',
    title: 'Tre formati, un’unica risposta',
    subtitle: 'Scegli come preferisci imparare. Il contenuto è lo stesso; il formato lo decidi tu.',
    manual: {
      title: 'Manuali',
      description: 'Guide illustrate con tutto il passo passo, divise per tipologia e categoria.',
      bullet1: 'Illustrazioni e schermate reali',
      bullet2: 'Organizzati per categoria',
      bullet3: 'Scaricabili in PDF',
    },
    video: {
      title: 'Video',
      description: 'Videotutorial con indicazioni a schermo, raggruppati in playlist.',
      bullet1: 'Sincronizzati con il canale',
      bullet2: 'Playlist',
      bullet3: 'Si guardano senza uscire dal sito',
    },
    card: {
      title: 'Schede',
      description: 'Riepiloghi di una pagina con indicazioni semplici per l’uso dei dispositivi.',
      bullet1: 'Una pagina, un obiettivo',
      bullet2: 'Ideali da stampare',
      bullet3: 'Linguaggio diretto',
    },
  },

  explorer: {
    eyebrow: 'Cosa ti serve?',
    title: 'Centro risorse',
    subtitle: 'Cerca in tutto il materiale formativo. Filtra per categoria, formato o dispositivo.',
    searchLabel: 'Cerca nel centro risorse',
    resultsFor: 'Risultati per',
    showing: 'Mostrando',
    of: 'di',
    sortRelevance: 'Rilevanza',
    sortRecent: 'Più recenti',
    sortAZ: 'A–Z',
    sortBy: 'Ordina per',
    shareSearch: 'Condividi questa ricerca',
    categoryIntro: 'Consulta i materiali per categoria',
    deviceQuestion: 'Quale dispositivo hai?',
    browseAll: 'Vedi tutti i documenti',
    backToCategories: 'Tutte le categorie',
  },

  videos: {
    eyebrow: 'Canale MySmartWindow',
    title: 'Videotutorial',
    subtitle:
      'Sincronizzati automaticamente con il nostro canale YouTube: quando pubblichiamo un video, compare qui.',
    latest: 'Ultimi video del canale',
    playlists: 'Playlist',
    fromCatalog: 'Dal centro risorse',
    visitChannel: 'Visita il canale',
    subscribe: 'Iscriviti',
    sourceApi: 'Sincronizzato con YouTube Data API',
    sourceRss: 'Sincronizzato con il feed pubblico del canale',
    sourceNone: 'Non è stato possibile contattare YouTube. Mostriamo il catalogo locale.',
    syncedAt: 'Ultima sincronizzazione',
    empty: 'Non ci sono video da mostrare al momento.',
  },

  devices: {
    eyebrow: 'Hardware',
    title: 'Dispositivi dell’ecosistema',
    subtitle: 'Ogni pezzo di ingegneria, con la sua documentazione a un clic.',
    resourcesFor: 'Risorse per questo dispositivo',
    noResources: 'Non c’è ancora materiale specifico per questo dispositivo.',
    seeProduct: 'Scheda prodotto',
    soonEyebrow: 'Prossimamente',
    soonTitle: 'Nuovi prodotti in arrivo',
    soonText: 'Continuiamo a progettare: il prossimo dispositivo dell’ecosistema è già sul tavolo.',
    soonCta: 'Scoprilo per primo',
  },

  ecosystems: {
    eyebrow: 'Integrazioni',
    title: 'Funziona con quello che hai già',
    subtitle:
      'Cerca il nostro marchio per integrare i dispositivi IoT Fenster negli ecosistemi che già usi in casa.',
    guides: 'guide disponibili',
    guide: 'guida disponibile',
  },

  partners: {
    eyebrow: 'Distributori e installatori',
    title: 'Dove acquistare',
    subtitle:
      'IoT Fenster non vende direttamente al pubblico: i dispositivi MySmartWindow arrivano a casa tua tramite distributori ufficiali, produttori di finestre e installatori. Dicci chi sei e ti indichiamo la strada più breve.',
    noOnlineNotice:
      'Non è possibile acquistare online: ogni distributore gestisce gli ordini tramite il proprio team commerciale.',
    brandsLabel: 'Marchi distribuiti',
    visitSite: 'Visita il sito',
    contact: 'Contatta',
    country: 'Paese',
    metaTitle: 'Dove acquistare MySmartWindow: distributori e installatori',
    metaDescription:
      'Dove acquistare i dispositivi IoT Fenster per domotizzare finestre e tapparelle: distributori ufficiali, cosa fare se sei un privato e tutto ciò che serve se sei un installatore.',
    profilesTitle: 'Chi sei?',
    profiles: {
      home: { title: 'Sono un privato', text: 'Voglio domotizzare le finestre o le tapparelle di casa mia.', cta: 'Come ottenerlo' },
      installer: { title: 'Sono un installatore', text: 'Monto finestre, tapparelle o impianti elettrici e voglio offrire MySmartWindow.', cta: 'Cosa ti serve' },
      maker: { title: 'Produco serramenti', text: 'Voglio integrare la domotica nelle finestre che produco.', cta: 'Parliamone' },
    },
    distributorsTitle: 'Distributori ufficiali',
    distributorsText: 'Gestiscono gli ordini dei nostri dispositivi. Contatta quello più vicino a te.',
    homeTitle: 'Se sei un privato',
    homeText: 'Tre passi e le tue tapparelle salgono da sole.',
    homeSteps: [
      { title: 'Parla con chi ti monta le finestre', text: 'Il tuo serramentista, installatore di finestre o elettricista di fiducia può ordinare i dispositivi a un distributore ufficiale e montarteli.' },
      { title: 'Scegli cosa controllare', text: 'Tapparelle, finestre o tende da sole motorizzate: ognuna ha il suo controller e, se vuoi un comando a parete, c’è il C-WALL.' },
      { title: 'Scarica l’app', text: 'MySmartWindow è gratuita per iOS e Android: controlli tutto dal telefono, programmi orari e la colleghi ad Alexa e Google Home.' },
    ],
    homeNote: 'Dubbi prima di fare il passo? Scrivici e ti orientiamo.',
    installerTitle: 'Se sei un installatore',
    installerText: 'Tutto ciò che serve per montare MySmartWindow senza sorprese, e una garanzia che ti copre le spalle.',
    installerPerks: {
      manuals: { title: 'Manuali di installazione', text: 'La guida di ogni dispositivo, in PDF e in tre lingue.' },
      videos: { title: 'Videotutorial', text: 'Associazione e configurazione passo dopo passo, in video.' },
      support: { title: 'Assistenza tecnica', text: 'Un team che risponde quando in cantiere qualcosa non torna.' },
      warranty: { title: '5 anni di garanzia', text: 'Su tutti i nostri dispositivi, dal CONNECT EVO al C-PULSAR.' },
    },
    installerCta: 'Ordina da un distributore',
    makerTitle: 'Produci finestre o serramenti?',
    makerText: 'Lavoriamo con te fin dal progetto perché la domotica entri nel tuo serramento. Raccontaci cosa produci e ti spieghiamo come si integra.',
    faqTitle: 'Domande frequenti',
    faq: [
      { q: 'Si può acquistare online?', a: 'No. IoT Fenster non vende direttamente al pubblico e non ha un negozio online: gli ordini sono gestiti dai distributori ufficiali, che lavorano con produttori di finestre e installatori.' },
      { q: 'Quanto costa?', a: 'Dipende dal dispositivo, da quanti serramenti vuoi controllare e dall’installazione. Te lo dirà il tuo installatore o il distributore con un preventivo. L’app MySmartWindow è gratuita.' },
      { q: 'Posso installarlo da solo?', a: 'I dispositivi sono collegati al motore e all’impianto elettrico, quindi consigliamo di farli montare da un professionista. Una volta installati, associarli all’app è semplice e lo spieghiamo in video.' },
      { q: 'Sono un installatore, come inizio?', a: 'Contatta un distributore ufficiale per fare l’ordine e dai un’occhiata ai manuali e ai video di installazione. Se ti sorge qualsiasi dubbio tecnico, la nostra assistenza ti aiuta.' },
    ],
  },

  values: {
    eyebrow: 'Perché IoT Fenster',
    title: 'Ingegneria che si nota ogni giorno',
    warranty: {
      title: 'Garanzia',
      description:
        'Progettiamo dispositivi di qualità, duraturi e che richiedono pochissima manutenzione.',
    },
    usability: {
      title: 'Usabilità',
      description:
        'La nostra ingegneria per chiusure è pensata per semplificare la vita a produttori e utenti finali.',
    },
    support: {
      title: 'Supporto',
      description:
        'Forniamo supporto tecnico per evitare problemi e garantire il corretto funzionamento della tecnologia.',
    },
  },

  news: {
    eyebrow: 'Novità',
    title: 'Notizie',
    subtitle: 'Ingegneria per chiusure e domotica specializzata.',
    readArticle: 'Leggi l’articolo',
    minRead: 'min di lettura',
    related: 'Continua a leggere',
    aboutDevice: 'Notizie sul {name}',
    fromBlog: 'Dal blog',
    empty: 'Nessuna notizia pubblicata.',
    backToNews: 'Torna alle notizie',
  },

  faq: {
    eyebrow: 'Risposte rapide',
    title: 'Domande frequenti',
    subtitle: 'Quello che ci chiedete di più, risolto in due righe.',
    stillNeedHelp: 'Hai ancora bisogno di aiuto?',
    contactUs: 'Scrivici',
  },

  contact: {
    eyebrow: 'Parliamone',
    title: 'Contatti',
    subtitle: 'Raccontaci cosa ti serve e ti risponde una persona vera.',
    name: 'Nome',
    email: 'Email',
    company: 'Azienda (facoltativo)',
    phone: 'Telefono',
    phoneOptional: 'Telefono (facoltativo)',
    subject: 'Oggetto',
    message: 'Messaggio',
    messagePlaceholder: 'Descrivi la tua richiesta nel modo più dettagliato possibile…',
    consent: 'Ho letto e accetto l’informativa sulla privacy.',
    consentLink: 'Leggi l’informativa',
    submit: 'Invia messaggio',
    sending: 'Invio in corso…',
    success: 'Messaggio inviato. Ti rispondiamo il prima possibile.',
    error: 'Non è stato possibile inviare. Riprova tra un momento.',
    profile: 'Chi sei?',
    profiles: {
      manufacturer: 'Produttore',
      distributor: 'Distributore',
      installer: 'Installatore',
      user: 'Utente finale',
    },
    subjects: {
      support: 'Supporto tecnico',
      commercial: 'Richiesta commerciale',
      docs: 'Documentazione',
      other: 'Altro',
    },
    errors: {
      name: 'Dicci come ti chiami.',
      email: 'Serve un’email valida.',
      phone: 'Lasciaci un numero di telefono valido per poterti chiamare.',
      profile: 'Dicci da dove ci scrivi.',
      subject: 'Scegli un oggetto.',
      message: 'Raccontaci qualcosa in più (almeno 10 caratteri).',
      consent: 'Ci serve il tuo consenso per risponderti.',
    },
  },

  newsletter: {
    title: 'Novità',
    subtitle:
      'Iscriviti e ricevi le ultime notizie su ingegneria per chiusure e domotica specializzata!',
    placeholder: 'La tua email',
    submit: 'Iscriviti!',
    success: 'Fatto! Sei iscritto.',
    error: 'Controlla l’email e riprova.',
  },

  newsletterPrompt: {
    eyebrow: 'Newsletter MySmartWindow',
    title: 'Sfrutta al massimo le tue tapparelle smart',
    text: 'Ti avvisiamo per primo delle nuove guide, dei trucchi dell’app e di quello che lanceremo.',
    points: 'Nuove guide e video, appena pubblicati\nTrucchi per automatizzare con Alexa, Google Home e IFTTT\nLanci e novità, prima di tutti',
    button: 'Voglio riceverla',
    placeholder: 'La tua email',
    finePrint: 'Niente spam: solo quando c’è qualcosa di utile. Puoi disiscriverti quando vuoi.',
    privacy: 'Privacy',
    dismiss: 'Non ora',
    close: 'Chiudi',
    success: 'Fatto! Sei dei nostri. Ti scriveremo quando ci sarà qualcosa che vale la pena.',
    error: 'Non è stato possibile inviarla. Controlla l’email e riprova.',
  },

  footer: {
    tagline: 'Ingegneria IoT per chiusure.',
    quickLinks: 'Link rapidi',
    resources: 'Risorse',
    social: 'IoT Fenster è anche sui social.',
    legal: 'Legale',
    privacy: 'Informativa sulla privacy',
    notice: 'Note legali',
    cookies: 'Cookie',
    warranty: 'Garanzia',
    cookieSettings: 'Impostazioni cookie',
    rights: 'Tutti i diritti riservati.',
    trustSpain: 'Progettato e fabbricato in Spagna',
    trustEurope: 'Conformità normativa europea',
    trustAws: 'Infrastruttura cloud su AWS',
  },

  legal: {
    eyebrow: 'Informazioni legali',
    lastUpdated: 'Ultimo aggiornamento',
    contents: 'Contenuti',
    related: 'Altri documenti legali',
  },

  cookies: {
    title: 'Cookie',
    text: 'Salviamo le tue preferenze e utilizziamo cookie analitici opzionali per misurare le visite e migliorare il sito. Puoi accettarli o rifiutarli. I video di YouTube attivano i loro cookie solo se premi play.',
    accept: 'Accetta',
    reject: 'Rifiuta',
    more: 'Informativa sui cookie',
  },

  notFound: {
    title: 'Qui non c’è nulla',
    subtitle: 'La pagina che cerchi è stata spostata, o non è mai esistita.',
    cta: 'Vai al centro risorse',
    home: 'Torna alla home',
  },

  assistant: {
    title: 'Assistente',
    subtitle: 'Due clic e sei dove ti serve',
    restart: 'Ricomincia',
    close: 'Chiudi',
    root: 'Ciao! Di cosa hai bisogno?',
    optProblem: 'Qualcosa non funziona',
    optDocs: 'Cerco un manuale o un video',
    optBuy: 'Voglio acquistarlo',
    optDevices: 'Mostrami i dispositivi',
    askDevice: 'Con quale dispositivo?',
    optOtherDevice: 'Un altro, o non lo so',
    deviceAnswer:
      'Lì trovi i suoi manuali, video e schede. Se così non si risolve, scrivici e lo vediamo insieme.',
    goDevice: 'Vedi le sue risorse',
    goAllDevices: 'Vedi tutti i dispositivi',
    askFormat: 'Come preferisci impararlo?',
    formatAnswer: 'Ti porto alla ricerca con quel filtro già attivo.',
    goResources: 'Vedi l’elenco',
    askProfile: 'Chi sei?',
    proAnswer: 'Perfetto. Lasciaci i tuoi dati e ti risponde il team commerciale.',
    goContact: 'Apri il modulo',
    userAnswer:
      'Noi non vendiamo direttamente all’utente finale: lo fanno i nostri distributori ufficiali.',
    goPartners: 'Vedi distributori',
    devicesAnswer: 'Questo è l’ecosistema completo, ogni dispositivo con la sua documentazione.',
    whatsappSales: 'Chiedere su WhatsApp',
    whatsappSupport: 'Segnalare il problema su WhatsApp',
    // Pulsarito, el botón del asistente: etiqueta, cierre del bocadillo y los mensajes
    // que suelta de vez en cuando (3 de ayuda y 6 datos reales de la tarifa).
    pulsarito: {
      label: 'Pulsarito · Apri l’aiuto',
      closeMessage: 'Chiudi il messaggio',
      messages: [
        'Hai bisogno di aiuto? Premimi e ti do una mano.',
        'Cerchi qualcosa? Chiedimi di manuali, video o dispositivi.',
        'Dubbi sul tuo dispositivo? Sono qui.',
        'Tutti i nostri dispositivi hanno 5 anni di garanzia.',
        'I nostri dispositivi si collegano via Wi-Fi 6, Bluetooth, Zigbee, Matter e Thread.',
        'Il telecomando Witooth dura 2 anni con una sola batteria.',
        'Il Pulsar si installa con un unico foro da 11 mm.',
        'Il C-WALL ha un LED ambientale RGB con 25 luci.',
        'Siamo nel Parco Tecnologico di Fuente Álamo, a Murcia.',
      ],
      // Solo en Navidad (del 1 de diciembre al 6 de enero): el primero es el saludo
      // con el que abre y el resto se mezclan con los de arriba.
      christmasMessages: [
        'Buone feste da tutti noi di IoT Fenster!',
        'Ti piace il mio cappello? Me lo tengo fino all’Epifania.',
      ],
    },
  },

  engineering: {
    eyebrow: 'Ingegneria',
    title: 'La soluzione completa, sotto lo stesso tetto',
    subtitle:
      'Elettronica, firmware, cloud e applicazione: ogni livello dell’ecosistema MySmartWindow è progettato qui. Per questo si incastrano tra loro, e per questo ne rispondiamo.',
    homeCta: 'Scopri come lo facciamo',
    layers: {
      hardware: {
        title: 'Elettronica',
        description:
          'Progettiamo i nostri dispositivi perché vivano dentro il profilo del serramento, non appesi alla parete.',
      },
      firmware: {
        title: 'Firmware',
        description:
          'La logica vive nel dispositivo: continua a lavorare anche se cade la connessione, e si aggiorna via etere senza toccare il serramento.',
      },
      cloud: {
        title: 'Cloud',
        description:
          'Ogni chiusura ha il suo gemello digitale: il suo stato reale, in tempo reale, dal salotto o dall’altra parte del mondo.',
      },
      app: {
        title: 'Applicazione',
        description:
          'MySmartWindow è nostra, non un’app in prestito. E ciò che non copre si integra tramite API o con Alexa, Google Home e IFTTT.',
      },
    },
    reasonsTitle: 'Cosa cambia quando una sola ingegneria controlla tutto',
    reasons: {
      fit: {
        title: 'Si adatta al tuo profilo, non il contrario',
        description:
          'Lavoriamo con il produttore fin dalla progettazione, perché il dispositivo entri nel suo serramento senza riprogettarlo.',
      },
      single: {
        title: 'Un solo interlocutore',
        description:
          'Quando elettronica, firmware e app escono dallo stesso team, non c’è palla da rimbalzare tra fornitori: la risposta arriva da qui.',
      },
      evolves: {
        title: 'Migliora dopo l’installazione',
        description:
          'Gli aggiornamenti arrivano via etere al dispositivo già montato: nuove funzioni senza cambiare l’hardware.',
      },
    },
    ctaTitle: 'Produci o distribuisci serramenti?',
    ctaText: 'Dicci con quale profilo lavori e ti raccontiamo come si incastra l’ecosistema.',
    ctaButton: 'Parliamone',
  },

  app: {
    eyebrow: 'L’app',
    title: 'MySmartWindow: un solo comando per tutto il serramento',
    seoTitle: 'App MySmartWindow per tapparelle e finestre | IoT Fenster',
    seoDescription:
      'Scarica gratis l’app MySmartWindow per iOS e Android: alza e abbassa le tapparelle ovunque tu sia, ricevi avvisi in tempo reale e usala con Alexa e Google Home.',
    subtitle:
      'L’app proprietaria di IoT Fenster per controllare tapparelle, sensori e allarmi da qualsiasi luogo, con il gemello digitale di ogni finestra sempre a portata di mano.',
    downloadTitle: 'Scaricala gratis per iPhone e Android',
    manualButton: 'Manuale d’uso dell’app',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    features: {
      twin: {
        title: 'Gemello digitale',
        description:
          'Ogni serramento ha la sua replica esatta dentro l’app: il suo stato reale, in tempo reale, che tu lo guardi dal salotto o dall’altra parte del mondo.',
      },
      lock: {
        title: 'Modalità lucchetto',
        description:
          'Blocca il controllo fisico o remoto di un dispositivo quando non vuoi che nessuno lo muova: utile in affitti, hotel o con bambini in casa.',
      },
      lighting: {
        title: 'Illuminazione',
        description:
          'Controlla l’illuminazione collegata ai tuoi dispositivi IoT Fenster dalla stessa app, insieme alla tapparella e agli altri sensori.',
      },
      remote: {
        title: 'Controllo remoto',
        description:
          'Apri, chiudi e posiziona la tapparella motorizzata da qualsiasi parte del mondo con una connessione a internet.',
      },
      alerts: {
        title: 'Avvisi in tempo reale',
        description:
          'Ricevi notifiche sul benessere, l’efficienza energetica e la sicurezza della tua casa non appena accadono.',
      },
      ecosystems: {
        title: 'Alexa, Google Home e IFTTT',
        description:
          'Aggiungi i tuoi dispositivi a un ecosistema domotico più ampio, senza rinunciare al controllo dalla stessa app.',
      },
    },
    ctaTitle: 'Non hai ancora un dispositivo IoT Fenster?',
    ctaText: 'Scopri i dispositivi compatibili con MySmartWindow.',
    ctaButton: 'Vedi i dispositivi',
  },

  contactChannels: {
    eyebrow: 'Contatto diretto',
    sales: {
      title: 'Richiesta commerciale',
      description: 'Prezzi, catalogo e disponibilità per il tuo progetto.',
      emailCta: 'Scrivi un\'email',
      whatsappCta: 'Scrivi su WhatsApp',
    },
    support: {
      title: 'Assistenza tecnica',
      description: 'Hai già un dispositivo installato e qualcosa non va?',
      emailCta: 'Scrivi un\'email',
      whatsappCta: 'Scrivi su WhatsApp',
    },
  },

  /** Paginas rescatadas del WordPress corporativo que se retira. */
  team: {
    eyebrow: 'Chi lo realizza',
    title: 'Il team',
    subtitle: 'Le persone che progettano, costruiscono e mantengono l’ecosistema MySmartWindow.',
    linkedinLabel: '{name} su LinkedIn',
    ctaTitle: 'Vuoi lavorare con noi?',
    ctaText: 'Raccontaci il tuo progetto e ti diremo con franchezza se possiamo aiutarti.',
  },

  consulting: {
    eyebrow: 'Servizi',
    title: 'Consulenza di innovazione IoT',
    subtitle: 'Affianchiamo i produttori che vogliono connettere i propri prodotti e non sanno da dove cominciare.',
    // Lo que ve Google en el resultado: el titulo de arriba es el H1 de la pagina
    metaTitle: 'Consulenza IoT per produttori di serramenti',
    metaDescription:
      'Consulenza di innovazione IoT: aiutiamo i produttori a connettere i propri prodotti, dall’idea alla conformità fino al design di rete e app.',
    ctaTitle: 'Raccontaci la tua idea',
    ctaText: 'Valutiamo se ha prospettive e cosa servirebbe per portarla sul mercato.',
  },

  homeAutomation: {
    eyebrow: 'Domotica',
    title: 'Domotica per serramenti',
    subtitle: 'Che cos’è, a cosa serve e cosa si può automatizzare in finestre, porte, tapparelle e tende da sole.',
    // Lo que ve Google en el resultado: el titulo de arriba es el H1 de la pagina
    metaTitle: 'Domotica per serramenti: cos’è e cosa automatizzare',
    metaDescription:
      'Cos’è la domotica per serramenti e cosa serve per avere finestre e tapparelle intelligenti: controllo dal telefono, orari, avvisi, Alexa e Google Home. Guida di IoT Fenster.',
    ctaTitle: 'Produci serramenti?',
    ctaText: 'Ti spieghiamo come integrare la nostra domotica in ciò che già produci.',
  },

  consultingPage: {
    lead: 'IoT Fenster Consulting',
    leadTitle: 'Crediamo nelle tue idee',
    leadText:
      'Abbiamo creato IoT Fenster Consulting per affiancare le aziende che vogliono connettere i propri prodotti. Sappiamo quanto valgono le tue idee e vogliamo farne parte.',
    servicesTitle: 'Dove ti affianchiamo',
    services: {
      needs: {
        title: 'Analisi delle esigenze',
        description:
          'Analizziamo le necessità della tua azienda ed esploriamo il potenziale reale delle tue idee e dei tuoi prodotti.',
      },
      goals: {
        title: 'Obiettivi e traguardi',
        description:
          'Ti aiutiamo a fissare obiettivi raggiungibili per avviare il tuo progetto IoT su basi solide.',
      },
      compliance: {
        title: 'Conformità normativa',
        description:
          'Ci occupiamo di far sì che il progetto rispetti le normative e i regolamenti che lo riguardano.',
      },
      materials: {
        title: 'Selezione dei materiali',
        description:
          'Ti guidiamo nella scelta dei materiali, valutando durabilità, prestazioni e specifiche tecniche.',
      },
      network: {
        title: 'Eventi di rete',
        description:
          'Individuiamo e rispondiamo a ciò che accade in rete, con soluzioni di sicurezza, affidabilità e privacy.',
      },
      design: {
        title: 'Consulenza nel design',
        description:
          'Portiamo criterio progettuale: resistenza, efficienza ed estetica del prodotto e di ciò che lo compone.',
      },
    },
    aboutTitle: 'Costruisci il successo',
    aboutText:
      'L’Internet delle cose collega i dispositivi tramite software e sensori integrati che permettono di comunicare, raccogliere dati e scambiarli. Unisce connettività, sensori, apparecchi e persone, e fa sì che uomini e macchine si capiscano. Da quella connessione nascono possibilità nuove in casa, al lavoro e nel tempo libero.',
    precisionTitle: 'Precisione ed efficienza fin dall’inizio',
    precisionText:
      'Qualunque sia la complessità del tuo progetto, ti guidiamo lungo tutto il processo. Un approccio su misura e una conoscenza profonda di come si comporta ogni pezzo.',
    closingTitle: 'Perché conviene farsi affiancare',
    closingText:
      'Con una buona consulenza sviluppi le tue idee dentro un quadro legale e di sicurezza, e ti risparmi gli errori che rallentano un progetto. Il risultato è un modello di business adatto a come vive la gente oggi.',
    processTitle: 'Come lavoriamo',
    processSubtitle: 'Dall’idea al prodotto connesso, con un solo team dall’inizio alla fine.',
    steps: [
      {
        title: 'Ascoltiamo la tua idea',
        description:
          'Ci racconti quale prodotto vuoi connettere e perché. Valutiamo se ha prospettive e cosa servirebbe per portarlo sul mercato.',
      },
      {
        title: 'Definiamo il progetto',
        description:
          'Fissiamo obiettivi raggiungibili, verifichiamo le norme applicabili e scegliamo materiali e connettività.',
      },
      {
        title: 'Progettiamo ogni livello',
        description:
          'Elettronica, firmware, cloud e app nascono dallo stesso team, pensati perché il dispositivo entri nel tuo serramento senza riprogettarlo.',
      },
      {
        title: 'Lo portiamo sul mercato',
        description:
          'Ti affianchiamo finché il prodotto funziona a casa del cliente finale, con l’app MySmartWindow o integrato nel tuo ecosistema.',
      },
    ],
    whyTitle: 'Perché IoT Fenster',
    why: [
      {
        title: 'Ingegneria propria',
        description:
          'Non siamo solo consulenti: progettiamo i nostri dispositivi, il loro firmware, il cloud e l’app. Ti consigliamo partendo da ciò che abbiamo già portato sul mercato.',
      },
      {
        title: 'Fatto in Spagna, conforme alle norme UE',
        description:
          'Progettiamo e produciamo in Spagna, e curiamo la conformità alle normative europee fin dal primo giorno del progetto.',
      },
      {
        title: 'Compatibile con ciò che le persone già usano',
        description:
          'Quello che connettiamo funziona con Alexa, Google Home e IFTTT, oltre che con la nostra app.',
      },
      {
        title: 'Garanzia di 5 anni',
        description:
          'I nostri dispositivi hanno una garanzia di 5 anni: la stessa esigenza che applichiamo ai progetti che seguiamo.',
      },
    ],
    faqTitle: 'Consulenza IoT: domande frequenti',
    faq: [
      {
        q: 'Che cos’è la consulenza IoT?',
        a: 'È affiancare un’azienda nel connettere i propri prodotti a internet: valutare se l’idea ha prospettive, quali norme si applicano, quali materiali e quale rete servono e come sarà l’app che li controlla.',
      },
      {
        q: 'A chi si rivolge questa consulenza?',
        a: 'Ai produttori di finestre, porte, tapparelle, tende da sole e altri serramenti per l’edilizia che vogliono aggiungere connettività ai propri prodotti, anche se non sanno ancora da dove cominciare.',
      },
      {
        q: 'Devo avere già un prodotto o un team tecnico?',
        a: 'No. Possiamo partire da un’idea: ne valutiamo il potenziale, fissiamo obiettivi raggiungibili e ti guidiamo in ogni fase del processo.',
      },
      {
        q: 'Cosa comprende?',
        a: 'Analisi delle esigenze, definizione degli obiettivi, conformità normativa, scelta dei materiali, sicurezza e affidabilità della rete e consulenza di design.',
      },
      {
        q: 'Potete sviluppare anche il dispositivo e l’app?',
        a: 'Sì. Progettiamo l’elettronica, il firmware, il cloud e l’app MySmartWindow, e lavoriamo con il produttore fin dalla progettazione perché il dispositivo si integri nel suo serramento.',
      },
      {
        q: 'Come iniziamo?',
        a: 'Scrivici dal modulo di contatto e raccontaci la tua idea. Ti diremo se ha prospettive e cosa servirebbe per portarla sul mercato.',
      },
    ],
  },

  homeAutomationPage: {
    pillarsTitle: 'Domotizza i tuoi prodotti',
    pillars: {
      vision: {
        title: 'Visione e futuro',
        description:
          'La domotica si adatta al mondo e a ciò di cui la società ha bisogno. È la nuova era dei serramenti.',
      },
      design: {
        title: 'Design innovativo',
        description:
          'Semplicità, eleganza e produzione migliore: per questo la domotica è sempre più indispensabile.',
      },
      connectivity: {
        title: 'Connettività',
        description:
          'Permette di controllare i serramenti da dispositivi e applicazioni diversi.',
      },
    },
    whatTitle: 'Che cos’è la domotica per serramenti?',
    whatText:
      'La domotica per serramenti significa applicare sistemi automatizzati a ciò che chiude un’abitazione o un edificio: porte, finestre, tapparelle, tende o tende da sole. Permette di controllarli e gestirli in modo intelligente.',
    whatText2:
      'Offre comfort, sicurezza ed efficienza energetica, perché puoi comandarli a distanza o lasciare che si comandino da soli. Con sensori, attuatori e sistemi di controllo si programmano il movimento, l’apertura e la chiusura, e la regolazione di tapparelle e tende, tutti insieme o uno per uno.',
    controlTitle: 'Il controllo è tuo',
    remoteTitle: 'Controllo a distanza',
    remoteText:
      'Progettiamo domotica che si controlla da qualsiasi parte del mondo. Le nostre applicazioni mobili servono a comandare, automatizzare e tenere d’occhio i serramenti.',
    remoteText2:
      'Può inoltre integrare sensori che rilevano luce, temperatura, umidità o presenza, e attivano ciò che serve in base a quello di cui ciascuno ha bisogno.',
    devicesCta: 'Vedi i dispositivi',
    smartTitle: 'Che cos’è una finestra intelligente?',
    smartText:
      'Una finestra intelligente è una finestra, o la tapparella o la tenda da sole che la accompagna, che si comanda senza toccarla: dal telefono, con la voce o in automatico. A renderla intelligente non è il vetro né il profilo, ma un controller che collega il suo motore alla rete WiFi di casa.',
    smartText2:
      'Con quel controller la finestra si programma a orari, avvisa di ciò che succede e si integra con assistenti come Alexa e Google Home o con servizi come IFTTT. È il lato più pratico della domotica per serramenti.',
    stepsTitle: 'Cosa serve per avere tapparelle intelligenti?',
    steps: {
      motor: {
        title: 'Un serramento motorizzato',
        text: 'La tapparella, la finestra o la tenda da sole deve muoversi con un motore. È ciò che poi si controlla a distanza.',
      },
      controller: {
        title: 'Un controller Connect',
        text: 'Collega il motore alla WiFi di casa. Se vuoi anche un comando a parete, il C-WALL controlla uno o più serramenti senza prendere il telefono.',
      },
      app: {
        title: 'L’app MySmartWindow',
        text: 'Gratuita per iOS e Android: alzi e abbassi da qualsiasi luogo, programmi orari, ricevi avvisi e la colleghi ad Alexa e Google Home.',
      },
    },
  },

  /** Plantillas de metadatos que antes estaban escritas a mano en castellano. */
  seoMeta: {
    resourceDescription: '{type} su {category} per {device}.',
    allDevices: 'dispositivi MySmartWindow',
    deviceResources: '{count} risorse: manuali, videotutorial e schede passo passo.',
    deviceResource: '{count} risorsa: manuali, videotutorial e schede passo passo.',
    keywords: ['domotica', 'serramenti'],
    productCategory: 'Domotica per serramenti',
  },

}

export default it
