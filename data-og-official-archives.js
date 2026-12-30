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
})(window);
