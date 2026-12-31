/* SRW WoD — Archivos Técnicos Oficiales de la Saga OG (Fuentes Primarias)
 * Extraído directamente de:
 * 1) SRW OG: Original Generations Official Perfect File (Banpresto / MediaWorks, 2007) — pp. 94–110
 * 2) Super Robot Taisen: Original Generation Official USA Instruction Manual (Atlus, 2006)
 * 3) Super Robot Wars OG: Dengeki Spirits Official Art & Data Archive (ASCII Media Works, 2013)
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.LORE_DB = NS.LORE_DB || {};
  NS.LORE_DB.glossary = NS.LORE_DB.glossary || [];

  NS.OG_OFFICIAL_ARCHIVES = [
    {
      id: 'arch-pt-history',
      code: 'PERFECT FILE · PP. 94–101',
      title: 'Historia Oficial del Desarrollo de Personal Troopers (S.E. 176–182)',
      source: 'SRW OG Official Perfect File (2007) · Supervisión: Takanobu Terada',
      summary: 'Crónica de ingeniería de cómo Mao Industries pasó de fabricar maquinaria pesada lunar en Seravis City a crear el primer arma humanoide de la humanidad: el PTX-001 Gespenst.',
      sections: [
        {
          heading: 'S.E. 176 — Nacimiento de Mao Industries (Seravis City, Luna)',
          body: 'Fundada en las afueras de la ciudad lunar Seravis City como fabricante de maquinaria de construcción lunar. Al ubicar su sede, I+D y planta en la propia Luna, superó a los gigantes terrestres y atrajo a dos jóvenes genios de la robótica: Kirk Hamill (doctorado en robótica) y Marion Radom (especialista en sistemas motrices), quienes iniciaron la investigación en máquinas bípedas.'
        },
        {
          heading: 'S.E. 179 — Meteor-3 y los 5 Requisitos Federales del Personal Trooper',
          body: 'Tras la caída del Meteor-3 en las Islas Marquesas (Pacífico Sur), el Dr. Bian Zoldark (director de la agencia EOTI) advirtió del peligro alienígena. La Federación convocó un concurso bajo el nombre clave "Personal Trooper" exigiendo: (1) forma humanoide con 4 extremidades y manipuladores intercambiables, (2) agilidad cercana al cuerpo humano, (3) fuente de energía interna autónoma, (4) blindaje robusto operativo bajo fuego y (5) altura ~20 m y peso ≤ 80 toneladas.'
        },
        {
          heading: 'Generador de Fusión Compacto y el Revolucionario TC-OS',
          body: 'Mao Industries descartó pilas de combustible (baja potencia instantánea) y baterías de alta capacidad (30 min en modo normal, menos de 5 min a máxima potencia), logrando miniaturizar un Generador de Fusión nuclear para el chasis. En paralelo, Kirk Hamill creó el TC-OS (Tactical Cybernetics Operating System): una IA que traduce comandos simples del piloto en patrones de movimiento óptimos y personalizables.'
        },
        {
          heading: 'S.E. 180–182 — Los 3 Gespenst Originales, el Plan PT-X y los 6 Aggressors',
          body: 'A finales de S.E. 180 nacen PTX-001 (Type-R: Rapidity), PTX-002 (Type-S: Strength) y PTX-003 (Type-T: Test). En S.E. 182 entra en escena el Plasma Generator (tecnología EOT) y el Mayor General Norman Slay integra el Plan PT-X en su Plan de Defensa de la Esfera Terrestre (bases de Langley, Izu y Aviano). Para grabar los datos de combate del TC-OS se funda el Escuadrón de Instructores (Aggressors) con 6 pilotos de élite: Carway Lau, Kai Kitamura, Tempest Hawker, Sanger Zonvolt, Elzam V. Branstein y Gilliam Yeager. Ese mismo año se fabrican solo 3 unidades del PTX-004 Schutzwald (descartado para producción masiva por alto coste de mantenimiento).'
        }
      ]
    },
    {
      id: 'arch-am-history',
      code: 'PERFECT FILE · PP. 102–105',
      title: 'Historia Oficial del Desarrollo de Armored Modules (S.E. 171–186)',
      source: 'SRW OG Official Perfect File (2007) · Ilustraciones: Seiji Ono',
      summary: 'Origen del Instituto Tesla Leicht, el accidente del crucero Hiryu en Plutón, el sistema de control LIEON y la genealogía DCAM (Lion → Barrelion → Guarlion).',
      sections: [
        {
          heading: 'S.E. 171–179 — Instituto Tesla Leicht, el Tesla Drive y la Tragedia del Hiryu',
          body: 'El Instituto Tesla Leicht (nombrado en honor a Nikola Tesla y Wilhelm Reich) fue fundado en S.E. 171 por Bian Zoldark junto a genios como Jonathan Kazahara y Filio Presti. Desarrollaron el Tesla Drive —capaz de manipular por separado la masa gravitatoria y la masa inercial— para la nave de exploración Hiryu. En S.E. 179, al cruzar la órbita de Plutón, el Hiryu fue emboscado y gravemente dañado por máquinas alienígenas (Aerogaters), encendiendo la mecha secreta de la carrera armamentística.'
        },
        {
          heading: 'El T-Dot Array, Isurugi Heavy Industries y el Sistema LIEON',
          body: 'Analizando un módulo del Meteor-3 que generaba un campo espacial llamado "Dot Array", Bian y Filio Presti lograron miniaturizar el Tesla Drive y diseñaron el sistema de control semi-autónomo LIEON (Learning-automation Integrated EO-technology and cOnventional maNeuvering) sobre la aviónica del caza F-32 Schwert de Isurugi Heavy Industries. Así nació la primera serie Armored Module: el DCAM-004 Lion.'
        },
        {
          heading: 'DCAM-005 Barrelion y DCAM-006 Guarlion (Sonic Breaker)',
          body: 'El Barrelion (23.8 m, 40.7 t) emplea el T-Dot Array para proyectar un cañón de aceleración electromagnética invisible fuera del casco, dándole potencia de artillería aérea con estructura simple. El Guarlion (18.9 m, 30.4 t) unifica mando táctico y combate cerrado: concentra el T-Dot Array en un escudo repulsor frontal y fija partículas metálicas calentadas por inducción electromagnética en la proa para ejecutar su emblemático Sonic Breaker.'
        }
      ]
    },
    {
      id: 'arch-srx-history',
      code: 'PERFECT FILE · PP. 106–110',
      title: 'Historia Oficial del Proyecto SRX y las 3 Supertecnologías (S.E. 185–186)',
      source: 'SRW OG Official Perfect File (2007) · Supervisión: Takanobu Terada',
      summary: 'Cómo el Proyecto SRX pasó de una propuesta imposible de combinación triple a convertirse en el arma definitiva contra los Aerogaters bajo el código "Pattern OOC".',
      sections: [
        {
          heading: 'S.E. 185–186 — Fundación en Base Izu y el Rol de Ingram Prisken',
          body: 'Propuesto por el Mayor General Norman Slay para priorizar "calidad extrema sobre cantidad", el Proyecto SRX se instaló en la Base Izu bajo el mando de Laker Randolph, reuniendo a Kirk Hamill (Mao), Robert H. Ohmiya (Tesla Leicht) y el Dr. Kenzo Kobayashi. La incorporación del Mayor Ingram Prisken resolvió los impasses de diseño al introducir conocimientos EOT secretos y exigir la adopción del sistema T-Link.'
        },
        {
          heading: '1) Motor Tronium (R-2) — Límite Crítico de 3 Minutos',
          body: 'El Tronium es una sustancia metálica del tamaño de un grano de arroz hallada en Meteor-3 con una densidad energética casi inconmensurable. Su salida crece exponencialmente al elevar potencia, pero los materiales terrestres no soportan el estrés extremo: por ello el reactor lleva limitadores y su operación a máxima potencia está restringida a unos 3 minutos.'
        },
        {
          heading: '2) Zol Orichalconium (Z.O. Armor / Z.O. Sword)',
          body: 'Metal raro en estado líquido que no cambia de fase por temperatura, sino mediante la inserción de "núcleos cristalinos" de polímeros orgánicos. Al aplicar una señal eléctrica, el metal líquido cristaliza en la forma y dureza programadas (base de la Z.O. Sword y del blindaje del R-1). Su método de refinado fue traído en secreto por Ingram.'
        },
        {
          heading: '3) Sistema T-Link (R-1 / R-3) y el Código "Pattern OOC"',
          body: 'Creado por el Dr. Kenzo Kobayashi, el T-Link amplifica las ondas cerebrales psicokinéticas para generar campos de fuerza ofensivos y barreras. Durante la combinación Variable Formation, el R-3 (Aya) sostiene el campo telekinético que mantiene unido al coloso de 50 metros. El código de combinación "Pattern OOC" significa "ONLY ONE CRASH" (apuesta única de alto riesgo), ejecutado por primera vez tras la traición de Ingram frente a la invasión Aerogater.'
        }
      ]
    },
    {
      id: 'arch-manual-usa-dengeki',
      code: 'MANUAL USA (2006) & DENGEKI SPIRITS (2013)',
      title: 'Archivo Documental: Manual Oficial Atlus USA y Dengeki Spirits',
      source: 'Atlus USA OG1 Instruction Manual (2006) · Dengeki Spirits (2013)',
      summary: 'Referencias primarias incorporadas en SRW WoD para verificar estadísticas GBA, sistemas de combate (W-Gauge, Battle Mastery, Seishin) y galería visual oficial.',
      sections: [
        {
          heading: 'Manual Oficial Atlus USA (GBA, 2006)',
          body: 'Fuente primaria utilizada para verificar las estadísticas exactas de OG1 GBA (como los stats base del Alteisen, tablas de armas W-Gauge, efectos de estado como Armor Breaker / Chaff Grenade, lista de 30 Spirit Commands y mecánicas de Terrain Rating).'
        },
        {
          heading: 'SRW OG Dengeki Spirits (ASCII Media Works, 2013)',
          body: 'Compendio ilustrado de alta resolución que documenta la evolución artística de los diseños mecánicos y personajes de la línea Original Generation desde GBA hasta la era PS3 (2nd OG), usado como referencia de fidelidad cromática y diseño.'
        }
      ]
    }
  ];

  // Agregar los 8 términos técnicos oficiales al Glosario Canónico
  var OFFICIAL_GLOSSARY = [
    {
      term: 'TC-OS (Tactical Cybernetics Operating System)',
      jp: '戦術的動作思考型OS',
      games: ['og1', 'og2'],
      def: 'Sistema operativo creado por Kirk Hamill en Mao Industries (S.E. 180) para el PTX-001 Gespenst. Su IA selecciona automáticamente los patrones de movimiento óptimos a partir de comandos simples del piloto; fue calibrado con datos de combate reales por los 6 miembros originales del Escuadrón Aggressors. (Fuente: Official Perfect File 2007, pp. 99–101).'
    },
    {
      term: 'Plan de Defensa de la Esfera Terrestre (S.E. 182)',
      jp: '地球圏防衛計画',
      games: ['og1', 'og2'],
      def: 'Iniciativa militar propuesta en enero de S.E. 182 por el Mayor General Norman Slay ante la amenaza alienígena. Seleccionó Langley (EE.UU.), Izu (Japón) y Aviano (Europa) como bases de desarrollo de Personal Troopers y financió los acorazados clase Space Noah (Hagane / Kurogane). (Fuente: Official Perfect File 2007, p. 100 & p. 106).'
    },
    {
      term: 'Escuadrón Aggressors (Los 6 Pilotos Originales)',
      jp: '特殊戦技教導隊',
      games: ['og1', 'og2'],
      def: 'Unidad de instructores de élite formada en S.E. 182 para construir la biblioteca de combate del TC-OS con los prototipos Gespenst Type-R y Type-S. Sus 6 fundadores fueron: Carway Lau, Kai Kitamura, Tempest Hawker, Sanger Zonvolt, Elzam V. Branstein y Gilliam Yeager. (Fuente: Official Perfect File 2007, p. 101).'
    },
    {
      term: 'Sistema LIEON (Armored Modules)',
      jp: 'リィオーン (LIEOnN)',
      games: ['og1', 'og2'],
      def: 'Acrónimo de "Learning-automation Integrated EO-technology and cOnventional maNeuvering". Sistema de control semi-autónomo diseñado por Bian Zoldark y Filio Presti integrando el Tesla Drive sobre la aviónica del caza YF-32; dio origen al nombre de la serie Lion. (Fuente: Official Perfect File 2007, p. 103).'
    },
    {
      term: 'T-Dot Array (Campo de Puntos Tesla)',
      jp: 'T・ドットアレイ',
      games: ['og1', 'og2'],
      def: 'Campo de interferencia espacial extraído de un módulo del Meteor-3. Permite miniaturizar el Tesla Drive, reforzar el blindaje de los Armored Modules (Barrelion/Guarlion), proyectar cañones electromagnéticos invisibles y generar el Sonic Breaker del Guarlion. (Fuente: Official Perfect File 2007, pp. 103–105).'
    },
    {
      term: 'Zol Orichalconium (Cristalización Orgánica)',
      jp: 'ゾル・オリハルコニウム',
      games: ['og1', 'og2'],
      def: 'Metal líquido raro que no solidifica por temperatura, sino al introducir núcleos cristalinos de polímeros orgánicos activados por corriente eléctrica. Permite cambiar la forma y dureza de la Z.O. Sword instantáneamente. Su secreto de refinado fue aportado por Ingram Prisken. (Fuente: Official Perfect File 2007, p. 109).'
    },
    {
      term: 'Motor Tronium (Límite de 3 Minutos)',
      jp: 'トロニウム・エンジン',
      games: ['og1', 'og2'],
      def: 'Planta motriz EOT instalada en el R-2 Powered que extrae energía descomunal del metal alienígena Tronium (del tamaño de un grano de arroz). Debido a que los materiales terrestres no toleran su salida exponencial, el SRX solo puede operar a potencia máxima durante ~3 minutos. (Fuente: Official Perfect File 2007, p. 108).'
    },
    {
      term: 'Pattern OOC (Only One Crash)',
      jp: 'パターンOOC',
      games: ['og1', 'og2'],
      def: 'Código táctico exclusivo de la Serie R que desbloquea la combinación Variable Formation del SRX. Su significado literal "ONLY ONE CRASH" refleja el carácter de apuesta única y el altísimo riesgo mecánico y psíquico de la fusión. (Fuente: Official Perfect File 2007, p. 110).'
    }
  ];

  OFFICIAL_GLOSSARY.forEach(function (entry) {
    if (!NS.LORE_DB.glossary.some(function (x) { return x.term === entry.term; })) {
      NS.LORE_DB.glossary.push(entry);
    }
  });

  // ===========================================================================
  // LÁMINAS OFICIALES EXTRAÍDAS DEL SRW OG OFFICIAL PERFECT FILE (2007)
  // ===========================================================================
  NS.OG_PERFECT_FILE_PLATES = {
    units: {
      'srx': { img: './assets/perfect-file/pf-p08-srx.jpg', page: 'p.08', label: 'SRX — Lámina Oficial Perfect File (2007)' },
      'srx-og2': { img: './assets/perfect-file/pf-p08-srx.jpg', page: 'p.08', label: 'SRX — Lámina Oficial Perfect File (2007)' },
      'r-1': { img: './assets/perfect-file/pf-p09-r1.jpg', page: 'p.09', label: 'R-1 / R-Wing — Lámina Oficial Perfect File (2007)' },
      'r-2-powered': { img: './assets/perfect-file/pf-p10-r2.jpg', page: 'p.10', label: 'R-2 / R-2 Powered — Lámina Oficial Perfect File (2007)' },
      'r-3-powered': { img: './assets/perfect-file/pf-p11-r3.jpg', page: 'p.11', label: 'R-3 / R-3 Powered — Lámina Oficial Perfect File (2007)' },
      'r-gun-powered': { img: './assets/perfect-file/pf-p12-rgun.jpg', page: 'p.12', label: 'R-GUN / R-GUN Powered — Lámina Oficial Perfect File (2007)' },
      'alteisen': { img: './assets/perfect-file/pf-p16-alteisen.jpg', page: 'p.16', label: 'Alteisen & Alteisen Riese — Lámina Oficial Perfect File (2007)' },
      'alteisen-riese': { img: './assets/perfect-file/pf-p16-alteisen.jpg', page: 'p.16', label: 'Alteisen Riese — Lámina Oficial Perfect File (2007)' },
      'weissritter': { img: './assets/perfect-file/pf-p17-weissritter.jpg', page: 'p.17', label: 'Weissritter & Rein Weissritter — Lámina Oficial Perfect File (2007)' },
      'rein-weissritter': { img: './assets/perfect-file/pf-p17-weissritter.jpg', page: 'p.17', label: 'Rein Weissritter — Lámina Oficial Perfect File (2007)' },
      'grungust-type0': { img: './assets/perfect-file/pf-p22-grungust0.jpg', page: 'p.22', label: 'Grungust Type-0 — Lámina Oficial Perfect File (2007)' },
      'grungust': { img: './assets/perfect-file/pf-p23-grungust.jpg', page: 'p.23', label: 'Grungust — Lámina Oficial Perfect File (2007)' },
      'grungust-type2': { img: './assets/perfect-file/pf-p24-grungust2.jpg', page: 'p.24', label: 'Grungust Type-2 — Lámina Oficial Perfect File (2007)' },
      'gespenst-type-r': { img: './assets/perfect-file/pf-p30-gespenst.jpg', page: 'p.30', label: 'Gespenst Type-R / Type-RV — Lámina Oficial Perfect File (2007)' },
      'gespenst-type-s': { img: './assets/perfect-file/pf-p30-gespenst.jpg', page: 'p.30', label: 'Gespenst Type-S — Lámina Oficial Perfect File (2007)' },
      'gespenst-mk2-m': { img: './assets/perfect-file/pf-p31-gespenst-mk2.jpg', page: 'p.31', label: 'Gespenst Mk-II Series — Lámina Oficial Perfect File (2007)' },
      'gespenst-mk2-s': { img: './assets/perfect-file/pf-p31-gespenst-mk2.jpg', page: 'p.31', label: 'Gespenst Mk-II Type-S — Lámina Oficial Perfect File (2007)' },
      'gespenst-mk2-r': { img: './assets/perfect-file/pf-p31-gespenst-mk2.jpg', page: 'p.31', label: 'Gespenst Mk-II Type-R — Lámina Oficial Perfect File (2007)' },
      'gespenst-mk2-tt': { img: './assets/perfect-file/pf-p31-gespenst-mk2.jpg', page: 'p.31', label: 'Gespenst Mk-II TT — Lámina Oficial Perfect File (2007)' },
      'cybuster': { img: './assets/perfect-file/pf-p32-cybuster.jpg', page: 'p.32', label: 'Cybuster & Cybird — Lámina Oficial Perfect File (2007)' },
      'granzon': { img: './assets/perfect-file/pf-p33-granzon.jpg', page: 'p.33', label: 'Granzon — Lámina Oficial Perfect File (2007)' },
      'valsione': { img: './assets/perfect-file/pf-p34-valsione.jpg', page: 'p.34', label: 'Valsione & Valsion — Lámina Oficial Perfect File (2007)' },
      'valsion': { img: './assets/perfect-file/pf-p34-valsione.jpg', page: 'p.34', label: 'Valsion & Valsione — Lámina Oficial Perfect File (2007)' },
      'hagane': { img: './assets/perfect-file/pf-p36-hagane.jpg', page: 'p.36', label: 'Acorazado Hagane — Lámina Oficial Perfect File (2007)' },
      'hiryu-custom': { img: './assets/perfect-file/pf-p38-hiryu.jpg', page: 'p.38', label: 'Crucero Hiryu Custom — Lámina Oficial Perfect File (2007)' },
      'wildraubtier': { img: './assets/perfect-file/pf-p39-wildraubtier.jpg', page: 'p.39', label: 'Wildraubtier — Lámina Oficial Perfect File (2007)' },
      'giganscudo': { img: './assets/perfect-file/pf-p40-giganscudo.jpg', page: 'p.40', label: 'Giganscudo & Duro — Lámina Oficial Perfect File (2007)' },
      'schutzwald': { img: './assets/perfect-file/pf-p41-schutzwald.jpg', page: 'p.41', label: 'Schutzwald — Lámina Oficial Perfect File (2007)' },
      'wildschwein': { img: './assets/perfect-file/pf-p42-wildschwein.jpg', page: 'p.42', label: 'Wildschwein — Lámina Oficial Perfect File (2007)' },
      'guarlion-custom': { img: './assets/perfect-file/pf-p45-guarlion.jpg', page: 'p.45', label: 'Guarlion & Calion — Lámina Oficial Perfect File (2007)' },
      'guarlion-trombe': { img: './assets/perfect-file/pf-p45-guarlion.jpg', page: 'p.45', label: 'Guarlion Trombe — Lámina Oficial Perfect File (2007)' },
      'calion': { img: './assets/perfect-file/pf-p45-guarlion.jpg', page: 'p.45', label: 'Calion & Guarlion — Lámina Oficial Perfect File (2007)' },
      'lion-type-f': { img: './assets/perfect-file/pf-p47-lion.jpg', page: 'p.47', label: 'DCAM-004 Lion — Lámina Oficial Perfect File (2007)' },
      // --- OG2 Units ---
      'r-blade': { img: './assets/perfect-file/pf-p14-alblade.jpg', page: 'p.14', label: 'Alblade — Lámina Oficial Perfect File (2007)' },
      'angelg': { img: './assets/perfect-file/pf-p15-angelg.jpg', page: 'p.15', label: 'Angelg — Lámina Oficial Perfect File (2007)' },
      'wildwurger': { img: './assets/perfect-file/pf-p18-wildwurger.jpg', page: 'p.18', label: 'Wildwurger — Lámina Oficial Perfect File (2007)' },
      'wildfalken': { img: './assets/perfect-file/pf-p19-wildfalken.jpg', page: 'p.19', label: 'Wildfalken — Lámina Oficial Perfect File (2007)' },
      'grungust-type3': { img: './assets/perfect-file/pf-p25-grungust3.jpg', page: 'p.25', label: 'Grungust Type-3 — Lámina Oficial Perfect File (2007)' },
      'ryukooh': { img: './assets/perfect-file/pf-p26-ryukooh.jpg', page: 'p.26', label: 'RyuKoOh — Lámina Oficial Perfect File (2007)' },
      'koryuoh': { img: './assets/perfect-file/pf-p27-koryuoh.jpg', page: 'p.27', label: 'KoRyuOh — Lámina Oficial Perfect File (2007)' },
      'dygenguar': { img: './assets/perfect-file/pf-p28-dygenguard.jpg', page: 'p.28', label: 'Dygenguard — Lámina Oficial Perfect File (2007)' },
      'aussenseiter': { img: './assets/perfect-file/pf-p29-aussenseiter.jpg', page: 'p.29', label: 'Aussenseiter & Pferd Mode — Lámina Oficial Perfect File (2007)' },
      'cybuster-og2': { img: './assets/perfect-file/pf-p32-cybuster.jpg', page: 'p.32', label: 'Cybuster & Cybird — Lámina Oficial Perfect File (2007)' },
      'kurogane': { img: './assets/perfect-file/pf-p37-kurogane.jpg', page: 'p.37', label: 'Acorazado Kurogane — Lámina Oficial Perfect File (2007)' },
      'giganscudo-duro': { img: './assets/perfect-file/pf-p40-giganscudo.jpg', page: 'p.40', label: 'Giganscudo Duro — Lámina Oficial Perfect File (2007)' },
      'fairlion-s': { img: './assets/perfect-file/pf-p43-fairlion.jpg', page: 'p.43', label: 'Fairlion Type-S & Type-G — Lámina Oficial Perfect File (2007)' },
      'fairlion-g': { img: './assets/perfect-file/pf-p43-fairlion.jpg', page: 'p.43', label: 'Fairlion Type-G & Type-S — Lámina Oficial Perfect File (2007)' },
      'astelion': { img: './assets/perfect-file/pf-p44-asterion.jpg', page: 'p.44', label: 'Astelion & Altairion — Lámina Oficial Perfect File (2007)' },
      'altairion': { img: './assets/perfect-file/pf-p44-asterion.jpg', page: 'p.44', label: 'Altairion & Astelion — Lámina Oficial Perfect File (2007)' },
      'thrudgelmir': { img: './assets/perfect-file/pf-p52-thrudgelmir.jpg', page: 'p.52', label: 'Thrudgelmir — Lámina Oficial Perfect File (2007)' },
      'ashsaviour': { img: './assets/perfect-file/pf-p53-ashsaviour.jpg', page: 'p.53', label: 'Ashsaviour — Lámina Oficial Perfect File (2007)' },
      'soulgain': { img: './assets/perfect-file/pf-p56-soulgain.jpg', page: 'p.56', label: 'Soulgain — Lámina Oficial Perfect File (2007)' }
    },
    pilots: {
      'ryusei': { img: './assets/perfect-file/pf-p60-ryusei-rai.jpg', page: 'p.60', label: 'Ryusei Date & Rai — Hoja de Diseño Perfect File (2007)' },
      'rai': { img: './assets/perfect-file/pf-p60-ryusei-rai.jpg', page: 'p.60', label: 'Raidiese F. Branstein & Ryusei — Hoja de Diseño Perfect File (2007)' },
      'aya': { img: './assets/perfect-file/pf-p61-aya-mai.jpg', page: 'p.61', label: 'Aya & Mai Kobayashi — Hoja de Diseño Perfect File (2007)' },
      'mai': { img: './assets/perfect-file/pf-p61-aya-mai.jpg', page: 'p.61', label: 'Mai & Aya Kobayashi — Hoja de Diseño Perfect File (2007)' },
      'ingram': { img: './assets/perfect-file/pf-p62-ingram-viletta.jpg', page: 'p.62', label: 'Ingram Prisken & Viletta — Hoja de Diseño Perfect File (2007)' },
      'viletta': { img: './assets/perfect-file/pf-p62-ingram-viletta.jpg', page: 'p.62', label: 'Viletta Vadim & Ingram — Hoja de Diseño Perfect File (2007)' },
      'kyosuke': { img: './assets/perfect-file/pf-p63-kyosuke-excellen.jpg', page: 'p.63', label: 'Kyosuke Nanbu & Excellen — Hoja de Diseño Perfect File (2007)' },
      'excellen': { img: './assets/perfect-file/pf-p63-kyosuke-excellen.jpg', page: 'p.63', label: 'Excellen Browning & Kyosuke — Hoja de Diseño Perfect File (2007)' },
      'bullet': { img: './assets/perfect-file/pf-p64-bullet-kusuha.jpg', page: 'p.64', label: 'Bullet & Kusuha — Hoja de Diseño Perfect File (2007)' },
      'kusuha': { img: './assets/perfect-file/pf-p64-bullet-kusuha.jpg', page: 'p.64', label: 'Kusuha & Bullet — Hoja de Diseño Perfect File (2007)' },
      'masaki': { img: './assets/perfect-file/pf-p65-masaki-lune.jpg', page: 'p.65', label: 'Masaki, Kuro, Shiro & Lune — Hoja de Diseño Perfect File (2007)' },
      'kuro': { img: './assets/perfect-file/pf-p65-masaki-lune.jpg', page: 'p.65', label: 'Kuro, Shiro & Masaki — Hoja de Diseño Perfect File (2007)' },
      'shiro': { img: './assets/perfect-file/pf-p65-masaki-lune.jpg', page: 'p.65', label: 'Shiro, Kuro & Masaki — Hoja de Diseño Perfect File (2007)' },
      'lune': { img: './assets/perfect-file/pf-p65-masaki-lune.jpg', page: 'p.65', label: 'Lune Zoldark & Masaki — Hoja de Diseño Perfect File (2007)' },
      'tasuku': { img: './assets/perfect-file/pf-p70-tasuku-leona.jpg', page: 'p.70', label: 'Tasuku & Leona — Hoja de Diseño Perfect File (2007)' },
      'leona': { img: './assets/perfect-file/pf-p70-tasuku-leona.jpg', page: 'p.70', label: 'Leona Garstein & Tasuku — Hoja de Diseño Perfect File (2007)' },
      'ryoto': { img: './assets/perfect-file/pf-p71-ryoto-rio.jpg', page: 'p.71', label: 'Ryoto Hikawa & Rio — Hoja de Diseño Perfect File (2007)' },
      'rio': { img: './assets/perfect-file/pf-p71-ryoto-rio.jpg', page: 'p.71', label: 'Rio Mei Long & Ryoto — Hoja de Diseño Perfect File (2007)' },
      'latooni': { img: './assets/perfect-file/pf-p74-latooni.jpg', page: 'p.74', label: 'Latooni Subbota & Lamia — Hoja de Diseño Perfect File (2007)' },
      'gilliam': { img: './assets/perfect-file/pf-p75-gilliam-irm.jpg', page: 'p.75', label: 'Gilliam Yeager & Irm — Hoja de Diseño Perfect File (2007)' },
      'irm': { img: './assets/perfect-file/pf-p75-gilliam-irm.jpg', page: 'p.75', label: 'Irmgard Kazahara & Gilliam — Hoja de Diseño Perfect File (2007)' },
      'sanger': { img: './assets/perfect-file/pf-p78-sanger-kai.jpg', page: 'p.78', label: 'Sanger Zonvolt & Kai Kitamura — Hoja de Diseño Perfect File (2007)' },
      'kai': { img: './assets/perfect-file/pf-p78-sanger-kai.jpg', page: 'p.78', label: 'Kai Kitamura & Sanger — Hoja de Diseño Perfect File (2007)' },
      'daitetsu': { img: './assets/perfect-file/pf-p80-daitetsu-tetsuya-eita.jpg', page: 'p.80', label: 'Tripulación Hagane (Daitetsu, Tetsuya, Eita) — Perfect File (2007)' },
      'tetsuya': { img: './assets/perfect-file/pf-p80-daitetsu-tetsuya-eita.jpg', page: 'p.80', label: 'Tetsuya Onodera & Puente Hagane — Perfect File (2007)' },
      'eita': { img: './assets/perfect-file/pf-p80-daitetsu-tetsuya-eita.jpg', page: 'p.80', label: 'Eita Nadaka & Puente Hagane — Perfect File (2007)' },
      'giada': { img: './assets/perfect-file/pf-p81-giada-garnet.jpg', page: 'p.81', label: 'Giada Venerdi & Garnet Sandi — Perfect File (2007)' },
      'garnet': { img: './assets/perfect-file/pf-p81-giada-garnet.jpg', page: 'p.81', label: 'Garnet Sandi & Giada Venerdi — Perfect File (2007)' },
      'lefina': { img: './assets/perfect-file/pf-p82-lefina-sean.jpg', page: 'p.82', label: 'Lefina Enfield & Sean Webley — Perfect File (2007)' },
      'sean': { img: './assets/perfect-file/pf-p82-lefina-sean.jpg', page: 'p.82', label: 'Sean Webley & Lefina Enfield — Perfect File (2007)' },
      'eun': { img: './assets/perfect-file/pf-p82-lefina-sean.jpg', page: 'p.82', label: 'Yun Hyojin (Eun) & Puente Hiryu Custom — Perfect File (2007)' },
      'katina': { img: './assets/perfect-file/pf-p83-katina-russell.jpg', page: 'p.83', label: 'Katina Tarask & Russell Bergman — Perfect File (2007)' },
      'russell': { img: './assets/perfect-file/pf-p83-katina-russell.jpg', page: 'p.83', label: 'Russell Bergman & Katina Tarask — Perfect File (2007)' },
      'kirk': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Kirk Hamill, Rishu, Kenzo, Marion & Norman — Perfect File (2007)' },
      'rishu': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Rishu Tougou & Staff Técnico OG — Perfect File (2007)' },
      'kenzo': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Dr. Kenzo Kobayashi & Staff Técnico OG — Perfect File (2007)' },
      'marion': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Dra. Marion Radom & Staff Técnico OG — Perfect File (2007)' },
      'norman': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Mayor General Norman Slay & Staff OG — Perfect File (2007)' },
      'sakae': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Sakae Takanaka & Staff Base Izu — Perfect File (2007)' },
      'laker': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Coronel Laker Randolph & Staff Proyecto SRX — Perfect File (2007)' },
      'bian': { img: './assets/perfect-file/pf-p86-bian-shu-tenzan.jpg', page: 'p.86', label: 'Bian Zoldark, Shu Shirakawa & Tenzan — Perfect File (2007)' },
      'shu': { img: './assets/perfect-file/pf-p86-bian-shu-tenzan.jpg', page: 'p.86', label: 'Shu Shirakawa, Bian & Tenzan — Perfect File (2007)' },
      'tenzan': { img: './assets/perfect-file/pf-p86-bian-shu-tenzan.jpg', page: 'p.86', label: 'Tenzan Nakajima & Comandantes DC — Perfect File (2007)' },
      'elzam': { img: './assets/perfect-file/pf-p87-elzam.jpg', page: 'p.87', label: 'Elzam V. Branstein — Perfect File (2007)' },
      'levi': { img: './assets/perfect-file/pf-p90-levi-attad.jpg', page: 'p.90', label: 'Levi Tolar & Atad Shamran — Perfect File (2007)' },
      'attad': { img: './assets/perfect-file/pf-p90-levi-attad.jpg', page: 'p.90', label: 'Atad Shamran & Levi Tolar — Perfect File (2007)' },
      // --- OG2 Pilots (27/27) ---
      'lamia': { img: './assets/perfect-file/pf-p74-latooni.jpg', page: 'p.74', label: 'Lamia Loveless & Latooni — Hoja de Diseño Perfect File (2007)' },
      'kyosuke-og2': { img: './assets/perfect-file/pf-p63-kyosuke-excellen.jpg', page: 'p.63', label: 'Kyosuke Nanbu & Excellen — Hoja de Diseño Perfect File (2007)' },
      'excellen-og2': { img: './assets/perfect-file/pf-p63-kyosuke-excellen.jpg', page: 'p.63', label: 'Excellen Browning & Kyosuke — Hoja de Diseño Perfect File (2007)' },
      'ratsel': { img: './assets/perfect-file/pf-p87-elzam.jpg', page: 'p.87', label: 'Rätsel Feinschmecker (Elzam V. Branstein) — Perfect File (2007)' },
      'arado': { img: './assets/perfect-file/pf-p76-arado-seolla.jpg', page: 'p.76', label: 'Arado Balanga & Seolla Schweizer — Hoja de Diseño Perfect File (2007)' },
      'seolla': { img: './assets/perfect-file/pf-p76-arado-seolla.jpg', page: 'p.76', label: 'Seolla Schweizer & Arado Balanga — Hoja de Diseño Perfect File (2007)' },
      'ibis': { img: './assets/perfect-file/pf-p72-ibis-sleigh.jpg', page: 'p.72', label: 'Ibis Douglas & Sleigh Presty — Hoja de Diseño Perfect File (2007)' },
      'sleigh': { img: './assets/perfect-file/pf-p72-ibis-sleigh.jpg', page: 'p.72', label: 'Sleigh Presty & Ibis Douglas — Hoja de Diseño Perfect File (2007)' },
      'tsugumi': { img: './assets/perfect-file/pf-p73-filio-tsugumi.jpg', page: 'p.73', label: 'Tsugumi Takakura & Filio Presti — Hoja de Diseño Perfect File (2007)' },
      'shine': { img: './assets/perfect-file/pf-p79-shine-radha.jpg', page: 'p.79', label: 'Shine Hausen, Radha & Joyce — Hoja de Diseño Perfect File (2007)' },
      'latooni-og2': { img: './assets/perfect-file/pf-p74-latooni.jpg', page: 'p.74', label: 'Latooni Subbota & Lamia — Hoja de Diseño Perfect File (2007)' },
      'kusuha-og2': { img: './assets/perfect-file/pf-p64-bullet-kusuha.jpg', page: 'p.64', label: 'Kusuha Mizuha & Bullet — Hoja de Diseño Perfect File (2007)' },
      'bullet-og2': { img: './assets/perfect-file/pf-p64-bullet-kusuha.jpg', page: 'p.64', label: 'Brooklyn "Bullet" Luckfield & Kusuha — Perfect File (2007)' },
      'ryusei-og2': { img: './assets/perfect-file/pf-p60-ryusei-rai.jpg', page: 'p.60', label: 'Ryusei Date & Rai — Hoja de Diseño Perfect File (2007)' },
      'ryoto-og2': { img: './assets/perfect-file/pf-p71-ryoto-rio.jpg', page: 'p.71', label: 'Ryoto Hikawa & Rio — Hoja de Diseño Perfect File (2007)' },
      'masaki-og2': { img: './assets/perfect-file/pf-p65-masaki-lune.jpg', page: 'p.65', label: 'Masaki Andoh, Kuro & Shiro — Hoja de Diseño Perfect File (2007)' },
      'tasuku-og2': { img: './assets/perfect-file/pf-p70-tasuku-leona.jpg', page: 'p.70', label: 'Tasuku Shinguji & Leona — Hoja de Diseño Perfect File (2007)' },
      'gilliam-og2': { img: './assets/perfect-file/pf-p75-gilliam-irm.jpg', page: 'p.75', label: 'Gilliam Yeager & Irm — Hoja de Diseño Perfect File (2007)' },
      'ouka': { img: './assets/perfect-file/pf-p88-ouka-archibald.jpg', page: 'p.88', label: 'Ouka Nagisa, Archibald & Van Vat Tran — Perfect File (2007)' },
      'axel': { img: './assets/perfect-file/pf-p92-axel-vindel-lemon.jpg', page: 'p.92', label: 'Axel Almer, Vindel Mauser & Lemon Browning — Perfect File (2007)' },
      'vindel': { img: './assets/perfect-file/pf-p92-axel-vindel-lemon.jpg', page: 'p.92', label: 'Vindel Mauser, Axel Almer & Lemon Browning — Perfect File (2007)' },
      'wodan': { img: './assets/perfect-file/pf-p93-echidna-wodan-alfimi.jpg', page: 'p.93', label: 'Wodan Ymir, Echidna & Alfimi — Hoja de Diseño Perfect File (2007)' },
      'alfimi': { img: './assets/perfect-file/pf-p93-echidna-wodan-alfimi.jpg', page: 'p.93', label: 'Alfimi, Wodan Ymir & Echidna — Hoja de Diseño Perfect File (2007)' },
      'echidna': { img: './assets/perfect-file/pf-p93-echidna-wodan-alfimi.jpg', page: 'p.93', label: 'Echidna Iisaki, Wodan & Alfimi — Hoja de Diseño Perfect File (2007)' },
      'mekibos': { img: './assets/perfect-file/pf-p91-inspectors-mekibos.jpg', page: 'p.91', label: 'Mekibos & Comandantes Inspectors — Perfect File (2007)' },
      'kenzo-og2': { img: './assets/perfect-file/pf-p84-npc-engineers.jpg', page: 'p.84', label: 'Dr. Kenzo Kobayashi & Staff Técnico OG — Perfect File (2007)' }
    }
  };

  // ===========================================================================
  // GALERÍA OFICIAL DE ILUSTRACIONES (SRW OG OFFICIAL PERFECT FILE, 2007)
  // ===========================================================================
  NS.OG_PERFECT_FILE_GALLERY = [
    {
      id: 'pf-gal-p02',
      img: './assets/perfect-file/pf-p02-gallery-dygenguard.jpg',
      page: 'p.02',
      title: 'Dygenguard & Aussenseiter — Tatsumaki Zankanto',
      credit: 'Ilustración: Hiroshi Ando · Dengeki Suparobo Vol. 2',
      desc: 'Lámina oficial a todo color del ataque combinado más icónico de la saga OG: Sanger Zonvolt y Rätsel Feinschmecker cargando a través del campo de batalla.'
    },
    {
      id: 'pf-gal-p03',
      img: './assets/perfect-file/pf-p03-gallery-lamia.jpg',
      page: 'p.03',
      title: 'Lamia Loveless — Retrato Oficial de Colección',
      credit: 'Ilustración: Sachiko Kouno · Official Perfect File (2007)',
      desc: 'Arte conmemorativo de la protagonista de SRW OG2 y piloto del Angelg, con el emblema W-Series de Shadow Mirror.'
    },
    {
      id: 'pf-gal-p04',
      img: './assets/perfect-file/pf-p04-gallery-heroes-cg.jpg',
      page: 'p.04',
      title: 'Alteisen Riese, Rein Weissritter, Cybuster & SRX',
      credit: 'Concepto CG: Naoto Tsushima · Arte: Nobuhiro Kunishima / Yoshinori Maru',
      desc: 'Estudios de iluminación CG y láminas promocionales de los cuatro estandartes mecánicos de Original Generations.'
    },
    {
      id: 'pf-gal-p05',
      img: './assets/perfect-file/pf-p05-gallery-og2-battle.jpg',
      page: 'p.05',
      title: 'Batalla Final de OG2 — Escuadrón Hagane & Hiryu',
      credit: 'Ilustración: Hiroyuki Yamamoto · Official Perfect File (2007)',
      desc: 'Composición panorámica con Alteisen, R-1, Cybuster, Wildwurger y Wildfalken enfrentando a las fuerzas de Einst y Shadow Mirror.'
    },
    {
      id: 'pf-gal-p06',
      img: './assets/perfect-file/pf-p06-gallery-characters.jpg',
      page: 'p.06',
      title: 'Galería de Personajes OG1 & OG2',
      credit: 'Ilustraciones: Sachiko Kouno & Hitoshi Kanamaru',
      desc: 'Incluye el arte clásico de Masaki/Lune/Shu, el retrato grupal de las pilotos de OG2 y la ilustración especial de Lamia.'
    },
    {
      id: 'pf-gal-p111',
      img: './assets/perfect-file/pf-p111-gallery-classics.jpg',
      page: 'p.111',
      title: 'Archivo Promocional Clásico (Era GBA & PS2)',
      credit: 'Banpresto / MediaWorks · Official Perfect File (2007)',
      desc: 'Compilación de artes promocionales históricos: el Equipo SRX sobre la mano del SRX, Cybuster & R-1, Kyosuke/Ryusei/Alteisen y Grungust en órbita.'
    }
  ];
})(window);
