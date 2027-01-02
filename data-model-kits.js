/* =============================================================================
 * SRW WoD — TALLER PLAMO / CATÁLOGO DE ROBOTS ARMABLES (MODEL KITS)
 * Dividido estrictamente en dos grandes apartados:
 *   1. 'banpresto' — Originales de Banpresto (Bandai HG SRW OG, Bandai SMP,
 *                    Kotobukiya S.R.G-S & S.R.D-S).
 *   2. 'series'    — Demás Series Crossover de SRW (Gunpla HG/RG/MG/PG,
 *                    Mazinger/Getter Infinitism, MODEROID, PLAIOBOT, HMM Zoids).
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  function mkKit(id, universe, name, jpName, series, manufacturer, line, scale, year, priceJpy, difficulty, releaseType, features, notes, artRef) {
    return {
      id: id,
      universe: universe, // 'banpresto' | 'series'
      name: name,
      jpName: jpName,
      series: series,
      manufacturer: manufacturer,
      line: line,
      scale: scale,
      year: year,
      priceJpy: priceJpy,
      difficulty: difficulty, // 'Principiante' | 'Intermedio' | 'Avanzado' | 'Maestro'
      releaseType: releaseType, // 'Retail Regular' | 'Premium Bandai (P-Bandai)' | 'Edición Limitada'
      features: features || [],
      notes: notes || '',
      artRef: artRef || null // { type: 'static', key: '...' } | { type: 'local', url: '...' }
    };
  }

  NS.MODEL_KITS_DB = {
    meta: {
      title: 'Taller Plamo — Robots Armables de Super Robot Wars',
      subtitle: 'Enciclopedia de maquetas plásticas (Model Kits) de los Originales de Banpresto (OG) y las grandes series crossover de la franquicia.'
    },
    kits: [
      // =======================================================================
      // APARTADO I: ORIGINALES DE BANPRESTO (SRW OG & MASOU KISHIN)
      // =======================================================================
      // --- BANDAI SPIRITS HG SUPER ROBOT WARS OG ---
      mkKit('kit-og-hg-cybaster', 'banpresto', 'HG Cybaster (AGX-05)', 'HG サイバスター',
        'SRW OG / Masou Kishin', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2021, 4400, 'Principiante', 'Retail Regular',
        ['Transformación a modo Cybird', 'Incluye Discutter, High Familiar (x2) y Action Base', 'Separación de color moderna snap-fit sin pegamento'],
        'Inauguró la aclamada línea moderna HG SRW OG de Bandai Spirits. También cuenta con variante Extra Finish (P-Bandai).',
        { type: 'local', url: './assets/landing/og-kaida-cybuster.jpg' }),

      mkKit('kit-og-hg-alteisen', 'banpresto', 'HG Alteisen (PTX-003C)', 'HG アルトアイゼン',
        'SRW OG / Compact 2', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2021, 4400, 'Principiante', 'Retail Regular',
        ['Cilindro giratorio real en el Revolving Stake', 'Compuertas desplegables de Square Claymore en los hombros', 'Incluye Action Base 4'],
        'Uno de los kits más populares de la línea Bandai HG; ingeniería impecable y proporciones fieles al diseño de Kazue Saito.',
        { type: 'local', url: './assets/landing/og-kaida-alteisen.jpg' }),

      mkKit('kit-og-hg-alteisen-riese', 'banpresto', 'HG Alteisen Riese (PTX-003C-SP1)', 'HG アルトアイゼン・リーゼ',
        'SRW OG2 / Impact', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2025, 5500, 'Intermedio', 'Retail Regular',
        ['Revolving Bunker sobredimensionado con tambor funcional', 'Avalanche Claymore en hombros articulados', 'Silueta masiva y pesada mejorada'],
        'Evolución directa del HG Alteisen con armadura pesada y cañón Bunker de gran tamaño.',
        { type: 'static', key: 'og2:unit:alteisen-riese' }),

      mkKit('kit-og-hg-weissritter', 'banpresto', 'HG Weissritter (PTX-007-03C)', 'HG ヴァイスリッター',
        'SRW OG / Compact 2', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2025, 4950, 'Principiante', 'Retail Regular',
        ['Oxtongue Launcher con modos B y E', 'Alas Tesla Drive desplegables con articulación múltiple', 'Compañero perfecto del HG Alteisen (Rampage Ghost)'],
        'Muy esperado por los modelistas para completar el dúo ATX junto al HG Alteisen.',
        { type: 'static', key: 'og1:unit:weissritter' }),

      mkKit('kit-og-hg-gespenst', 'banpresto', 'HG Gespenst (PTX-001)', 'HG ゲシュペンスト',
        'SRW OG / 4th SRW', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2022, 4400, 'Principiante', 'Retail Regular',
        ['Split Missile, Slash Ripper y Neutron Beam incluidos', 'Articulación abdominal de rango amplio para poses Jet Magnum', 'Base de exhibición incluida'],
        'El padre de todos los Personal Troopers en una maqueta sumamente sólida y fácil de armar.',
        { type: 'static', key: 'og1:unit:gespenst-mk2-m' }),

      mkKit('kit-og-hg-dygenguar', 'banpresto', 'HG Dygenguar (DGG-XAM1)', 'HG ダイゼンガー',
        'SRW OG2 / 2nd Alpha', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2023, 5720, 'Intermedio', 'Retail Regular',
        ['Sanshiki Zankantou en modo normal y modo Espada Colosal', 'Rostros intercambiables (normal y grito de batalla)', 'Gran estabilidad para sostener la espada gigante'],
        'Impresionante presencia en vitrina; su Zankantou desplegada supera el tamaño del propio mecha.',
        { type: 'local', url: './assets/landing/og-kaida-dygenguar.jpg' }),

      mkKit('kit-og-hg-huckebein-mk2', 'banpresto', 'HG Huckebein Mk-II (RTX-010-01)', 'HG ヒュッケバインMk-II',
        'SRW OG1 / Alpha', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2023, 4950, 'Principiante', 'Retail Regular',
        ['G-Impact Cannon desplegable con soporte articulado', 'Chakram Shooter con cable y efectos translúcidos', 'También existe variante Trombe (P-Bandai)'],
        'Estética limpia estilo Katoki Hajime con plástico de altísima calidad.',
        { type: 'static', key: 'og1:unit:huckebein-mk2' }),

      mkKit('kit-og-hg-huckebein-mk3', 'banpresto', 'HG Huckebein Mk-III (RTX-011)', 'HG ヒュッケバインMk-III',
        'SRW OG2 / Alpha', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2023, 4950, 'Intermedio', 'Retail Regular',
        ['Graviton Rifle, Photon Rifle y Fang Slasher', 'Compatible con los sets P-Bandai AM Gunner y Huckebein Boxer', 'Action Base incluida'],
        'El núcleo modular del sistema AM en escala HG moderna.',
        { type: 'static', key: 'og2:unit:huckebein-mk3-l' }),

      mkKit('kit-og-hg-amgunner', 'banpresto', 'HG AM Gunner (Set Expansión)', 'HG AMガンナー',
        'SRW OG2 / Alpha', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2024, 7700, 'Avanzado', 'Premium Bandai (P-Bandai)',
        ['Se acopla completamente con el HG Huckebein Mk-III para formar Gunner Mode', 'Más de 35 cm de longitud total', 'Detalles mecánicos internos y base reforzada'],
        'Exclusivo Premium Bandai muy cotizado; transforma al Mk-III en una plataforma de artillería descomunal.',
        { type: 'static', key: 'og2:unit:huckebein-mk3-l' }),

      mkKit('kit-og-hg-boxer', 'banpresto', 'HG Huckebein Boxer (Armadura AM)', 'HG ヒュッケバインボクサー',
        'SRW OG2 / Alpha', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2024, 12100, 'Avanzado', 'Premium Bandai (P-Bandai)',
        ['Incluye el Huckebein Mk-III + armadura completa AM Boxer', 'Puños gigantes articulados para Geist Knuckle', 'Puede exhibirse acoplado o en modo hangar'],
        'Una de las cajas más grandes y espectaculares de la línea HG SRW OG.',
        { type: 'static', key: 'og2:unit:huckebein-mk3-boxer' }),

      mkKit('kit-og-hg-gunleon', 'banpresto', 'HG Gunleon (Magna Mode)', 'HG ガンレオン',
        'SRW Z / OG', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2024, 6050, 'Intermedio', 'Retail Regular',
        ['Transformación parcial a Magna Mode con rostro iluminado', 'Riot Jarent (llave inglesa gigante) y Decker Spanner', 'Excelente rango de articulación pese a su volumen'],
        'Primera unidad nacida en la Saga Z en recibir kit oficial de la línea Bandai HG SRW OG.',
        { type: 'static', key: 'srwz:unit:gunleon-z' }),

      mkKit('kit-og-hg-ashsaviour', 'banpresto', 'HG Ashsaviour (EG-X / Shadow-Mirror)', 'HG アシュセイヴァー',
        'SRW OG2 / SRW A', 'Bandai Spirits', 'HG SRW OG', 'Non-Scale (~1/144)', 2025, 4950, 'Intermedio', 'Retail Regular',
        ['Halberd Launcher, Gun Rapier y Sword Breaker desplegables', 'Efectos translúcidos para los Sword Breakers en vuelo', 'Action Base incluida'],
        'Debut oficial en plástico Bandai del elegante Real Robot de Shadow-Mirror.',
        { type: 'static', key: 'srwa:unit:ashsaviour-srwa' }),

      // --- BANDAI SMP (SHOKUGAN MODELING PROJECT) SRW OG ---
      mkKit('kit-og-smp-srx', 'banpresto', 'SMP SRX Project (R-1, R-2, R-3 & R-GUN)', 'SMP スーパーロボット大戦OG SRX',
        'SRW OG1 / Shin SRW', 'Bandai Candy', 'SMP (Super Minipla)', 'Non-Scale (~35cm combinado)', 2023, 35000, 'Maestro', 'Premium Bandai (P-Bandai)',
        ['Combinación real y completa de R-1 + R-2 Powered + R-3 Powered en SRX', 'R-GUN se transforma en el HTB Cannon gigante', 'Altura final superior a 35 cm en forma SRX'],
        'Obra maestra de ingeniería transformable; se vendió en sets R-1/R-GUN, R-2/R-3 y SRX Option Parts (también en caja completa).',
        { type: 'local', url: './assets/landing/og-kaida-srx.jpg' }),

      mkKit('kit-og-smp-banpreios', 'banpresto', 'SMP Banpreios (R-Blade + R-2 + R-3)', 'SMP バンプレイオス',
        '3rd Alpha / SRW OG', 'Bandai Candy', 'SMP (Super Minipla)', 'Non-Scale (~45cm)', 2024, 39930, 'Maestro', 'Premium Bandai (P-Bandai)',
        ['Coloso de 45 cm de altura con Excalibur Sword gigante', 'S-Z.O. Sword y Telekinesis Missile desplegables', 'El kit SMP más grande jamás producido por Bandai'],
        'Pieza central absoluta para cualquier vitrina dedicada al SRX Team.',
        { type: 'local', url: './assets/landing/og-kaida-srx.jpg' }),

      mkKit('kit-og-smp-rgun-rivale', 'banpresto', 'SMP R-GUN Rivale & Wildschwein', 'SMP R-GUNリヴァーレ＆ビルトシュバイン',
        'SRW OG1 / OG2', 'Bandai Candy', 'SMP (Super Minipla)', 'Non-Scale', 2024, 13200, 'Avanzado', 'Premium Bandai (P-Bandai)',
        ['Incluye el R-GUN Rivale de Ingram Prisken con Gun Slave Units', 'Incluye Wildschwein completo con Circle Zanber', 'Efectos translúcidos para Axion Buster'],
        'Pack doble imprescindible para recrear la batalla final de SRW OG1.',
        { type: 'static', key: 'og1:unit:r-gun-rivale' }),

      // --- KOTOBUKIYA S.R.G-S & S.R.D-S ---
      mkKit('kit-og-koto-cybaster-pos', 'banpresto', 'S.R.G-S Cybaster (Possession Ver.)', 'S.R.G-S サイバスター 精霊憑依Ver.',
        'Masou Kishin III / OG', 'Kotobukiya', 'S.R.G-S', 'Non-Scale', 2014, 7800, 'Avanzado', 'Retail Regular',
        ['Diseño afilado y escultórico de Kotobukiya en modo Spirit Possession', 'Laplace Demon Mode con piezas translúcidas verdes', 'Espada Discutter Ranbu no Tachi'],
        'Más exigente en ensamblaje y pintura que el HG Bandai, pero insuperable en agresividad estética.',
        { type: 'local', url: './assets/landing/og-kaida-cybuster.jpg' }),

      mkKit('kit-og-koto-granzon', 'banpresto', 'S.R.G-S Granzon & Neo Granzon', 'S.R.G-S グランゾン / ネオ・グランゾン',
        'SRW OG / Dark Prison', 'Kotobukiya', 'S.R.G-S', 'Non-Scale', 2013, 8800, 'Avanzado', 'Retail Regular',
        ['Silueta imponente del mecha de Shu Shirakawa', 'Efecto Black Hole Cluster / Shukutaihou (en Neo Granzon)', 'También disponible en versión SD (S.R.D-S)'],
        'Uno de los kits Kotobukiya OG más buscados por su presencia regia y detalles dorados.',
        { type: 'static', key: 'og1:unit:granzon' }),

      mkKit('kit-og-koto-aussenseiter', 'banpresto', 'S.R.G-S Aussenseiter (DGG-XAM2)', 'S.R.G-S アウセンザイター',
        'SRW OG2 / 2nd Alpha', 'Kotobukiya', 'S.R.G-S', '1/144', 2008, 6800, 'Avanzado', 'Retail Regular',
        ['Lanze Kanone dobles y capa articulada de Elzam V. Branstein', 'Escala 1/144 compatible con Dygenguar S.R.G-S', 'Estética gótica caballeresca única'],
        'Clásico de la etapa dorada de Kotobukiya S.R.G-S; muy cotizado en reimpresiones.',
        { type: 'local', url: './assets/landing/og-kaida-dygenguar.jpg' }),

      mkKit('kit-og-koto-soulgain', 'banpresto', 'S.R.G-S Soulgain (EG-X)', 'S.R.G-S ソウルゲイン',
        'SRW OG2 / SRW A', 'Kotobukiya', 'S.R.G-S', 'Non-Scale', 2010, 6200, 'Intermedio', 'Retail Regular',
        ['Efectos translúcidos verdes en antebrazos y pecho', 'Manos abiertas para Genbu Goudan y Kirin', 'Armadura musculosa fiel al diseño de Axel Almer'],
        'Hasta el día de hoy, la representación armable más icónica del Soulgain.',
        { type: 'static', key: 'srwa:unit:soulgain-srwa' }),

      mkKit('kit-og-koto-wildwurger', 'banpresto', 'S.R.G-S Wildwürger & Wildfalken', 'S.R.G-S ビルトビルガー＆ビルトファルケン',
        'SRW OG2', 'Kotobukiya', 'S.R.G-S', '1/144', 2006, 4800, 'Intermedio', 'Retail Regular',
        ['Armadura Jacket desmontable en Wildwürger (High Mobility Mode)', 'Twin Bird Strike recreable combinando ambos kits', 'Oxtongue Rifle y Stag Beetle Crusher'],
        'Pilar de la colección Kotobukiya 1/144 para recrear al equipo School (Arado y Seolla).',
        { type: 'local', url: './assets/landing/og-kaida-twinbird.jpg' }),

      mkKit('kit-og-koto-shurouga-sin', 'banpresto', 'S.R.G-S Shurouga Sin', 'S.R.G-S シュロウガ・シン',
        '3rd SRW Z Tengoku-hen', 'Kotobukiya', 'S.R.G-S', 'Non-Scale', 2016, 8800, 'Avanzado', 'Retail Regular',
        ['Alas demoníacas desplegables y espada Discaliber gigante', 'Acabado oscuro con acentos púrpura y dorado', 'Altísimo nivel de detalle en paneles'],
        'Una de las piezas finales más espectaculares de la línea S.R.G-S de Kotobukiya.',
        { type: 'static', key: 'srwz:unit:shurouga-z' }),

      mkKit('kit-og-koto-srds-riese', 'banpresto', 'S.R.D-S Alteisen Riese (Estilo SRW SD)', 'S.R.D-S アルトアイゼン・リーゼ',
        'SRW OG2', 'Kotobukiya', 'S.R.D-S (Super Deformed)', 'SD (~14cm)', 2015, 5800, 'Intermedio', 'Retail Regular',
        ['Proporciones idénticas a los sprites de combate de Super Robot Wars', 'Excelente articulación pese al formato SD', 'Incluye efectos de disparo para Revolving Bunker'],
        'La línea S.R.D-S captura el encanto exacto de los sprites del videojuego en plástico armable.',
        { type: 'local', url: './assets/landing/og-kaida-alteisen.jpg' }),

      // =======================================================================
      // APARTADO II: DEMÁS SERIES CROSSOVER (MECHA ANIME EN SRW)
      // =======================================================================
      // --- GUNDAM (GUNPLA BANDAI SPIRITS) ---
      mkKit('kit-cx-rg-rx78-v2', 'series', 'RG RX-78-2 Gundam Ver. 2.0', 'RG 1/144 RX-78-2 ガンダム Ver.2.0',
        'Mobile Suit Gundam (SRW 1–30)', 'Bandai Spirits', 'RG (Real Grade)', '1/144', 2024, 3850, 'Intermedio', 'Retail Regular',
        ['Esqueleto interno completo de ingeniería 2024', 'Core Fighter transformable integrado en el torso', 'Separación de color extrema sin necesidad de pintura'],
        'Considerado uno de los mejores Gunpla 1/144 jamás fabricados; homenaje definitivo al origen de SRW 1.',
        { type: 'static', key: 'srw1:unit:rx-78-2' }),

      mkKit('kit-cx-mg-nu-verka', 'series', 'MG Nu Gundam Ver.Ka (RX-93)', 'MG 1/100 νガンダム Ver.Ka',
        'Char\'s Counterattack (SRW 2–Y)', 'Bandai Spirits', 'MG Ver.Ka', '1/100', 2012, 7700, 'Avanzado', 'Retail Regular',
        ['Psycho-Frame verde desplegable bajo la armadura', '6 Fin Funnels articulados con base Amuro Ray', 'Decals al agua (waterslides) diseñados por Hajime Katoki'],
        'Obra maestra atemporal del modelismo Gunpla; imprescindible junto al MG Sazabi Ver.Ka.',
        { type: 'static', key: 'srw1:unit:nu-gundam' }),

      mkKit('kit-cx-mg-sazabi-verka', 'series', 'MG Sazabi Ver.Ka (MSN-04)', 'MG 1/100 サザビー Ver.Ka',
        'Char\'s Counterattack (SRW 2–30)', 'Bandai Spirits', 'MG Ver.Ka', '1/100', 2013, 9900, 'Maestro', 'Retail Regular',
        ['Volumen monumental y escotillas abiertas (Open Hatch)', '6 Funnels, Long Rifle, Beam Shot Rifle y Tomahawk', 'Presencia incomparable en escala 1/100'],
        'Junto con Nu Ver.Ka, forma el dúo más icónico del Universal Century en SRW.',
        { type: 'static', key: 'srw1:unit:sazabi' }),

      mkKit('kit-cx-rg-godgundam', 'series', 'RG God Gundam (GF13-017NJII)', 'RG 1/144 ゴッドガンダム',
        'G Gundam (SRW 2G, F, A, MX, T)', 'Bandai Spirits', 'RG (Real Grade)', '1/144', 2022, 3850, 'Intermedio', 'Retail Regular',
        ['Articulación nivel figura de acción para poses de artes marciales', 'Anillo solar translúcido (Sun Wheel) y efectos God Finger', 'Brazos cruzados fieles al anime'],
        'Referente absoluto en posabilidad dentro de la escala 1/144.',
        { type: 'static', key: 'srwa:unit:god-gundam-srwa' }),

      mkKit('kit-cx-hg-aerial', 'series', 'HG Gundam Aerial (XVX-016)', 'HG 1/144 ガンダムエアリアル',
        'Witch from Mercury (SRW Y)', 'Bandai Spirits', 'HG (High Grade)', '1/144', 2022, 1430, 'Principiante', 'Retail Regular',
        ['Piezas In-Mold con circuitos Permet brillantes en el pecho', 'Escudo Escutcheon divisible en 11 GUND-BITs acoplables', 'Excelente precio y montaje súper fluido'],
        'Puerta de entrada ideal al Gunpla y protagonista estrella del debut de Witch from Mercury en SRW Y.',
        { type: 'static', key: 'srwy:unit:aerial-y' }),

      mkKit('kit-cx-mg-turna', 'series', 'MG Turn A Gundam (WD-M01)', 'MG 1/100 ∀ガンダム',
        'Turn A Gundam (Alpha Gaiden, Z)', 'Bandai Spirits', 'MG (Master Grade)', '1/100', 2007, 4180, 'Intermedio', 'Retail Regular',
        ['Diseño icónico de Syd Mead con estructura de piernas única', 'Incluye la famosa vaca 1/100 para el silo pectoral', 'Silo de misiles y Gundam Hammer incluidos'],
        'El kit número 100 de la línea Master Grade; un clásico de culto.',
        { type: 'static', key: 'srwag:unit:turn-a-srwag' }),

      // --- MAZINGER & GETTER ROBO (INFINITISM / MODEROID) ---
      mkKit('kit-cx-hg-mazinger-inf', 'series', 'HG Mazinger Z (Infinity Ver.)', 'HG 1/144 マジンガーZ (INFINITY Ver.)',
        'Mazinger Z (SRW 1–Y)', 'Bandai Spirits', 'HG Infinitism', '1/144', 2018, 3850, 'Principiante', 'Retail Regular',
        ['Panelado mecánico diseñado por Takayuki Yanase', 'Hover Pilder acoplable, Jet Scrander y efecto Rocket Punch', 'Base de exhibición incluida'],
        'Reinterpretación moderna de lujo del pilar fundador de Super Robot Wars.',
        { type: 'static', key: 'srw1:unit:mazinger-z' }),

      mkKit('kit-cx-hg-mazinkaiser', 'series', 'HG Mazinkaiser (Infinitism)', 'HG 1/144 マジンカイザー (INFINITISM)',
        'Mazinkaiser (SRW F, Alpha, J, W, X)', 'Bandai Spirits', 'HG Infinitism', '1/144', 2019, 5720, 'Intermedio', 'Retail Regular',
        ['Kaiser Pilder, Kaiser Scrander y Final Kaiser Blade', 'Turbo Smasher Punch con piezas de efecto', 'Tamaño imponente en 1/144 (~20 cm)'],
        'El Emperador Demonio nacido en SRW F Final inmortalizado con detalle Infinitism.',
        { type: 'static', key: 'srwf:unit:mazinkaiser-srwf' }),

      mkKit('kit-cx-hg-mazinger-zero', 'series', 'HG Mazinger ZERO (Infinitism)', 'HG 1/144 マジンガーZERO (INFINITISM)',
        'Shin Mazinger ZERO (SRW V, X)', 'Bandai Spirits', 'HG Infinitism', '1/144', 2022, 6050, 'Intermedio', 'Retail Regular',
        ['Mandíbula articulada y enorme Zero Scrander desplegable', 'Efectos de Iron Cutter y piezas translúcidas rojas', 'Presencia intimidante de jefe final'],
        'Captura a la perfección el terror cósmico de Mazinger ZERO en SRW V y X.',
        { type: 'static', key: 'srwv:unit:mazinger-zero-v' }),

      mkKit('kit-cx-hg-getter-arc', 'series', 'HG Getter Arc', 'HG ゲッターアーク',
        'Getter Robo Arc (SRW Y)', 'Bandai Spirits', 'HG (High Grade)', 'Non-Scale', 2021, 4400, 'Principiante', 'Retail Regular',
        ['Alas Battle Shot Cutter configurables en modo ataque', 'Getter Tomahawk doble y rostro abierto para Thunder Bomber', 'Gran acabado en rojo metálico brillante'],
        'Imprescindible para fans del debut de Getter Robo Arc en Super Robot Wars Y.',
        { type: 'static', key: 'srwy:unit:getter-arc-y' }),

      mkKit('kit-cx-mod-shingetter', 'series', 'MODEROID Shin Getter 1', 'MODEROID 真ゲッター1',
        'Getter Armageddon (SRW F–30)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~16cm)', 2023, 5900, 'Intermedio', 'Retail Regular',
        ['Getter Tomahawk gigante y alas Battle Wing articuladas', 'Partes translúcidas en pecho y extremidades para Stoner Sunshine', 'Estética agresiva estilo OVA Armageddon'],
        'Una de las mejores maquetas plásticas de Shin Getter 1 en relación tamaño/detalle.',
        { type: 'static', key: 'srwalpha:unit:shin-getter-alpha' }),

      // --- SUPER ROBOTS & CROSSOVER LEGENDS (RG, SMP, MODEROID, PLAIOBOT, HMM) ---
      mkKit('kit-cx-rg-gaogaigar', 'series', 'RG GaoGaiGar (Final Fusion Real)', 'RG ガオガイガー',
        'GaoGaiGar (Alpha 2/3, W, BX, 30)', 'Bandai Spirits', 'RG (Real Grade)', 'Non-Scale', 2022, 6600, 'Avanzado', 'Retail Regular',
        ['Transformación y Final Fusion completa de GaiGar + 3 GaoMachines sin piezas sobrantes', 'Manos articuladas pre-moldeadas para Hell and Heaven', 'Compatible con RG Goldymarg (P-Bandai)'],
        'Un milagro de ingeniería mecánica en maqueta plástica.',
        { type: 'static', key: 'srw30:unit:final-gaogaigar-30' }),

      mkKit('kit-cx-rg-eva01', 'series', 'RG Evangelion Unit-01 (DX Transport)', 'RG エヴァンゲリオン初号機',
        'Evangelion (SRW F, Alpha, MX, Z3, V)', 'Bandai Spirits', 'RG (Real Grade)', 'Non-Scale', 2020, 4950, 'Intermedio', 'Retail Regular',
        ['Articulación orgánica de columna vertebral y hombros', 'Entry Plug removible, Progressive Knife y Pallet Rifle', 'Versión DX incluye plataforma de lanzamiento de NERV'],
        'Revolucionó el diseño de kits de Evangelion con proporciones musculosas y cero pegamento.',
        { type: 'static', key: 'srwf:unit:eva-01-srwf' }),

      mkKit('kit-cx-hg-lancelot', 'series', 'HG Lancelot Albion (1/35)', 'HG 1/35 ランスロット・アルビオン',
        'Code Geass (Z2, Z3, X, 30, OE)', 'Bandai Spirits', 'HG Code Geass', '1/35', 2022, 4180, 'Intermedio', 'Premium Bandai (P-Bandai)',
        ['Alas Energy Wing en PET translúcido de gran tamaño', 'Super VARIS con cambio de modo y MVS dobles', 'Landspinners funcionales en tobillos'],
        'La representación plástica más fina y posable del Knightmare Frame de Suzaku.',
        { type: 'static', key: 'srwz2:unit:lancelot-z2' }),

      mkKit('kit-cx-plaio-gurren', 'series', 'PLAIOBOT Tengen Toppa Gurren Lagann', 'プライオボット グレンラガン',
        'Gurren Lagann (Z2, Z3, X, OE)', 'Sentinel', 'PLAIOBOT', 'Non-Scale (~15cm)', 2020, 4950, 'Intermedio', 'Retail Regular',
        ['Incluye Gurren Wing, gafas búmeran y taladros Giga Drill', 'Escultura dinámica de estudio Sentinel con posabilidad extrema', 'Piezas prepintadas en el rostro del torso'],
        'Un kit pequeño pero explosivo en actitud y fidelidad al estudio Gainax/Trigger.',
        { type: 'static', key: 'srwz2:unit:gurren-lagann-z2' }),

      mkKit('kit-cx-mod-dynazenon', 'series', 'MODEROID Dynazenon (Combinación 4 Mechas)', 'MODEROID ダイナゼノン',
        'SSSS.DYNAZENON (SRW Y)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~16.5cm)', 2021, 7500, 'Avanzado', 'Retail Regular',
        ['Combinación real de Dyna Soldier, Dyna Wing, Dyna Striker y Dyna Diver', 'Transformación completa a modo dragón Dyna Rex', 'Piezas translúcidas para Dynazenon Full Burst'],
        'Brillante kit transformable para celebrar el debut de SSSS.DYNAZENON en SRW Y.',
        { type: 'static', key: 'srwy:unit:dynazenon-y' }),

      mkKit('kit-cx-mod-gridman', 'series', 'MODEROID Full Powered Gridman', 'MODEROID フルパワーグリッドマン',
        'SSSS.GRIDMAN (SRW 30)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~16.5cm)', 2024, 7500, 'Avanzado', 'Retail Regular',
        ['Combina Gridman con los 4 Assist Weapons (Battle Tracto Max, Buster Borr, Sky Vitter, Gridman Calibur)', 'Reconstruye todas las formas intermedias del anime', 'Estrella del 30º Aniversario en SRW 30'],
        'Versión mejorada con mejor estabilidad y posabilidad en forma Full Powered.',
        { type: 'static', key: 'srw30:unit:gridman-30' }),

      mkKit('kit-cx-smp-gunbuster', 'series', 'SMP Gunbuster (Combinación Buster 1 & 2)', 'SMP ガンバスター',
        'Gunbuster (Alpha, Alpha 3, Z3, T)', 'Bandai Candy', 'SMP (Super Minipla)', 'Non-Scale (~19cm)', 2023, 7920, 'Avanzado', 'Retail Regular',
        ['Combinación real de Buster Machine 1 y Buster Machine 2', 'Brazos cruzados icónicos, Buster Shield y efectos Inazuma Kick', 'Sólida ingeniería moderna SMP'],
        'Un homenaje sensacional a Noriko Takaya y uno de los Super Robots más poderosos de SRW.',
        { type: 'static', key: 'srwalpha:unit:gunbuster-alpha' }),

      mkKit('kit-cx-mod-ikaruga', 'series', 'MODEROID Ikaruga (Knight\'s & Magic)', 'MODEROID イカルガ',
        'Knight\'s & Magic (SRW 30)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~15cm)', 2021, 6800, 'Intermedio', 'Retail Regular',
        ['4 sub-brazos traseros totalmente articulados con Sworded Cannons', 'Calcomanías doradas ornamentales y diseño de Silhouette Knight', 'Uno de los debuts favoritos de SRW 30'],
        'Éxito rotundo de ventas de MODEROID con múltiples reimpresiones.',
        { type: 'static', key: 'srw30:unit:ikaruga-30' }),

      mkKit('kit-cx-mod-dann', 'series', 'MODEROID Dann of Thursday', 'MODEROID ダン・オブ・サーズデイ',
        'Gun x Sword (SRW K, T, 30)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~19cm)', 2023, 7900, 'Intermedio', 'Retail Regular',
        ['Espada gigante separable en hoja principal y daga trasera', 'Acabado azul metalizado y piezas translúcidas del reactor', 'Base y manos para poses de esgrima de Van'],
        'El Armor insignia de Gun x Sword por fin en maqueta plástica moderna.',
        { type: 'static', key: 'srwt:unit:dann-t' }),

      mkKit('kit-cx-mod-ingram', 'series', 'MODEROID AV-98 Ingram Unit 1 & 2', 'MODEROID 1/60 AV-98イングラム',
        'Patlabor (SRW Operation Extend)', 'Good Smile Company', 'MODEROID', '1/60', 2020, 4200, 'Principiante', 'Retail Regular',
        ['Incluye piezas para armar la Unidad 1 (Noa) o Unidad 2 (Ohta)', 'Revolver Cannon guardable en la pierna derecha y Stun Stick', 'Cubiertas de articulaciones realistas'],
        'Clásico policial de escala 1/60 que brilla en el debut de Patlabor en SRW OE.',
        { type: 'local', url: './assets/landing/cx-srw30-cluster.jpg' }),

      mkKit('kit-cx-hmm-ligerzero', 'series', 'HMM RZ-041 Liger Zero (Marking Plus)', 'HMM 1/72 ライガーゼロ',
        'Zoids (SRW Operation Extend)', 'Kotobukiya', 'HMM Zoids', '1/72', 2019, 6800, 'Avanzado', 'Retail Regular',
        ['Estructura interna Zoid completa con núcleo Zoid Core removible', 'Compatible con los kits de armadura CAS (Schneider, Jager, Panzer)', 'Nivel de detalle mecánico extraordinario'],
        'La joya de la corona de Kotobukiya HMM, celebrando la presencia de Zoids en SRW OE.',
        { type: 'local', url: './assets/landing/cx-srw30-cluster.jpg' }),

      mkKit('kit-cx-mod-bigo', 'series', 'MODEROID The Big O', 'MODEROID ビッグオー',
        'The Big O (SRW D, Z, Z2, Z3)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~23cm)', 2023, 8900, 'Intermedio', 'Retail Regular',
        ['Incluye LED integrado en los ojos y cabina', 'Sudden Impact pistones móviles y Chrome Buster desplegable', 'Enorme volumen y presencia Art Déco'],
        'Una de las maquetas MODEROID más queridas por su tamaño e iluminación incluida.',
        { type: 'static', key: 'srwd:unit:big-o-srwd' }),

      mkKit('kit-cx-mod-marksein', 'series', 'MODEROID Fafner Mark Sein', 'MODEROID ファフナー・マークザイン',
        'Fafner in the Azure (SRW K, UX)', 'Good Smile Company', 'MODEROID', 'Non-Scale (~18cm)', 2021, 5500, 'Intermedio', 'Retail Regular',
        ['Luger Lance dobles con modo disparo abierto', 'Cristales translúcidos de asimilación para espalda y extremidades', 'Diseño estilizado y elegante'],
        'Representación definitiva del Salvator Model de Kazuki Makabe.',
        { type: 'static', key: 'srwux:unit:mark-sein-ux' })
    ]
  };
})(window);
