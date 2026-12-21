/**
 * Central wedding configuration.
 * Every name, date, venue, message and image on the site is read from here.
 * The values below are placeholders — replace them with your real details.
 */

export const weddingConfig = {
  bride: {
    name: 'Atreyee',
    nameBengali: 'আত্রেয়ী',
    fullName: 'Atreyee',
    initial: 'A',
    parents: 'Daughter of Mr. Gouranga Das & Mrs. Kamala Das',
    description:
      'A lover of Rabindrasangeet, old Kolkata bookshops and monsoon evenings. She believes every story worth telling begins with a cup of tea and an open window.',
<<<<<<< HEAD
    image: '/images/atreyee.png',
=======
    image: '/images/bride.png',
>>>>>>> a7c8c704a48f83067b99c91ff4faa052d848672c
    imageAlt: 'Portrait of the bride in a red Banarasi saree with traditional gold jewellery',
  },
  groom: {
    name: 'Shouvik',
    nameBengali: 'শৌভিক',
    fullName: 'Shouvik',
    initial: 'S',
    parents: 'Son of Mr. Dibyendu Das & Mrs. Subrata Das',
    description:
      'An architect who sketches the city on napkins and never says no to a plate of kosha mangsho. Gentle, curious and endlessly devoted to the people he loves.',
<<<<<<< HEAD
    image: '/images/shouvikdas.png',
=======
    image: '/images/groom.png',
>>>>>>> a7c8c704a48f83067b99c91ff4faa052d848672c
    imageAlt: 'Portrait of the groom in an ivory silk panjabi and white shola topor',
  },

  event: {
    title: 'Wedding Reception',
    titleBengali: 'বৌভাত ও প্রীতিভোজ',
    /** ISO 8601 with timezone offset — drives the countdown and displayed date. */
    dateTime: '2027-01-28T19:00:00+05:30',
    timeLabel: '7:00 PM onwards',
    timeZone: 'Asia/Kolkata',
    dressCode: 'Traditional Indian attire',
  },

  venue: {
    name: 'Hotel City Tower',
    heroName: 'Hotel City Tower, Burdwan',
    addressLines: ['85, G.T. Road', 'Burdwan, West Bengal 713101', 'India'],
    /** Used for the embedded map and the navigation link. Use a precise address or "lat,lng". */
    mapQuery: 'Hotel City Tower, 85, G.T. Road, Burdwan, West Bengal 713101, India',
  },

  intro: {
    blessing: 'বধূবরণ',
    invitationLine:
      'Together with our families, we request the pleasure of your gracious presence at our Wedding Reception.',
  },

  celebration: {
    heading: 'এক নতুন পথচলার সূচনা',
    headingTranslation: 'The beginning of a new journey',
    messageBengali:
      'দুটি হৃদয়, দুটি পরিবার, আর অগণিত আশীর্বাদ — আজ বাঁধা পড়ছে এক সুতোয়। মা-বাবার স্নেহ, গুরুজনদের আশীর্বাদ আর প্রিয়জনদের ভালোবাসাকে সঙ্গী করে আমরা শুরু করছি জীবনের এক নতুন অধ্যায়।',
    messageEnglish:
      'Two hearts, two families and a lifetime of blessings, woven together into a single thread. With the affection of our parents, the blessings of our elders and the love of everyone dear to us, we begin a new chapter of our lives. Your presence on this joyous evening would be the most cherished gift of all.',
  },

  families: {
    message:
      'With hearts full of joy and the blessings of our elders, we warmly invite you and your loved ones to grace the wedding reception of our beloved son Shouvik and his bride Atreyee, and to share in an evening of love, music and togetherness as we welcome her into our home.',
    groomFamily: {
      label: 'With love & blessings',
      names: ['Mr. Dibyendu Das & Mrs. Subrata Das', 'and the entire Das family'],
    },
  },

  gallery: [
<<<<<<< HEAD
    { src: '/images/couple2.png', alt: 'Somewhere between the river and the sky, we found our forever.', layout: 'feature' },
    { src: '/images/couple1.png', alt: 'The bride covering her face with betel leaves during shubho drishti', layout: 'tall' },
=======
    { src: '/images/gallery-2.png', alt: 'The couple in the courtyard of a heritage Kolkata mansion at golden hour', layout: 'wide' },
    { src: '/images/gallery-3.png', alt: 'The bride covering her face with betel leaves during shubho drishti', layout: 'tall' },
>>>>>>> a7c8c704a48f83067b99c91ff4faa052d848672c
    { src: '/images/gallery-1.png', alt: 'Close-up of the couple holding hands, the bride wearing alta and shankha pola', layout: 'square' },
    { src: '/images/gallery-4.png', alt: 'Bengali wedding details: shola topor, conch shell, alta and flowers', layout: 'square' },
    { src: '/images/gallery-5.png', alt: 'The couple laughing together along a riverside ghat at dusk', layout: 'wide' },
    { src: '/images/gallery-6.png', alt: 'Reception hall decorated with tuberose garlands and brass lamps', layout: 'tall' },
  ] as const,

  footer: {
    closingLine: 'With love and blessings, we look forward to celebrating with you.',
    greetingBengali: 'সাদর আমন্ত্রণ ও আন্তরিক শুভেচ্ছা।',
  },

  music: {
    /**
     * Optional path to an audio file in /public (e.g. "/audio/shehnai.mp3").
     * When empty, a soft generative tanpura-and-flute melody is synthesised in the browser.
     */
<<<<<<< HEAD
    src: '/audios/backgroundMusic.mp3',
=======
    src: '',
>>>>>>> a7c8c704a48f83067b99c91ff4faa052d848672c
  },

  rsvp: {
    maxAttendees: 8,
    respondBy: 'Kindly respond by 31 January 2027',
  },
} as const

export type WeddingConfig = typeof weddingConfig

const eventDate = new Date(weddingConfig.event.dateTime)

export const formattedEvent = {
  date: eventDate,
  day: new Intl.DateTimeFormat('en-IN', { weekday: 'long', timeZone: weddingConfig.event.timeZone }).format(eventDate),
  longDate: new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: weddingConfig.event.timeZone,
  }).format(eventDate),
  dayNumber: new Intl.DateTimeFormat('en-IN', { day: '2-digit', timeZone: weddingConfig.event.timeZone }).format(eventDate),
  month: new Intl.DateTimeFormat('en-IN', { month: 'long', timeZone: weddingConfig.event.timeZone }).format(eventDate),
  year: new Intl.DateTimeFormat('en-IN', { year: 'numeric', timeZone: weddingConfig.event.timeZone }).format(eventDate),
}

export const mapLinks = {
  embed: `https://www.google.com/maps?q=${encodeURIComponent(weddingConfig.venue.mapQuery)}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(weddingConfig.venue.mapQuery)}`,
}
