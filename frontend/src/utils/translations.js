// Translation system for the Carloren website
export const translations = {
  es: {
    // Page titles
    pageTitle: {
      home: "Carloren - Actor de voz Carlos Lorenzo",
      doblajes: "Carloren - Proyectos",
      contacto: "Carloren - Contacto",
      privacidad: "Carloren - Privacidad y cookies",
      avisoLegal: "Carloren - Aviso legal",
      notFound: "Carloren - Página no encontrada"
    },

    // Per-page meta descriptions (SEO)
    meta: {
      home: {
        description: "Carlos Lorenzo (Carloren), actor de voz y locutor profesional en Madrid. Doblaje de series, películas, videojuegos, documentales y locuciones publicitarias."
      },
      doblajes: {
        description: "Portfolio completo de doblaje de Carlos Lorenzo: series, películas, documentales, locuciones, audiolibros y videojuegos. Consulta todos sus trabajos como actor de voz."
      },
      contacto: {
        description: "Contacta con Carlos Lorenzo (Carloren) para proyectos de doblaje, locución y voz en off. Actor de voz profesional en Madrid, España."
      },
      privacidad: {
        description: "Qué datos trata la web de Carlos Lorenzo (Carloren), qué guarda en tu navegador y cómo ejercer tus derechos. Sin cookies, analítica ni publicidad."
      },
      avisoLegal: {
        description: "Datos del titular de la web de Carlos Lorenzo (Carloren), propiedad intelectual y condiciones de uso."
      },
      // Subtitle of the image shown when a category page is shared
      shareSubtitle: "Carloren · Actor de voz Carlos Lorenzo",
      doblajesCategory: {
        "Series": "Series dobladas por Carlos Lorenzo (Carloren), actor de doblaje en Madrid: anime, animación y ficción. Personajes a los que ha dado voz en cada temporada.",
        "Películas": "Películas en las que ha participado Carlos Lorenzo (Carloren) como actor de doblaje: personajes principales y voces adicionales.",
        "Documentales": "Documentales y realities doblados por Carlos Lorenzo (Carloren): voces en off, narración y voces adicionales.",
        "Locuciones": "Locuciones publicitarias y corporativas de Carlos Lorenzo (Carloren): cuñas de radio, spots y vídeos de empresa para marcas como BBVA, Repsol o Estrella Damm.",
        "Audiolibros": "Audiolibros narrados por Carlos Lorenzo (Carloren). Escucha las muestras de narración de cada título.",
        "Videojuegos": "Videojuegos en los que Carlos Lorenzo (Carloren) ha dado voz a personajes como actor de doblaje."
      }
    },

    // Navigation
    nav: {
      inicio: "Inicio",
      doblajes: "Proyectos",
      sobreMi: "Sobre mí",
      contacto: "Contacto",
      menu: "Menú",
      language: "Idioma",
      darkTheme: "Cambiar a tema oscuro",
      lightTheme: "Cambiar a tema claro",
      skipToContent: "Saltar al contenido"
    },

    // Brand carousel (home page)
    carousel: {
      previous: "Marcas anteriores",
      next: "Marcas siguientes"
    },

    // Home page
    home: {
      name: "Carlos Lorenzo",
      subtitle: "Actor de voz y locutor profesional",
      description: "Presto mi voz y doy vida a personajes en series, películas, videojuegos y más.\nYa necesites un grito desgarrador, una voz cálida y amigable, o un tono serio y profesional, cuenta conmigo.",
      featuredWorks: "Trabajos Destacados",
      moreWorks: "Más trabajos",
      demoTitle: "Demo de doblaje - Carlos Lorenzo"
    },

    // Home page: about me and FAQ. *Title* is a work's title (italics),
    // [text](/path or URL) a link; {works}, {email}, {worksPath} and
    // {contactPath} are filled in by utils/about.js
    about: {
      title: "Sobre mí",
      photoAlt: "Carlos Lorenzo «Carloren» en el estudio de grabación",
      bio: [
        "Soy Carlos Lorenzo «Carloren», actor de doblaje y locutor desde 2019, trabajando principalmente en Madrid. Doblo al castellano series, películas, anime, documentales y videojuegos; y doy voz a anuncios, vídeos corporativos y audiolibros. Llevo más de {works} trabajos.",
        "En anime soy la voz de Yuji Itadori en *Jujutsu Kaisen*, Morihito Otogi en *Witch Watch*, Kazuma Kuwabara en *Yu Yu Hakusho* y Atsushi Sendo «Akkun» en *Tokyo Revengers*. También he doblado a Spencer en *Campamento Desventura* y a Barry Allen en *Flash: Escape the Midnight Circus*. Además, he dado voz a campañas de BBVA, Repsol, Samsung, Estrella Damm y la Agencia Tributaria.",
        "Me siento cómodo con protagonistas jóvenes y anime, con personajes de carácter y acción (gritos, combates, escenas intensas), con la locución cercana para publicidad y empresa, y con la narración de documentales y audiolibros. Grabo en estudio y también desde mi home studio."
      ],
      faqTitle: "Preguntas frecuentes",
      faq: [
        {
          question: "¿Cómo puedo contratarte o pedir presupuesto?",
          answer: "Escríbeme a [{email}](mailto:{email}), o por WhatsApp o Telegram desde la [página de contacto]({contactPath}). Cuéntame el proyecto: tipo de trabajo, duración aproximada, dónde se va a usar y fechas. Te respondo con disponibilidad y presupuesto."
        },
        {
          question: "¿Grabas en remoto?",
          answer: "Sí, exceptuando el doblaje y otras modalidades recogidas en el [Convenio Colectivo de Doblaje de Madrid](https://adoma.es/convenio-y-tablas-salariales/). Grabo desde mi home studio, una cabina con tratamiento acústico y micrófono de estudio. Puedes dirigir la sesión en directo por videollamada o por SessionLink, o enviarme el texto con tus indicaciones y lo grabo por mi cuenta."
        },
        {
          question: "¿A qué personajes has doblado?",
          answer: "Entre mis papeles principales están Yuji Itadori (*Jujutsu Kaisen*), Morihito Otogi (*Witch Watch*), Kazuma Kuwabara (*Yu Yu Hakusho*), Atsushi Sendo «Akkun» (*Tokyo Revengers*), Takeuchi (*Mob Psycho 100*), Spencer (*Campamento Desventura*) y Barry Allen (*Flash: Escape the Midnight Circus*). La lista completa está en [Proyectos]({worksPath})."
        },
        {
          question: "¿Qué tipo de proyectos haces?",
          answer: "Doblaje de series, películas, anime, documentales y videojuegos. Locución publicitaria (spots de televisión, radio y redes) y corporativa. Voz en off y narración de audiolibros. Todo en castellano de España."
        }
      ]
    },

    // Privacy and cookies page. Each section's blocks are paragraphs, or a
    // list when they're an array; markup as in "about" (utils/richText.js).
    privacy: {
      title: "Privacidad y cookies",
      updated: "Última actualización: diciembre de 2026",
      sections: [
        {
          id: "responsable",
          title: "Quién es el responsable",
          blocks: [
            "El responsable de esta web y de los datos que me envíes es {legalName} (Carloren), actor de doblaje y locutor; tienes todos mis datos en el [aviso legal]({legalPath}). Puedes escribirme a [{email}](mailto:{email})."
          ]
        },
        {
          id: "datos",
          title: "Qué datos trato y para qué",
          blocks: [
            "Esta web no tiene formularios ni registro. Solo trato los datos que tú me envías al escribirme por email, WhatsApp o Telegram (tu nombre, tu forma de contacto y lo que me cuentes del proyecto) para responderte, preparar un presupuesto y, si trabajamos juntos, gestionar el encargo. La base legal es tu propia petición y, en su caso, el contrato.",
            "Los conservo mientras dure nuestra relación y, después, durante los plazos que exija la ley. No los cedo a nadie salvo obligación legal. WhatsApp y Telegram son servicios de terceros, con sus propias políticas de privacidad."
          ]
        },
        {
          id: "alojamiento",
          title: "Alojamiento y archivos",
          blocks: [
            "La web está alojada en Netlify, que, como cualquier servidor, recibe datos técnicos de cada visita (como tu dirección IP) para servir las páginas y protegerlas. Las imágenes, audios y vídeos propios se sirven desde Cloudinary. Ninguno de los dos guarda cookies en tu navegador."
          ]
        },
        {
          id: "cookies",
          title: "Cookies y almacenamiento en tu navegador",
          blocks: [
            "Esta web no usa cookies, ni analítica, ni publicidad. Solo guarda en tu navegador, en su almacenamiento local, las preferencias que eliges tú:",
            [
              "«theme»: el tema claro u oscuro, si lo cambias.",
              "«language»: el idioma, si eliges inglés, para abrir la web en inglés en tu próxima visita."
            ],
            "No caducan ni salen de tu navegador, y puedes borrarlas cuando quieras desde sus ajustes (datos de sitios web)."
          ]
        },
        {
          id: "youtube",
          title: "Vídeos de YouTube",
          blocks: [
            "Algunos vídeos están alojados en YouTube (Google). Para proteger tu privacidad, el reproductor no se carga hasta que pulsas reproducir, y lo hace en su modo de privacidad mejorada (youtube-nocookie.com). Antes solo se muestra su miniatura, que se descarga de los servidores de YouTube.",
            "Al reproducir un vídeo, YouTube recibe tu dirección IP y guarda algunos datos técnicos en tu navegador (no cookies), según la [política de privacidad de Google](https://policies.google.com/privacy). Si no quieres, basta con no reproducirlos: el resto de la web funciona igual."
          ]
        },
        {
          id: "enlaces",
          title: "Enlaces a otras webs",
          blocks: [
            "Los enlaces a redes sociales, ElDoblaje.com y otras webs llevan a sitios con sus propias políticas de privacidad y cookies."
          ]
        },
        {
          id: "derechos",
          title: "Tus derechos",
          blocks: [
            "Puedes pedirme acceder a tus datos, rectificarlos, suprimirlos, oponerte a su uso, limitarlo o llevártelos, escribiendo a [{email}](mailto:{email}). Si crees que no los he tratado bien, puedes reclamar ante la [Agencia Española de Protección de Datos](https://www.aepd.es)."
          ]
        }
      ]
    },

    // Legal notice page: owner, intellectual property, terms of use; same format as "privacy"
    legal: {
      title: "Aviso legal",
      updated: "Última actualización: diciembre de 2026",
      sections: [
        {
          id: "titular",
          title: "Titular de la web",
          blocks: [
            "Estos son los datos del titular de esta web:",
            [
              "Titular: {legalName} (Carloren)",
              "Email: [{email}](mailto:{email})",
              "Web: [carlorenvoice.com](/)"
            ]
          ]
        },
        {
          id: "objeto",
          title: "Qué es esta web",
          blocks: [
            "Esta web presenta mi trabajo como actor de doblaje y locutor y la forma de contactar conmigo. No vende nada en línea: cada trabajo y su precio se acuerdan directamente conmigo."
          ]
        },
        {
          id: "propiedad",
          title: "Propiedad intelectual",
          blocks: [
            "Los textos, el diseño y el logotipo de esta web son míos. Las obras, marcas, logotipos e imágenes de las producciones y campañas en las que he participado pertenecen a sus titulares y se muestran solo como muestra de mi trabajo.",
            "No se permite copiar, distribuir ni transformar el contenido de esta web sin autorización. En particular, mi voz y mi interpretación no pueden usarse para alimentar, entrenar o simular inteligencia artificial, como recoge la cláusula PASAVE del pie de página."
          ]
        },
        {
          id: "responsabilidad",
          title: "Enlaces y responsabilidad",
          blocks: [
            "Procuro que la información de esta web sea correcta y esté al día. Los enlaces a otras webs (redes sociales, YouTube, ElDoblaje.com…) llevan a sitios con sus propias condiciones, de cuyo contenido no soy responsable."
          ]
        },
        {
          id: "privacidad",
          title: "Privacidad y cookies",
          blocks: [
            "Cómo trato tus datos y qué guarda la web en tu navegador se explica en [Privacidad y cookies]({privacyPath})."
          ]
        },
        {
          id: "ley",
          title: "Legislación aplicable",
          blocks: [
            "Esta web y este aviso se rigen por la legislación española."
          ]
        }
      ]
    },

    // Works page ("Proyectos")
    doblajes: {
      title: "Mis trabajos en proyectos",
      subtitle: "Mi página en ElDoblaje.com",
      categories: {
        "Series": "Series",
        "Películas": "Películas",
        "Documentales": "Documentales",
        "Locuciones": "Locuciones",
        "Audiolibros": "Audiolibros",
        "Videojuegos": "Videojuegos"
      },
      moreWorks: "Otros trabajos",
      search: {
        label: "Buscar trabajos",
        placeholder: "Buscar por título o personaje",
        result: "resultado en todas las categorías",
        results: "resultados en todas las categorías",
        none: "No hay trabajos que coincidan con la búsqueda."
      },
      count: "He participado en al menos",
      countSuffix: {
        "Series": "series",
        "Películas": "películas",
        "Documentales": "documentales",
        "Locuciones": "locuciones",
        "Audiolibros": "audiolibros",
        "Videojuegos": "videojuegos"
      },
      sortBy: "Ordenar por:",
      sortOptions: {
        important: "Destacados",
        year: "Año"
      },
      fullListTitle: "Listado completo de trabajos",
      categoriesLabel: "Categorías de trabajos",
      sortLabel: "Opciones de ordenamiento"
    },

    // Contact page
    contact: {
      title: "Contacto",
      cardTitle: "¿Interesado en trabajar conmigo?",
      description: "Estoy disponible para proyectos de doblaje, locución, audiolibros y más. No dudes en contactarme para discutir tu próximo proyecto.",
      location: "Madrid, España",
      whatsappLabel: "Contactar por WhatsApp",
      telegramLabel: "Contactar por Telegram",
      socialLabel: "Redes sociales",
      socialProfile: "{name} en {network}"
    },

    // 404 page
    notFound: {
      title: "Página no encontrada",
      description: "Esta página no existe o se ha movido. Puedes volver al inicio o ver todos mis trabajos.",
      home: "Ir al inicio",
      works: "Ver mis trabajos"
    },

    // Card component
    card: {
      defaultCharacter: "Voces adicionales",
      corporateCharacter: "Corporativo"
    },

    // Common
    common: {
      noResults: "No hay trabajos disponibles en esta categoría.",
      noFeatured: "No hay trabajos destacados disponibles."
    },

    // Footer
    footer: {
      copyright: "Todo el contenido audiovisual de este sitio web está protegido por la ",
      PASAVELink: "Cláusula PASAVE",
      close: "Cerrar",
      privacyLink: "Privacidad y cookies",
      legalLink: "Aviso legal",
      PASAVEText: "No se permite ni cede el uso de la voz, modulación, timbre, gestos y análogos del locutor/de la locutora y/o del actor/de la actriz de doblaje o de voz, para ser utilizados para alimentar, entrenar, simular o acciones similares, en programas o proyectos de inteligencia artificial (IA), robótica, juegos informáticos o cualquier metodología que utilice o transforme la voz e interpretación grabada originalmente por el locutor/la locutora y/o el actor/la actriz, para destinarse a otro fin distinto al detallado en este contrato, que es dar voz e interpretar a un/os personaje/s de una producción en concreto."
    },

    // Scroll to top
    scroll: {
      toTop: "Ir arriba"
    },

    // Video thumbnails
    video: {
      play: "Reproducir",
      youtubeNotice: "YouTube guarda datos al reproducir",
      youtubeNoticeLink: "Más info",
      pause: "Pausar",
      back10: "Retroceder 10 segundos",
      forward10: "Avanzar 10 segundos",
      mute: "Silenciar",
      unmute: "Activar sonido",
      volume: "Volumen",
      progress: "Progreso",
      of: "de",
      fullscreen: "Pantalla completa",
      exitFullscreen: "Salir de pantalla completa"
    }
  },

  en: {
    // Page titles
    pageTitle: {
      home: "Carloren - Voice actor Carlos Lorenzo",
      doblajes: "Carloren - Voice Works",
      contacto: "Carloren - Contact",
      privacidad: "Carloren - Privacy and cookies",
      avisoLegal: "Carloren - Legal notice",
      notFound: "Carloren - Page not found"
    },

    // Per-page meta descriptions (SEO)
    meta: {
      home: {
        description: "Carlos Lorenzo (Carloren), professional voice actor and narrator based in Madrid. Dubbing for series, movies, video games, documentaries and commercial voice-overs."
      },
      doblajes: {
        description: "Carlos Lorenzo's complete voice acting portfolio: series, movies, documentaries, voice-overs, audiobooks and video games. Browse all his dubbing work."
      },
      contacto: {
        description: "Get in touch with Carlos Lorenzo (Carloren) for dubbing, voice-over and narration projects. Professional voice actor based in Madrid, Spain."
      },
      privacidad: {
        description: "What data Carlos Lorenzo's (Carloren) website processes, what it stores in your browser and how to exercise your rights. No cookies, analytics or advertising."
      },
      avisoLegal: {
        description: "Owner details of Carlos Lorenzo's (Carloren) website, intellectual property and terms of use."
      },
      // Subtitle of the image shown when a category page is shared
      shareSubtitle: "Carloren · Voice actor Carlos Lorenzo",
      doblajesCategory: {
        "Series": "Series dubbed into Spanish by Carlos Lorenzo (Carloren), voice actor based in Madrid: anime, animation and live action. Characters and seasons he has voiced.",
        "Películas": "Movies Carlos Lorenzo (Carloren) has dubbed into Spanish as a voice actor: lead characters and additional voices.",
        "Documentales": "Documentaries and reality shows dubbed by Carlos Lorenzo (Carloren): voice-overs, narration and additional voices.",
        "Locuciones": "Commercial and corporate voice-overs by Carlos Lorenzo (Carloren): radio ads, spots and corporate videos for brands such as BBVA, Repsol and Estrella Damm.",
        "Audiolibros": "Audiobooks narrated in Spanish by Carlos Lorenzo (Carloren). Listen to a narration sample of each title.",
        "Videojuegos": "Video games Carlos Lorenzo (Carloren) has voiced in Spanish as a voice actor."
      }
    },

    // Navigation
    nav: {
      inicio: "Home",
      doblajes: "Voice Works",
      sobreMi: "About me",
      contacto: "Contact",
      menu: "Menu",
      language: "Language",
      darkTheme: "Switch to dark theme",
      lightTheme: "Switch to light theme",
      skipToContent: "Skip to content"
    },

    // Brand carousel (home page)
    carousel: {
      previous: "Previous brands",
      next: "Next brands"
    },

    // Home page
    home: {
      name: "Carlos Lorenzo",
      subtitle: "Professional Voice Actor and Voice Over Artist",
      description: "I lend my voice and bring characters to life in series, movies, video games and more.\nWhether you need a heartbreaking scream, a warm and friendly voice, or a serious and professional tone, count on me.",
      featuredWorks: "Featured Works",
      moreWorks: "More works",
      demoTitle: "Dubbing demo - Carlos Lorenzo"
    },

    // Home page: about me and FAQ (markup: see the Spanish texts)
    about: {
      title: "About me",
      photoAlt: "Carlos Lorenzo \"Carloren\" in the recording studio",
      bio: [
        "I'm Carlos Lorenzo \"Carloren\", a dubbing actor and voice-over artist since 2019, working mainly in Madrid. I dub series, movies, anime, documentaries and video games into Castilian Spanish, and I voice commercials, corporate videos and audiobooks. More than {works} projects so far.",
        "In anime I'm the Spanish voice of Yuji Itadori in *Jujutsu Kaisen*, Morihito Otogi in *Witch Watch*, Kazuma Kuwabara in *Yu Yu Hakusho* and Atsushi Sendo \"Akkun\" in *Tokyo Revengers*. I've also dubbed Spencer in *Campamento Desventura* and Barry Allen in *Flash: Escape the Midnight Circus*, and voiced campaigns for BBVA, Repsol, Samsung, Estrella Damm and the Spanish Tax Agency.",
        "I'm at home with young leads and anime, with intense characters and action (screams, fights, high-stakes scenes), with warm, friendly voice-overs for advertising and business, and with narration for documentaries and audiobooks. I record in studios and also in my home studio."
      ],
      faqTitle: "FAQ",
      faq: [
        {
          question: "How can I hire you or ask for a quote?",
          answer: "Write to me at [{email}](mailto:{email}), or on WhatsApp or Telegram from the [contact page]({contactPath}). Tell me about the project: type of work, approximate length, where it will be used and dates. I'll get back to you with my availability and a quote."
        },
        {
          question: "Do you record remotely?",
          answer: "Yes, except for dubbing and other work covered by the [Madrid Dubbing Collective Agreement](https://adoma.es/convenio-y-tablas-salariales/). I record in my home studio, a booth with acoustic treatment and a studio microphone. You can direct the session live over a video call or SessionLink, or send me the script with your notes and I'll record it on my own."
        },
        {
          question: "Which characters have you dubbed?",
          answer: "My main roles include Yuji Itadori (*Jujutsu Kaisen*), Morihito Otogi (*Witch Watch*), Kazuma Kuwabara (*Yu Yu Hakusho*), Atsushi Sendo \"Akkun\" (*Tokyo Revengers*), Takeuchi (*Mob Psycho 100*), Spencer (*Campamento Desventura*) and Barry Allen (*Flash: Escape the Midnight Circus*). The full list is in [Voice Works]({worksPath})."
        },
        {
          question: "What kind of projects do you take on?",
          answer: "Dubbing for series, movies, anime, documentaries and video games. Commercial voice-overs (TV, radio and social media spots) and corporate ones. Voice-over narration and audiobooks. All in Castilian Spanish."
        }
      ]
    },

    // Privacy and cookies page. Each section's blocks are paragraphs, or a
    // list when they're an array; markup as in "about" (utils/richText.js).
    privacy: {
      title: "Privacy and cookies",
      updated: "Last updated: December 2026",
      sections: [
        {
          id: "responsable",
          title: "Who is responsible",
          blocks: [
            "The person responsible for this website and for the data you send me is {legalName} (Carloren), dubbing actor and voice-over artist; my full details are in the [legal notice]({legalPath}). You can write to me at [{email}](mailto:{email})."
          ]
        },
        {
          id: "datos",
          title: "What data I process and why",
          blocks: [
            "This website has no forms or sign-up. I only process the data you send me when you write to me by email, WhatsApp or Telegram (your name, how to reach you and what you tell me about the project) to reply, prepare a quote and, if we work together, handle the job. The legal basis is your own request and, where applicable, the contract.",
            "I keep it while we work together and afterwards for as long as the law requires. I don't share it with anyone unless the law requires it. WhatsApp and Telegram are third-party services with their own privacy policies."
          ]
        },
        {
          id: "alojamiento",
          title: "Hosting and files",
          blocks: [
            "The website is hosted on Netlify, which, like any server, receives technical data from each visit (such as your IP address) to serve the pages and protect them. My own images, audio and video are served from Cloudinary. Neither of them stores cookies in your browser."
          ]
        },
        {
          id: "cookies",
          title: "Cookies and storage in your browser",
          blocks: [
            "This website uses no cookies, analytics or advertising. It only stores in your browser, in its local storage, the preferences you choose:",
            [
              "\"theme\": the light or dark theme, if you change it.",
              "\"language\": the language, if you choose English, so the site opens in English on your next visit."
            ],
            "They don't expire or leave your browser, and you can delete them at any time from its settings (site data)."
          ]
        },
        {
          id: "youtube",
          title: "YouTube videos",
          blocks: [
            "Some videos are hosted on YouTube (Google). To protect your privacy, the player doesn't load until you press play, and it does so in its privacy-enhanced mode (youtube-nocookie.com). Until then, only its thumbnail is shown, downloaded from YouTube's servers.",
            "When you play a video, YouTube receives your IP address and stores some technical data in your browser (not cookies), under [Google's privacy policy](https://policies.google.com/privacy). If you'd rather not, just don't play them: the rest of the website works the same."
          ]
        },
        {
          id: "enlaces",
          title: "Links to other websites",
          blocks: [
            "Links to social networks, ElDoblaje.com and other websites lead to sites with their own privacy and cookie policies."
          ]
        },
        {
          id: "derechos",
          title: "Your rights",
          blocks: [
            "You can ask me to access, correct or delete your data, object to or restrict its use, or take it with you, by writing to [{email}](mailto:{email}). If you think I haven't handled it properly, you can complain to the [Spanish Data Protection Agency (AEPD)](https://www.aepd.es)."
          ]
        }
      ]
    },

    // Legal notice page: owner, intellectual property, terms of use; same format as "privacy"
    legal: {
      title: "Legal notice",
      updated: "Last updated: December 2026",
      sections: [
        {
          id: "titular",
          title: "Website owner",
          blocks: [
            "These are the details of this website's owner:",
            [
              "Owner: {legalName} (Carloren)",
              "Email: [{email}](mailto:{email})",
              "Website: [carlorenvoice.com](/)"
            ]
          ]
        },
        {
          id: "objeto",
          title: "What this website is",
          blocks: [
            "This website presents my work as a dubbing actor and voice-over artist and how to get in touch with me. It doesn't sell anything online: each job and its price are agreed directly with me."
          ]
        },
        {
          id: "propiedad",
          title: "Intellectual property",
          blocks: [
            "The texts, design and logo of this website are mine. The works, brands, logos and images of the productions and campaigns I've taken part in belong to their owners and are shown only as samples of my work.",
            "The content of this website may not be copied, distributed or transformed without permission. In particular, my voice and performance may not be used to feed, train or simulate artificial intelligence, as set out in the PASAVE clause in the footer."
          ]
        },
        {
          id: "responsabilidad",
          title: "Links and liability",
          blocks: [
            "I try to keep the information on this website accurate and up to date. Links to other websites (social networks, YouTube, ElDoblaje.com…) lead to sites with their own terms, whose content I'm not responsible for."
          ]
        },
        {
          id: "privacidad",
          title: "Privacy and cookies",
          blocks: [
            "How I handle your data and what the website stores in your browser is explained in [Privacy and cookies]({privacyPath})."
          ]
        },
        {
          id: "ley",
          title: "Applicable law",
          blocks: [
            "This website and this notice are governed by Spanish law."
          ]
        }
      ]
    },

    // Doblajes page
    doblajes: {
      title: "My Works",
      subtitle: "My page on ElDoblaje.com",
      categories: {
        "Series": "Series",
        "Películas": "Movies",
        "Documentales": "Documentaries",
        "Locuciones": "Voice Overs",
        "Audiolibros": "Audiobooks",
        "Videojuegos": "Video Games"
      },
      moreWorks: "More works",
      search: {
        label: "Search works",
        placeholder: "Search by title or character",
        result: "result in every category",
        results: "results in every category",
        none: "No works match the search."
      },
      count: "I have participated in at least",
      countSuffix: {
        "Series": "series",
        "Películas": "movies",
        "Documentales": "documentaries",
        "Locuciones": "voice overs",
        "Audiolibros": "audiobooks",
        "Videojuegos": "video games"
      },
      sortBy: "Sort by:",
      sortOptions: {
        important: "Featured",
        year: "Year"
      },
      fullListTitle: "Full list of works",
      categoriesLabel: "Work categories",
      sortLabel: "Sort options"
    },

    // Contact page
    contact: {
      title: "Contact",
      cardTitle: "Interested in working with me?",
      description: "I'm available for dubbing, voice over, audiobook and other projects. Don't hesitate to contact me to discuss your next project.",
      location: "Madrid, Spain",
      whatsappLabel: "Contact me on WhatsApp",
      telegramLabel: "Contact me on Telegram",
      socialLabel: "Social networks",
      socialProfile: "{name} on {network}"
    },

    // 404 page
    notFound: {
      title: "Page not found",
      description: "This page doesn't exist or has been moved. You can go back home or browse all my works.",
      home: "Go home",
      works: "See my works"
    },

    // Card component
    card: {
      defaultCharacter: "Additional voices",
      corporateCharacter: "Corporate"
    },

    // Common
    common: {
      noResults: "No works available in this category.",
      noFeatured: "No featured works available."
    },

    // Footer
    footer: {
      copyright: "All audiovisual content on this website is protected by the ",
      PASAVELink: "PASAVE Clause",
      close: "Close",
      privacyLink: "Privacy and cookies",
      legalLink: "Legal notice",
      PASAVEText: "The use of voice, modulation, timbre, gestures and analogues of the voice talent and/or voice actor/actress is not permitted or transferred to be used for feeding, training, simulating or any similar action related to such, in artificial intelligence (AI) programs or projects, robotics, computer games or any other methodology that uses or transforms the voice originally recorded by the voice talent and/or actor/actress, to be used for any purpose other than the one detailed in the hereby agreement, which is to give voice and interpret the character/s of a specific production."
    },

    // Scroll to top
    scroll: {
      toTop: "Back to top"
    },

    // Video thumbnails
    video: {
      play: "Play",
      youtubeNotice: "YouTube stores data when played",
      youtubeNoticeLink: "More info",
      pause: "Pause",
      back10: "Back 10 seconds",
      forward10: "Forward 10 seconds",
      mute: "Mute",
      unmute: "Unmute",
      volume: "Volume",
      progress: "Progress",
      of: "of",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit fullscreen"
    }
  }
};

export const t = (language, path) => {
  const keys = path.split('.');
  let value = translations[language];

  for (const key of keys) {
    if (value && typeof value === 'object') {
      value = value[key];
    } else {
      return path; // Return the path if translation not found
    }
  }

  return value || path;
};