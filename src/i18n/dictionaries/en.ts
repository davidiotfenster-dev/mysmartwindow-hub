import type { Dictionary } from './es'

const en: Dictionary = {
  meta: {
    title: 'IoT Fenster — Home automation for windows, blinds and enclosures',
    description:
      'Electronics and IoT engineering for window and door manufacturers. Control blinds, windows and awnings with Connect and the MySmartWindow app.',
  },

  nav: {
    home: 'Home',
    recursos: 'Resources',
    videos: 'Videos',
    dispositivos: 'Devices',
    ingenieria: 'Engineering',
    ecosistemas: 'Ecosystems',
    distribuidores: 'Where to buy',
    noticias: 'News',
    soporte: 'Support',
    app: 'App',
    contacto: 'Contact',
    areaCliente: 'Client Area',
    menu: 'Menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
  },

  common: {
    search: 'Search',
    searchPlaceholder: 'Search a manual, a video, a device…',
    close: 'Close',
    viewAll: 'View all',
    download: 'Download',
    open: 'Open',
    preview: 'Preview',
    watch: 'Watch video',
    watchOnYoutube: 'Watch on YouTube',
    readMore: 'Read more',
    loading: 'Loading…',
    back: 'Back',
    new: 'New',
    filters: 'Filters',
    clearFilters: 'Clear filters',
    results: 'results',
    result: 'result',
    noResults: 'No results',
    noResultsHint: 'Try different terms or remove a filter.',
    all: 'All',
    category: 'Category',
    type: 'Type',
    device: 'Device',
    updated: 'Updated',
    views: 'views',
    unavailable: 'Unavailable',
    unavailableHint: 'This document is not published yet. Write to us and we will send it over.',
    copyLink: 'Copy link',
    copied: 'Link copied',
    grid: 'Grid',
    list: 'List',
    commandHint: 'to search',
  },

  hero: {
    badge: 'MySmartWindow App',
    title: 'Everything your',
    titleAccent: 'Connect',
    titleEnd: 'can do for you',
    subtitle:
      'Control your enclosures wherever you are, whenever you want, with whoever you choose. We gathered every manual, video and card in one place that is actually searchable.',
    ctaPrimary: 'Explore resources',
    ctaSecondary: 'Watch tutorials',
    statManuals: 'Manuals',
    statVideos: 'Video tutorials',
    statCards: 'Step-by-step cards',
    statCategories: 'Categories',
    scroll: 'Scroll',
    blindUp: 'Raise the blind',
    blindStop: 'Stop the blind',
    blindDown: 'Lower the blind',
    blindToggle: 'Pulsar: raise or lower the blind',
    ledToggle: 'Turn the Pulsar LED on or off',
    lockToggle: 'Lock or unlock the physical button',
  },

  pillars: {
    eyebrow: 'Your way into the ecosystem',
    title: 'Three formats, one same answer',
    subtitle: 'Choose how you prefer to learn. The content is the same; the format is up to you.',
    manual: {
      title: 'Manuals',
      description: 'Illustrated guides with the full step by step, split by typology and category.',
      bullet1: 'Real illustrations and screenshots',
      bullet2: 'Organised by category',
      bullet3: 'Downloadable as PDF',
    },
    video: {
      title: 'Videos',
      description: 'Video tutorials with on-screen guidance, grouped into playlists.',
      bullet1: 'Synced with the channel',
      bullet2: 'Playlists',
      bullet3: 'Play without leaving the site',
    },
    card: {
      title: 'Cards',
      description: 'One-page summaries with simple instructions for using the devices.',
      bullet1: 'One page, one goal',
      bullet2: 'Perfect to print',
      bullet3: 'Straight to the point',
    },
  },

  explorer: {
    eyebrow: 'What do you need?',
    title: 'Resource hub',
    subtitle: 'Search across all the training material. Filter by category, format or device.',
    searchLabel: 'Search the resource hub',
    resultsFor: 'Results for',
    showing: 'Showing',
    of: 'of',
    sortRelevance: 'Relevance',
    sortRecent: 'Most recent',
    sortAZ: 'A–Z',
    sortBy: 'Sort by',
    shareSearch: 'Share this search',
    categoryIntro: 'Browse the materials by category',
    deviceQuestion: 'Which device do you have?',
    browseAll: 'View all documents',
    backToCategories: 'All categories',
  },

  videos: {
    eyebrow: 'MySmartWindow channel',
    title: 'Video tutorials',
    subtitle:
      'Automatically synced with our YouTube channel: when we publish a video, it shows up here.',
    latest: 'Latest videos from the channel',
    playlists: 'Playlists',
    fromCatalog: 'From the resource hub',
    visitChannel: 'Visit the channel',
    subscribe: 'Subscribe',
    sourceApi: 'Synced through the YouTube Data API',
    sourceRss: 'Synced through the channel public feed',
    sourceNone: 'YouTube could not be reached. Showing the local catalogue.',
    syncedAt: 'Last sync',
    empty: 'There are no videos to show right now.',
  },

  devices: {
    eyebrow: 'Hardware',
    title: 'Devices in the ecosystem',
    subtitle: 'Every piece of engineering, with its documentation one click away.',
    resourcesFor: 'Resources for this device',
    noResources: 'There is no device-specific material yet.',
    seeProduct: 'Product page',
    soonEyebrow: 'Coming soon',
    soonTitle: 'New products on the way',
    soonText: 'We keep designing: the next device in the ecosystem is already on the drawing board.',
    soonCta: 'Be the first to know',
  },

  ecosystems: {
    eyebrow: 'Integrations',
    title: 'Works with what you already have',
    subtitle:
      'Look for our brand to integrate IoT Fenster devices into the ecosystems you already use at home.',
    guides: 'guides available',
    guide: 'guide available',
  },

  partners: {
    eyebrow: 'Distributors and installers',
    title: 'Where to buy',
    subtitle:
      'IoT Fenster does not sell directly to the public: MySmartWindow devices reach your home through official distributors, window manufacturers and installers. Tell us who you are and we will show you the shortest way.',
    noOnlineNotice:
      'Online purchase is not available: each distributor handles orders through their own sales team.',
    brandsLabel: 'Brands they distribute',
    visitSite: 'Visit website',
    contact: 'Contact',
    country: 'Country',
    metaTitle: 'Where to buy MySmartWindow: distributors and installers',
    metaDescription:
      'Where to buy IoT Fenster devices to automate windows and blinds: official distributors, what to do as a homeowner and everything you need as an installer.',
    profilesTitle: 'Who are you?',
    profiles: {
      home: { title: 'I am a homeowner', text: 'I want to automate the windows or blinds in my home.', cta: 'How to get it' },
      installer: { title: 'I am an installer', text: 'I fit windows, blinds or electrics and want to offer MySmartWindow.', cta: 'What you need' },
      maker: { title: 'I make window systems', text: 'I want to build home automation into the windows I produce.', cta: 'Let’s talk' },
    },
    distributorsTitle: 'Official distributors',
    distributorsText: 'They handle orders for our devices. Get in touch with the one closest to you.',
    homeTitle: 'If you are a homeowner',
    homeText: 'Three steps and your blinds go up on their own.',
    homeSteps: [
      { title: 'Talk to whoever fits your windows', text: 'Your joiner, window installer or trusted electrician can order the devices from an official distributor and fit them for you.' },
      { title: 'Choose what to control', text: 'Motorised blinds, windows or awnings: each one takes its controller, and if you want a wall switch, the C-WALL.' },
      { title: 'Download the app', text: 'MySmartWindow is free for iOS and Android: control everything from your phone, set schedules and link it to Alexa and Google Home.' },
    ],
    homeNote: 'Questions before you take the step? Write to us and we will guide you.',
    installerTitle: 'If you are an installer',
    installerText: 'Everything you need to fit MySmartWindow with no surprises, and a warranty that has your back.',
    installerPerks: {
      manuals: { title: 'Installation manuals', text: 'The guide for every device, in PDF and in three languages.' },
      videos: { title: 'Video tutorials', text: 'Pairing and setup step by step, on video.' },
      support: { title: 'Technical support', text: 'A team that answers when something does not add up on site.' },
      warranty: { title: '5-year warranty', text: 'On all our devices, from the CONNECT EVO to the C-PULSAR.' },
    },
    installerCta: 'Order from a distributor',
    makerTitle: 'Do you make windows or window systems?',
    makerText: 'We work with you from the design stage so the automation fits your joinery. Tell us what you make and we will explain how it fits.',
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'Can I buy online?', a: 'No. IoT Fenster does not sell directly to the public and has no online shop: orders are handled by official distributors, who work with window manufacturers and installers.' },
      { q: 'How much does it cost?', a: 'It depends on the device, how many windows you want to control and the installation. Your installer or the distributor will give you a quote. The MySmartWindow app is free.' },
      { q: 'Can I install it myself?', a: 'The devices are wired to the motor and to the mains, so we recommend having them fitted by a professional. Once installed, pairing them with the app is easy and we explain it on video.' },
      { q: 'I am an installer, how do I start?', a: 'Contact an official distributor to place your order and take a look at the installation manuals and videos. If any technical question comes up, our support team will help.' },
    ],
  },

  values: {
    eyebrow: 'Why IoT Fenster',
    title: 'Engineering you notice every day',
    warranty: {
      title: 'Warranty',
      description:
        'We design quality devices, built to last and requiring barely any maintenance.',
    },
    usability: {
      title: 'Usability',
      description:
        'Our enclosure engineering is designed to make life easier for manufacturers and end users alike.',
    },
    support: {
      title: 'Support',
      description:
        'We provide technical support to prevent issues and keep the technology running properly.',
    },
  },

  news: {
    eyebrow: 'What is new',
    title: 'News',
    subtitle: 'Enclosure engineering and specialised home automation.',
    readArticle: 'Read the article',
    minRead: 'min read',
    related: 'Keep reading',
    aboutDevice: 'News about the {name}',
    fromBlog: 'From the blog',
    empty: 'No news published yet.',
    backToNews: 'Back to news',
  },

  faq: {
    eyebrow: 'Quick answers',
    title: 'Frequently asked questions',
    subtitle: 'What you ask us the most, answered in two lines.',
    stillNeedHelp: 'Still need a hand?',
    contactUs: 'Write to us',
  },

  contact: {
    eyebrow: 'Let us talk',
    title: 'Contact',
    subtitle: 'Tell us what you need and a real person will get back to you.',
    name: 'Name',
    email: 'Email',
    company: 'Company (optional)',
    phone: 'Phone',
    phoneOptional: 'Phone (optional)',
    subject: 'Subject',
    message: 'Message',
    messagePlaceholder: 'Describe your question in as much detail as you can…',
    consent: 'I have read and accept the privacy policy.',
    consentLink: 'Read the policy',
    submit: 'Send message',
    sending: 'Sending…',
    success: 'Message sent. We will get back to you as soon as possible.',
    error: 'It could not be sent. Please try again in a moment.',
    profile: 'Who are you?',
    profiles: {
      manufacturer: 'Manufacturer',
      distributor: 'Distributor',
      installer: 'Installer',
      user: 'End user',
    },
    subjects: {
      support: 'Technical support',
      commercial: 'Sales enquiry',
      docs: 'Documentation',
      other: 'Other',
    },
    errors: {
      name: 'Tell us your name.',
      email: 'We need a valid email.',
      phone: 'Please leave a valid phone number so we can call you.',
      profile: 'Tell us where you are writing from.',
      subject: 'Pick a subject.',
      message: 'Tell us a bit more (at least 10 characters).',
      consent: 'We need your consent to reply.',
    },
  },

  newsletter: {
    title: 'What is new',
    subtitle:
      'Subscribe and get the latest news on enclosure engineering and specialised home automation!',
    placeholder: 'Your email',
    submit: 'Subscribe!',
    success: 'Done! You are subscribed.',
    error: 'Check the email and try again.',
  },

  newsletterPrompt: {
    eyebrow: 'MySmartWindow newsletter',
    title: 'Get the most out of your smart shutters',
    text: 'Be the first to hear about new guides, app tips and what we launch next.',
    points: 'New guides and videos, as soon as they are out\nTips to automate with Alexa, Google Home and IFTTT\nLaunches and news, before anyone else',
    button: 'Sign me up',
    placeholder: 'Your email',
    finePrint: 'No spam: only when there is something useful. Unsubscribe any time.',
    privacy: 'Privacy',
    dismiss: 'Not now',
    close: 'Close',
    success: 'Done! You are in. We will write when there is something worth reading.',
    error: 'It could not be sent. Check the email and try again.',
  },

  footer: {
    tagline: 'IoT engineering for enclosures.',
    quickLinks: 'Quick links',
    resources: 'Resources',
    social: 'IoT Fenster is also on social media.',
    legal: 'Legal',
    privacy: 'Privacy policy',
    notice: 'Legal notice',
    cookies: 'Cookies',
    warranty: 'Warranty',
    cookieSettings: 'Cookie settings',
    rights: 'All rights reserved.',
    trustSpain: 'Designed and manufactured in Spain',
    trustEurope: 'European regulatory compliance',
    trustAws: 'Cloud infrastructure on AWS',
  },

  legal: {
    eyebrow: 'Legal information',
    lastUpdated: 'Last updated',
    contents: 'Contents',
    related: 'Other legal documents',
  },

  cookies: {
    title: 'Cookies',
    text: 'We save your preferences and use optional analytics cookies to measure visits and improve the site. You can accept or reject them. YouTube videos only set their cookies if you press play.',
    accept: 'Accept',
    reject: 'Reject',
    more: 'Cookie policy',
  },

  notFound: {
    title: 'Nothing here',
    subtitle: 'The page you are looking for moved, or never existed.',
    cta: 'Go to the resource hub',
    home: 'Back home',
  },

  assistant: {
    title: 'Assistant',
    subtitle: 'Two clicks and you are where you need to be',
    restart: 'Start again',
    close: 'Close',
    root: 'Hi! What do you need?',
    optProblem: 'Something is not working',
    optDocs: 'I am looking for a manual or a video',
    optBuy: 'I want to buy it',
    optDevices: 'Show me the devices',
    askDevice: 'Which device?',
    optOtherDevice: 'Another one, or not sure',
    deviceAnswer:
      'There you have its manuals, videos and cards. If that does not solve it, write to us and we will look into it with you.',
    goDevice: 'See its resources',
    goAllDevices: 'See every device',
    askFormat: 'How do you prefer to learn it?',
    formatAnswer: 'Taking you to the search with that filter already applied.',
    goResources: 'See the list',
    askProfile: 'Who are you?',
    proAnswer: 'Great. Leave us your details and the sales team will get back to you.',
    goContact: 'Open the form',
    userAnswer:
      'We do not sell directly to end users: our official distributors do.',
    goPartners: 'See distributors',
    devicesAnswer: 'This is the whole ecosystem, each device with its documentation.',
    whatsappSales: 'Ask on WhatsApp',
    whatsappSupport: 'Report the issue on WhatsApp',
    // Pulsarito, el botón del asistente: etiqueta, cierre del bocadillo y los mensajes
    // que suelta de vez en cuando (3 de ayuda y 6 datos reales de la tarifa).
    pulsarito: {
      label: 'Pulsarito · Open help',
      closeMessage: 'Close message',
      messages: [
        'Need help? Press me and I’ll give you a hand.',
        'Looking for something? Ask me about manuals, videos or devices.',
        'Questions about your device? I’m here.',
        'All our devices come with a 5-year warranty.',
        'Our devices connect over Wi-Fi 6, Bluetooth, Zigbee, Matter and Thread.',
        'The Witooth remote lasts 2 years on a single battery.',
        'The Pulsar installs with a single 11 mm drill hole.',
        'The C-WALL has an ambient RGB LED with 25 lights.',
        'We are based at the Fuente Álamo Technology Park, in Murcia.',
      ],
      // Solo en Navidad (del 1 de diciembre al 6 de enero): el primero es el saludo
      // con el que abre y el resto se mezclan con los de arriba.
      christmasMessages: [
        'Happy holidays from all of us at IoT Fenster!',
        'Like my hat? I get to keep it until January 6.',
      ],
    },
  },

  engineering: {
    eyebrow: 'Engineering',
    title: 'The whole solution, under one roof',
    subtitle:
      'Electronics, firmware, cloud and app: every layer of the MySmartWindow ecosystem is designed here. That is why they fit together, and why we answer for them.',
    homeCta: 'See how we do it',
    layers: {
      hardware: {
        title: 'Electronics',
        description:
          'We design our own devices to live inside the window profile, not hanging off a wall.',
      },
      firmware: {
        title: 'Firmware',
        description:
          'The logic lives in the device: it keeps working when the connection drops, and updates over the air without touching the window.',
      },
      cloud: {
        title: 'Cloud',
        description:
          'Every enclosure has its digital twin: its real state, right now, from the living room or from the other side of the world.',
      },
      app: {
        title: 'App',
        description:
          'MySmartWindow is ours, not a borrowed app. And whatever it does not cover integrates through our API or with Alexa, Google Home and IFTTT.',
      },
    },
    reasonsTitle: 'What changes when one engineering team owns it all',
    reasons: {
      fit: {
        title: 'It fits your profile, not the other way around',
        description:
          'We work with the manufacturer from the design stage, so the device fits their joinery without redesigning it.',
      },
      single: {
        title: 'One single contact',
        description:
          'When the electronics, the firmware and the app come from the same team, there is no passing the buck between suppliers: the answer comes from here.',
      },
      evolves: {
        title: 'It improves after installation',
        description:
          'Updates reach the installed device over the air: new features without changing the hardware.',
      },
    },
    ctaTitle: 'Do you manufacture or distribute enclosures?',
    ctaText: 'Tell us which profile you work with and we will show you how the ecosystem fits.',
    ctaButton: 'Talk to us',
  },

  app: {
    eyebrow: 'The app',
    title: 'MySmartWindow: one control for the whole enclosure',
    seoTitle: 'MySmartWindow App for Smart Shutters and Windows | IoT Fenster',
    seoDescription:
      'Download the free MySmartWindow app for iOS and Android: raise and lower your shutters from anywhere, get real-time alerts and use it with Alexa and Google Home.',
    subtitle:
      'IoT Fenster’s own app to control your shutters, sensors and alarms from anywhere, with every window’s digital twin always at hand.',
    downloadTitle: 'Download it for free on iPhone and Android',
    manualButton: 'App user manual',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    features: {
      twin: {
        title: 'Digital twin',
        description:
          'Every enclosure has an exact replica inside the app: its real-time status, whether you check it from the living room or from the other side of the world.',
      },
      lock: {
        title: 'Lock mode',
        description:
          'Block physical or remote control of a device when you do not want anyone moving it: handy for rentals, hotels or when there are children at home.',
      },
      lighting: {
        title: 'Lighting',
        description:
          'Control the lighting connected to your IoT Fenster devices from the same app, alongside the shutter and the rest of the sensors.',
      },
      remote: {
        title: 'Remote control',
        description:
          'Open, close and position the motorised shutter from anywhere in the world with an internet connection.',
      },
      alerts: {
        title: 'Real-time alerts',
        description:
          'Get notified about your home’s wellbeing, energy efficiency and security as soon as it happens.',
      },
      ecosystems: {
        title: 'Alexa, Google Home and IFTTT',
        description:
          'Add your devices to a wider smart-home ecosystem without giving up control from the app itself.',
      },
    },
    ctaTitle: 'Don’t have an IoT Fenster device yet?',
    ctaText: 'Discover the devices compatible with MySmartWindow.',
    ctaButton: 'View devices',
  },

  contactChannels: {
    eyebrow: 'Direct contact',
    sales: {
      title: 'Sales inquiry',
      description: 'Pricing, catalog and availability for your project.',
      emailCta: 'Send an email',
      whatsappCta: 'Chat on WhatsApp',
    },
    support: {
      title: 'Technical support',
      description: 'Already have a device installed and something is wrong?',
      emailCta: 'Send an email',
      whatsappCta: 'Chat on WhatsApp',
    },
  },

  /** Paginas rescatadas del WordPress corporativo que se retira. */
  team: {
    eyebrow: 'Who builds it',
    title: 'The team',
    subtitle: 'The people who design, build and maintain the MySmartWindow ecosystem.',
    linkedinLabel: '{name} on LinkedIn',
    ctaTitle: 'Want to work with us?',
    ctaText: 'Tell us about your project and we will tell you straight whether we can help.',
  },

  consulting: {
    eyebrow: 'Services',
    title: 'IoT innovation consulting',
    subtitle: 'We work with manufacturers who want to connect their products and do not know where to start.',
    // Lo que ve Google en el resultado: el titulo de arriba es el H1 de la pagina
    metaTitle: 'IoT consulting for window and door manufacturers',
    metaDescription:
      'IoT innovation consulting: we help manufacturers connect their products, from the idea and compliance to network and app design.',
    ctaTitle: 'Tell us your idea',
    ctaText: 'We will assess whether it has legs and what it would take to bring it to market.',
  },

  homeAutomation: {
    eyebrow: 'Home automation',
    title: 'Home automation for window and door systems',
    subtitle: 'What smart windows and smart blinds are, what they are for and what can be automated in doors, windows, blinds and awnings.',
    // Lo que ve Google en el resultado: el titulo de arriba es el H1 de la pagina
    metaTitle: 'Smart windows and smart blinds: home automation guide',
    metaDescription:
      'What a smart window is and what you need for smart blinds and roller shutters: control from your phone, schedules, alerts, Alexa and Google Home. A guide by IoT Fenster.',
    ctaTitle: 'Do you manufacture window systems?',
    ctaText: 'We will show you how to build our automation into what you already produce.',
  },

  consultingPage: {
    lead: 'IoT Fenster Consulting',
    leadTitle: 'We believe in your ideas',
    leadText:
      'We set up IoT Fenster Consulting to work alongside companies that want to connect their products. We know what your ideas are worth, and we want to be part of them.',
    servicesTitle: 'Where we come in',
    services: {
      needs: {
        title: 'Needs analysis',
        description:
          'We look at what your company actually needs and explore the real potential of your ideas and products.',
      },
      goals: {
        title: 'Goals and targets',
        description:
          'We help you set reachable targets so your IoT project starts on solid ground.',
      },
      compliance: {
        title: 'Regulatory compliance',
        description:
          'We make sure the project meets the standards and regulations that apply to it.',
      },
      materials: {
        title: 'Material selection',
        description:
          'We guide you through choosing materials, weighing durability, performance and specifications.',
      },
      network: {
        title: 'Network events',
        description:
          'We detect and respond to what happens on the network, with answers for security, reliability and privacy.',
      },
      design: {
        title: 'Design guidance',
        description:
          'We bring design judgement: strength, efficiency and the look of the product and everything in it.',
      },
    },
    aboutTitle: 'Build success',
    aboutText:
      'The Internet of Things connects devices through software and built-in sensors that let them communicate, gather data and share it. It brings together connectivity, sensors, devices and people, so humans and machines understand each other. That connection opens up new ground at home, at work and at play.',
    precisionTitle: 'Precision and efficiency from the start',
    precisionText:
      'However complex your project, we guide you through the whole process. A tailored approach and a deep understanding of how each piece behaves.',
    closingTitle: 'Why good guidance pays off',
    closingText:
      'With the right consulting you develop your ideas within a legal and safety framework, and you avoid the mistakes that hold a project back. What you get is a business model that fits how people live today.',
    processTitle: 'How we work',
    processSubtitle: 'From the idea to the connected product, with one team from start to finish.',
    steps: [
      {
        title: 'We listen to your idea',
        description:
          'You tell us which product you want to connect and why. We assess whether it has potential and what it would take to bring it to market.',
      },
      {
        title: 'We define the project',
        description:
          'We set achievable goals, review the regulations that apply and choose materials and connectivity.',
      },
      {
        title: 'We design every layer',
        description:
          'Electronics, firmware, cloud and app come from the same team, designed so the device fits into your joinery without redesigning it.',
      },
      {
        title: 'We take it to market',
        description:
          'We stay with you until the product works in the end customer’s home, with the MySmartWindow app or integrated into your own ecosystem.',
      },
    ],
    whyTitle: 'Why IoT Fenster',
    why: [
      {
        title: 'In-house engineering',
        description:
          'We are not just consultants: we design our own devices, their firmware, the cloud and the app. Our advice comes from what we have already put on the market.',
      },
      {
        title: 'Made in Spain, EU compliant',
        description:
          'We design and manufacture in Spain, and we take care of European regulatory compliance from day one of the project.',
      },
      {
        title: 'Works with what people already use',
        description:
          'What we connect works with Alexa, Google Home and IFTTT, as well as with our own app.',
      },
      {
        title: '5-year warranty',
        description:
          'Our devices come with a 5-year warranty: the same standard we apply to the projects we support.',
      },
    ],
    faqTitle: 'IoT consulting: frequently asked questions',
    faq: [
      {
        q: 'What is IoT consulting?',
        a: 'It means helping a company connect its products to the internet: assessing whether the idea has potential, which regulations apply, which materials and network are needed and what the app that controls them will be like.',
      },
      {
        q: 'Who is this consulting for?',
        a: 'For manufacturers of windows, doors, shutters, awnings and other enclosures who want to add connectivity to their products, even if they do not yet know where to start.',
      },
      {
        q: 'Do I need an existing product or a technical team?',
        a: 'No. We can start from an idea: we assess its potential, set achievable goals and guide you through every step of the process.',
      },
      {
        q: 'What does it include?',
        a: 'Needs analysis, goal setting, regulatory compliance, material selection, network security and reliability, and design advice.',
      },
      {
        q: 'Can you also develop the device and the app?',
        a: 'Yes. We design the electronics, the firmware, the cloud and the MySmartWindow app, and we work with the manufacturer from the design stage so the device fits their joinery.',
      },
      {
        q: 'How do we get started?',
        a: 'Write to us through the contact form and tell us your idea. We will tell you whether it has potential and what it would take to bring it to market.',
      },
    ],
  },

  homeAutomationPage: {
    pillarsTitle: 'Automate your products',
    pillars: {
      vision: {
        title: 'Vision and future',
        description:
          'Home automation adapts to the world and to what society needs. This is the new era of window and door systems.',
      },
      design: {
        title: 'Innovative design',
        description:
          'Simplicity, elegance and better manufacturing: that is why automation matters more every year.',
      },
      connectivity: {
        title: 'Connectivity',
        description:
          'It lets you control window systems from different devices and applications.',
      },
    },
    whatTitle: 'What is home automation for window systems?',
    whatText:
      'Home automation for window systems means applying automated systems to whatever closes a home or a building: doors, windows, blinds, curtains or awnings. It lets you control and manage them intelligently.',
    whatText2:
      'It brings comfort, security and energy efficiency, because you can operate them remotely or let them operate themselves. With sensors, actuators and control systems you can program movement, opening and closing, and the position of blinds and curtains, all together or one by one.',
    controlTitle: 'You are in control',
    remoteTitle: 'Remote control',
    remoteText:
      'We design automation you can control from anywhere in the world. Our mobile apps are there to operate, automate and keep an eye on your window systems.',
    remoteText2:
      'It can also take sensors that detect light, temperature, humidity or presence, and trigger whatever is needed according to what each person wants.',
    devicesCta: 'See the devices',
    smartTitle: 'What is a smart window?',
    smartText:
      'A smart window is a window, or the blind, roller shutter or awning that goes with it, that you operate without touching it: from your phone, by voice or automatically. What makes it smart is not the glass or the frame, but a controller that connects its motor to your home WiFi.',
    smartText2:
      'With that controller the window runs on schedules, tells you what is happening and works with assistants such as Alexa and Google Home or with services such as IFTTT. It is the most practical side of home automation for window systems.',
    stepsTitle: 'What do you need for smart blinds?',
    steps: {
      motor: {
        title: 'A motorised window system',
        text: 'The blind, window or awning has to be driven by a motor. That is what you then control remotely.',
      },
      controller: {
        title: 'A Connect controller',
        text: 'It connects the motor to your home WiFi. If you also want a wall switch, the C-WALL controls one or several window systems without reaching for your phone.',
      },
      app: {
        title: 'The MySmartWindow app',
        text: 'Free for iOS and Android: raise and lower from anywhere, set schedules, get alerts and link it to Alexa and Google Home.',
      },
    },
  },

  /** Plantillas de metadatos que antes estaban escritas a mano en castellano. */
  seoMeta: {
    resourceDescription: '{type} on {category} for {device}.',
    allDevices: 'MySmartWindow devices',
    deviceResources: '{count} resources: manuals, video tutorials and step-by-step cards.',
    deviceResource: '{count} resource: manuals, video tutorials and step-by-step cards.',
    keywords: ['home automation', 'window systems'],
    productCategory: 'Home automation for window systems',
  },

}

export default en
