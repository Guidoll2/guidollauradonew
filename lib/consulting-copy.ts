export const maintenanceCopy = {
  es: {
    intro: 'Me ocupo del alojamiento, el SSL, las actualizaciones y el soporte.',
    plans: [
      { name: 'Básico', price: 'Desde 20 €/mes + IVA.', description: 'Para landings y webs sencillas. Alojamiento gestionado, seguridad y pequeños cambios de contenido.' },
      { name: 'Avanzado', price: 'Desde 50 €/mes + IVA.', description: 'Cuota según el alcance de tu tienda o software a medida. Incluye monitorización de servidores y bases de datos, copias de seguridad y soporte prioritario.' },
    ],
  },
  en: {
    intro: 'I handle hosting, SSL, updates and support.',
    plans: [
      { name: 'Basic', price: 'From €20/month + VAT.', description: 'For landing pages and simple sites. Managed hosting, security and minor content updates.' },
      { name: 'Advanced', price: 'From €50/month + VAT.', description: 'The fee depends on the scope of your shop or custom software. Includes server and database monitoring, backups and priority technical support.' },
    ],
  },
  ca: {
    intro: 'M’encarrego de l’allotjament, l’SSL, les actualitzacions i el suport.',
    plans: [
      { name: 'Bàsic', price: 'Des de 20 €/mes + IVA.', description: 'Per a landings i webs senzilles. Allotjament gestionat, seguretat i petits canvis de contingut.' },
      { name: 'Avançat', price: 'Des de 50 €/mes + IVA.', description: 'Quota segons l’abast de la botiga o del programari a mida. Inclou monitoratge de servidors i bases de dades, còpies de seguretat i suport tècnic prioritari.' },
    ],
  },
};

function maintenanceAgreement({ intro, plans }: typeof maintenanceCopy.es) {
  return [intro, ...plans.map(({ name, price, description }) => `${name} · ${price} ${description}`)].join(' ');
}

