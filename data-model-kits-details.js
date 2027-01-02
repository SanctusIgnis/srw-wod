/* =============================================================================
 * SRW WoD — EXPANSIÓN DETALLADA DEL TALLER PLAMO (46 MODEL KITS)
 * Añade a cada maqueta:
 *   - Fecha exacta de publicación (mes/año)
 *   - Precio de salida oficial (MSRP JPY + USD) vs Precio estimado actual USD
 *   - Tendencia y variación de mercado (Estable / Al alza / P-Bandai / Grial)
 *   - Especificaciones técnicas (altura cm, runners/piezas, tipo de armado)
 *   - Contenido de caja / accesorios, consejos de modelismo y galería multi-foto
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var MK = NS.MODEL_KITS_DB;
  if (!MK || !MK.kits) return;

  var DETAILS = {
    // --- ORIGINALES DE BANPRESTO: BANDAI HG SRW OG ---
    'kit-og-hg-cybaster': {
      releaseDate: 'Junio 2021 (Extra Finish: Abril 2022)',
      priceJpy: 4180, launchPriceUsd: 30, marketPriceUsd: '$36 – $48 USD', marketDelta: '+30%', marketTrend: 'estable',
      heightCm: '20.5 cm (con alas)', runners: '11 runners · ~245 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Espada Discutter', '2x High Familiar con soportes transparentes', 'Manos intercambiables', 'Action Base 4 incluida', 'Piezas de transformación a Cybird'],
      collectorAdvice: 'Bandai lo reimprime con frecuencia; evita pagar sobreprecio. Si buscas acabado metálico de vitrina, la edición P-Bandai Extra Finish (¥7,700) ronda hoy los $95–$120 USD.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p32-cybuster.jpg', caption: 'Lámina de Referencia Oficial — AGX-05 Cybuster (Perfect File)' },
        { type: 'local', url: './assets/og1-real/cybuster-real.jpg', caption: 'Referencia de Proporciones Real-Scale (Pintura y Panelado)' }
      ]
    },
    'kit-og-hg-alteisen': {
      releaseDate: 'Diciembre 2021',
      priceJpy: 4400, launchPriceUsd: 32, marketPriceUsd: '$40 – $55 USD', marketDelta: '+35%', marketTrend: 'alza',
      heightCm: '17.5 cm', runners: '12 runners · ~270 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Revolving Stake con tambor giratorio', 'Square Claymore desplegables', 'Autocañón triple', 'Base de exhibición', 'Stickers metálicos'],
      collectorAdvice: 'Uno de los kits OG más satisfactorios de armar. Un toque de pintura metálica Gunmetal en el cilindro del Revolving Stake eleva enormemente el resultado.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p16-alteisen.jpg', caption: 'Lámina Técnica — PTX-003C Alteisen (Official Perfect File)' },
        { type: 'local', url: './assets/og1-real/alteisen-real.jpg', caption: 'Referencia Real-Scale para Acabado y Weathering' }
      ]
    },
    'kit-og-hg-alteisen-riese': {
      releaseDate: '5 Diciembre 2026',
      priceJpy: 7480, launchPriceUsd: 52, marketPriceUsd: '$62 – $80 USD', marketDelta: '+25%', marketTrend: 'alza',
      heightCm: '19.5 cm', runners: '16 runners · ~360 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Revolving Bunker sobredimensionado', 'Avalanche Claymore en hombros', 'Cañón 5-tubos', 'Action Base reforzada'],
      collectorAdvice: 'Lanzamiento reciente de alta demanda. Su volumen y peso hacen que destaque al instante junto al HG Weissritter.',
      extraGallery: [
        { type: 'local', url: './assets/landing/og-kaida-alteisen.jpg', caption: 'Arte Maestro de Referencia — Linaje Alteisen (Yuji Kaida)' }
      ]
    },
    'kit-og-hg-weissritter': {
      releaseDate: '8 Marzo 2025',
      priceJpy: 4950, launchPriceUsd: 35, marketPriceUsd: '$42 – $58 USD', marketDelta: '+30%', marketTrend: 'estable',
      heightCm: '17.0 cm', runners: '12 runners · ~255 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Oxtongue Launcher (Modos B / E)', 'Plasma Cutter', 'Triple Beam Cannon', 'Alas Tesla Drive articuladas', 'Action Base incluida'],
      collectorAdvice: 'Imprescindible para exhibir en pose Rampage Ghost junto al HG Alteisen. Su plástico blanco y azul cobalto luce genial solo con panel lining gris.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p17-weissritter.jpg', caption: 'Lámina Técnica — PTX-007-03C Weissritter (Perfect File)' },
        { type: 'local', url: './assets/og1-real/weissritter-real.jpg', caption: 'Referencia Real-Scale de Coloración y Calcas' }
      ]
    },
    'kit-og-hg-gespenst': {
      releaseDate: 'Mayo 2022',
      priceJpy: 4400, launchPriceUsd: 32, marketPriceUsd: '$36 – $49 USD', marketDelta: '+20%', marketTrend: 'estable',
      heightCm: '16.5 cm', runners: '11 runners · ~235 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Neutron Beam', 'Plasma Cutter', 'Split Missile', 'Slash Ripper (x2)', 'Action Base incluida'],
      collectorAdvice: 'Excelente punto de entrada a la línea HG SRW OG por su solidez y articulación abdominal extrema.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p30-gespenst.jpg', caption: 'Lámina Técnica — PTX-001 Gespenst (Perfect File)' },
        { type: 'local', url: './assets/perfect-file/pf-p31-gespenst-mk2.jpg', caption: 'Referencia Linaje Gespenst Mk-II' }
      ]
    },
    'kit-og-hg-dygenguar': {
      releaseDate: '26 Agosto 2023',
      priceJpy: 5720, launchPriceUsd: 40, marketPriceUsd: '$48 – $65 USD', marketDelta: '+35%', marketTrend: 'alza',
      heightCm: '20.0 cm (Espada: 34 cm)', runners: '14 runners · ~310 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Sanshiki Zankantou (Modo Normal y Colosal)', '2 Rostros intercambiables (Normal / Grito)', 'Guardian\'s Sword', 'Action Base 4 incluida'],
      collectorAdvice: 'Reserva espacio vertical en tu vitrina: la Zankantou desplegada supera los 34 cm. Muy recomendado aplicar marcador metálico dorado en los adornos del pecho.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p28-dygenguard.jpg', caption: 'Lámina Técnica — DGG-XAM1 Dygenguar (Perfect File)' },
        { type: 'local', url: './assets/perfect-file/pf-p02-gallery-dygenguard.jpg', caption: 'Ilustración de Galería Oficial — Dygenguar' }
      ]
    },
    'kit-og-hg-huckebein-mk2': {
      releaseDate: 'Marzo 2023 (Trombe P-Bandai: Dic 2024)',
      priceJpy: 4620, launchPriceUsd: 33, marketPriceUsd: '$39 – $52 USD', marketDelta: '+25%', marketTrend: 'estable',
      heightCm: '17.0 cm', runners: '12 runners · ~250 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['G-Impact Cannon', 'Photon Rifle', 'Chakram Shooter con cable', '2x Beam Sword', 'Action Base incluida'],
      collectorAdvice: 'Si buscas la variante roja/negra Trombe (P-Bandai, Dic 2024, ¥5,170), su precio actual de reventa ronda los $75–$95 USD.',
      extraGallery: [
        { type: 'static', key: 'og1:unit:huckebein-mk2-trombe', caption: 'Variante P-Bandai — Huckebein Mk-II Trombe (Rätsel)' }
      ]
    },
    'kit-og-hg-huckebein-mk3': {
      releaseDate: 'Enero 2024',
      priceJpy: 4950, launchPriceUsd: 35, marketPriceUsd: '$42 – $56 USD', marketDelta: '+25%', marketTrend: 'estable',
      heightCm: '17.5 cm', runners: '13 runners · ~265 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Graviton Rifle', 'Photon Rifle', 'Fang Slasher', 'Multi-Trace Missile', 'Action Base 4 incluida'],
      collectorAdvice: 'Necesario como base si planeas adquirir el AM Gunner P-Bandai.',
      extraGallery: [
        { type: 'static', key: 'og2:unit:huckebein-mk3-boxer', caption: 'Compatibilidad de Expansión — Modo AM Boxer' }
      ]
    },
    'kit-og-hg-amgunner': {
      releaseDate: 'Enero 2024',
      priceJpy: 7700, launchPriceUsd: 54, marketPriceUsd: '$95 – $135 USD', marketDelta: '+95% (P-Bandai)', marketTrend: 'pbandai',
      heightCm: '36.0 cm de largo', runners: '15 runners · ~330 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Unidad completa AM Gunner', 'Conectores para HG Huckebein Mk-III', 'Action Base 4 doble reforzada'],
      collectorAdvice: 'Exclusivo Premium Bandai. Solo incluye el AM Gunner (requiere comprar el HG Huckebein Mk-III por separado).',
      extraGallery: [
        { type: 'static', key: 'og2:unit:huckebein-mk3-l', caption: 'Referencia de Acoplamiento con Huckebein Mk-III' }
      ]
    },
    'kit-og-hg-boxer': {
      releaseDate: 'Julio 2024',
      priceJpy: 12100, launchPriceUsd: 84, marketPriceUsd: '$140 – $195 USD', marketDelta: '+90% (P-Bandai)', marketTrend: 'pbandai',
      heightCm: '23.0 cm (Masivo)', runners: '24 runners · ~520 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Incluye HG Huckebein Mk-III completo + Armadura AM Boxer', 'Puños gigantes articulados', 'Soporte de hangar y Action Base'],
      collectorAdvice: 'A diferencia del AM Gunner, esta caja P-Bandai SÍ incluye el Huckebein Mk-III completo en su interior.',
      extraGallery: [
        { type: 'static', key: 'og2:unit:huckebein-mk3-l', caption: 'Núcleo Interno Incluido — RTX-011 Huckebein Mk-III' }
      ]
    },
    'kit-og-hg-gunleon': {
      releaseDate: '26 Octubre 2024',
      priceJpy: 6050, launchPriceUsd: 42, marketPriceUsd: '$48 – $64 USD', marketDelta: '+20%', marketTrend: 'estable',
      heightCm: '18.5 cm', runners: '14 runners · ~310 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Riot Jarent (Llave Gigante)', 'Decker Spanner', 'Giga Wrench', 'Piezas de transformación Magna Mode', 'Action Base 7'],
      collectorAdvice: 'Excelente separación de color amarillo/negro industrial; el acabado mate topcoat le sienta increíble.',
      extraGallery: [
        { type: 'local', url: './assets/landing/cx-srw30-cluster.jpg', caption: 'Linaje Saga Z — Primer Protagonista Z en HG SRW OG' }
      ]
    },
    'kit-og-hg-ashsaviour': {
      releaseDate: '28 Junio 2025',
      priceJpy: 4950, launchPriceUsd: 35, marketPriceUsd: '$42 – $55 USD', marketDelta: '+22%', marketTrend: 'estable',
      heightCm: '17.5 cm', runners: '12 runners · ~260 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Halberd Launcher', 'Gun Rapier', 'Laser Blade', 'Sword Breaker con soportes de vuelo', 'Action Base'],
      collectorAdvice: 'Muy buscado por fans de SRW A y OG2; sus efectos translúcidos de Sword Breaker lucen geniales con luz LED.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p53-ashsaviour.jpg', caption: 'Lámina Técnica — EG-X Ashsaviour (Official Perfect File)' }
      ]
    },

    // --- BANDAI SMP SRW OG ---
    'kit-og-smp-srx': {
      releaseDate: 'Ene–May 2023 (Complete Box: Feb 2026)',
      priceJpy: 36300, launchPriceUsd: 255, marketPriceUsd: '$310 – $440 USD', marketDelta: '+45% (P-Bandai)', marketTrend: 'grial',
      heightCm: '35.0 cm combinado', runners: '38+ runners · ~780 piezas', assemblyType: 'Snap-fit (plástico ABS/PS)',
      accessories: ['R-1 + R-2 Powered + R-3 Powered + R-GUN completos', 'HTB Cannon transformable', 'Z.O. Sword y efectos T-Link', 'Base gigante SRX'],
      collectorAdvice: 'Compra preferentemente el "SRX Steel of Complete Box" (Feb 2026) en lugar de cazar los 3 sets individuales de 2023 que tienen mayor sobreprecio.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p08-srx.jpg', caption: 'Lámina Técnica — SRX-00 (Official Perfect File)' },
        { type: 'local', url: './assets/og1-real/srx-real.jpg', caption: 'Referencia Real-Scale del Proyecto SRX' }
      ]
    },
    'kit-og-smp-banpreios': {
      releaseDate: 'Mayo 2024',
      priceJpy: 36300, launchPriceUsd: 255, marketPriceUsd: '$340 – $460 USD', marketDelta: '+55% (P-Bandai)', marketTrend: 'grial',
      heightCm: '45.0 cm (Colosal)', runners: '36 runners · ~720 piezas', assemblyType: 'Snap-fit (ABS reforzado)',
      accessories: ['Excalibur Sword gigante', 'S-Z.O. Sword', 'Telekinesis Missiles desplegables', 'Soporte estructural de alto peso'],
      collectorAdvice: 'Mide casi medio metro de altura: asegúrate de contar con un estante Detolf modificado o vitrina de gran altura antes de armarlo.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p08-srx.jpg', caption: 'Evolución Directa del Linaje SRX Project' }
      ]
    },
    'kit-og-smp-rgun-rivale': {
      releaseDate: 'Mayo 2025',
      priceJpy: 27940, launchPriceUsd: 195, marketPriceUsd: '$230 – $295 USD', marketDelta: '+35% (P-Bandai)', marketTrend: 'pbandai',
      heightCm: '21.0 cm (Rivale) / 16.5 cm', runners: '24 runners · ~490 piezas', assemblyType: 'Snap-fit (ABS/PS)',
      accessories: ['R-GUN Rivale completo con Gun Slave Units', 'PTX-004 Wildschwein completo', 'Efectos Axion Buster & Roche Saber', 'Bases de exhibición'],
      collectorAdvice: 'Pack doble de tirada limitada P-Bandai; su precio tiende a subir rápido una vez cerrada la ventana de reserva.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p12-rgun.jpg', caption: 'Referencia Técnica — Linaje R-GUN (Perfect File)' },
        { type: 'local', url: './assets/perfect-file/pf-p42-wildschwein.jpg', caption: 'Referencia Técnica — Wildschwein Incluido en el Pack' }
      ]
    },

    // --- KOTOBUKIYA S.R.G-S & S.R.D-S ---
    'kit-og-koto-cybaster-pos': {
      releaseDate: 'Octubre 2014 (Reimp. 2022)',
      priceJpy: 7800, launchPriceUsd: 55, marketPriceUsd: '$75 – $115 USD', marketDelta: '+65%', marketTrend: 'alza',
      heightCm: '22.0 cm', runners: '18 runners · ~390 piezas', assemblyType: 'Snap-fit (recomendado cemento en juntas)',
      accessories: ['Discutter Ranbu no Tachi', 'Piezas translúcidas Laplace Demon Mode', '2x High Familiar', 'Base Flying Base Neo'],
      collectorAdvice: 'A diferencia de Bandai, Kotobukiya tiene piezas más puntiagudas y juntas algo más rígidas; lija suavemente los pines si notas exceso de tensión.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p32-cybuster.jpg', caption: 'Lámina Oficial — Cybuster (Perfect File)' }
      ]
    },
    'kit-og-koto-granzon': {
      releaseDate: 'Abril 2013 (Neo Granzon: Nov 2013)',
      priceJpy: 8800, launchPriceUsd: 62, marketPriceUsd: '$115 – $185 USD', marketDelta: '+130% (Grial)', marketTrend: 'grial',
      heightCm: '22.5 cm', runners: '19 runners · ~410 piezas', assemblyType: 'Snap-fit (cemento recomendado)',
      accessories: ['Granworm Sword', 'Manos abiertas para Black Hole Cluster', 'Detalles dorados pre-moldeados'],
      collectorAdvice: 'Muy escaso fuera de Japón; el Neo Granzon S.R.G-S suele superar los $160 USD en mercado secundario.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p33-granzon.jpg', caption: 'Lámina Técnica — Granzon (Official Perfect File)' },
        { type: 'local', url: './assets/og1-real/granzon-real.jpg', caption: 'Referencia Real-Scale de Shu Shirakawa' }
      ]
    },
    'kit-og-koto-aussenseiter': {
      releaseDate: 'Agosto 2008',
      priceJpy: 6800, launchPriceUsd: 48, marketPriceUsd: '$95 – $150 USD', marketDelta: '+145% (Descontinuado)', marketTrend: 'grial',
      heightCm: '21.0 cm', runners: '16 runners · ~350 piezas', assemblyType: 'Snap-fit (requiere pintura en detalles)',
      accessories: ['2x Lanze Kanone', 'Capa articulada de 3 paneles', 'Shoulder Cannon'],
      collectorAdvice: 'Sin reimpresión reciente; altamente buscado mientras los fans esperan un posible HG Bandai que acompañe al HG Dygenguar.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p29-aussenseiter.jpg', caption: 'Lámina Técnica — DGG-XAM2 Aussenseiter (Perfect File)' }
      ]
    },
    'kit-og-koto-soulgain': {
      releaseDate: 'Diciembre 2010',
      priceJpy: 6200, launchPriceUsd: 44, marketPriceUsd: '$90 – $145 USD', marketDelta: '+150% (Grial)', marketTrend: 'grial',
      heightCm: '21.5 cm', runners: '17 runners · ~370 piezas', assemblyType: 'Snap-fit (cemento recomendado)',
      accessories: ['Piezas translúcidas verdes para pecho y brazos', 'Manos de combate marcial', 'Brazo extensible para Code Kirin'],
      collectorAdvice: 'Uno de los kits Kotobukiya OG más cotizados en subastas de Mandarake y Yahoo Auctions Japan.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p56-soulgain.jpg', caption: 'Lámina Técnica — EG-X Soulgain (Perfect File)' }
      ]
    },
    'kit-og-koto-wildwurger': {
      releaseDate: 'Septiembre 2006 (Wildfalken: Nov 2006)',
      priceJpy: 4800, launchPriceUsd: 34, marketPriceUsd: '$65 – $105 USD (c/u)', marketDelta: '+135%', marketTrend: 'grial',
      heightCm: '17.0 cm', runners: '14 runners · ~290 piezas', assemblyType: 'Snap-fit (pintura recomendada)',
      accessories: ['Armadura Jacket removible (Wildwürger)', 'Stag Beetle Crusher', 'Oxtongue Rifle (Wildfalken)'],
      collectorAdvice: 'Busca el set Twin Bird Strike o ambos kits 1/144 por separado en tiendas japonesas de segunda mano.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p18-wildwurger.jpg', caption: 'Lámina Técnica — Wildwürger (Perfect File)' },
        { type: 'local', url: './assets/perfect-file/pf-p19-wildfalken.jpg', caption: 'Lámina Técnica — Wildfalken (Perfect File)' }
      ]
    },
    'kit-og-koto-shurouga-sin': {
      releaseDate: 'Noviembre 2016',
      priceJpy: 8800, launchPriceUsd: 62, marketPriceUsd: '$125 – $185 USD', marketDelta: '+140% (Grial)', marketTrend: 'grial',
      heightCm: '23.0 cm', runners: '20 runners · ~440 piezas', assemblyType: 'Snap-fit (cemento opcional)',
      accessories: ['Espada Discaliber', 'Alas demoníacas multi-articuladas', 'Base de exhibición', 'Piezas translúcidas púrpura'],
      collectorAdvice: 'De las últimas joyas lanzadas en S.R.G-S; rara vez baja de $125 USD sellado.',
      extraGallery: [
        { type: 'local', url: './assets/landing/cx-srwy-cluster.jpg', caption: 'Clímax de la Saga Z — Asakim Dowin' }
      ]
    },
    'kit-og-koto-srds-riese': {
      releaseDate: 'Octubre 2015',
      priceJpy: 5800, launchPriceUsd: 41, marketPriceUsd: '$75 – $110 USD', marketDelta: '+115%', marketTrend: 'alza',
      heightCm: '14.0 cm (SD)', runners: '13 runners · ~260 piezas', assemblyType: 'Snap-fit (sin pegamento)',
      accessories: ['Revolving Bunker SD', 'Avalanche Claymore abierto', 'Efecto de disparo translúcido'],
      collectorAdvice: 'La línea S.R.D-S es muy buscada por replicar fielmente el estilo cabezón (SD) de los videojuegos SRW.',
      extraGallery: [
        { type: 'local', url: './assets/perfect-file/pf-p16-alteisen.jpg', caption: 'Referencia de Diseño — Linaje Alteisen' }
      ]
    }
  };

  // Valores por defecto inteligentes + datos exactos para las 24 maquetas Crossover
  var SERIES_DEFAULTS = {
    'kit-cx-rg-rx78-v2': { releaseDate: '10 Agosto 2024', priceJpy: 3850, launchPriceUsd: 28, marketPriceUsd: '$35 – $46 USD', marketDelta: '+30%', marketTrend: 'estable', heightCm: '12.5 cm', runners: '13 runners · ~310 piezas' },
    'kit-cx-mg-nu-verka': { releaseDate: '15 Diciembre 2012', priceJpy: 7700, launchPriceUsd: 55, marketPriceUsd: '$72 – $92 USD', marketDelta: '+45%', marketTrend: 'alza', heightCm: '23.0 cm', runners: '25 runners · ~540 piezas' },
    'kit-cx-mg-sazabi-verka': { releaseDate: '14 Diciembre 2013', priceJpy: 9900, launchPriceUsd: 70, marketPriceUsd: '$98 – $128 USD', marketDelta: '+55%', marketTrend: 'alza', heightCm: '25.5 cm', runners: '31 runners · ~680 piezas' },
    'kit-cx-rg-godgundam': { releaseDate: '13 Agosto 2022', priceJpy: 3850, launchPriceUsd: 28, marketPriceUsd: '$36 – $48 USD', marketDelta: '+35%', marketTrend: 'estable', heightCm: '13.0 cm', runners: '12 runners · ~280 piezas' },
    'kit-cx-hg-aerial': { releaseDate: '1 Octubre 2022', priceJpy: 1430, launchPriceUsd: 12, marketPriceUsd: '$15 – $22 USD', marketDelta: '+25%', marketTrend: 'estable', heightCm: '13.0 cm', runners: '7 runners · ~145 piezas' },
    'kit-cx-mg-turna': { releaseDate: 'Agosto 2007', priceJpy: 4180, launchPriceUsd: 30, marketPriceUsd: '$48 – $68 USD', marketDelta: '+85%', marketTrend: 'alza', heightCm: '20.0 cm', runners: '15 runners · ~320 piezas' },
    'kit-cx-hg-mazinger-inf': { releaseDate: 'Agosto 2018', priceJpy: 3850, launchPriceUsd: 28, marketPriceUsd: '$35 – $48 USD', marketDelta: '+30%', marketTrend: 'estable', heightCm: '17.5 cm', runners: '11 runners · ~220 piezas' },
    'kit-cx-hg-mazinkaiser': { releaseDate: 'Julio 2019', priceJpy: 5720, launchPriceUsd: 40, marketPriceUsd: '$52 – $68 USD', marketDelta: '+40%', marketTrend: 'alza', heightCm: '20.0 cm', runners: '15 runners · ~310 piezas' },
    'kit-cx-hg-mazinger-zero': { releaseDate: 'Noviembre 2022', priceJpy: 6050, launchPriceUsd: 43, marketPriceUsd: '$54 – $72 USD', marketDelta: '+35%', marketTrend: 'alza', heightCm: '21.0 cm', runners: '16 runners · ~335 piezas' },
    'kit-cx-hg-getter-arc': { releaseDate: 'Septiembre 2021', priceJpy: 4400, launchPriceUsd: 32, marketPriceUsd: '$38 – $52 USD', marketDelta: '+25%', marketTrend: 'estable', heightCm: '17.0 cm', runners: '12 runners · ~245 piezas' },
    'kit-cx-mod-shingetter': { releaseDate: 'Enero 2023', priceJpy: 5900, launchPriceUsd: 42, marketPriceUsd: '$48 – $64 USD', marketDelta: '+25%', marketTrend: 'estable', heightCm: '16.0 cm', runners: '12 runners · ~240 piezas' },
    'kit-cx-rg-gaogaigar': { releaseDate: '17 Septiembre 2022', priceJpy: 6600, launchPriceUsd: 47, marketPriceUsd: '$58 – $78 USD', marketDelta: '+35%', marketTrend: 'alza', heightCm: '17.5 cm', runners: '18 runners · ~420 piezas' },
    'kit-cx-rg-eva01': { releaseDate: '14 Marzo 2020', priceJpy: 4950, launchPriceUsd: 35, marketPriceUsd: '$45 – $62 USD', marketDelta: '+40%', marketTrend: 'estable', heightCm: '19.5 cm', runners: '14 runners · ~330 piezas' },
    'kit-cx-hg-lancelot': { releaseDate: 'Abril 2022', priceJpy: 4180, launchPriceUsd: 30, marketPriceUsd: '$58 – $85 USD', marketDelta: '+120% (P-Bandai)', marketTrend: 'pbandai', heightCm: '15.0 cm', runners: '12 runners · ~250 piezas' },
    'kit-cx-plaio-gurren': { releaseDate: 'Julio 2020', priceJpy: 4950, launchPriceUsd: 36, marketPriceUsd: '$46 – $62 USD', marketDelta: '+40%', marketTrend: 'alza', heightCm: '15.0 cm', runners: '11 runners · ~225 piezas' },
    'kit-cx-mod-dynazenon': { releaseDate: 'Noviembre 2021 (Reimp. 2025)', priceJpy: 7500, launchPriceUsd: 52, marketPriceUsd: '$58 – $74 USD', marketDelta: '+20%', marketTrend: 'estable', heightCm: '16.5 cm', runners: '15 runners · ~320 piezas' },
    'kit-cx-mod-gridman': { releaseDate: 'Agosto 2024', priceJpy: 7500, launchPriceUsd: 52, marketPriceUsd: '$56 – $72 USD', marketDelta: '+18%', marketTrend: 'estable', heightCm: '16.5 cm', runners: '16 runners · ~340 piezas' },
    'kit-cx-smp-gunbuster': { releaseDate: 'Diciembre 2023', priceJpy: 7920, launchPriceUsd: 55, marketPriceUsd: '$72 – $98 USD', marketDelta: '+45%', marketTrend: 'alza', heightCm: '19.0 cm', runners: '16 runners · ~350 piezas' },
    'kit-cx-mod-ikaruga': { releaseDate: 'Mayo 2021 (Reimp. 2024)', priceJpy: 6800, launchPriceUsd: 48, marketPriceUsd: '$55 – $72 USD', marketDelta: '+25%', marketTrend: 'estable', heightCm: '15.0 cm', runners: '14 runners · ~290 piezas' },
    'kit-cx-mod-dann': { releaseDate: 'Agosto 2023', priceJpy: 7900, launchPriceUsd: 55, marketPriceUsd: '$62 – $80 USD', marketDelta: '+22%', marketTrend: 'estable', heightCm: '19.0 cm', runners: '15 runners · ~310 piezas' },
    'kit-cx-mod-ingram': { releaseDate: 'Diciembre 2020', priceJpy: 4200, launchPriceUsd: 30, marketPriceUsd: '$36 – $48 USD', marketDelta: '+30%', marketTrend: 'estable', heightCm: '13.5 cm', runners: '10 runners · ~195 piezas' },
    'kit-cx-hmm-ligerzero': { releaseDate: 'Junio 2019 (Marking Plus)', priceJpy: 6800, launchPriceUsd: 48, marketPriceUsd: '$62 – $85 USD', marketDelta: '+45%', marketTrend: 'alza', heightCm: '31.0 cm de largo', runners: '22 runners · ~460 piezas' },
    'kit-cx-mod-bigo': { releaseDate: 'Abril 2023', priceJpy: 8900, launchPriceUsd: 62, marketPriceUsd: '$74 – $95 USD', marketDelta: '+30%', marketTrend: 'alza', heightCm: '23.0 cm', runners: '17 runners · ~340 piezas' },
    'kit-cx-mod-marksein': { releaseDate: 'Agosto 2021', priceJpy: 5500, launchPriceUsd: 39, marketPriceUsd: '$46 – $62 USD', marketDelta: '+30%', marketTrend: 'estable', heightCm: '18.0 cm', runners: '13 runners · ~260 piezas' }
  };

  MK.kits.forEach(function (k) {
    var d = DETAILS[k.id] || SERIES_DEFAULTS[k.id] || {};
    if (d.releaseDate) k.releaseDate = d.releaseDate;
    else k.releaseDate = 'Año ' + k.year;
    if (d.priceJpy) k.priceJpy = d.priceJpy;
    k.launchPriceUsd = d.launchPriceUsd || Math.round((k.priceJpy || 4500) / 145);
    k.marketPriceUsd = d.marketPriceUsd || ('$' + Math.round(k.launchPriceUsd * 1.15) + ' – $' + Math.round(k.launchPriceUsd * 1.45) + ' USD');
    k.marketDelta = d.marketDelta || '+25%';
    k.marketTrend = d.marketTrend || 'estable';
    k.heightCm = d.heightCm || '~17.5 cm';
    k.runners = d.runners || '12 runners · ~250 piezas';
    k.assemblyType = d.assemblyType || 'Snap-fit (sin pegamento)';
    k.accessories = d.accessories || (k.features || []).slice();
    k.collectorAdvice = d.collectorAdvice || k.notes || 'Recomendado aplicar panel lining suave y capa protectora mate/brillante para acabado de vitrina.';

    // Construir galería multi-foto (2–3 imágenes por maqueta)
    k.gallery = [];
    if (k.artRef) {
      k.gallery.push(Object.assign({ caption: 'Vista Principal — ' + k.name + ' (' + k.line + ')' }, k.artRef));
    }
    if (d.extraGallery && d.extraGallery.length) {
      d.extraGallery.forEach(function (g) { k.gallery.push(g); });
    } else {
      k.gallery.push({
        type: 'local',
        url: k.universe === 'banpresto' ? './assets/landing/og-kaida-alteisen.jpg' : './assets/landing/cx-srw30-cluster.jpg',
        caption: 'Referencia de Universo y Escala — ' + k.series
      });
    }
  });
})(window);