export const consulting = {
  es: {
    title: 'Desarrollador web independiente',
    headline: 'Webs, tiendas y software a medida.',
    intro: 'Landing page llave en mano. Desde 150 € + IVA.',
    location: 'Desde Cataluña, España. Trabajo con empresas de otros países.',
    nav: ['Servicios', 'Proyectos', 'Sobre mí', 'Contacto'],
    cta: 'Cuéntame tu proyecto',
    services: 'Qué puedo desarrollar para ti',
    situations: [
      ['Quiero publicar mi web pronto', 'Webs para negocios', 'Publica una web clara que explique qué ofreces y facilite el contacto.'],
      ['Quiero gestionar mis citas online', 'Reservas y portales', 'Integro tu calendario o desarrollo un sistema de reservas y un portal para tus clientes.'],
      ['Necesitamos una herramienta para el equipo', 'Software a medida', 'Desarrollo aplicaciones web que encajan con la forma de trabajar de tu equipo.'],
      ['Quiero empezar a vender por internet', 'Tiendas online para España', 'Configuro catálogo, pagos y envíos según cómo vendes.'],
    ],
    ongoing: 'Mantenimiento mensual opcional',
    agreement: maintenanceAgreement(maintenanceCopy.es),
    bio: 'Soy Guido Llauradó, desarrollador full stack.',
    job: 'Actualmente trabajo en Concentrix, donde doy soporte técnico a desarrolladores que utilizan Google Maps Platform. Trabajo en español e inglés.',
    method: 'Cómo trabajo',
    steps: 'Antes de empezar, acordamos qué voy a entregar y cuánto costará.',
    faq: 'Preguntas frecuentes',
    questions: [
      ['¿Qué incluye la landing page?', 'Desde 150 € + IVA. Incluye diseño minimalista, desarrollo, optimización para móviles y configuración para publicarla.'],
      ['¿De quién son el dominio y las cuentas?', 'El dominio y las cuentas de pago y envío, como Stripe y Sendcloud, son siempre tuyos. Te guío en la configuración para que tengas el control total.'],
      ['¿Cómo trabajamos a distancia?', 'Acordamos los canales, la disponibilidad y el alcance al empezar.'],
    ],
    assist: 'Consulta sobre tu proyecto',
    delivered: 'Qué desarrollé',
    challenge: 'Qué necesitaban',
  },
  en: {
    title: 'Independent web developer',
    headline: 'Websites, online shops and custom software.',
    intro: 'Turnkey landing page. From €150 + VAT.',
    location: 'Based in Catalonia, Spain. Working with businesses internationally.',
    nav: ['Services', 'Work', 'About', 'Contact'],
    cta: 'Tell me about your project',
    services: 'What I can build for you',
    situations: [
      ['I want to get my site online soon', 'Business websites', 'Get online with a clear site that explains what you offer and makes it easy to get in touch.'],
      ['I want to take bookings online', 'Booking and client portals', 'I can connect your existing calendar or build a booking system and a client portal.'],
      ['We need a tool for our team', 'Custom software', 'I build web apps around how your team works.'],
      ['I want to start selling online', 'Online shops for Spain', 'I set up your catalogue, payments and shipping around how you sell.'],
    ],
    ongoing: 'Optional monthly maintenance',
    agreement: maintenanceAgreement(maintenanceCopy.en),
    bio: 'I’m Guido Llauradó, a full-stack developer.',
    job: 'I currently work at Concentrix, providing technical support to developers using Google Maps Platform. I work in English and Spanish.',
    method: 'How I work',
    steps: 'Before I start, we agree on what I’ll deliver and what it will cost.',
    faq: 'Frequently asked questions',
    questions: [
      ['What’s included in the landing page?', 'From €150 + VAT. Includes minimal design, development, mobile optimisation and launch setup.'],
      ['Who owns the domain and accounts?', 'You always own your domain and your payment and shipping accounts, including Stripe and Sendcloud. I guide you through setup so you stay in full control.'],
      ['How do we work remotely?', 'We agree on communication channels, availability and scope at the start.'],
    ],
    assist: 'Ask about your project',
    delivered: 'What I built',
    challenge: 'What they needed',
  },
  ca: {
    title: 'Desenvolupador web independent',
    headline: 'Webs, botigues en línia i programari a mida.',
    intro: 'Landing page clau en mà. Des de 150 € + IVA.',
    location: 'Des de Catalunya, Espanya. Treballo amb empreses d’altres països.',
    nav: ['Serveis', 'Projectes', 'Sobre mi', 'Contacte'],
    cta: 'Explica’m el teu projecte',
    services: 'Què puc desenvolupar per a tu',
    situations: [
      ['Vull publicar el meu web aviat', 'Webs per a negocis', 'Publica una web clara que expliqui què ofereixes i faciliti el contacte.'],
      ['Vull gestionar les cites en línia', 'Reserves i portals', 'Integro el teu calendari o desenvolupo un sistema de reserves i un portal per als teus clients.'],
      ['Necessitem una eina per a l’equip', 'Programari a mida', 'Desenvolupo aplicacions web que encaixen amb la manera de treballar del teu equip.'],
      ['Vull començar a vendre per internet', 'Botigues en línia per a Espanya', 'Configuro el catàleg, els pagaments i els enviaments segons com vens.'],
    ],
    ongoing: 'Manteniment mensual opcional',
    agreement: maintenanceAgreement(maintenanceCopy.ca),
    bio: 'Soc en Guido Llauradó, desenvolupador full stack.',
    job: 'Actualment treballo a Concentrix, on dono suport tècnic a desenvolupadors que utilitzen Google Maps Platform. Treballo en castellà i anglès.',
    method: 'Com treballo',
    steps: 'Abans de començar, acordem què et lliuraré i quant costarà.',
    faq: 'Preguntes freqüents',
    questions: [
      ['Què inclou la landing page?', 'Des de 150 € + IVA. Inclou disseny minimalista, desenvolupament, optimització per a mòbils i configuració per publicar-la.'],
      ['De qui són el domini i els comptes?', 'El domini i els comptes de pagament i d’enviament, com Stripe i Sendcloud, sempre són teus. T’ajudo a configurar-los perquè en tinguis el control total.'],
      ['Com treballem a distància?', 'Acordem els canals, la disponibilitat i l’abast al començament.'],
    ],
    assist: 'Consulta sobre el teu projecte',
    delivered: 'Què vaig desenvolupar',
    challenge: 'Què necessitaven',
  },
};
