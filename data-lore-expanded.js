/* =============================================================================
 * SRW WoD — ARCHIVO LORE EXPANDIDO Y GLOSARIO CANÓNICO (25 ENTREGAS 1991–2025)
 * Amplía Historia Completa, Personajes Clave, Facciones, Cronología y Glosario
 * para toda la saga Super Robot Wars con rigor documental.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  var L = root.SRW_WOD.LORE_DB = root.SRW_WOD.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  // ---------------------------------------------------------------------------
  // 1. GLOSARIO CANÓNICO MULTIVERSAL (Cubre las 25 entregas 1991-2025)
  // ---------------------------------------------------------------------------
  var EXTRA_GLOSSARY = [
    // Conceptos transversales de toda la saga
    { term: 'Spirit Commands (Seishin)', category: 'Sistema Core', games: ['all'], def: 'Comandos mentales que consumen SP (Spirit Points) del piloto para garantizar acierto (Strike), evasión (Flash/Alert), doble daño (Valor/Soul), doble experiencia (Gain) o doble dinero (Luck/Bless).' },
    { term: 'Will / Moral (Kiryoku)', category: 'Sistema Core', games: ['all'], def: 'Indicador emocional de combate (50 a 150+). Aumenta al derribar enemigos, esquivar o recibir impactos; desbloquea las armas definitivas, barreras (A-T Field, I-Field) y habilidades como Potential o SEED.' },
    { term: 'MAP Weapons', category: 'Táctica', games: ['all'], def: 'Armamento de área que impacta múltiples casillas en el mapa táctico sin recibir contraataque. En manos de unidades como Cybuster, Wing Zero o ZZ Gundam, define el farmeo de dinero y limpieza de oleadas.' },
    { term: 'SR Points / Battle Mastery', category: 'Sistema Core', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwz', 'srwz2', 'srwv', 'srwx', 'srwt'], def: 'Objetivos tácticos opcionales por escenario (derrotar jefes en X turnos, evitar que escapen). Acumularlos activa el modo Hard, mejora recompensas y desbloquea mapas o finales verdaderos.' },
    { term: 'Custom Bonus / Full Upgrade Bonus (FUB)', category: 'Sistema Core', games: ['og2', 'srwalpha3', 'srwz', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'], def: 'Bonificación pasiva única otorgada a un mecha al mejorar sus barras base (5 barras en HD/30/Y o 100% en OG2/Alpha 3). En muchos casos transforma una unidad media en Tier S.' },
    { term: 'Terrain Rank (S / A / B / C)', category: 'Táctica', games: ['all'], def: 'Afinidad del mecha, piloto y arma con Aire, Tierra, Mar y Espacio. Un rango S otorga +10% a daño, precisión y evasión; un rango B penaliza severamente (-20%).' },
    { term: 'Newtype / Cyber-Newtype', category: 'Universal Century', games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwalpha2', 'srwalpha3', 'srwz', 'srwz2', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'], def: 'Evolución cognitiva humana nacida en el espacio que otorga percepción espacial superior, mayor precisión/evasión y control de armas Psycommu (Funnels y Fin Funnels).' },
    { term: 'Super Alloy Z / New Zα', category: 'Mazinger', games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwa', 'srwd', 'srwalpha2', 'srwalpha3', 'srwz', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30'], def: 'Aleación forjada a partir de Japanium capaz de resistir impactos devastadores. Evoluciona a Super Alloy New Z (Great Mazinger) y New Zα (Mazinkaiser).' },
    { term: 'Getter Rays (Rayos Getter)', category: 'Getter Robo', games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwa', 'srwr', 'srwd', 'srwalpha2', 'srwalpha3', 'srwz', 'srwz2', 'srwv', 'srwt', 'srw30', 'srwy'], def: 'Energía cósmica evolutiva descubierta por el Dr. Saotome. Alimenta a las máquinas Getter y provoca mutaciones evolutivas que los enemigos como el Imperio Dinosaurio o los Invaders temen.' },
    // Classic Era (SRW 1, 2, 3, EX, 4)
    { term: 'Gilgilgan', category: 'SRW Clásico', games: ['srw1'], def: 'Monstruo mecánico alienígena de la película Great Mazinger vs. Getter Robo G que actúa como jefe final evolutivo de 3 fases en el primer Super Robot Wars de Game Boy (1991).' },
    { term: 'Sistema Persuadir (Settoku)', category: 'SRW Clásico', games: ['srw1'], def: 'Mecánica fundacional de SRW 1 (GB) que permite reclutar enemigos directamente en el campo de batalla según el carisma del líder, sustituyendo a los pilotos humanos que debutarían en SRW 2.' },
    { term: 'Divine Crusaders (DC — Línea Clásica)', category: 'Classic Timeline', games: ['srw2', 'srw3', 'srwex', 'srw4', 'srwf'], def: 'Alianza militar fundada por el Dr. Bian Zoldark que agrupa a Zeon, el Dr. Hell y fuerzas rebeldes bajo la excusa de preparar a la Tierra contra invasores alienígenas.' },
    { term: 'Valsion (Clásico)', category: 'Classic Timeline', games: ['srw2', 'srw3', 'srw4', 'og1'], def: 'Acorazado humanoide creado por Bian Zoldark como prueba definitiva de la humanidad. Equipado con Cross Smasher y barrera contra rayos.' },
    { term: 'Inspectors (Línea Clásica)', category: 'Classic Timeline', games: ['srw3', 'srw4', 'og2'], def: 'Vanguardia extraterrestre del Imperio Zuvorg (Mekibos, Vigaji, Sikarog, Agiha, Wendolo) que invade la Tierra en SRW 3 tras la caída de DC.' },
    { term: 'Neo Granzon & Shukutaihou', category: 'Classic Timeline', games: ['srw3', 'srwex', 'srw4', 'og1'], def: 'Forma definitiva del Granzon tras liberar su vínculo con el dios destructivo Volkruss. Su Cañón de Degeneración (Degeneracy Cannon) es temido como el jefe secreto más duro de la era SNES.' },
    { term: 'La Gias (Mundo Subterráneo)', category: 'Masou Kishin', games: ['srw2', 'srw3', 'srwex', 'srw4', 'og1', 'og2', 'srwx'], def: 'Dimensión interior de la Tierra donde conviven la alquimia y la ciencia. Sede del Reino de Langran, la Teocracia de Shutedonias y el Pacto de los Cuatro Masou Kishin.' },
    { term: 'Masou Kishin (Señores Elementales)', category: 'Masou Kishin', games: ['srw2', 'srw3', 'srwex', 'srw4', 'og1', 'og2'], def: 'Los cuatro mechas supremos de La Gias vinculados a espíritus elementales: Cybuster (Viento), Granveil (Fuego), Gaddes (Agua) y Zamzeed (Tierra).' },
    { term: 'Culto de Volkruss', category: 'Masou Kishin', games: ['srwex'], def: 'Secta oscura liderada por el obispo Luozorl que busca resucitar al dios de la destrucción Volkruss manipulando a Shu Shirakawa y a los príncipes de Langran.' },
    { term: 'Guest (Ejército Invitado / Zuvorg)', category: 'Classic Timeline', games: ['srw4', 'srwf'], def: 'Fuerza de ocupación alienígena del Imperio Zuvorg (Rofi, Zezernan, Seti, Zeb) que desciende sobre la Tierra en 4th SRW y SRW F Final.' },
    { term: 'Huckebein & Grungust', category: 'Banpresto Originals', games: ['srw4', 'srwf', 'srwalpha', 'og1', 'og2', 'srw30'], def: 'Los dos arquetipos fundacionales de protagonistas originales de Banpresto nacidos en 4th SRW: Huckebein (Real Robot con Black Hole Cannon) y Grungust (Super Robot transformable).' },
    // 32-Bit Era (SRW F, Alpha, Alpha Gaiden)
    { term: 'A-T Field (Absolute Terror Field)', category: 'Evangelion', games: ['srwf', 'srwalpha', 'srwalpha3', 'srwv'], def: 'Barrera absoluta proyectada por Ángeles y Unidades Evangelion que anula todo daño inferior a un umbral fijo (3000–4000). Solo armas de alta potencia o penetradoras de barrera logran quebrarla.' },
    { term: 'Ideon Gauge', category: 'Ideon', games: ['srwf', 'srwalpha3'], def: 'Medidor de energía cósmica del legendario Space Runaway Ideon. Al llenarse desbloquea el Ideon Sword y el Ideon Gun (capaces de barrer el mapa entero), pero si el Ideon cae al máximo provoca Game Over universal.' },
    { term: 'Mazinkaiser (Debut SRW F Final)', category: 'Mazinger', games: ['srwf', 'srwalpha', 'srwalpha2', 'srwalpha3', 'srwj', 'srwx', 'srw30'], def: 'Creado originalmente por Banpresto y Go Nagai para SRW F Final como evolución de Mazinger Z expuesta a los Rayos Getter. Su éxito dio origen a los OVAs oficiales de 2001.' },
    { term: 'Imperio Balmar (Aerogaters)', category: 'Alpha Saga', games: ['srwalpha', 'srwalpha2', 'srwalpha3', 'og1'], def: 'Colosal imperio estelar gobernado por el Emperador Keisar Ephes y el clan Gozzo. Envía la flota de vigilancia Aerogater y a agentes artificiales como Ingram Prisken.' },
    { term: 'Chokijin (Ryukooh / Koryuoh)', category: 'Alpha Saga', games: ['srwalpha', 'srwalpha2', 'srwalpha3'], def: 'Máquinas divinas ancestrales de la antigua China selladas bajo el Monte Tai. Se vinculan con Kusuha Mizuha y Brooklyn Luckfield en la saga Alpha.' },
    { term: 'Variable Formation (SRX)', category: 'Alpha / OG', games: ['srwalpha', 'srwalpha3', 'og1', 'og2'], def: 'Fusión táctica de R-1, R-2 Powered y R-3 Powered mediante el T-Link System y el Motor Tronium para dar vida al Super Robot X-Type.' },
    { term: 'Aegis Plan & Era del Futuro', category: 'Alpha Gaiden', games: ['srwag'], def: 'Operación fallida para frenar una onda de choque solar que teletransporta a los Preventers a un futuro postapocalíptico donde coexisten Turn A Gundam, Gundam X y Xabungle.' },
    { term: 'Moonlight Butterfly (Mariposa de Luz Lunar)', category: 'Turn A Gundam', games: ['srwag', 'srwz', 'srwz2'], def: 'Nube de nanomáquinas capaz de desintegrar toda la tecnología de una civilización, responsable de la "Historia Negra" (Black History).' },
    { term: 'Magus & Ancestors', category: 'Alpha Gaiden', games: ['srwag'], def: 'Supercomputadora ancestral que gobierna el destino del futuro en Alpha Gaiden, servida por los humanoides artificiales Ancestors (Sanger/Slade Gelmir, Egret, Sofia).' },
    // GBA Era (A, R, D, J)
    { term: 'Shadow-Mirror (Dimensión Alterna)', category: 'GBA / OG', games: ['srwa', 'og2'], def: 'Facción militar de un universo paralelo donde la guerra eterna es el motor de la evolución humana. Debuta en SRW A (GBA 2001) antes de integrarse al canon de OG2.' },
    { term: 'System-XN (Salto Dimensional)', category: 'SRW A / OG2', games: ['srwa', 'og2'], def: 'Dispositivo dimensional inestable robado por Shadow-Mirror que permite cruzar entre mundos paralelos, provocando la pérdida de memoria de Axel/Lamia.' },
    { term: 'Time Flow Engine', category: 'SRW R', games: ['srwr'], def: 'Motor temporal creado por la familia Greden que permite al Excellence viajar 5 años al pasado para alterar la línea de tiempo y evitar el dominio de Duminas.' },
    { term: 'Excellence Frames (Striker / Flyer / Cosmodriver)', category: 'SRW R', games: ['srwr'], def: 'Arquitectura modular del mecha original de SRW R que permite cambiar de chasis entre misiones según el terreno y rol táctico.' },
    { term: 'Ruina & Fabula Fores', category: 'SRW D', games: ['srwd'], def: 'Entidades extra-dimensionales lideradas por Perfectio que nacen de la oscuridad emocional humana y congelan la Tierra dentro de la cúpula dimensional de SRW D.' },
    { term: 'Song Energy (Sound Force)', category: 'Macross 7', games: ['srwd', 'srwalpha3', 'srwz2'], def: 'Energía espiritual emitida por la música de Fire Bomber (Basara Nekki). En SRW D y Alpha 3 potencia estadísticas de aliados y debilita a los Protodeviln sin causar daño letal.' },
    { term: 'Fury (Imperio Oculto)', category: 'SRW J', games: ['srwj'], def: 'Civilización alienígena oculta tras un velo espacial en la Luna durante milenios. Utilizan la tecnología Laplace Wall (manipulación de espacio-tiempo) y los caballeros Raftclans.' },
    { term: 'Orgone Cloud / Laplace Wall', category: 'SRW J', games: ['srwj'], def: 'Tecnología insignia de la facción Fury y del Granteed que neutraliza impactos distorsionando el espacio y permite teletransportación táctica.' },
    { term: 'Hau Dragon & Proyecto Zeorymer', category: 'Zeorymer', games: ['srwj'], def: 'Organización secreta que construyó los ocho robots elementales Hakkeshu, culminando en el dios mecánico Zeorymer de los Cielos y su Cañón Dimensional Meiou.' },
    // PS2 Golden Era (Alpha 2, Alpha 3, Z)
    { term: 'Squad System (Pelotones de 4)', category: 'Alpha 2 / 3', games: ['srwalpha2', 'srwalpha3'], def: 'Sistema estratégico de PS2 que agrupa hasta 4 mechas por escuadrón con un líder y 3 acompañantes, introduciendo ataques ALL, PLA y formaciones tácticas.' },
    { term: 'Seal of the 9 (Imperio de la Tierra / Baral)', category: 'Alpha 2 / 3', games: ['srwalpha2', 'srwalpha3'], def: 'Antigua fuerza mística ligada a Gan Eden y a la sacerdotisa Irui Ganeden, núcleo espiritual que vincula a los Chokijin con el destino de la galaxia.' },
    { term: 'Brahman / Keisar Ephes', category: 'Alpha 3', games: ['srwalpha3'], def: 'Entidad suprema del Imperio Balmar y manifestación del ciclo cósmico de destrucción y renacimiento; jefe final monumental que cierra la tetralogía Alpha.' },
    { term: 'Ideon & Dis Astranagant', category: 'Alpha 3', games: ['srwalpha3'], def: 'Pilares conceptuales del clímax de Alpha 3: el poder absoluto del Ide frente al motor de energía negativa del Dis Astranagant de Cobray Gordon.' },
    { term: 'Break the World & ZEUTH', category: 'SRW Z', games: ['srwz', 'srwz2'], def: 'Cataclismo dimensional causado por el colapso de Junius Seven y las dimensiones paralelas, que fuerza la creación de la coalición unificada ZEUTH.' },
    { term: 'Tri-Battle System (Formaciones Tri)', category: 'SRW Z', games: ['srwz'], def: 'Sistema de escuadrones de 3 unidades con 3 formaciones intercambiables en tiempo real: Tri-Formation (daño en área), Center-Formation (concentración) y Wide-Formation (evasión).' },
    { term: 'Spheres (Las 12 Esferas)', category: 'Saga Z', games: ['srwz', 'srwz2'], def: 'Artefactos cósmicos impulsados por emociones humanas extremas (Dolor de la Virgen, León Herido, Cabra Mentirosa) codiciados por Asakim Dowin y los Kronos.' },
    // Portable Era (W, Z2, UX)
    { term: 'Database & Knowledge Seekers', category: 'SRW W', games: ['srww'], def: 'Red de inteligencias artificiales interestelares (Critic, Regulate, Inference, Applause) que recopilan y juzgan civilizaciones; antagonistas centrales de SRW W.' },
    { term: 'Valstork Family & Valzacard', category: 'SRW W', games: ['srww'], def: 'Familia de transportistas espaciales Ardygun (Blessfield, Kazuma, Mihiro, Shihoru) cuyo acorazado Valstork se combina con Valhawk y Valguard en el colosal Valzacard.' },
    { term: 'ZEXIS (Fuerza Especial Interdimensional)', category: 'SRW Z2', games: ['srwz2'], def: 'Coalición de pilotos de Area 11, Celestial Being, la Brigada Dai-Gurren y Macross Frontier formada en la Tierra de ADW para enfrentar a los Dimension Beasts y a Gaiou.' },
    { term: 'Spiral Power (Energía Espiral)', category: 'Gurren Lagann', games: ['srwz2'], def: 'Fuerza evolutiva del ADN capaz de desafiar las leyes de la física y reparar o evolucionar a Gurren Lagann a escalas galácticas.' },
    { term: 'Geass & Tactical Command (Zero)', category: 'Code Geass', games: ['srwz2', 'srwx', 'srw30', 'srwy'], def: 'Poder sobrenatural de obediencia absoluta de Lelouch Lamperouge, traducido en SRW como órdenes tácticas globales que aumentan daño, precisión o defensa a todo el escuadrón.' },
    { term: 'GN Drive (Trans-Am)', category: 'Gundam 00', games: ['srwz2', 'srwux', 'srwv'], def: 'Reactor solar de partículas GN creado por Celestial Being. Al activar Trans-Am multiplica temporalmente la movilidad, precisión y poder ofensivo del Gundam.' },
    { term: 'Tactical Command & Skill Parts (UX)', category: 'SRW UX', games: ['srwux'], def: 'Mecánicas clave de SRW UX (3DS): permite elegir un comandante pasivo con bonos globales para el ejército y equipar habilidades ilimitadas como objetos consumibles.' },
    { term: 'Festum & Assimilation (Fafner)', category: 'SRW UX', games: ['srwux'], def: 'Entidades doradas capaces de leer mentes y asimilar la materia. El Mark Sein de Kazuki Makabe neutraliza esta asimilación en SRW UX.' },
    { term: 'Necronomicon & Shining Trapezohedron', category: 'Demonbane', games: ['srwux'], def: 'Grimorio viviente (Al Azif) que alimenta al Deus Machina Demonbane para combatir a los Dioses Exteriores y al antagonista Master Therion.' },
    // Modern HD Era (V, X, T, 30, Y)
    { term: 'ExC (Extra Action / Extra Order)', category: 'Era HD (V/X/T/30/Y)', games: ['srwv', 'srwx', 'srwt', 'srw30', 'srwy'], def: 'Puntos tácticos acumulados al derribar enemigos (máx. 10). Permiten ejecutar Multi Action (volver a moverse tras matar), Smash Hit (crítico garantizado) y Direct Attack (ignora barreras y tamaño).' },
    { term: 'TacP & TAC Management', category: 'Trilogía VXT', games: ['srwv', 'srwx', 'srwt'], def: 'Moneda táctica global de la trilogía HD para comprar habilidades pasivas universales (TAC Customization) y programas de piloto (Skill Program).' },
    { term: 'Cosmo Reverse System & Iscandar', category: 'SRW V', games: ['srwv'], def: 'Dispositivo alienígena que el acorazado espacial Yamato debe traer desde Iscandar en 365 días para purificar la Tierra irradiada por Gamilas.' },
    { term: 'Mazinger ZERO (Siete Cajas Negras)', category: 'SRW V / X', games: ['srwv', 'srwx'], def: 'Evolución apocalíptica de Mazinger Z capaz de reescribir líneas temporales enteras cuando despiertan sus Siete Cajas Negras (Regeneración, Absorción, Causalidad).' },
    { term: 'Al-Warth & Magia Dogma', category: 'SRW X', games: ['srwx'], def: 'Mundo fantástico isekai gobernado por la magia y el árbol sagrado donde convergen los héroes de SRW X. El Xelguard canaliza Dogmas elementales de soporte y ataque.' },
    { term: 'VTX Union & Sistema T-Plan', category: 'SRW T', games: ['srwt'], def: 'Corporación aeroespacial privada donde trabajan Saizo Tokito y Sagiri Sakurai como asalariados de pruebas del prototipo Tyranado frente a la amenaza de UND.' },
    { term: 'AOS Update (Dreisträger)', category: 'SRW 30', games: ['srw30'], def: 'Árbol de mejoras permanentes del acorazado Dreisträger financiado con MxP. Eleva pasivamente la generación de dinero, experiencia, SP inicial y potencia de toda la flota.' },
    { term: 'Tactical Area Select (Mapa Libre)', category: 'SRW 30', games: ['srw30'], def: 'Estructura no lineal introducida en SRW 30 que permite elegir libremente el orden de misiones principales, secundarias y reliquias (Onboard Missions) por Tierra y Espacio.' },
    { term: 'A.Advent & Sistema Assist Link', category: 'SRW Y', games: ['srwy'], def: 'Nueva mecánica insignia de SRW Y (2025) liderada por la ciudad móvil A.Advent de Echika Y. Franburnett: tripulación de apoyo (Assist Crew) que sube de rango y otorga habilidades activas en combate.' },
    { term: 'Permet Score & GUND-Format', category: 'G-Witch (SRW Y)', games: ['srwy'], def: 'Sistema de enlace neuronal de Gundam Aerial que controla los GUND-BITs. A mayor Permet Score, mayor capacidad de anular armas enemigas (Data Storm).' },
    { term: 'Archetype & Catástrofe Singular Point', category: 'Godzilla SP (SRW Y)', games: ['srwy'], def: 'Material hiperdimensional emitido por el Polvo Rojo de Godzilla Ultima que altera las leyes de la física y amenaza con colapsar el espacio-tiempo.' }
  ];

  // Fusionar glosario sin duplicados
  var existingTerms = {};
  (L.glossary || []).forEach(function (g) { existingTerms[g.term] = true; });
  EXTRA_GLOSSARY.forEach(function (item) {
    if (!existingTerms[item.term]) {
      L.glossary.push(item);
      existingTerms[item.term] = true;
    }
  });

  // ---------------------------------------------------------------------------
  // 2. AMPLIACIÓN DE HISTORIA, PERSONAJES, FACCIONES Y CRONOLOGÍA (ERA CLÁSICA + 32-BIT)
  // ---------------------------------------------------------------------------
  var EXPANDED = {
    srw1: {
      storyActs: [
        {
          act: 'ACTO I — EL DESPERTAR DE LOS ROBOTS CONSCIENTES',
          title: 'Invasión en la Fortaleza Espacial y Nacimiento del Crossover',
          chapters: 'Escenarios 01 al 04',
          summary: 'En un universo sin pilotos humanos, los mechas más emblemáticos de Mobile Suit Gundam, Mazinger Z y Getter Robo cobran conciencia propia. El jugador elige un líder de escuadrón (Gundam, Mazinger Z o Getter-1) para repeler el asalto inicial de las fuerzas aliadas de Zeon, el Imperio Mecánico del Dr. Hell y el Imperio Dinosaurio, mientras usa el comando Persuadir para reclutar rivales clave en pleno combate.',
          highlights: [
            'Primer crossover táctico de la historia entre Gundam, Mazinger y Getter Robo (abril de 1991, Game Boy).',
            'Mecánica fundacional de Persuadir (Settoku): el carisma del líder permite sumar a Zeta, ZZ, F91, Great Mazinger o incluso Sazabi.',
            'Transformación de Getter Robo (1/2/3) adaptada por primera vez a terreno aéreo, terrestre y acuático.'
          ],
          gbaNote: 'Fuente histórica: Manual original SRW 1 (Game Boy, Banpresto 1991) y SRW Complete Box.',
          status: 'Verified'
        },
        {
          act: 'ACTO II — ASEDIO A LA BASE ORBITAL',
          title: 'Duelo contra los Ases de Zeon y las Bestias Mecánicas',
          chapters: 'Escenarios 05 al 08',
          summary: 'La campaña escala hacia las fortalezas defensivas donde aguardan las unidades pesadas de Char (Sazabi, Zeong), el temible Psyco Gundam y los generales de Mycenae. El dominio de las casillas de recuperación (Bases) y la gestión del ataque a distancia frente a blindajes pesados se vuelven decisivos.',
          highlights: [
            'Reclutamiento táctico de Nu Gundam y F91 como pilares de alcance y evasión.',
            'Aparición de Minerva X como unidad reclutable con gran utilidad de soporte.',
            'Introducción del sistema de mejoras básicas y recuperación en bases de mapa.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL LABERINTO DEL NÚCLEO',
          title: 'Ruptura de la Línea Defensiva Final',
          chapters: 'Escenarios 09 al 11',
          summary: 'Con el escuadrón de héroes consolidado, el ejército aliado penetra los anillos interiores de la fortaleza enemiga enfrentando oleadas combinadas de Mobile Armors, Bestias Mecánicas y Mechasaurus en mapas angostos donde el posicionamiento y los Spirit Commands primigenios deciden la supervivencia.',
          highlights: [
            'El control de cuellos de botella con Mazinger Z y Great Mazinger protege a los Gundam de largo alcance.',
            'Última oportunidad para persuadir unidades de élite antes del enfrentamiento final.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CONFRONTACIÓN CONTRA GILGILGAN',
          title: 'Las Tres Formas del Terror Alienígena',
          chapters: 'Escenario 12–13 (Final)',
          summary: 'En el corazón de la base aguarda Gilgilgan, el monstruo mecánico alienígena capaz de mutar en tres formas cada vez más letales. Solo la coordinación total del líder y los aliados reclutados permite superar su regeneración y sellar la primera victoria de la saga Super Robot Wars.',
          highlights: [
            'Jefe final de 3 fases consecutivas que estableció la tradición de "transformaciones de jefe final" en toda la franquicia.',
            'Base sobre la que Banpresto crearía SRW 2 apenas 8 meses después en Famicom.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'RX-78-2 Gundam (Líder Heroico)', role: 'Protagonista', faction: 'Escuadrón Héroe', importance: 'Representante equilibrado de la rama Real Robot. Combina movilidad, precisión y un carisma ideal para persuadir Mobile Suits enemigos.', relations: 'Rival directo de Sazabi y Zeong; aliado de Mazinger Z y Getter-1.', pilotId: 'gundam-hero' },
        { name: 'Mazinger Z (Líder Heroico)', role: 'Protagonista', faction: 'Escuadrón Héroe', importance: 'Pilar blindado de la rama Super Robot. Su Super Alloy Z le permite resistir ataques frontales y castigar con Breast Fire.', relations: 'Hermano de armas de Great Mazinger; vínculo especial con Minerva X.', pilotId: 'mazinger-hero' },
        { name: 'Getter-1 (Líder Heroico)', role: 'Protagonista', faction: 'Escuadrón Héroe', importance: 'Símbolo de versatilidad táctica gracias a sus transformaciones (Getter-1 Aire, Getter-2 Tierra, Getter-3 Mar) y el devastador Getter Beam.', relations: 'Vanguardia contra el Imperio Dinosaurio y Gilgilgan.', pilotId: 'getter-hero' },
        { name: 'Nu Gundam', role: 'Aliado Clave', faction: 'Escuadrón Héroe (Reclutable)', importance: 'Unidad de máximo prestigio de la rama Gundam en SRW 1 gracias a sus Fin Funnels de largo alcance y altísima evasión.', relations: 'Evolución táctica junto a Zeta, ZZ y F91.', pilotId: 'nu-ally' },
        { name: 'Sazabi', role: 'Aliado Clave', faction: 'Zeon → Reclutable', importance: 'Uno de los rivales más codiciados del juego; persuadirlo con éxito aporta una potencia de fuego y blindaje extraordinarios al tramo final.', relations: 'Contraparte directa de Nu Gundam y RX-78-2.', pilotId: 'sazabi-ally' },
        { name: 'Gilgilgan', role: 'Antagonista', faction: 'Fuerza Invasora Suprema', importance: 'Entidad biomecánica alienígena que manipula a las facciones enemigas y sirve como primer jefe final multi-fase de la historia de SRW.', relations: 'Comandante definitivo tras Zeong y las Bestias Mecánicas.', pilotId: null }
      ],
      factions: [
        { name: 'Escuadrón de Héroes (Alianza Gundam / Mazinger / Getter)', type: 'Fuerza Jugable', summary: 'Coalición de robots conscientes unidos para detener la conquista espacial y liberar a los compañeros manipulados.', members: ['RX-78-2 Gundam', 'Mazinger Z', 'Getter-1', 'Nu Gundam', 'Great Mazinger', 'F91'], note: 'El líder inicial se elige entre las 3 franquicias fundacionales.' },
        { name: 'Flota de Zeon / Neo Zeon', type: 'Antagonista / Reclutable', summary: 'Fuerza de Mobile Suits y Mobile Armors comandada por Sazabi y Zeong; varias de sus unidades pueden ser persuadidas en combate.', members: ['Sazabi', 'Zeong', 'Psyco Gundam', 'Qubeley'], note: 'Aporta la mayoría de unidades reclutables de alto nivel.' },
        { name: 'Imperio Mecánico y Mycenae', type: 'Antagonista', summary: 'Ejército de Bestias Mecánicas y guerreros blindados del universo Mazinger que custodian las fortalezas terrestres y orbitales.', members: ['Garada K7', 'Doublas M2', 'Minerva X'], note: 'Minerva X puede unirse al bando aliado.' },
        { name: 'Núcleo Alienígena de Gilgilgan', type: 'Amenaza Final', summary: 'Poder extraterrestre detrás del conflicto total en la estación orbital, culminando en el enfrentamiento de tres fases contra Gilgilgan.', members: ['Gilgilgan Forma 1', 'Gilgilgan Forma 2', 'Gilgilgan Forma Final'], note: 'Inspirado en la película clásica de Toei Manga Matsuri (1975).' }
      ],
      chronology: [
        { era: 'Abril 1991', title: 'Lanzamiento en Game Boy (Winkysoft / Banpresto)', desc: 'Nace oficialmente la franquicia Super Robot Wars como spin-off de la serie Compati Hero.' },
        { era: 'Escenarios 01–04', title: 'Elección del Líder y Primera Defensa', desc: 'El escuadrón inicial frena el avance combinado en el perímetro exterior y realiza las primeras persuasiones.' },
        { era: 'Escenarios 05–08', title: 'Asalto a las Fortalezas de Zeon y Mycenae', desc: 'Reclutamiento de unidades estrella como Zeta, Nu Gundam, Great Mazinger y Sazabi.' },
        { era: 'Escenarios 09–11', title: 'Incursión al Núcleo de la Estación', desc: 'Ruptura de las defensas de élite lideradas por Zeong y los generales mecánicos.' },
        { era: 'Escenario Final', title: 'Derrota de Gilgilgan en 3 Fases', desc: 'Victoria fundacional que consagra el formato SRPG de mechas y da paso inmediato a SRW 2.' }
      ]
    },

    srw2: {
      storyActs: [
        {
          act: 'ACTO I — EL NACIMIENTO DE DIVINE CRUSADERS',
          title: 'La Rebelión de Bian Zoldark y los Pilotos Humanos',
          chapters: 'Escenarios 01 al 07',
          summary: 'SRW 2 revoluciona la saga al introducir por primera vez a los pilotos humanos, una narrativa estructurada y personajes originales de Banpresto. El Dr. Bian Zoldark funda Divine Crusaders (DC), aliando a Neo Zeon, el Dr. Hell y el Imperio Dinosaurio contra la Federación Terrestre. El equipo del White Base (Amuro, Bright, Koji, Ryoma) lucha por sobrevivir a la ofensiva inicial.',
          highlights: [
            'Debut histórico de Masaki Andoh, el Cybuster y Shu Shirakawa (Granzon) en la franquicia.',
            'Introducción del sistema de experiencia por piloto, Spirit Commands clásicos y compra de mejoras.',
            'Alianza inesperada con Quattro Bajeena y los héroes de Zeta/ZZ Gundam.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — CAMPAÑA DE LA TIERRA Y PERSECUCIÓN DE SHU',
          title: 'El Viento de La Gias y la Defensa de Jaburo',
          chapters: 'Escenarios 08 al 14',
          summary: 'Mientras el White Base defiende bases estratégicas frente a las fortalezas voladoras de DC, Masaki Andoh llega desde el mundo subterráneo de La Gias persiguiendo a Shu Shirakawa. El Cybuster introduce el primer ataque MAP legendario (Cyflash) y cambia para siempre la forma de jugar SRW.',
          highlights: [
            'Primera aparición de ataques MAP aliados sin fuego amigo (Cyflash).',
            'Consolidación del equipo Gundam (Amuro, Kamille, Judau, Seabook) junto a Mazinger y Getter.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — OFENSIVA EN EL ESPACIO',
          title: 'Asalto a la Flota de Neo Zeon y el Destino de Char',
          chapters: 'Escenarios 15 al 21',
          summary: 'La guerra asciende a la órbita terrestre y las colonias espaciales. Las tropas aliadas se enfrentan a los ases de Zeon, a los Mobile Armors gigantescos y a las traiciones internas dentro de la cúpula de DC, descubriendo que Bian Zoldark oculta una motivación más profunda detrás de su aparente tiranía.',
          highlights: [
            'Desbloqueo de las formas definitivas (Nu Gundam, ZZ Gundam, Great Mazinger, Getter G).',
            'Encuentros decisivos con Shu Shirakawa y el enigmático Granzon.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CAÍDA DEL VALSION',
          title: 'El Duelo Final contra Bian Zoldark y Shu Shirakawa',
          chapters: 'Escenarios 22 al 26 (Final)',
          summary: 'En el cuartel general de Divine Crusaders, los héroes derrotan finalmente a Bian Zoldark a bordo del imponente Valsion. Antes de morir, Bian advierte sobre amenazas cósmicas mayores, mientras Shu Shirakawa irrumpe en el clímax con el Granzon poniendo a prueba el límite absoluto del escuadrón.',
          highlights: [
            'Establece la línea temporal clásica (DC War Saga) que continuará directamente en SRW 3, EX y 4th SRW.',
            'Uno de los finales más exigentes de la era 8-bit por la enorme resistencia del Valsion y el Granzon.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Masaki Andoh', role: 'Protagonista', faction: 'La Gias → Londo Bell', importance: 'Primer piloto original de la historia de SRW. Impulsivo, con nulo sentido de la orientación y piloto del Cybuster; su persecución de Shu articula el misterio del juego.', relations: 'Rival eterno de Shu Shirakawa; acompañado por sus gatos familiares Kuro y Shiro.', pilotId: 'masaki-srw2' },
        { name: 'Amuro Ray', role: 'Protagonista', faction: 'Federación / White Base', importance: 'As Newtype por excelencia y referente táctico de la rama Gundam, liderando la vanguardia desde el RX-78-2 hasta el Nu Gundam.', relations: 'Rival histórico de Char Aznable; mentor de Kamille y Judau.', pilotId: 'amuro-srw2' },
        { name: 'Koji Kabuto', role: 'Protagonista', faction: 'Instituto Fotónico', importance: 'Piloto de Mazinger Z y corazón emocional de los Super Robots, pilar defensivo del equipo desde el primer escenario.', relations: 'Aliado inseparable de Ryoma Nagare y Tetsuya Tsurugi.', pilotId: 'koji-srw2' },
        { name: 'Bright Noa', role: 'Aliado Clave', faction: 'White Base / Londo Bell', importance: 'Capitán del acorazado nodriza encargado de coordinar el despliegue, la recuperación de unidades y las operaciones tácticas globales.', relations: 'Comandante de Amuro, Kamille, Judau y toda la flota aliada.', pilotId: 'bright-srw2' },
        { name: 'Bian Zoldark', role: 'Antagonista', faction: 'Divine Crusaders (DC)', importance: 'Genial científico y fundador de DC. Crea el Valsion y desencadena una guerra mundial para forzar a la humanidad a fortalecerse contra invasores espaciales.', relations: 'Padre de Lune Zoldark; creador original del proyecto Valsion.', pilotId: null },
        { name: 'Shu Shirakawa', role: 'Antagonista', faction: 'DC / Independiente', importance: 'Físico brillante y piloto del Granzon. Manipula eventos desde las sombras y representa la mayor prueba de poder de la era clásica.', relations: 'Némesis absoluta de Masaki Andoh; colaborador temporal de Bian Zoldark.', pilotId: null }
      ],
      factions: [
        { name: 'White Base / Fuerza Aliada Terrestre', type: 'Fuerza Jugable', summary: 'Coalición de pilotos de Gundam, Mazinger Z, Getter Robo y el viajero Masaki Andoh que resiste el golpe global de DC.', members: ['Amuro Ray', 'Masaki Andoh', 'Koji Kabuto', 'Ryoma Nagare', 'Kamille Bidan', 'Bright Noa'], note: 'Semilla narrativa de Londo Bell en la trilogía SNES.' },
        { name: 'Divine Crusaders (DC)', type: 'Antagonista Principal', summary: 'Superpotencia militar creada por Bian Zoldark que unifica a científicos y ejércitos rebeldes bajo la bandera de la supremacía armamentista.', members: ['Bian Zoldark', 'Shu Shirakawa', 'Dr. Hell', 'Barón Ashura'], note: 'Su derrota da inicio a los eventos de SRW 3.' },
        { name: 'Neo Zeon / Remanentes de Zeon', type: 'Antagonista / Aliados', summary: 'Fuerza espacial equipada con Mobile Suits de alto rendimiento y armas Psycommu que se alía inicialmente con DC.', members: ['Char Aznable', 'Haman Karn', 'Quattro Bajeena'], note: 'Varios pilotos tienen arcos de reclutamiento o deserción.' },
        { name: 'Reino Subterráneo de La Gias', type: 'Origen Dimensional', summary: 'Mundo oculto bajo la corteza terrestre del que proceden tanto el Cybuster como el Granzon, aportando el componente místico-alquímico a la saga.', members: ['Masaki Andoh', 'Shu Shirakawa', 'Kuro & Shiro'], note: 'Será el escenario protagonista absoluto de SRW EX.' }
      ],
      chronology: [
        { era: 'Diciembre 1991', title: 'Estreno en Famicom (NES)', desc: 'SRW 2 introduce pilotos humanos, historia lineal y personajes originales de Banpresto.' },
        { era: 'Inicio de la Guerra DC', title: 'Declaración de Guerra de Bian Zoldark', desc: 'Divine Crusaders toma bases terrestres y espaciales con apoyo de Zeon y el Dr. Hell.' },
        { era: 'Campaña Terrestre', title: 'Aparición de Masaki Andoh y Cybuster', desc: 'El Señor Elemental del Viento se une al White Base siguiendo el rastro de Shu Shirakawa.' },
        { era: 'Campaña Espacial', title: 'Ascenso a Órbita y Evolución Newtype', desc: 'Los héroes desbloquean sus máquinas de élite (Nu Gundam, ZZ, F91, Great Mazinger).' },
        { era: 'Clímax Final', title: 'Destrucción del Valsion y Duelo contra el Granzon', desc: 'Bian cae dejando una advertencia sobre invasores extraterrestres; el universo entra en la era de SRW 3.' }
      ]
    },

    srw3: {
      storyActs: [
        {
          act: 'ACTO I — REMANENTES DE DC Y NUEVOS HÉROES',
          title: 'El Despertar de Londo Bell en la Era 16-Bit',
          chapters: 'Escenarios 01 al 15',
          summary: 'Seis meses después de la derrota de Bian Zoldark, la Tierra enfrenta una paz frágil. La unidad especial Londo Bell debe sofocar células de Divine Crusaders y nuevos frentes mientras suma por primera vez a grandes iconos de los Super Robots de los 70: Combattler V, Brave Raideen y Daitarn 3, además de Gundam 0083.',
          highlights: [
            'Primer SRW en Super Famicom (SNES, 1993) con gráficos de 16-bit, rutas bifurcadas y mejoras de armas individuales.',
            'Debut de Lune Zoldark (Valsione), hija de Bian que inicialmente busca vengar a su padre antes de unirse a los héroes.',
            'Incorporación del sistema de partes equipables y secretos ligados a contadores de turnos.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA INVASIÓN DE LOS INSPECTORS',
          title: 'La Advertencia de Bian se Hace Realidad',
          chapters: 'Escenarios 16 al 28',
          summary: 'Tal como predijo Bian Zoldark, una fuerza alienígena conocida como los Inspectors (Mekibos, Vigaji, Sikarog, Agiha y Wendolo) desciende sobre el sistema solar exigiendo la rendición total de la humanidad. Londo Bell queda atrapado entre el fuego cruzado de los invasores, Neo Zeon y facciones rebeldes.',
          highlights: [
            'Debut de los Inspectors (que luego serían pilares de OG2 GBA).',
            'Rutas de bifurcación estratégica entre la Tierra y el Espacio que definen qué secretos y unidades se desbloquean.',
            'Consolidación de Combattler V (5 pilotos = 5 bancos de SP) como máquina de demolición contra jefes.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — CONTRAOFENSIVA EN LUNA II Y AXIS',
          title: 'El GP03 Dendrobium y la Alianza Definitiva',
          chapters: 'Escenarios 29 al 38',
          summary: 'Londo Bell lanza su contraataque espacial. Con el despliegue del gigantesco RX-78GP03 Dendrobium de Kou Uraki y la unión de Lune Zoldark junto a Masaki Andoh, los héroes quiebran la línea defensiva de los generales alienígenas y los últimos bastiones de Neo Zeon.',
          highlights: [
            'Oportunidad clave para reclutar a personajes secretos como Four Murasame, Char/Quattro o Gato según las decisiones de ruta.',
            'Aumento drástico de la dificultad táctica: los jefes enemigos recuperan HP y poseen defensas elevadas.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — FORTALEZA DE WENDOLO Y RAGNAROK',
          title: 'Caída de los Inspectors y el Desafío Secreto de Neo Granzon',
          chapters: 'Escenarios 39 al 42 (+ Mapa Secreto Ragnarok)',
          summary: 'El asalto final culmina frente a Wendolo y su fortaleza Dikastes. Sin embargo, los jugadores que hayan completado la campaña en menos de 420 turnos totales desbloquean el mítico escenario secreto "Ragnarok", donde Shu Shirakawa desata al legendario Neo Granzon y su Cañón de Degeneración.',
          highlights: [
            'Ragnarok estableció el estándar de "jefe secreto definitivo" en toda la historia de los SRPG japoneses.',
            'Cierra el arco principal de los Inspectors y prepara el salto dimensional a La Gias en SRW EX.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Lune Zoldark', role: 'Protagonista', faction: 'DC → Londo Bell', importance: 'Hija de Bian Zoldark y piloto del Valsione. Su evolución desde antagonista vengativa hasta aliada clave de Masaki y Londo Bell define el corazón original de SRW 3.', relations: 'Hija de Bian Zoldark; pareja sentimental y compañera de batalla de Masaki Andoh.', pilotId: 'lune-srw3' },
        { name: 'Hyouma Aoi', role: 'Protagonista', faction: 'Battle Team / Londo Bell', importance: 'Líder del equipo Combattler V. Encarna el debut de los super robots combinables de 5 pilotos en SRW, revolucionando la economía de Spirit Commands.', relations: 'Comandante de Juzo, Daisaku, Chizuru y Kosuke.', pilotId: 'hyouma-srw3' },
        { name: 'Kou Uraki', role: 'Protagonista', faction: 'Federación / Londo Bell', importance: 'Piloto de pruebas de Gundam 0083 que alcanza su cenit al desplegar el colosal GP03 Dendrobium en el espacio.', relations: 'Rival de Anavel Gato; aliado de Amuro y Kamille.', pilotId: 'kou-srw3' },
        { name: 'Banjo Haran', role: 'Aliado Clave', faction: 'Independiente / Londo Bell', importance: 'Multimillonario piloto del imponente Daitarn 3. Aporta potencia bruta con Sun Attack y recursos clave contra los Meganoids y los Inspectors.', relations: 'Enemigo jurado de los Meganoids; aliado de Akira Hibiki (Raideen).', pilotId: 'banjo-srw3' },
        { name: 'Wendolo', role: 'Antagonista', faction: 'Inspectors (Imperio Zuvorg)', importance: 'Líder supremo de los Inspectors en SRW 3. Desprecia la resistencia humana y pilota el acorazado Dikastes en el clímax oficial.', relations: 'Superior de Mekibos, Vigaji, Sikarog y Agiha.', pilotId: null },
        { name: 'Shu Shirakawa (Neo Granzon)', role: 'Antagonista', faction: 'Independiente / Volkruss', importance: 'Jefe secreto supremo del escenario Ragnarok. Tras desatar el poder de Neo Granzon, ofrece el combate más recordado de la era 16-bit.', relations: 'Rival absoluto de Masaki Andoh y Lune Zoldark.', pilotId: null }
      ],
      factions: [
        { name: 'Londo Bell', type: 'Fuerza Jugable', summary: 'Fuerza especial de élite que reúne a los héroes de Gundam, Mazinger, Getter, Combattler V, Raideen, Daitarn 3 y Masaki/Lune.', members: ['Amuro Ray', 'Lune Zoldark', 'Hyouma Aoi', 'Kou Uraki', 'Banjo Haran', 'Akira Hibiki'], note: 'El nombre "Londo Bell" se consolida como escuadrón insignia de la saga clásica.' },
        { name: 'Inspectors', type: 'Antagonista Principal', summary: 'Escuadrón alienígena de avanzada enviado para inspeccionar y subyugar la Tierra tras el colapso de DC.', members: ['Wendolo', 'Mekibos', 'Vigaji', 'Sikarog', 'Agiha'], note: 'Su derrota provocará la intervención directa de los Guest en 4th SRW.' },
        { name: 'Remanentes de DC y Neo Zeon', type: 'Antagonista', summary: 'Facciones terrestres y espaciales que intentan aprovechar el caos de la invasión alienígena para imponer su hegemonía.', members: ['Haman Karn', 'Anavel Gato', 'Scirocco', 'Dr. Hell'], note: 'Varios pilotos son reclutables bajo condiciones secretas.' },
        { name: 'Facción de Shu Shirakawa', type: 'Amenaza Secreta', summary: 'Fuerza solitaria pero apocalíptica ligada al pacto con Volkruss que aguarda en el escenario secreto Ragnarok.', members: ['Shu Shirakawa (Neo Granzon)', 'Saphine Grace'], note: 'Solo accesible completando el juego en menos de 420 turnos.' }
      ],
      chronology: [
        { era: 'Julio 1993', title: 'Estreno en Super Famicom (SNES)', desc: 'SRW 3 introduce rutas bifurcadas, mejora de armas, secretos complejos y 5-pilot Super Robots.' },
        { era: 'Post-Guerra DC', title: 'Reorganización de Londo Bell', desc: 'Combattler V, Raideen, Daitarn 3 y Gundam 0083 se suman a la defensa planetaria.' },
        { era: 'Arco Medio', title: 'Llegada de los Inspectors', desc: 'Los cinco comandantes alienígenas cumplen la profecía de Bian Zoldark.' },
        { era: 'Arco Espacial', title: 'Despliegue del GP03 Dendrobium y Unión de Lune', desc: 'Lune supera el rencor por su padre y combate junto a Masaki y Londo Bell.' },
        { era: 'Final + Ragnarok', title: 'Caída de Wendolo y Duelo contra Neo Granzon', desc: 'Victoria sobre los Inspectors y enfrentamiento legendario en el mapa secreto Ragnarok.' }
      ]
    },

    srwex: {
      storyActs: [
        {
          act: 'RUTA MASAKI — LA GUERRA CIVIL DE LANGRAN',
          title: 'El Retorno del Señor Elemental del Viento',
          chapters: 'Capítulo Masaki (Escenarios 01–16)',
          summary: 'Tras los hechos de SRW 3, Masaki Andoh, Lune Zoldark y varios héroes de la superficie (como Shou Zama en el Dunbine y pilotos de Gundam/Mazinger) son invocados a La Gias. Allí descubren que el Reino de Langran ha caído en guerra civil tras el asesinato del rey y la invasión de la Teocracia de Shutedonias. Masaki reúne a los otros tres Masou Kishin (Granveil, Gaddes y Zamzeed) para restaurar el orden.',
          highlights: [
            'Estructura única de 3 campañas seleccionables desde el menú principal: Masaki (Fácil), Lune (Media) y Shu (Difícil).',
            'Primer protagonismo absoluto del universo Masou Kishin y los Cuatro Señores Elementales.',
            'Debut de Aura Battler Dunbine y GoShogun en la saga clásica.'
          ],
          status: 'Verified'
        },
        {
          act: 'RUTA LUNE — EL CORAZÓN DE VALSIONE R',
          title: 'La Odisea de Lune y el Nacimiento de Valsione R',
          chapters: 'Capítulo Lune (Escenarios 01–15)',
          summary: 'Lune Zoldark despierta separada de Masaki en otra región de La Gias acompañada por el alquimista Yanglong y pilotos de la superficie. Su Valsione es rediseñado en el elegante Valsione R por la Dra. Wendy Rasm Iknart mientras descubre la conspiración detrás del golpe de estado del príncipe Feilord y la sombra del Culto de Volkruss.',
          highlights: [
            'Evolución canónica del Valsione original al Valsione R con apariencia más estilizada y ágil.',
            'Ruta de dificultad intermedia que aporta contexto político vital sobre Langran y Shutedonias.'
          ],
          status: 'Verified'
        },
        {
          act: 'RUTA SHU — EL PACTO CON VOLKRUSS',
          title: 'La Perspectiva del Antihéroe y la Ruptura de las Cadenas',
          chapters: 'Capítulo Shu (Escenarios 01–12 · Desbloqueable)',
          summary: 'En una jugada narrativa sin precedentes en los SRPG, SRW EX permite controlar directamente a Shu Shirakawa y su Granzon (acompañado por Saphine, Monica y Terius). Resucitado por el obispo Luozorl del Culto de Volkruss, Shu finge obedecer mientras trama destruir al propio dios oscuro para recuperar su libre albedrío.',
          highlights: [
            'Única campaña clásica donde el antagonista icónico de la saga es el protagonista jugable.',
            'Permite experimentar el poder abrumador del Granzon y desbloquear a Neo Granzon en el clímax.'
          ],
          status: 'Verified'
        },
        {
          act: 'CONVERGENCIA DE LA GIAS',
          title: 'El Despertar de Volkruss y el Regreso a la Superficie',
          chapters: 'Desenlaces de las 3 Rutas',
          summary: 'Las tres campañas convergen en torno a la resurrección del dios destructivo Volkruss y la lucha por la Corona de Langran. Superada la crisis subterránea, los héroes de la superficie regresan a la Tierra justo a tiempo para enfrentar la invasión a gran escala de los Guest en 4th SRW.',
          highlights: [
            'Sienta todo el canon de Masou Kishin: The Lord of Elemental (1996) y de los arcos de La Gias en OG.',
            'Demuestra la madurez narrativa de Banpresto al entrelazar tres puntos de vista simultáneos.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Masaki Andoh', role: 'Protagonista', faction: 'Masou Kishin / Langran', importance: 'Piloto del Cybuster y protagonista de la ruta principal. Lidera la reunificación de los cuatro Señores Elementales contra Shutedonias y Volkruss.', relations: 'Compañero de Yanglong, Tytti y Mio; vínculo con Lune y rivalidad con Shu.', pilotId: 'masaki-srwex' },
        { name: 'Lune Zoldark', role: 'Protagonista', faction: 'Valsione R / Alianza', importance: 'Protagonista de la segunda campaña. Obtiene el Valsione R y demuestra su liderazgo independiente lejos de la sombra de su padre.', relations: 'Aliada cercana de Masaki y Shou Zama.', pilotId: 'lune-srwex' },
        { name: 'Shu Shirakawa', role: 'Protagonista', faction: 'Independiente / Ex-Culto Volkruss', importance: 'Protagonista de la tercera ruta. Pilota el Granzon y manipula tanto al Culto de Volkruss como a los reinos de La Gias para librarse del control del dios oscuro.', relations: 'Asistido por Saphine Grace; rival filosófico de Masaki.', pilotId: 'shu-srwex' },
        { name: 'Yanglong Hwang', role: 'Aliado Clave', faction: 'Masou Kishin (Fuego)', importance: 'Estratega sereno y piloto del Granveil. Su conocimiento político y táctico de La Gias sostiene la campaña de Langran.', relations: 'Hermano de armas de Masaki, Tytti Noorbuck y Mio Sasuga.', pilotId: 'yanglong-srwex' },
        { name: 'Shou Zama', role: 'Aliado Clave', faction: 'Byston Well → La Gias', importance: 'Piloto del Dunbine y del legendario Billbine. Su Aura Power resuena perfectamente con la magia elemental de La Gias, convirtiéndose en el rey de la evasión.', relations: 'Acompañado por el hada Cham Huau; aliado clave de Masaki y Lune.', pilotId: 'shou-srwex' },
        { name: 'Luozorl Zoran Roiel', role: 'Antagonista', faction: 'Culto de Volkruss', importance: 'Sumo sacerdote oscuro responsable de resucitar a Shu Shirakawa y orquestar la guerra civil para despertar a Volkruss.', relations: 'Enemigo final de la ruta de Shu y amenaza oculta de La Gias.', pilotId: null }
      ],
      factions: [
        { name: 'Orden de los Masou Kishin (Reino de Langran)', type: 'Fuerza Jugable', summary: 'Los cuatro mechas elementales sagrados junto a los héroes invocados de la superficie luchando por liberar Langran.', members: ['Masaki Andoh', 'Yanglong Hwang', 'Tytti Noorbuck', 'Mio Sasuga', 'Lune Zoldark', 'Shou Zama'], note: 'Núcleo de las rutas de Masaki y Lune.' },
        { name: 'Escuadrón Independiente de Shu Shirakawa', type: 'Fuerza Jugable / Antihéroes', summary: 'Pequeño pero letal grupo comandado por Shu en su campaña propia para quebrar el pacto de sangre con Volkruss.', members: ['Shu Shirakawa', 'Saphine Grace', 'Monica Grania', 'Terius'], note: 'Campaña secreta desbloqueable de alta dificultad.' },
        { name: 'Teocracia de Shutedonias', type: 'Antagonista', summary: 'Imperio expansionista de La Gias que aprovecha el vacío de poder en Langran para invadir la capital.', members: ['General Rodny', 'Ellis', 'Fuerzas de Shutedonias'], note: 'Enemigo militar principal en la primera mitad de las rutas.' },
        { name: 'Culto de Volkruss', type: 'Amenaza Oscura', summary: 'Secta fanática dedicada al dios de la destrucción Volkruss; manipula en secreto a todos los bandos del conflicto subterráneo.', members: ['Luozorl', 'Volkruss (Avatar)'], note: 'Antagonista verdadero que unifica las tres perspectivas.' }
      ],
      chronology: [
        { era: 'Marzo 1994', title: 'Lanzamiento de SRW EX en Super Famicom', desc: 'Primer título centrado en el universo original de La Gias con estructura de 3 campañas.' },
        { era: 'Invocación a La Gias', title: 'Caída del Rey de Langran', desc: 'Los héroes de la superficie son transportados al mundo subterráneo en medio del golpe de estado.' },
        { era: 'Campaña de Lune', title: 'Rediseño al Valsione R', desc: 'Lune recibe la remodelación de su mecha y desvela la intriga de Shutedonias.' },
        { era: 'Campaña de Masaki', title: 'Reunión de los Cuatro Masou Kishin', desc: 'Cybuster, Granveil, Gaddes y Zamzeed unen fuerzas con el Billbine y los héroes de la superficie.' },
        { era: 'Campaña de Shu', title: 'Traición a Luozorl y Caída de Volkruss', desc: 'Shu destruye el avatar de Volkruss y recupera su libertad antes de regresar a la superficie.' }
      ]
    },

    srw4: {
      storyActs: [
        {
          act: 'ACTO I — EL PROTAGONISTA ORIGINAL Y LA CRISIS POST-INSPECTORS',
          title: 'Nacimiento del Protagonista Personalizable (Real vs Super)',
          chapters: 'Escenarios 01 al 15',
          summary: '4th Super Robot Wars (SNES, 1995) marca el cierre épico de la era clásica de 16-bit e introduce al primer protagonista totalmente personalizable (nombre, fecha de nacimiento, grupo sanguíneo y elección entre Real Robot con Gespenst/Huckebein o Super Robot con Grungust). Londo Bell afronta la reaparición de los restos de DC, Poseidón y los invasores de Daimos/Dancouga.',
          highlights: [
            'Estreno histórico del sistema de creación de protagonista (Irmgard Kazahara / Ring Mao) que se volvería marca de la casa.',
            'Debut de titanes clásicos como Dancouga, Daimos, Zambot 3 y Heavy Metal L-Gaim.',
            'Sistema de selección de fecha de nacimiento que determina la tabla exacta de Spirit Commands del protagonista.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA SOMBRA DE LOS GUEST Y POSEIDAL',
          title: 'Alianza de Tirano Espacial y Guerra en Dos Mundos',
          chapters: 'Escenarios 16 al 28',
          summary: 'El Imperio Zuvorg envía a su fuerza de ocupación formal: los Guest (Zezernan, Rofi, Seti y Zeb), quienes firman pactos con el ejército de Poseidal (L-Gaim) y los remanentes de Neo Zeon. Londo Bell debe dividir fuerzas para proteger las colonias, rescatar a los refugiados de Byston Well y frenar la tecnología alienígena.',
          highlights: [
            'Evolución del protagonista original a su máquina definitiva: Huckebein (Real) o Grungust (Super).',
            'Incorporación de L-Gaim Mk-II y el Billbine como máquinas dominantes del tramo medio.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — CONTRAGOLPE EN EL ESPACIO PROFUNDO',
          title: 'La Caída de Poseidal y el Ascenso de los Super Robots',
          chapters: 'Escenarios 29 al 38',
          summary: 'Con Dancouga desatando el Dankuuhou, Daimos ejecutando el Reppuu Seikenzuki y Zambot 3 empleando el Moon Attack, la coalición rompe las líneas de Poseidal y el Imperio de Mycenae. Los misterios sobre la verdadera relación entre los Inspectors y los Guest salen a la luz.',
          highlights: [
            'Múltiples secretos de reclutamiento (Gavlet, Todd, Four, Quess) que premian la exploración y persuasión.',
            'Duelo decisivo contra los tres generales Guest antes del asalto final.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — OPERACIÓN CONTRA ZEZERNAN Y EL FIN DE LA GUERRA DC',
          title: 'Ruptura de la Fortaleza Guest y Epílogo de la Tetralogía Clásica',
          chapters: 'Escenarios 39 al 43 (Final)',
          summary: 'El enfrentamiento definitivo tiene lugar en el bastión estelar de los Guest (o en Marte según la ruta final), donde Londo Bell derrota a Zezernan y su máquina Bala-Bara (o a Shu Shirakawa en la ruta secreta). Con ello se cierra el ciclo iniciado en SRW 2, dando paso a la reinterpretación 32-bit de SRW F.',
          highlights: [
            'Cierra la historia original de la saga clásica de 1991–1995.',
            'Huckebein y Grungust pasarían directamente a ser los pilares del futuro universo Original Generation.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Irmgard Kazahara (Protagonista Masculino)', role: 'Protagonista', faction: 'Londo Bell (Banpresto Original)', importance: 'Piloto original carismático de 4th SRW. Su elección de ruta (Real: Gespenst → Huckebein; Super: Gespenst → Grungust) define el tono táctico de toda la campaña.', relations: 'Vinculado a su pareja/sub-piloto (Ring Mao en el canon OG).', pilotId: 'irm-srw4' },
        { name: 'Ring Mao (Protagonista Femenina)', role: 'Protagonista', faction: 'Londo Bell / Mao Industries', importance: 'Contraparte femenina del protagonista de 4th SRW y futura presidenta de Mao Industries en la continuidad OG.', relations: 'Pareja táctica de Irmgard Kazahara.', pilotId: 'ring-srw4' },
        { name: 'Shinobu Fujiwara', role: 'Aliado Clave', faction: 'Cyber Beast Force / Londo Bell', importance: 'Líder temperamental del equipo Dancouga ("Yatte yaru ze!"). Su combinación de 4 pilotos lo convierte en uno de los mayores destructores de jefes del juego.', relations: 'Comandante de Sara, Masato y Ryo.', pilotId: 'shinobu-srw4' },
        { name: 'Kazuya Ryuzaki', role: 'Aliado Clave', faction: 'Daimos / Londo Bell', importance: 'Maestro de karate y piloto del Daimos. Su enorme potencia cuerpo a cuerpo y el Fire Blizzard definen el combate cercano de 4th SRW.', relations: 'Lucha por la paz entre la Tierra y los Baam junto a Erika.', pilotId: 'kazuya-srw4' },
        { name: 'Daba Myroad', role: 'Aliado Clave', faction: 'Rebeldes de Pentagona / Londo Bell', importance: 'Piloto del L-Gaim y L-Gaim Mk-II. Su Buster Launcher de largo alcance y evasión son esenciales en la campaña espacial.', relations: 'Enemigo de Oldna Poseidal; acompañado por el hada Lilith Fau.', pilotId: 'daba-srw4' },
        { name: 'Zezernan', role: 'Antagonista', faction: 'Guest (Imperio Zuvorg)', importance: 'Comandante supremo de la fuerza de ocupación Guest. Arrogante estratega alienígena que subestima la unión de los pilotos terrestres.', relations: 'Superior de Rofi, Seti y Zeb.', pilotId: null }
      ],
      factions: [
        { name: 'Londo Bell (Coalición 4th SRW)', type: 'Fuerza Jugable', summary: 'El ejército aliado más grande de la era 16-bit, integrando al protagonista original junto a Gundam, Mazinger, Getter, Dancouga, Daimos, L-Gaim, Zambot 3 y Dunbine.', members: ['Irmgard Kazahara', 'Ring Mao', 'Shinobu Fujiwara', 'Kazuya Ryuzaki', 'Daba Myroad', 'Kappei Jin'], note: 'Culminación de la era SNES.' },
        { name: 'Guest (Fuerza de Ocupación Zuvorg)', type: 'Antagonista Principal', summary: 'Flota principal del Imperio Zuvorg enviada tras la derrota de los Inspectors en SRW 3.', members: ['Zezernan', 'Rofi', 'Seti', 'Zeb'], note: 'Antagonistas principales del arco final.' },
        { name: 'Ejército Regular de Poseidal', type: 'Antagonista', summary: 'Fuerzas de Pentagona lideradas por Oldna Poseidal y sus Heavy Metals equipados con escudos reflectores de rayos.', members: ['Oldna Poseidal', 'Gavlet Gablae', 'Giwaza Lowau'], note: 'Sus escudos Beam Coating obligan a usar armas físicas o Super Robots.' },
        { name: 'Remanentes de DC y Neo Zeon', type: 'Antagonista', summary: 'Últimas células terrestres y espaciales de la Guerra DC que pactan temporalmente con los Guest.', members: ['Haman Karn', 'Paptimus Scirocco', 'Dr. Hell'], note: 'Cierre definitivo del arco DC en la cronología clásica.' }
      ],
      chronology: [
        { era: 'Marzo 1995', title: 'Estreno de 4th SRW en Super Famicom', desc: 'Cierre de la tetralogía clásica y nacimiento del protagonista personalizable.' },
        { era: 'Inicio de Campaña', title: 'Despliegue del Gespenst y Unión de Dancouga/Daimos', desc: 'El nuevo piloto original se incorpora a Londo Bell frente a las amenazas terrestres.' },
        { era: 'Mitad de Campaña', title: 'Invasión Guest y Upgrade a Huckebein / Grungust', desc: 'Los Guest revelan su alianza con Poseidal; el protagonista recibe su mecha definitivo.' },
        { era: 'Arco Espacial', title: 'Caída de Poseidal y los Generales Guest', desc: 'Ofensiva definitiva en órbita con L-Gaim Mk-II, Billbine y los Super Robots.' },
        { era: 'Desenlace Final', title: 'Derrota de Zezernan en Marte / Fortaleza Guest', desc: 'Fin de la Guerra DC clásica; años después se reimaginaría a escala masiva en SRW F y F Final.' }
      ]
    },

    srwf: {
      storyActs: [
        {
          act: 'ACTO I — NUEVA ERA 32-BIT Y LOS ÁNGELES DE TOKYO-3',
          title: 'Reescritura de 4th SRW con Neon Genesis Evangelion',
          chapters: 'SRW F (Escenarios 01 al 34)',
          summary: 'SRW F y su secuela directa F Final (Sega Saturn / PS1) reimaginan y expanden masivamente 4th SRW en dos discos colosales, con voces completas por primera vez en un SRW principal. Londo Bell colabora con NERV en Tokyo-3 para repeler a los Ángeles mediante las Unidades Evangelion mientras las tensiones con Poseidal y los remanentes de DC se disparan.',
          highlights: [
            'Debut monumental de Neon Genesis Evangelion (EVA-01, EVA-02, EVA-00) con la mecánica del A-T Field.',
            'Aparición temprana de los pilotos de Gundam Wing y G Gundam en el tablero global.',
            'Sistema de transferencia de partida directa entre SRW F y SRW F Final.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — EL DESPERTAR DE MAZINKAISER Y SHIN GETTER',
          title: 'La Evolución Suprema de los Super Robots en F Final',
          chapters: 'SRW F Final (Escenarios 35 al 55)',
          summary: 'Con la llegada de F Final, la escala de poder se dispara a niveles cósmicos. Al quedar Mazinger Z expuesto a los Rayos Getter en un evento histórico, nace Mazinkaiser (creado expresamente para este juego), mientras el equipo Getter despierta al temible Shin Getter Robo y Noriko Takaya despliega al Gunbuster desde el espacio profundo.',
          highlights: [
            'Nacimiento histórico de Mazinkaiser, posteriormente adaptado a anime oficial por su enorme popularidad.',
            'Incorporación de Gunbuster (Inazuma Kick / Buster Collider) y Gundam Wing: Endless Waltz.',
            'Pico de dificultad legendario: los enemigos tienen enormes reservas de HP y evasión extrema en F Final.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL JUICIO DEL IDE Y LA AMENAZA DE BUFF CLAN',
          title: 'Space Runaway Ideon y el Medidor del Apocalipsis',
          chapters: 'SRW F Final (Escenarios 56 al 68)',
          summary: 'El legendario Space Runaway Ideon entra en combate trayendo consigo el poder infinito del Ide — capaz tanto de aniquilar flotas enteras con el Ideon Gun como de destruir el universo si se pierde el control. Paralelamente, SEELE y los Ángeles finales empujan a Shinji Ikari al borde del Tercer Impacto.',
          highlights: [
            'Controlar el Ideon Gauge se convierte en la estrategia definitiva para limpiar mapas infernales de F Final.',
            'Resolución alternativa y heroica del clímax de Evangelion con apoyo de Londo Bell.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CAÍDA DE LOS GUEST Y GUERRA TOTAL EN MARTE',
          title: 'Zezernan, Poseidal y el Clímax de los 32-Bit Clásicos',
          chapters: 'SRW F Final (Escenarios 69 al 77+)',
          summary: 'Tras sobrevivir a la invasión combinada de Poseidal, los Ángeles, Buff Clan y la cúpula Guest, el escuadrón definitivo —liderado por Mazinkaiser, Shin Getter, Gunbuster, God Gundam, Wing Zero Custom y EVA-01— asalta el bastión final para derrotar a Zezernan y cerrar con broche de oro la era Winkysoft.',
          highlights: [
            'Último gran SRW clásico desarrollado por Winkysoft antes del reinicio de Banpresto en SRW Alpha.',
            'Considerado uno de los desafíos tácticos más duros y gratificantes de toda la historia de la saga.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Shinji Ikari', role: 'Protagonista', faction: 'NERV / Londo Bell', importance: 'Piloto de la Unidad Evangelion-01. Su A-T Field y el estado Berserk hacen de EVA-01 un muro táctico incomparable contra ataques convencionales.', relations: 'Compañero de Asuka Langley y Rei Ayanami; apoyado por los veteranos de Londo Bell.', pilotId: 'shinji-srwf' },
        { name: 'Noriko Takaya', role: 'Protagonista', faction: 'Exelio / Londo Bell', importance: 'Piloto del colosal Gunbuster. Representa el triunfo del esfuerzo y la voluntad, aportando la mayor potencia de fuego Super Robot del tramo final.', relations: 'Compañera de Kazumi Amano; discípula del Entrenador Ohta.', pilotId: 'noriko-srwf' },
        { name: 'Koji Kabuto (Mazinkaiser)', role: 'Protagonista', faction: 'Instituto Fotónico / Londo Bell', importance: 'Asciende de Mazinger Z al emperador Mazinkaiser en F Final, inaugurando una leyenda que trascendió el videojuego hacia el anime oficial.', relations: 'Eterno compañero de Ryoma Nagare y Tetsuya Tsurugi.', pilotId: 'koji-srwf' },
        { name: 'Cosmo Yuki', role: 'Aliado Clave', faction: 'Solo Ship / Londo Bell', importance: 'Piloto principal del Space Runaway Ideon. Gestionar su Ideon Gauge permite desatar las dos armas MAP más destructivas de la saga.', relations: 'Tripulación de la nave Solo Ship; perseguido por el Buff Clan.', pilotId: 'cosmo-srwf' },
        { name: 'Domon Kasshu', role: 'Aliado Clave', faction: 'Neo Japan / Shuffle Alliance', importance: 'Rey de Corazones y piloto del God Gundam. Su Hyper Mode y Sekiha Tenkyoken arrasan con jefes pesados en combate cerrado.', relations: 'Discípulo y rival de Master Asia.', pilotId: 'domon-srwf' },
        { name: 'Zezernan & SEELE', role: 'Antagonista', faction: 'Guest / SEELE', importance: 'Las fuerzas combinadas de los conquistadores alienígenas Guest y el comité secreto SEELE que buscan subyugar o reescribir a la humanidad.', relations: 'Comandan a los generales Guest y manipulan la crisis de los Ángeles.', pilotId: null }
      ],
      factions: [
        { name: 'Londo Bell + NERV (Alianza F / F Final)', type: 'Fuerza Jugable', summary: 'Coalición masiva que reúne al protagonista original, Gundam (UC/G/W), Mazinkaiser, Shin Getter, Evangelion, Gunbuster e Ideon.', members: ['Shinji Ikari', 'Noriko Takaya', 'Koji Kabuto', 'Ryoma Nagare', 'Cosmo Yuki', 'Domon Kasshu'], note: 'El roster más ambicioso de la era Sega Saturn.' },
        { name: 'NERV / SEELE y los Ángeles', type: 'Aliado / Amenaza', summary: 'Mientras NERV defiende Tokyo-3 con los EVA, los misteriosos Ángeles y la agenda secreta de SEELE amenazan con desatar el Tercer Impacto.', members: ['Shinji Ikari', 'Asuka Langley', 'Rei Ayanami', 'Kaworu Nagisa'], note: 'Su A-T Field altera por completo el meta defensivo.' },
        { name: 'Imperio Guest (Zuvorg)', type: 'Antagonista Principal', summary: 'Ejército alienígena de ocupación que domina la segunda mitad de F Final con unidades de altísima precisión y blindaje.', members: ['Zezernan', 'Rofi', 'Seti', 'Zeb'], note: 'Sus jefes exigen uso inteligente de Valor, Strike y armas de penetración.' },
        { name: 'Buff Clan & Poseidal', type: 'Antagonista Espacial', summary: 'Civilización guerrera que persigue al Ideon junto al régimen imperial de Poseidal en el frente orbital.', members: ['Gije Zaral', 'Harulu Ajiba', 'Oldna Poseidal'], note: 'Protagonizan algunos de los mapas espaciales más exigentes de F Final.' }
      ],
      chronology: [
        { era: 'Septiembre 1997', title: 'Estreno de SRW F en Sega Saturn', desc: 'Llega la primera mitad del remake expandido de 4th SRW con voces y debut de Evangelion.' },
        { era: 'Abril 1998', title: 'Estreno de SRW F Final', desc: 'Segunda parte colosal que culmina la campaña con Gunbuster, Ideon y Endless Waltz.' },
        { era: 'Evento Histórico F Final', title: 'Nacimiento de Mazinkaiser', desc: 'Mazinger Z muta por exposición a los Rayos Getter dando vida al Emperador Demonio.' },
        { era: 'Arco del Ide', title: 'Despertar del Ideon y Defensa de Tokyo-3', desc: 'Londo Bell resuelve la crisis de los Ángeles y controla el poder cósmico del Ideon.' },
        { era: 'Clímax Final', title: 'Victoria sobre Zezernan y Fin de la Era Winkysoft', desc: 'Cierre de la saga clásica de los años 90 antes del gran reinicio en SRW Alpha.' }
      ]
    },

    srwalpha: {
      storyActs: [
        {
          act: 'ACTO I — NUEVA CONTINUIDAD: METEOR 3 Y LA CONVERGENCIA',
          title: 'El Reinicio del Milenio en PlayStation',
          chapters: 'Escenarios 01 al 18',
          summary: 'Super Robot Wars Alpha (PS1, 2000) inaugura una nueva continuidad desde cero y revoluciona el apartado visual con animaciones fluidas de combate. Tras la caída de Meteor 3 en la Isla Ataria (fusionando el lore de Macross y el Proyecto SRX), la humanidad desarrolla tanto los Valkyries como los Personal Troopers. El jugador elige entre la rama Real (Ryusei / Proyecto SRX) o Super (Kusuha / Grungust Type-2 y Chokijin).',
          highlights: [
            'Estreno de las animaciones cinemáticas fluidas que definieron el estándar moderno de SRW.',
            'Fusión magistral de SDF Macross, Evangelion, Gunbuster, Giant Robo y los originales SRX/Chokijin.',
            'Introducción del sistema de Skill Points (SR Points) que ajusta dinámicamente la dificultad.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — GUERRA ESPACIAL I: ZENTRAEDI, ÁNGELES Y BF GROUP',
          title: 'El Despegue de la SDF-1 Macross y el Despertar de Ryukooh',
          chapters: 'Escenarios 19 al 38',
          summary: 'La flota Zentradi desciende sobre la Tierra buscando la nave alienígena Macross mientras el grupo terrorista BF (Giant Robo) y los Ángeles atacan puntos clave. En la ruta Super, Kusuha Mizuha y Bullet despiertan a los guardianes ancestrales Ryukooh y Koryuoh; en la ruta Real, Ryusei, Rai y Aya perfeccionan el T-Link System bajo la tutela del Mayor Ingram Prisken.',
          highlights: [
            'Combate aéreo de alta velocidad con Hikaru Ichijo (VF-1S) e Isamu Dyson (YF-19 de Macross Plus).',
            'Giant Robo y Daisaku Kusama debutan con una fidelidad espectacular a los OVAs clásicos.',
            'La traición de Ingram Prisken sacude al Proyecto SRX y revela la presencia de los Aerogaters.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA INVASIÓN AEROGATER Y EL PROYECTO INSTRUMENTALIDAD',
          title: 'El Nacimiento del SRX y la Batalla por la Tierra',
          chapters: 'Escenarios 39 al 56',
          summary: 'El Imperio Balmar despliega su vanguardia Aerogater desde White Star, revelando que Ingram Prisken y Levi Tolar son agentes creados por el imperio estelar. Al mismo tiempo, SEELE intenta activar el Tercer Impacto y los Space Monsters de Gunbuster amenazan el sistema solar. Ryusei, Rai y Aya logran finalmente la Variable Formation del SRX para dar la vuelta a la guerra.',
          highlights: [
            'Debut de la combinación Variable Formation del SRX y del temible Astranagant de Ingram.',
            'Alianza total entre Macross, Evangelion, Gunbuster, Gundam UC/Wing y Mazinkaiser.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — ASALTO A WHITE STAR Y JUICIO DE JUDECCA',
          title: 'El Sacrificio de Ingram y la Semilla de la Saga Alpha',
          chapters: 'Escenarios 57 al 67 (Final)',
          summary: 'La flota combinada de Londo Bell y la SDF-1 Macross penetra en el corazón de White Star. Tras derrotar al Astranagant y a la entidad central Judecca / Laodecia, la Tierra sobrevive a su primera prueba galáctica, pero la derrota de la vanguardia Aerogater atraerá la atención del Imperio Balmar completo en Alpha 2 y Alpha 3.',
          highlights: [
            'Vendió más de 700,000 copias, convirtiéndose en el SRW más vendido de la historia.',
            'Su elenco original (SRX, ATX, Ryukooh, Ingram) sirvió de piedra angular para crear OG1 GBA.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Ryusei Date', role: 'Protagonista', faction: 'SRX Team / Londo Bell', importance: 'Joven apasionado por los robots gigantes reclutado por su potencial telequinético. Pilota el R-1 y lidera la fusión del SRX en el arco de Balmar.', relations: 'Compañero de Rai y Aya; discípulo traicionado por Ingram Prisken.', pilotId: 'ryusei-alpha' },
        { name: 'Kusuha Mizuha', role: 'Protagonista', faction: 'Proyecto Grungust / Chokijin', importance: 'Protagonista de la rama Super Robot. Su pureza espiritual la convierte en la elegida del dragón-tigre divino Ryukooh.', relations: 'Compañera inseparable de Brooklyn Luckfield; amiga de infancia de Ryusei.', pilotId: 'kusuha-alpha' },
        { name: 'Ingram Prisken', role: 'Antagonista', faction: 'SRX Team → Aerogaters (Balmar)', importance: 'Enigmático instructor del Proyecto SRX y piloto del Astranagant. Agente artificial de Balmar que orquesta su propia derrota para liberar a la humanidad y a sí mismo.', relations: 'Mentor de Ryusei; contraparte de Viletta Vadim; vinculado a Cobray en Alpha 3.', pilotId: 'ingram-alpha' },
        { name: 'Hikaru Ichijo', role: 'Aliado Clave', faction: 'UN Spacy (SDF-1 Macross)', importance: 'Piloto as del VF-1S Valkyrie. Representa la integración perfecta de Macross en la historia de Meteor 3 y la guerra contra los Zentradi.', relations: 'Escuadrón Skull junto a Roy Focker y Misa Hayase.', pilotId: 'hikaru-alpha' },
        { name: 'Isamu Dyson', role: 'Aliado Clave', faction: 'Proyecto Super Nova (Macross Plus)', importance: 'Piloto temerario del prototipo YF-19. Aporta una movilidad y capacidad de evasión de élite contra las fuerzas aéreas y espaciales.', relations: 'Rival de Guld Goa Bowman; amigo de Myung.', pilotId: 'isamu-alpha' },
        { name: 'Daisaku Kusama', role: 'Aliado Clave', faction: 'Expertos de Justicia (Giant Robo)', importance: 'Joven portador del reloj de control de Giant Robo. Su determinación inquebrantable frente al grupo BF lo convierte en un ícono de los Super Robots en Alpha.', relations: 'Protegido por Alberto el Impacto y los Diez Magníficos.', pilotId: 'daisaku-alpha' }
      ],
      factions: [
        { name: 'Londo Bell / UN Spacy (Coalición Alpha)', type: 'Fuerza Jugable', summary: 'Gran alianza de la Tierra que integra el Proyecto SRX, los Chokijin, Macross, Gundam, Evangelion, Gunbuster, Mazinger y Giant Robo.', members: ['Ryusei Date', 'Kusuha Mizuha', 'Hikaru Ichijo', 'Isamu Dyson', 'Daisaku Kusama', 'Shinji Ikari'], note: 'El mayor éxito comercial en la historia de Banpresto.' },
        { name: 'Imperio Balmar / Aerogaters', type: 'Antagonista Principal', summary: 'Vanguardia galáctica que sembró la Tierra con tecnología EOT en Meteor 3 para evaluar y cosechar su potencial bélico.', members: ['Ingram Prisken', 'Levi Tolar', 'Judecca', 'Laodecia'], note: 'Eje antagonista de toda la tetralogía Alpha.' },
        { name: 'Flota Zentradi y Grupo BF', type: 'Antagonista (Arco 1–2)', summary: 'Ejército gigante alienígena que persigue la SDF-1 Macross junto a la organización secreta BF liderada por Big Fire.', members: ['Boddole Zer', 'Quamzin', 'Alberto el Impacto'], note: 'Protagonizan la primera mitad de la campaña.' },
        { name: 'NERV / SEELE y Space Monsters', type: 'Amenaza Paralela', summary: 'Conspiración del Proyecto de Instrumentalidad Humana y la horda interestelar combatida por Gunbuster.', members: ['Gendo Ikari', 'Ángeles', 'Space Monsters'], note: 'Convergen con la invasión Aerogater en el acto final.' }
      ],
      chronology: [
        { era: 'Mayo 2000', title: 'Lanzamiento de SRW Alpha en PlayStation', desc: 'Revoluciona la franquicia con animaciones fluidas, Skill Points y nuevo canon.' },
        { era: 'Prólogo', title: 'Caída de Meteor 3 / SDF-1 en Isla Ataria', desc: 'La humanidad accede a la tecnología EOT y OTM simultáneamente.' },
        { era: 'Arco I–II', title: 'Guerra contra Zentradi, BF Group y Ángeles', desc: 'Consolidación de Londo Bell y despertar de los Chokijin (Ryukooh).' },
        { era: 'Arco III', title: 'Deserción de Ingram y Nacimiento del SRX', desc: 'Ryusei, Rai y Aya completan Variable Formation frente a los Aerogaters.' },
        { era: 'Clímax Final', title: 'Caída de White Star y Judecca', desc: 'Victoria sobre la vanguardia Balmar; prepara directamente el salto temporal de Alpha Gaiden.' }
      ]
    },

    srwag: {
      storyActs: [
        {
          act: 'ACTO I — LA ONDA DE CHOQUE SOLAR Y EL PLAN AEGIS',
          title: 'El Desastre Tras la Batalla de White Star',
          chapters: 'Escenarios 01 al 12',
          summary: 'Meses después de SRW Alpha, la destrucción de White Star desata una anomalía solar catastrófica. El escuadrón Preventers (Londo Bell, Sanger Zonvolt en el Grungust Type-3 y los héroes de Gundam/Mazinger) intenta ejecutar el Plan Aegis para escudar el planeta, pero la detonación falla y arrastra a toda la flota a un salto temporal hacia un futuro postapocalíptico.',
          highlights: [
            'Debut inolvidable de Sanger Zonvolt ("La Espada que Corta el Mal") como protagonista/antagonista central.',
            'Estreno de Turn A Gundam, After War Gundam X y Combat Mecha Xabungle en la saga.',
            'Uno de los guiones más aclamados y cohesionados de toda la franquicia SRW.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — EL MUNDO DE LA HISTORIA NEGRA',
          title: 'Vultures, Moonrace y los Supervivientes del Futuro',
          chapters: 'Escenarios 13 al 24',
          summary: 'En una Tierra devastada por guerras pasadas, los Preventers unen fuerzas con Loran Cehack (Turn A Gundam), Garrod Ran (Gundam Double X) y Jiron Amos (Xabungle). Descubren que este futuro pertenece a la "Historia Negra" arrasada por el Moonlight Butterfly y gobernada desde las sombras por los enigmáticos Ancestors y el sistema Magus.',
          highlights: [
            'Integración orgánica de Gundam X (Satellite Cannon recargado por la Luna) y Turn A Gundam.',
            'Los bazares (Bazaar) permiten comprar partes y unidades secretas con el dinero obtenido en combate.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA TRAICIÓN DE SANGER Y EL DESPERTAR DE MAGUS',
          title: 'Slade Gelmir, Gym Ghingham y el Regreso de los Ancestors',
          chapters: 'Escenarios 25 al 34',
          summary: 'El golpe más duro llega cuando Sanger Zonvolt se une a los Ancestors tras descubrir que fue creado para proteger el proyecto Earth Cradle / Magus, pilotando el colosal Thrudgelmir (Slade Gelmir). Al mismo tiempo, Gym Ghingham desata al temible Turn X buscando despertar el poder destructivo de la Historia Negra.',
          highlights: [
            'Combates memorables contra el Thrudgelmir de Sanger y su gigantesca espada Zankantou.',
            'La ruta Hard (acumulando Skill Points) desbloquea enfrentamientos extra y el verdadero final contra Neo Granzon / Magus.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — ROMPER EL CICLO DEL FUTURO',
          title: 'Caída de Magus y Retorno a la Era Alpha',
          chapters: 'Escenarios 35 al 41 (Final)',
          summary: 'Loran Cehack, Garrod Ran, Masaki Andoh y los Preventers derrotan a Gym Ghingham, a Egret y a la supercomputadora Magus, liberando al futuro de la tutela artificial de los Ancestors. Con la ayuda de Sanger redimido (o sacrificándose en el cierre) y el poder dimensional, los héroes logran regresar a su propia línea temporal listos para 2nd SRW Alpha.',
          highlights: [
            'Establece el concepto de Earth Cradle y los Ancestors que luego sería adaptado a OG2 GBA.',
            'Reconocido por los fans como el mejor equilibrio de dificultad táctica de la era PS1.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Loran Cehack', role: 'Protagonista', faction: 'Moonrace → Preventers', importance: 'Piloto pacifista del Turn A Gundam. Su humanidad y rechazo a repetir la Historia Negra inspiran a los veteranos de la era Alpha.', relations: 'Sirviente leal de Dianna Soreil; némesis ideológica de Gym Ghingham.', pilotId: 'loran-srwag' },
        { name: 'Garrod Ran', role: 'Protagonista', faction: 'Freeden / Preventers', importance: 'Joven piloto del Gundam Double X. Su energía irreverente y el poder devastador del Twin Satellite Cannon son vitales en el futuro.', relations: 'Lucha por proteger a Tiffa Adill junto al capitán Jamil Neate.', pilotId: 'garrod-srwag' },
        { name: 'Sanger Zonvolt', role: 'Antagonista', faction: 'Preventers → Ancestors (Thrudgelmir)', importance: 'Debut absoluto de uno de los personajes más icónicos de SRW. Comienza como aliado en el Grungust Type-3 antes de convertirse en el muro trágico de los Ancestors.', relations: 'Protector de Sophia Nate; futuro piloto del Dygenguar en Alpha 2 y OG2.', pilotId: 'sanger-srwag' },
        { name: 'Jiron Amos', role: 'Aliado Clave', faction: 'Iron Gear / Xabungle', importance: 'Piloto optimista del Xabungle y Walker Galliar. Su irreverencia frente a las leyes de los Innocent aporta frescura y gran potencia en tierra.', relations: 'Lidera a la tripulación de la Iron Gear junto a Rag y Elchi.', pilotId: 'jiron-srwag' },
        { name: 'Masaki Andoh', role: 'Aliado Clave', faction: 'La Gias / Preventers', importance: 'Veterano de la saga que aporta el Cybuster y su experiencia dimensional para guiar a los Preventers de vuelta a su era.', relations: 'Acompañado por Lune Zoldark y los Masou Kishin.', pilotId: 'masaki-srwag' },
        { name: 'Gym Ghingham', role: 'Antagonista', faction: 'Flota Ghingham (Moonrace)', importance: 'Fanático de la guerra y piloto del Turn X. Busca desatar el Moonlight Butterfly y sumir al mundo nuevamente en el caos.', relations: 'Rival definitivo de Loran Cehack.', pilotId: 'gym-srwag' }
      ],
      factions: [
        { name: 'Preventers (Alianza del Futuro)', type: 'Fuerza Jugable', summary: 'Héroes desplazados en el tiempo de SRW Alpha aliados con las tripulaciones de Turn A, Freeden (Gundam X) e Iron Gear (Xabungle).', members: ['Loran Cehack', 'Garrod Ran', 'Jiron Amos', 'Masaki Andoh', 'Lune Zoldark', 'Kid Horologo'], note: 'El nombre "Preventers" proviene de Gundam Wing.' },
        { name: 'Ancestors & Sistema Magus', type: 'Antagonista Principal', summary: 'Humanoides artificiales y supercomputadora subterránea que manipulan la evolución de la Tierra postapocalíptica desde Earth Cradle.', members: ['Magus', 'Sanger Zonvolt (Thrudgelmir)', 'Egret Feff', 'Sophia Nate'], note: 'Su lore se fusionaría más tarde con Neue DC en OG2.' },
        { name: 'Flota Ghingham & Frost Brothers', type: 'Antagonista', summary: 'Alianza de guerreros obsesionados con la guerra (Gym Ghingham en el Turn X) y los manipuladores hermanos Frost de Gundam X.', members: ['Gym Ghingham', 'Shagia Frost', 'Olba Frost'], note: 'Proveen los duelos de Real Robots más duros del juego.' },
        { name: 'Innocent & Imperio Dinosaurio', type: 'Antagonista Local', summary: 'Élite tecnológica del mundo de Xabungle y remanentes terrestres que explotan a los Civilians.', members: ['Arthur Rank', 'Kashim King', 'Emperador Gore'], note: 'Dominan los primeros mapas tras el salto temporal.' }
      ],
      chronology: [
        { era: 'Marzo 2001', title: 'Lanzamiento de SRW Alpha Gaiden en PlayStation', desc: 'Secuela directa de Alpha y debut absoluto de Sanger Zonvolt y Turn A Gundam.' },
        { era: 'Prólogo', title: 'Fallo del Plan Aegis y Salto Temporal', desc: 'La onda solar proyecta a los Preventers hacia el futuro de la Historia Negra.' },
        { era: 'Arco Medio', title: 'Alianza con Turn A, Gundam X y Xabungle', desc: 'Los héroes descubren el secreto de los Innocent y el Satellite System.' },
        { era: 'Giro Trágico', title: 'Deserción de Sanger y Aparición del Thrudgelmir', desc: 'Sanger se alinea con Magus mientras Gym Ghingham desata el Turn X.' },
        { era: 'Desenlace', title: 'Caída de Magus y Retorno al Presente', desc: 'Los Preventers destruyen la tiranía de Magus y vuelven a su era, enlazando con Alpha 2.' }
      ]
    }
  };

  Object.keys(EXPANDED).forEach(function (gid) {
    var d = EXPANDED[gid];
    if (d.storyActs) L.storyActs[gid] = d.storyActs;
    if (d.keyCharacters) L.keyCharacters[gid] = d.keyCharacters;
    if (d.factions) L.factions[gid] = d.factions;
    if (d.chronology) L.chronology[gid] = d.chronology;
  });
})(window);

(function (root) {
  'use strict';
  var L = root.SRW_WOD.LORE_DB;
  var EXPANDED_2 = {
    srwa: {
      storyActs: [
        {
          act: 'ACTO I — SALTO DIMENSIONAL DESDE SHADOW-MIRROR',
          title: 'Amnesia en la Tierra Paralela (Axel Almer / Lamia Loveless)',
          chapters: 'Escenarios 01 al 12',
          summary: 'Super Robot Wars Advance (GBA, 2001) inaugura la era portátil de 32-bit con un guion original brillante: el jugador elige a Axel Almer (veterano agresivo) o Lamia Loveless (androide W-17), ambos agentes de Shadow-Mirror que pierden la memoria al cruzar a nuestra dimensión mediante el inestable System-XN. Rescatados por el acorazado Nadesico y Londo Bell, comienzan a luchar junto a Gundam (UC/G/W), Mazinger, Getter y Daimos.',
          highlights: [
            'Elección de 5 mechas originales icónicos: Soulgain, Vysaga, Ashsaviour, Angelg o Laz Angriff.',
            'Debut oficial de Shadow-Mirror (Vindel Mauser, Lemon Browning, Zweizergain) antes de su paso a OG2.',
            'Estreno de Martian Successor Nadesico y Metal Armor Dragonar en la franquicia.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — GUNDAM FIGHT, JOVIAN LIZARDS Y NEO ZEON',
          title: 'La Tierra en Llamas y el Regreso de los Recuerdos',
          chapters: 'Escenarios 13 al 24',
          summary: 'Mientras Londo Bell y el Nadesico enfrentan a las flotas de Neo Zeon, los invasores de Júpiter y el temible Devil Gundam dirigido por Master Asia, los espías de Shadow-Mirror comienzan a operar abiertamente infiltrándose en las facciones enemigas. Axel/Lamia empiezan a recuperar fragmentos de su pasado como invasores dimensionales.',
          highlights: [
            'Duelos legendarios entre Domon Kasshu (God Gundam) y Master Asia (Master Gundam, reclutable en secreto!).',
            'Sistema de Support Attack / Support Defense perfeccionado para GBA.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA CONSPIRACIÓN DE VINDEL MAUSER',
          title: 'Traición en el Espacio y la Elección del Corazón',
          chapters: 'Escenarios 25 al 33',
          summary: 'Vindel Mauser y Lemon Browning revelan el verdadero propósito de Shadow-Mirror: provocar una guerra total perpetua para evitar que la humanidad se vuelva débil en tiempos de paz. Tras confrontar a su antiguo comandante y a su propia identidad artificial/paralela, el protagonista decide romper definitivamente con Shadow-Mirror y defender a sus nuevos compañeros.',
          highlights: [
            'Punto de no retorno para los secretos de Master Asia, Full Armor Gundam y el destino de Lemon.',
            'Aumento notable de dificultad contra los generales de Shadow-Mirror y los jefes de Neo Zeon.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CAÍDA DEL ZWEIZERGAIN',
          title: 'Ruptura de la Guerra Eterna en el Bastión Dimensional',
          chapters: 'Escenarios 34 al 39 (Final)',
          summary: 'En el clímax de SRW A, Londo Bell asalta la fortaleza final donde aguarda Vindel Mauser a bordo del colosal Zweizergain, equipado con el System-XN para saltar dimensiones y regenerar HP. Al destruirlo, la amenaza de la guerra eterna queda sellada y los héroes restauran la paz en esta línea temporal.',
          highlights: [
            'En 2008 recibiría el célebre remake SRW A Portable en PSP con voces y dificultad reajustada.',
            'Todo su arco original se convirtió en la columna vertebral de Super Robot Wars OG2.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Axel Almer', role: 'Protagonista', faction: 'Shadow-Mirror → Londo Bell', importance: 'Protagonista masculino de SRW A. Piloto frío y combativo que tras perder la memoria al cruzar dimensiones descubre el valor de luchar por sus camaradas.', relations: 'Antiguo compañero de Lemon y Vindel; rival natural de la versión antagonista en OG2.', pilotId: 'axel-srwa' },
        { name: 'Lamia Loveless', role: 'Protagonista', faction: 'Shadow-Mirror (W-17) → Londo Bell', importance: 'Protagonista femenina y androide de combate Serie W cuyo módulo del habla defectuoso y descubrimiento de las emociones la convirtieron en favorita de los fans.', relations: 'Creada por Lemon Browning; compañera de combate del Nadesico y Londo Bell.', pilotId: 'lamia-srwa' },
        { name: 'Domon Kasshu', role: 'Aliado Clave', faction: 'Neo Japan / Shuffle Alliance', importance: 'Piloto del Shining Gundam y God Gundam. Su búsqueda de Master Asia y el Devil Gundam aporta algunos de los momentos más épicos del juego.', relations: 'Discípulo de Master Asia; aliado de Heero Yuy y Koji Kabuto.', pilotId: 'domon-srwa' },
        { name: 'Master Asia (Tohou Fuhai)', role: 'Antagonista', faction: 'Devil Gundam → Secreto Aliado', importance: 'El Rey de Corazones original y piloto del Master Gundam. Uno de los secretos más codiciados de SRW A por su descomunal potencia cuerpo a cuerpo.', relations: 'Maestro y rival definitivo de Domon Kasshu.', pilotId: 'master-asia-srwa' },
        { name: 'Yurika Misumaru', role: 'Aliado Clave', faction: 'Nergal / Nadesico', importance: 'Capitana del acorazado Nadesico. Su Distortion Field y el cañón Gravity Blast convierten a su nave en el núcleo logístico y ofensivo del equipo.', relations: 'Acompañada por Akito Tenkawa y la genio informática Ruri Hoshino.', pilotId: 'yurika-srwa' },
        { name: 'Vindel Mauser', role: 'Antagonista', faction: 'Shadow-Mirror', importance: 'Líder supremo de Shadow-Mirror y piloto del Zweizergain. Fanático darwinista que busca condenar a nuestra Tierra a una guerra infinita.', relations: 'Comandante de Lemon Browning, Axel y Lamia.', pilotId: 'vindel-srwa' }
      ],
      factions: [
        { name: 'Londo Bell & Nadesico', type: 'Fuerza Jugable', summary: 'Coalición de pilotos terrestres y espaciales que acoge al protagonista amnésico frente a la conspiración de Shadow-Mirror.', members: ['Axel Almer', 'Lamia Loveless', 'Domon Kasshu', 'Heero Yuy', 'Yurika Misumaru', 'Amuro Ray'], note: 'Primera gran alianza portátil de la era GBA.' },
        { name: 'Shadow-Mirror', type: 'Antagonista Principal', summary: 'Fuerza militar de un universo paralelo que infiltra agentes en todos los conflictos de la Tierra para eternizar la guerra.', members: ['Vindel Mauser', 'Lemon Browning', 'Axel / Lamia (Rival)'], note: 'Fuerza antagonista más influyente nacida en portátiles.' },
        { name: 'Neo Zeon & Devil Gundam Corps', type: 'Antagonista', summary: 'Alianza de fuerzas espaciales y biomecánicas que siembran el caos en la primera y segunda mitad de la campaña.', members: ['Char Aznable', 'Haman Karn', 'Master Asia', 'Kyoji Kasshu'], note: 'Master Asia puede ser rescatado mediante cadena de secretos.' },
        { name: 'Imperio de Giganos & Jovian Lizards', type: 'Antagonista', summary: 'Ejércitos de Dragonar y Nadesico que disputan la supremacía orbital contra la Federación y el Nadesico.', members: ['Meio Plato', 'Jovian Fleet'], note: 'Fuente clave de combates espaciales de alta movilidad.' }
      ],
      chronology: [
        { era: 'Septiembre 2001', title: 'Estreno de SRW Advance en Game Boy Advance', desc: 'Primer SRW en GBA y debut de Shadow-Mirror, Nadesico y Dragonar.' },
        { era: 'Prólogo', title: 'Fallo del System-XN y Amnesia del Protagonista', desc: 'Axel/Lamia cruzan desde la dimensión Shadow-Mirror y son rescatados por Londo Bell.' },
        { era: 'Arco Medio', title: 'Crisis del Devil Gundam y Ofensiva de Giganos', desc: 'Consolidación del escuadrón con God Gundam, Wing Zero y el Nadesico.' },
        { era: 'Giro Narrativo', title: 'Revelación de Shadow-Mirror y Traición de Vindel', desc: 'El protagonista recupera su memoria y decide proteger esta dimensión.' },
        { era: 'Clímax Final', title: 'Destrucción del Zweizergain', desc: 'Caída de Vindel Mauser y cierre del portal dimensional de Shadow-Mirror.' }
      ]
    },

    srwr: {
      storyActs: [
        {
          act: 'ACTO I — EL ASALTO AL LABORATORIO GREDEN Y EL SALTO DE 5 AÑOS',
          title: 'El Time Flow Engine y el Regreso al Pasado',
          chapters: 'Escenarios 01 al 10',
          summary: 'Super Robot Wars Reversal (GBA, 2002) parte de una premisa de ciencia ficción apasionante: el enigmático homúnculo Duminas y sus sirvientes (Tiss, Laria y Despinis) asaltan el laboratorio de los hermanos Raul y Fiona Greden para robar el Time Flow Engine. Al activarlo de emergencia en el prototipo Excellence, los protagonistas son lanzados 5 años al pasado, justo cuando comienzan las guerras de Gear Fighter Dendoh, Gundam X y G Gundam.',
          highlights: [
            'Debut de Gear Fighter Dendoh (con el sistema de armas Data Weapons) y Nadesico: Prince of Darkness (Black Sarena).',
            'El Excellence puede cambiar de chasis (Striker, Gunner, Flyer, Diver, Cosmodriver, Lightning/Eternal) entre mapas.',
            'Permite reescribir tragedias del pasado gracias al conocimiento previo de los protagonistas.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — REESCRIBIENDO LA HISTORIA CON DENDOH Y NADESICO B',
          title: 'Alianza Temporal frente a Galfa y los Hermanos Frost',
          chapters: 'Escenarios 11 al 22',
          summary: 'En el pasado, Raul/Fiona se unen a Hokuto Kusanagi y Ginga Izumo (Gear Fighter Dendoh), Ruri Hoshino en el acorazado Nadesico B, Garrod Ran (Gundam Double X) y Domon Kasshu. Juntos combaten al Imperio Mecánico Galfa, los remanentes de Vega y las fuerzas de Mars Successors mientras buscan pistas sobre cómo regresar a su época sin destruir la línea temporal.',
          highlights: [
            'Aparición estelar de Akito Tenkawa en el vengativo Black Sarena.',
            'Excelente ritmo de campaña y sistema de mejoras heredado de forma fluida entre chasis del Excellence.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL REGRESO DE DUMINAS Y LA PARADOJA TEMPORAL',
          title: 'Persecución a Través del Tiempo y Evolution Frame',
          chapters: 'Escenarios 23 al 31',
          summary: 'Duminas logra rastrear la firma del Time Flow Engine y viaja también al pasado para manipular a las facciones enemigas y forzar la creación del Excellence perfecto. Los hermanos Greden deben superar la pérdida de uno de sus prototipos y desbloquear la configuración definitiva (Excellence Lightning o Eternal) para igualar el poder temporal enemigo.',
          highlights: [
            'Rutas de bifurcación que permiten salvar a Master Asia y desbloquear a los Data Weapons completos de Dendoh.',
            'Duelos decisivos contra Tiss, Laria y Despinis (los homúnculos de Duminas).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — DERROTA DE DUMINAS Y EL FUTURO RESTAURADO',
          title: 'Colapso del Reloj Cósmico y Retorno a Casa',
          chapters: 'Escenarios 32 al 36 (Final)',
          summary: 'En la batalla final contra Duminas y su forma suprema, el equipo combinado desbarata su intento de reescribir la existencia para ganarse la aprobación de su creador ausente. Con el Time Flow Engine estabilizado, Raul y Fiona regresan a su línea temporal original en un futuro ahora a salvo.',
          highlights: [
            'Su elenco original (Raul, Fiona, Excellence, Duminas) se integró con honores en Super Robot Wars OG Gaiden.',
            'Uno de los SRW más accesibles, ágiles y divertidos de rejugar en GBA.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Raul Greden', role: 'Protagonista', faction: 'Laboratorio Greden / Alianza R', importance: 'Protagonista masculino e ingeniero del Excellence (orientado a combate cercano / Lightning). Su determinación protege a Fiona y mantiene unido al equipo a través del tiempo.', relations: 'Hermano gemelo de Fiona Greden; enemigo de Duminas.', pilotId: 'raul-srwr' },
        { name: 'Fiona Greden', role: 'Protagonista', faction: 'Laboratorio Greden / Alianza R', importance: 'Protagonista femenina del Excellence (orientada a disparo / Eternal). Aporta análisis técnico y gran precisión a largo alcance.', relations: 'Hermana gemela de Raul Greden.', pilotId: 'fiona-srwr' },
        { name: 'Hokuto Kusanagi & Ginga Izumo', role: 'Aliado Clave', faction: 'GEAR / Alianza R', importance: 'Jóvenes pilotos del Gear Fighter Dendoh. Su energía inagotable y las Data Weapons (Unicorn Drill, Viper Whip, Leo Circle) los convierten en estrellas absolutas del juego.', relations: 'Combaten al Imperio Mecánico Galfa junto a Vega.', pilotId: 'hokuto-srwr' },
        { name: 'Akito Tenkawa (Black Sarena)', role: 'Aliado Clave', faction: 'Independiente / Nadesico B', importance: 'Versión endurecida de la película Prince of Darkness. Su Black Sarena ofrece blindaje y evasión sobresalientes con estética icónica.', relations: 'Busca rescatar a Yurika; vigilado desde las sombras por Ruri Hoshino.', pilotId: 'akito-srwr' },
        { name: 'Ruri Hoshino', role: 'Aliado Clave', faction: 'Nadesico B', importance: 'Capitana del acorazado Nadesico B. Su comando electrónico y apoyo estratégico guían la flota aliada en el pasado.', relations: 'Comandante de la flota; vínculo cercano con Akito Tenkawa.', pilotId: 'ruri-srwr' },
        { name: 'Duminas', role: 'Antagonista', faction: 'Homúnculos Temporales', importance: 'Entidad artificial creada por un científico desaparecido que busca perfeccionar el Time Flow Engine a toda costa para alcanzar la divinidad.', relations: 'Maestro de los homúnculos Tiss, Laria y Despinis.', pilotId: null }
      ],
      factions: [
        { name: 'Alianza Nadesico B / GEAR', type: 'Fuerza Jugable', summary: 'Flota aliada que une al Excellence viajero del tiempo con Gear Fighter Dendoh, Nadesico B, Gundam X, G Gundam, Wing, Zeta/ZZ, Combattler V y Voltes V.', members: ['Raul Greden', 'Fiona Greden', 'Hokuto Kusanagi', 'Ruri Hoshino', 'Akito Tenkawa', 'Domon Kasshu'], note: 'Uno de los rosters más cohesionados de GBA.' },
        { name: 'Facción de Duminas', type: 'Antagonista Principal', summary: 'Duminas y sus tres homúnculos que persiguen el Time Flow Engine a través de las eras.', members: ['Duminas', 'Tiss', 'Laria', 'Despinis'], note: 'Antagonistas originales con fuerte peso dramático.' },
        { name: 'Imperio Mecánico Galfa', type: 'Antagonista', summary: 'Civilización robótica empeñada en conquistar la Tierra y capturar las Data Weapons de Dendoh.', members: ['Emperador Galfa', 'Alte', 'Knight Ogre'], note: 'Protagonizan el eje terrestre de la primera mitad.' },
        { name: 'Mars Successors & Devil Gundam', type: 'Antagonista', summary: 'Terroristas marcianos de Prince of Darkness aliados con las amenazas de G Gundam y Gundam X.', members: ['Hokushin', 'Master Asia', 'Frost Brothers'], note: 'Ofrecen algunos de los mejores duelos de ases del título.' }
      ],
      chronology: [
        { era: 'Agosto 2002', title: 'Lanzamiento de SRW Reversal en GBA', desc: 'Segunda entrega portátil de GBA; debut de Dendoh y Nadesico: Prince of Darkness.' },
        { era: 'Año Presente (Prólogo)', title: 'Asalto de Duminas y Salto Temporal de 5 Años', desc: 'Raul y Fiona activan el Time Flow Engine para salvar el Excellence.' },
        { era: 'Pasado — Arco I', title: 'Alianza con GEAR, Nadesico B y Gundam X', desc: 'Los héroes alteran eventos clave de la guerra contra Galfa y Mars Successors.' },
        { era: 'Pasado — Arco II', title: 'Llegada de Duminas y Evolución del Excellence', desc: 'Desbloqueo de los frames definitivos Lightning / Eternal.' },
        { era: 'Clímax Final', title: 'Derrota de Duminas y Restauración Temporal', desc: 'Los hermanos Greden sellan la paradoja y regresan a un futuro en paz.' }
      ]
    },

    srwd: {
      storyActs: [
        {
          act: 'ACTO I — EL CIELO CONGELADO Y LA CÚPULA DE RUINA',
          title: 'La Tierra Sellada en el Hielo (Joshua & Rim)',
          chapters: 'Escenarios 01 al 12',
          summary: 'Super Robot Wars Destiny (GBA, 2003) destaca por tener uno de los escenarios iniciales más oscuros y originales de toda la saga: una catástrofe dimensional causada por los Ruina encierra la Tierra bajo una cúpula helada donde desaparece la luz del sol y las comunicaciones espaciales. Joshua Radcliff (Aile Chevalier) y su hermana Rim (Blanche Neige) escapan de la Antártida junto a Roger Smith (The Big O) y Uso Ewin (Victory Gundam).',
          highlights: [
            'Debut estelar de The Big O, Macross 7 (Fire Bomber / Song Energy), Megazone 23 y Shin Getter Robo: Armageddon.',
            'Los originales Joshua y Rim eligen entre mechas Real (Aile Chevalier / Blanche Neige) o Super (Ganador / Strega).',
            'Retorno triunfal de Victory Gundam (V2 Assault Buster) y Char Aznable como aliado en la campaña.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — SOUND FORCE Y LA RESISTENCIA DE LA TIERRA',
          title: 'La Música de Basara Nekki contra los Protodeviln y Ruina',
          chapters: 'Escenarios 13 al 24',
          summary: 'Mientras la humanidad lucha por sobrevivir al invierno eterno, Basara Nekki y Fire Bomber (Macross 7) irrumpen en el campo de batalla cantando con la Fire Valkyrie para contrarrestar tanto a los Protodeviln como la corrupción emocional de los Ruina. Paralelamente, el equipo Getter desata el poder apocalíptico de Shin Getter Robo y Black Getter.',
          highlights: [
            'Mecánica única de Song Energy: las canciones de Basara otorgan enormes buffs globales de estadísticas y Moral.',
            'Roger Smith (The Big O) aporta una trama detectivesca y un tanque físico devastador con Sudden Impact.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — FUSIÓN FORTE GIGAS Y LA VERDAD DE FABULA FORES',
          title: 'El Sacrificio del Dr. Radcliff y el Despertar de Perfectio',
          chapters: 'Escenarios 25 al 33',
          summary: 'El escuadrón descubre la terrible verdad: los Ruina fueron liberados accidentalmente por la expedición del propio padre de Joshua y Rim en la puerta dimensional Fabula Fores. Tras enfrentar a los generales de Ruina (Contagio, Ventos, Glacies, Ignis y Umbra), los hermanos combinan sus unidades en el colosal Forte Gigas (o perfeccionan sus máquinas individuales) para liderar el contraataque.',
          highlights: [
            'Gran peso dramático centrado en la familia Radcliff y la superación del miedo colectivo.',
            'Reclutamientos secretos de alto valor como Katejina Loos o unidades de Gundam UC/Wing.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — ASALTO A FABULA FORES Y CAÍDA DE PERFECTIO',
          title: 'El Regreso del Sol sobre la Tierra',
          chapters: 'Escenarios 34 al 39 (Final)',
          summary: 'Con el canto de Fire Bomber resonando en el espacio, el V2 Assault Buster, Shin Getter, The Big O y Forte Gigas penetran en la fortaleza dimensional Fabula Fores y destruyen a Perfectio, encarnación de la desesperación de los Ruina. La cúpula se disuelve y la luz solar vuelve a iluminar la Tierra.',
          highlights: [
            'Joshua, Rim, Forte Gigas y los Ruina pasarían a ser protagonistas clave en 2nd SRW OG (PS3).',
            'Recordado como el SRW de GBA con mejor atmósfera apocalíptica y música inolvidable.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Joshua Radcliff', role: 'Protagonista', faction: 'Expedición Antártica → Alianza D', importance: 'Protagonista masculino de SRW D. Piloto sereno y protector que carga con la culpa del accidente de su padre en Fabula Fores.', relations: 'Hermano mayor de Rim Radcliff; piloto del Aile Chevalier / Ganador / Forte Gigas.', pilotId: 'joshua-srwd' },
        { name: 'Rim Radcliff', role: 'Protagonista', faction: 'Expedición Antártica → Alianza D', importance: 'Protagonista femenina de SRW D. Posee gran determinación pese al trauma de la catástrofe y pilota el Blanche Neige / Strega.', relations: 'Hermana menor de Joshua Radcliff.', pilotId: 'rim-srwd' },
        { name: 'Basara Nekki', role: 'Aliado Clave', faction: 'Fire Bomber / Sound Force', importance: 'Músico rebelde de Macross 7 que se niega a disparar armas y combate cantando desde la Fire Valkyrie. Su Song Energy rompe el equilibrio táctico del juego.', relations: 'Vocalista de Fire Bomber junto a Mylene Jenius; némesis espiritual de los Protodeviln.', pilotId: 'basara-srwd' },
        { name: 'Roger Smith', role: 'Aliado Clave', faction: 'Paradigm City / Alianza D', importance: 'El Negociador de Paradigm City y piloto del imponente Megadeus The Big O. Su estoicismo y potencia bruta son pilares del frente terrestre.', relations: 'Acompañado por la androide R. Dorothy Wayneright y el mayordomo Norman.', pilotId: 'roger-srwd' },
        { name: 'Uso Ewin', role: 'Aliado Clave', faction: 'League Militaire', importance: 'El piloto Gundam más joven, al mando del Victory Gundam y el devastador V2 Assault Buster con Wings of Light.', relations: 'Enfrenta al Imperio Zanscare y a Katejina Loos.', pilotId: 'uso-srwd' },
        { name: 'Perfectio (Ruina)', role: 'Antagonista', faction: 'Ruina (Fabula Fores)', importance: 'Soberano supremo de los Ruina, nacido de la desesperación y el miedo humano, responsable de encerrar la Tierra en el hielo dimensional.', relations: 'Comanda a los generales Melior Esse (Ignis, Glacies, Ventos, Umbra, Contagio).', pilotId: null }
      ],
      factions: [
        { name: 'Alianza de Liberación Terrestre (SRW D)', type: 'Fuerza Jugable', summary: 'Coalición diversa que reúne a Joshua/Rim, Macross 7, The Big O, Victory Gundam, Char/Amuro, Wing, Shin Getter Armageddon, Daltaanious y Megazone 23.', members: ['Joshua Radcliff', 'Rim Radcliff', 'Basara Nekki', 'Roger Smith', 'Uso Ewin', 'Ryoma Nagare'], note: 'Uno de los rosters más singulares y valientes de Banpresto.' },
        { name: 'Ruina (Fabula Fores)', type: 'Antagonista Principal', summary: 'Entidades extra-dimensionales lideradas por Perfectio que sellan el planeta tras ser liberadas en la Antártida.', members: ['Perfectio', 'Ventos', 'Ignis', 'Glacies', 'Umbra', 'Contagio'], note: 'Antagonistas originales con estética gótica-cósmica.' },
        { name: 'Imperio Zanscare & Protodeviln', type: 'Antagonista', summary: 'Régimen espacial fanático de Victory Gundam y vampiros de energía espiritual de Macross 7.', members: ['Chronicle Asher', 'Katejina Loos', 'Gepelnitch', 'Sivil'], note: 'Fuerzas clave de los arcos espaciales.' },
        { name: 'Invaders (Getter Armageddon)', type: 'Amenaza Biomecánica', summary: 'Entidades mutantes ligadas a los Rayos Getter que obligan a Ryoma Nagare a desplegar el Black Getter y Shin Getter.', members: ['Dr. Saotome', 'Invaders'], note: 'Aportan el tono oscuro y apocalíptico del título.' }
      ],
      chronology: [
        { era: 'Agosto 2003', title: 'Estreno de SRW Destiny en GBA', desc: 'Debut de The Big O, Macross 7, Megazone 23 y Shin Getter Armageddon.' },
        { era: 'Día Cero', title: 'Apertura de Fabula Fores en la Antártida', desc: 'Los Ruina congelan y aíslan la Tierra bajo una cúpula dimensional.' },
        { era: 'Arco I', title: 'Escape de Joshua/Rim y Unión con The Big O y V-Gundam', desc: 'Formación de la resistencia terrestre y entrada de Fire Bomber.' },
        { era: 'Arco II', title: 'Ruptura de la Cúpula y Despertar de Forte Gigas', desc: 'Los héroes recuperan el acceso al espacio y confrontan a los Melior Esse.' },
        { era: 'Clímax Final', title: 'Destrucción de Perfectio y Regreso del Sol', desc: 'Victoria definitiva en Fabula Fores que restaura la órbita y la luz solar.' }
      ]
    },

    srwj: {
      storyActs: [
        {
          act: 'ACTO I — EL ATAQUE DE LOS CABALLEROS FURY Y EL DESPERTAR DE TOUYA/CALVINA',
          title: 'El Ocaso de GBA en Máximo Esplendor Visual',
          chapters: 'Escenarios 01 al 14',
          summary: 'Super Robot Wars Judgement (GBA, 2005) es el broche de oro técnico de Game Boy Advance, con las animaciones 2D más espectaculares de la consola y un reparto moderno arrollador: Mobile Suit Gundam SEED, Full Metal Panic!, Tekkaman Blade, Zeorymer y Brain Powerd. El estudiante Touya Shiun (o la piloto militar Calvina Coulange) recibe el misterioso mecha Granteed / Bellzelute / Coustwell mientras la civilización oculta Fury rompe milenios de silencio desde la Luna.',
          highlights: [
            'Debut triunfal de Gundam SEED (Freedom / Justice), Full Metal Panic! (Arbalest), Tekkaman Blade y Hades Project Zeorymer.',
            'Gráficos y animaciones de ataque considerados el techo absoluto de toda la librería de GBA.',
            'Tres copilotos femeninas (Katia, Festenia, Melua) que cambian diálogos, Spirit Commands y finales.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA GUERRA DE PLANT, HAU DRAGON Y LOS RADAAM',
          title: 'El Poder Prohibido de Zeorymer y la Alianza Archangel',
          chapters: 'Escenarios 15 al 28',
          summary: 'El Archangel (Kira Yamato), el submarino Tuatha de Danaan (Sousuke Sagara) y los Blue Earth (Tekkaman Blade) unen fuerzas contra ZAFT, Amalgam, los invasores Radaam y los ocho robots de Hau Dragon. En medio del conflicto, el enigmático Masato Akitsu desata el poder aterrador de Zeorymer de los Cielos, mientras Al-Van Lanks (Raftclans) acosa a Touya/Calvina usando el impenetrable escudo Laplace Wall.',
          highlights: [
            'Zeorymer (y su evolución secreta Great Zeorymer) es legendariamente la unidad más rota de la historia de GBA.',
            'Kira Yamato desbloquea el Freedom Gundam y se reúne con Athrun Zala (Justice Gundam).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA VERDAD DE LA LUNA OCULTA Y FURY',
          title: 'El Juicio de Gu-Landon y la Evolución del Protagonista',
          chapters: 'Escenarios 29 al 42',
          summary: 'Los héroes descubren que Fury es una civilización alienígena que se ocultó en la Luna hace milenios esperando a que la Tierra fuera habitable de nuevo, y que su líder Gu-Landon Goetz planea "juzgar" y borrar a la humanidad actual para reclamar el planeta. El mecha original del protagonista recibe su mejora definitiva (Granteed Dracodeus, Bellzelute Brigandi o Coustwell Brachium) para atravesar el Laplace Wall.',
          highlights: [
            'Duelo emocional definitivo contra Al-Van Lanks y descubrimiento del origen real de Touya.',
            'Cierre de los arcos de Gundam SEED (Jachin Due), Tekkaman Blade (Omega) y Full Metal Panic!.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CAÍDA DE ZUI-GAMUD Y EL VEREDICTO DE LA HUMANIDAD',
          title: 'Destrucción del Juicio de Fury y Futuro Compartido',
          chapters: 'Escenarios 43 al 52 (Final)',
          summary: 'La flota aliada penetra el velo espacial lunar y derrota a Gu-Landon Goetz a bordo del colosal Zui-Gamud. La victoria demuestra que la humanidad merece su derecho a existir y permite a los sobrevivientes de Fury buscar la coexistencia. SRW J se despidió de GBA por todo lo alto y su trama original protagonizaría posteriormente SRW OG: The Moon Dwellers (PS4).',
          highlights: [
            'Cuenta con una de las mejores traducciones completas al inglés hechas por la comunidad.',
            'El arma secreta Great Zeorymer recompensa a los jugadores meticulosos que cumplen su cadena exacta de eventos.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Touya Shiun', role: 'Protagonista', faction: 'Civil → Alianza Archangel / Mithril', importance: 'Joven estudiante que hereda el Granteed y descubre su vínculo sanguíneo directo con la nobleza de Fury. Crece de civil temeroso a líder decisivo.', relations: 'Acompañado por Katia, Festenia o Melua; rival de Al-Van Lanks.', pilotId: 'touya-srwj' },
        { name: 'Calvina Coulange', role: 'Protagonista', faction: 'Ex-Ashアリー / Alianza J', importance: 'Piloto veterana superviviente del ataque de Fury a su escuadrón. Su arco gira en torno a superar la sed de venganza contra Al-Van Lanks.', relations: 'Comandante natural del Bellzelute; vínculo profesional y emotivo con las copilotos.', pilotId: 'calvina-srwj' },
        { name: 'Kira Yamato', role: 'Aliado Clave', faction: 'Archangel / Alianza Tres Naves', importance: 'Ultimate Coordinator y piloto del Strike / Freedom Gundam. Su modo SEED y ataques MAP HiMAT Full Burst dominan los mapas de la segunda mitad.', relations: 'Mejor amigo y rival de Athrun Zala; protegido por el Archangel.', pilotId: 'kira-srwj' },
        { name: 'Masato Akitsu (Zeorymer)', role: 'Aliado Clave', faction: 'Last Guardian / Independiente', importance: 'Piloto del terrorífico Zeorymer de los Cielos. Con regeneración masiva, teleportación y el ataque MAP Meiou, es el as definitivo de SRW J.', relations: 'Acompañado por Miku Himuro; enfrentado a los Hakkeshu de Hau Dragon.', pilotId: 'masato-srwj' },
        { name: 'Sousuke Sagara', role: 'Aliado Clave', faction: 'Mithril (Tuatha de Danaan)', importance: 'Sargento especialista en el ARX-7 Arbalest con Lambda Driver. Aporta humor militar y letalidad táctica en combate medio y cercano.', relations: 'Guardaespaldas de Kaname Chidori; aliado de D-Boy y Kira.', pilotId: 'sousuke-srwj' },
        { name: 'Al-Van Lanks & Gu-Landon Goetz', role: 'Antagonista', faction: 'Fury (Caballeros Lunares)', importance: 'Al-Van (piloto del Raftclans) representa el honor trágico de Fury, mientras el comandante Gu-Landon ejecuta sin piedad la purga humana.', relations: 'Vinculados directamente al origen de Touya y a la destrucción del escuadrón de Calvina.', pilotId: 'alvan-srwj' }
      ],
      factions: [
        { name: 'Alianza Archangel / Mithril / Blue Earth', type: 'Fuerza Jugable', summary: 'Coalición moderna que une a Gundam SEED, Full Metal Panic!, Tekkaman Blade, Zeorymer, Mazinkaiser, Voltes V, Combattler V, Brain Powerd y Nadesico.', members: ['Touya Shiun', 'Calvina Coulange', 'Kira Yamato', 'Athrun Zala', 'Sousuke Sagara', 'D-Boy', 'Masato Akitsu'], note: 'El roster más icónico de la década de los 2000 en portátiles.' },
        { name: 'Fury (Imperio Oculto de la Luna)', type: 'Antagonista Principal', summary: 'Civilización extraterrestre refugiada tras un velo dimensional lunar, equipada con tecnología Orgone Cloud y Laplace Wall.', members: ['Gu-Landon Goetz', 'Al-Van Lanks', 'Jua-Mu Dalby', 'Shana-Mia'], note: 'Protagonizarían más tarde SRW OG: The Moon Dwellers.' },
        { name: 'ZAFT & Blue Cosmos', type: 'Antagonista / Aliados', summary: 'Facciones enfrentadas de Gundam SEED cuya guerra escalada en el espacio sirve de telón de fondo principal.', members: ['Rau Le Creuset', 'Athrun Zala', 'Yzak Joule', 'Muruta Azrael'], note: 'Varios pilotos de ZAFT se unen tras la formación de la Alianza de Tres Naves.' },
        { name: 'Hau Dragon & Invasores Radaam', type: 'Antagonista', summary: 'Secta creadora de los Hakkeshu de Zeorymer y amenaza parásita espacial combatida por Tekkaman Blade.', members: ['Yuratei', 'Tekkaman Evil', 'Tekkaman Omega'], note: 'Derrotar a todos los Hakkeshu en orden desbloquea a Great Zeorymer.' }
      ],
      chronology: [
        { era: 'Septiembre 2005', title: 'Estreno de SRW Judgement en GBA', desc: 'Despedida gloriosa de GBA con Gundam SEED, FMP!, Tekkaman Blade y Zeorymer.' },
        { era: 'Prólogo', title: 'Ruptura del Velo Lunar de Fury', desc: 'Touya/Calvina reciben su mecha original durante la primera ofensiva de Al-Van.' },
        { era: 'Arco Medio', title: 'Alianza Tres Naves y Despertar de Zeorymer', desc: 'Kira recibe el Freedom Gundam mientras Zeorymer aplasta a Hau Dragon.' },
        { era: 'Arco Lunar', title: 'Evolución a Granteed Dracodeus / Bellzelute Brigandi', desc: 'Ruptura del Laplace Wall y redención parcial de los caballeros de Fury.' },
        { era: 'Clímax Final', title: 'Caída de Gu-Landon Goetz en Zui-Gamud', desc: 'La humanidad supera el juicio de Fury y asegura su futuro.' }
      ]
    },

    srwalpha2: {
      storyActs: [
        {
          act: 'ACTO I — REGRESO DEL FUTURO Y CUATRO PROTAGONISTAS',
          title: 'El Salto a PlayStation 2 y el Sistema de Escuadrones (Squad System)',
          chapters: 'Escenarios 01 al 16',
          summary: '2nd Super Robot Wars Alpha (PS2, 2003) marca la llegada triunfal de la saga a PlayStation 2 introduciendo el revolucionario Squad System (pelotones de hasta 4 unidades). Con cuatro protagonistas seleccionables —Sanger Zonvolt (Dygenguar), Arado Balanga (Wildwurger), Ibis Douglas (Project TD / Altairion) y Kusuha Mizuha (Ryukooh)—, los héroes regresan de la línea temporal de Alpha Gaiden para descubrir una Tierra bajo el asedio de los Zonder, el Imperio Crossbone y la misteriosa Seal of the 9.',
          highlights: [
            'Debut absoluto del legendario Dygenguar & Aussenseiter (Tatsumaki Zankantou) en la franquicia.',
            'Estreno monumental de King of Braves GaoGaiGar, Crossbone Gundam, Brain Powerd y Steel Jeeg.',
            'Introducción del sistema de Pilot Points (PP) para personalizar libremente a cada piloto.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA GUERRA ZONDER Y LA REBELIÓN DE CROSSBONE',
          title: 'El Rey de los Valientes y el Retorno de Kusuha',
          chapters: 'Escenarios 17 al 32',
          summary: 'Las cuatro rutas convergen mientras la organización GGG (Guy Shishioh en Star GaoGaiGar) combate a los 31 Primevals de Zonder y Kincade Nau (Seabook Arno) lidera a Crossbone Vanguard contra el Imperio Júpiter. Paralelamente, la niña mística Irui Ganeden despierta el poder de los Chokijin, atrayendo la atención del Imperio Balmar y de los restos de Earth Cradle.',
          highlights: [
            'Goldion Hammer de GaoGaiGar y Crossbone Gundam X1 se consagran como favoritos instantáneos de PS2.',
            'Sanger Zonvolt recibe oficialmente el Dygenguar de manos de Bian Zoldark / Earth Cradle.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL IMPERIO DE LA TIERRA (BARAL) Y LOS PRIMEVALS',
          title: 'El Despertar de Gan Eden y el Regreso de Balmar',
          chapters: 'Escenarios 33 al 48',
          summary: 'Se desvela que Irui Ganeden es la encarnación de Gan Eden, el antiguo guardián de la Tierra opuesto a la expansión humana hacia el espacio. Mientras la flota aliada derrota a Z-Master (Jefe de los Primevals) y a la cúpula de Júpiter, la verdadera vanguardia del Imperio Balmar —los generales del clan Gozzo— irrumpe en el sistema solar.',
          highlights: [
            'Escenas memorables de unión entre Sanger y Rätsel (Elzam) ejecutando el Tatsumaki Zankantou.',
            'Ibis Douglas alcanza la cúspide de Project TD con la evolución Hyperion.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — JUICIO DE GAN EDEN Y EL HORIZONTE GALÁCTICO',
          title: 'El Fin de la Era Terrestre de Alpha',
          chapters: 'Escenarios 49 al 59 (Final)',
          summary: 'En el clímax de Alpha 2, la coalición Alpha Londo Bell derrota a la manifestación final de Gan Eden / Imperio de la Tierra (y al representante de Balmar según la ruta), salvando a Irui y demostrando que la humanidad está lista para salir al universo. Con la guerra total contra el Imperio Balmar ya declarada, todo queda listo para el gigantesco final en 3rd SRW Alpha.',
          highlights: [
            'Consolidó el Squad System y los Pilot Points como señas de identidad de la era PS2.',
            'Su elenco de 4 protagonistas alimentó directamente a OG2 y 2nd OG.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Sanger Zonvolt', role: 'Protagonista', faction: 'Earth Cradle → Alpha Numbers', importance: 'Piloto del Dygenguar. Su ruta es la favorita absoluta de los fans por su honor samurái y su camaradería con Rätsel Feinschmecker.', relations: 'Compañero eterno de Rätsel (Elzam); heredero de la espada de Bian Zoldark.', pilotId: 'sanger-a2' },
        { name: 'Kusuha Mizuha', role: 'Protagonista', faction: 'Chokijin (Ryukooh)', importance: 'Regresa de Alpha 1 como protagonista Super Robot, eje emocional de la conexión con Irui Ganeden y el Imperio de la Tierra.', relations: 'Compañera de Bullet; protectora de Irui Ganeden.', pilotId: 'kusuha-a2' },
        { name: 'Arado Balanga & Ibis Douglas', role: 'Protagonista', faction: 'The School / Project TD', importance: 'Protagonistas de las rutas Real Robot: Arado representa la redención de los pilotos de The School (Wildwurger) e Ibis la ambición espacial de Project TD (Altairion).', relations: 'Arado con Seolla Schweizer; Ibis con Tsugumi Takakura y Sleigh Presty.', pilotId: 'arado-a2' },
        { name: 'Guy Shishioh', role: 'Aliado Clave', faction: 'GGG (Gutsy Geoid Guard)', importance: 'Cyborg de coraje infinito y piloto del Star GaoGaiGar. Su debut en Alpha 2 con Hell and Heaven y Goldion Hammer es leyenda viva de SRW.', relations: 'Líder de campo de GGG junto a Mikoto Utsugi y Taiga.', pilotId: 'guy-a2' },
        { name: 'Kincade Nau (Seabook Arno)', role: 'Aliado Clave', faction: 'Crossbone Vanguard', importance: 'Piloto veterano del Crossbone Gundam X1. Su enorme agilidad, Beam Cloak y ataques cercanos lo sitúan en la élite de los Real Robots de PS2.', relations: 'Mentor de Tobia Arronax; aliado de Berah Ronah.', pilotId: 'kincade-a2' },
        { name: 'Irui Ganeden & Shiva Gozzo', role: 'Antagonista', faction: 'Imperio de la Tierra / Balmar', importance: 'Irui encarna el dilema trágico de Gan Eden, mientras los generales Gozzo de Balmar anuncian la guerra galáctica total.', relations: 'Vínculo profundo con Kusuha Mizuha y los Chokijin.', pilotId: null }
      ],
      factions: [
        { name: 'Alpha Numbers (Londo Bell + GGG + Crossbone)', type: 'Fuerza Jugable', summary: 'Flota masiva que unifica a los 4 protagonistas originales, GaoGaiGar, Crossbone Gundam, Gundam UC/Wing, Mazinkaiser, Shin Getter, Brain Powerd y Steel Jeeg.', members: ['Sanger Zonvolt', 'Rätsel Feinschmecker', 'Kusuha Mizuha', 'Guy Shishioh', 'Kincade Nau', 'Yuu Isami'], note: 'El nombre "Alpha Numbers" se consolida como la alianza definitiva.' },
        { name: 'Zonder & 31 Machine Primevals', type: 'Antagonista', summary: 'Entidades mecanizadoras que convierten emociones negativas en monstruos metálicos y amenazan con "zonderizar" la galaxia.', members: ['Pasder', 'Z-Master', '31 Primevals'], note: 'Enemigos centrales de GGG.' },
        { name: 'Imperio de la Tierra (Baral / Gan Eden)', type: 'Antagonista Principal', summary: 'Fuerza mística ancestral que controla a los Chokijin y busca encerrar a la Tierra para "protegerla" del cosmos.', members: ['Irui Ganeden', 'Son Ganlong', 'Gan Eden'], note: 'Núcleo místico de las rutas de Kusuha y Sanger.' },
        { name: 'Imperio Júpiter & Vanguardia Balmar', type: 'Antagonista Espacial', summary: 'Fuerza de Crux Dogatie (Crossbone Gundam) junto a los heraldos del Imperio Balmar que preparan la invasión final.', members: ['Crux Dogatie', 'Shiva Gozzo', 'Euzeth Gozzo'], note: 'Puente directo hacia 3rd SRW Alpha.' }
      ],
      chronology: [
        { era: 'Marzo 2003', title: 'Estreno de 2nd SRW Alpha en PlayStation 2', desc: 'Debut del Squad System, Pilot Points, GaoGaiGar y Crossbone Gundam.' },
        { era: 'Inicio de Campaña', title: 'Retorno de los Preventers y Cuatro Frentes', desc: 'Sanger, Kusuha, Arado e Ibis inician sus campañas paralelas.' },
        { era: 'Arco Medio', title: 'Despertar del Dygenguar y Guerra Primeval', desc: 'Sanger y Rätsel unen fuerzas mientras GGG aplasta a los Primevals.' },
        { era: 'Arco Final', title: 'Juicio de Gan Eden y Liberación de Irui', desc: 'Los Alpha Numbers superan el sello planetario.' },
        { era: 'Epílogo', title: 'Declaración de Guerra del Imperio Balmar', desc: 'El emperador Keisar Ephes moviliza su flota galáctica hacia la Tierra (Alpha 3).' }
      ]
    },

    srwalpha3: {
      storyActs: [
        {
          act: 'ACTO I — EL IMPERIO GALÁCTICO EN MARCHA',
          title: 'El Clímax Monumental de la Tetralogía Alpha',
          chapters: 'Escenarios 01 al 16',
          summary: '3rd Super Robot Wars Alpha: To the End of the Galaxy (PS2, 2005) es el colosal cierre de la saga más querida de los años 2000. Nuevamente con 4 protagonistas jugables —Cobray Gordon (Dis Astranagant, heredero del legado de Ingram), Touma Kanou (DaiRaiOh), Selena Recital (AS Soleares) y Kusuha/Bullet (Shin Ryukooh)—, los Alpha Numbers afrontan la invasión total del Imperio Balmar, la Guerra de PLANT (Gundam SEED), los Protodeviln (Macross 7) y el retorno de Space Runaway Ideon.',
          highlights: [
            'Debut de Gundam SEED, GaoGaiGar FINAL (Genesic GaoGaiGar), Virtual-On Marz (Temjin) y Macross 7.',
            'Reúne casi todo el reparto acumulado desde Alpha 1, Alpha Gaiden y Alpha 2 en una campaña épica de 60 escenarios.',
            'Cobray Gordon y el Dis Astranagant cierran el arco de Ingram Prisken iniciado en el año 2000.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — EL DESPERTAR DE GENESIC GAOGAIGAR Y DIS ASTRANAGANT',
          title: 'Hacia el Borde del Universo',
          chapters: 'Escenarios 17 al 34',
          summary: 'La guerra trasciende el sistema solar. Mientras Kira Yamato y Athrun Zala frenan la escalada nuclear de Gundam SEED y Basara Nekki calma a los Protodeviln con su música, Guy Shishioh viaja a la galaxia Trinary para despertar al invencible Genesic GaoGaiGar contra los Sol Masters. En paralelo, Cobray Gordon despierta el poder dimensional del Dis Astranagant para confrontar al legado de Balmar.',
          highlights: [
            'Escenas míticas con Shin Ryukooh, Dygenguar, SRX, Gunbuster, EVA-01 y Genesic GaoGaiGar en el mismo campo de batalla.',
            'El Squad System alcanza su versión más pulida y rápida de PS2.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL JUICIO DEL IDE Y LA CAÍDA DEL CLAN GOZZO',
          title: 'Asalto al Corazón del Imperio Balmar',
          chapters: 'Escenarios 35 al 50',
          summary: 'Los Alpha Numbers cruzan la galaxia rumbo al trono del Imperio Balmar. Allí enfrentan el poder apocalíptico de los ángeles finales de Evangelion, la flota Buff Clan que persigue al Ideon, y a los señores de Balmar (Shiva Gozzo, Hazal Gozzo y el falso dios Shiva). Solo manteniendo viva la esperanza humana logran evitar que el Ideon destruya el universo.',
          highlights: [
            'Ideon alcanza su máximo esplendor destructivo como arma estratégica del jugador.',
            'Desbloqueo de los ataques combinados definitivos de toda la tetralogía.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — KEISAR EPHES Y EL FIN DE LA GALAXIA',
          title: 'El Enfrentamiento Definitivo de la Saga Alpha',
          chapters: 'Escenarios 51 al 60 (Final)',
          summary: 'En el confín del cosmos, los Alpha Numbers se enfrentan a Keisar Ephes, encarnación de la entropía espiritual y soberano supremo de Balmar. Con el canto de Fire Bomber, el Ide del Ideon, la espada de Sanger, el coraje de Genesic GaoGaiGar y el Dis Astranagant de Cobray, los héroes derrotan al dios galáctico y cierran triunfalmente la tetralogía Alpha.',
          highlights: [
            'Considerado universalmente uno de los 3 mejores Super Robot Wars de toda la historia.',
            'Su escala cósmica sigue siendo referencia absoluta 20 años después.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Cobray Gordon', role: 'Protagonista', faction: 'Alpha Numbers', importance: 'Protagonista Real Robot de Alpha 3 y piloto del Werkbau / Dis Astranagant. Porta el alma fragmentada de Ingram Prisken y cierra el destino de Balmar.', relations: 'Heredero espiritual de Ingram Prisken; aliado de Ryusei Date y el SRX Team.', pilotId: 'cobray-a3' },
        { name: 'Touma Kanou', role: 'Protagonista', faction: 'Proyecto Lioh / Alpha Numbers', importance: 'Ex-repartidor convertido en artista marcial piloto del RaiOh y DaiRaiOh. Su pasión arrolladora representa el espíritu Super Robot puro.', relations: 'Discípulo de Minaki Tomine; admirador de Sanger Zonvolt.', pilotId: 'touma-a3' },
        { name: 'Selena Recital', role: 'Protagonista', faction: 'Inteligencia Federal / Alpha Numbers', importance: 'Agente encubierta y superviviente del Team Jelba que pilota el AS Soleares / Asoleil junto a la IA Elma.', relations: 'Busca justicia por sus compañeros caídos frente a los agentes de Balmar.', pilotId: 'selena-a3' },
        { name: 'Guy Shishioh (Genesic GaoGaiGar)', role: 'Aliado Clave', faction: 'GGG / Alpha Numbers', importance: 'Alcanza su forma suprema en Genesic GaoGaiGar con Hell and Heaven y Goldion Crusher, siendo la punta de lanza contra los jefes de 500,000+ HP.', relations: 'Lidera a GGG en su despedida gloriosa de la saga Alpha.', pilotId: 'guy-a3' },
        { name: 'Ryusei Date & Sanger Zonvolt', role: 'Aliado Clave', faction: 'SRX Team / DGG', importance: 'Los dos pilares históricos de la tetralogía Alpha regresan a plena potencia con el SRX y Dygenguar + Aussenseiter.', relations: 'Veteranos indiscutibles de Alpha 1, Gaiden y Alpha 2.', pilotId: 'ryusei-a3' },
        { name: 'Keisar Ephes', role: 'Antagonista', faction: 'Imperio Balmar (Trono Galáctico)', importance: 'Entidad cósmica suprema de Balmar que absorbe la ira y la desesperación galáctica; jefe final definitivo de toda la tetralogía Alpha.', relations: 'Soberano absoluto tras el clan Gozzo y los Aerogaters.', pilotId: null }
      ],
      factions: [
        { name: 'Alpha Numbers (Flota Galáctica Final)', type: 'Fuerza Jugable', summary: 'La alianza más monumental de PS2: 4 protagonistas originales, SRX, DGG, Genesic GaoGaiGar, Gundam SEED/UC/Wing, Gunbuster, Evangelion, Ideon, Macross 7, Virtual-On, Mazinkaiser y Shin Getter.', members: ['Cobray Gordon', 'Touma Kanou', 'Selena Recital', 'Kusuha Mizuha', 'Guy Shishioh', 'Sanger Zonvolt'], note: 'El cénit narrativo y jugable de los años 2000.' },
        { name: 'Imperio Balmar (Trono de Keisar Ephes)', type: 'Antagonista Principal', summary: 'Imperio estelar completo movilizado tras las derrotas en White Star y la Tierra, culminando en el dios galáctico Keisar Ephes.', members: ['Keisar Ephes', 'Shiva Gozzo', 'Hazal Gozzo', 'Euzeth Gozzo'], note: 'Cierre de un arco antagonista de 5 años reales.' },
        { name: 'Sol 11 Planetary Masters & Protodeviln', type: 'Antagonista', summary: 'Maestros destructores de GaoGaiGar FINAL y entidades espirituales de Macross 7.', members: ['Palparepa', 'Pisa Sol', 'Gepelnitch'], note: 'Jefes intermedios de enorme escala.' },
        { name: 'ZAFT, Buff Clan & SEELE', type: 'Antagonista', summary: 'Conflictos humanos y alienígenas que confluyen antes de la partida definitiva hacia el trono de Balmar.', members: ['Rau Le Creuset', 'Harulu Ajiba', 'Kaworu / Mass Production EVAs'], note: 'Aportan variedad táctica entre Real y Super Robots.' }
      ],
      chronology: [
        { era: 'Julio 2005', title: 'Lanzamiento de 3rd SRW Alpha en PlayStation 2', desc: 'Cierre monumental de la tetralogía Alpha (2000–2005).' },
        { era: 'Arco I', title: 'Cuatro Nuevas Perspectivas y Guerra SEED', desc: 'Cobray, Touma, Selena y Kusuha se unen a la defensa terrestre y espacial.' },
        { era: 'Arco II', title: 'Despertar de Genesic GaoGaiGar y Dis Astranagant', desc: 'Los Alpha Numbers rompen el cerco de los Sol Masters y los Protodeviln.' },
        { era: 'Arco III', title: 'Expedición al Corazón de Balmar', desc: 'Confrontación con el Ideon, el clan Gozzo y los secretos de Ingram Prisken.' },
        { era: 'Clímax Final', title: 'Caída de Keisar Ephes en el Fin de la Galaxia', desc: 'Victoria definitiva que cierra la saga más icónica de PS1/PS2.' }
      ]
    },

    srwz: {
      storyActs: [
        {
          act: 'ACTO I — BREAK THE WORLD Y LA FRACTURA MULTIVERSAL',
          title: 'El Nacimiento de la Saga Z y el Sistema Tri-Battle',
          chapters: 'Escenarios 01 al 15',
          summary: 'Super Robot Wars Z (PS2, 2008) inaugura una nueva saga colosal con el motor visual más fluido de PS2 y el táctico Tri-Battle System (escuadrones de 3 unidades con formaciones Tri/Center/Wide). El jugador elige entre Setsuko Ohara (tragedia y redención en el Balgora) o Rand Travis (comedia, calor humano y furia mecánica en el Gunleon). La caída de Junius Seven desata el fenómeno "Break the World", fusionando múltiples Tierras paralelas en un solo mundo caótico.',
          highlights: [
            'Debut estelar de Eureka Seven, Genesis of Aquarion, Overman King Gainer, Gravion, Orguss, Godsigma y Baldios.',
            'Rescritura redentora de Gundam SEED Destiny (donde Shinn Asuka recibe desarrollo heroico junto a Kamille Bidan).',
            'Introducción de las misteriosas 12 Esferas (Spheres) y del eterno antagonista Asakim Dowin (Shurouga).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — FORMACIÓN DE ZEUTH Y LA CAZA DE LAS ESFERAS',
          title: 'El Dolor de la Virgen y el León Herido',
          chapters: 'Escenarios 16 al 32',
          summary: 'Los héroes de los mundos fusionados forman la fuerza multinacional ZEUTH (Z-Earth Union Task Force). Mientras Renton y Eureka (Nirvash), Apollo (Solar Aquarion), Gainer (King Gainer) y Shinn Asuka combaten a los Shadow Angels, los Titans, los Overmen y las fuerzas de Chimera, Asakim Dowin acecha a Setsuko y Rand para despertar sus Esferas mediante el sufrimiento extremo.',
          highlights: [
            'Setsuko sufre uno de los arcos más trágicos de SRW al perder a su escuadrón Glory Stars antes de renacer con el Balgora Glory.',
            'Rand Travis despierta el modo Magna Mode del Gunleon demostrando que la fuerza de voluntad doblega a la desesperación.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — CHIMERA, EL CONFLICTO DE LAS DIMENSIONES Y LA VERDAD DE ZEUTH',
          title: 'Edel Bernal y el Reloj de los Mundos Paralelos',
          chapters: 'Escenarios 33 al 48',
          summary: 'Tras resolver las crisis de Gundam SEED Destiny, Zeta Gundam, X, Turn A y Aquarion, ZEUTH descubre a la mente maestra detrás del caos: el Coronel Edel Bernal (líder de Chimera y piloto del Chaos Lemures), quien manipula la colisión dimensional usando la tecnología Space-Time Oscillation Bomb de Orguss para reescribir el multiverso a su antojo.',
          highlights: [
            'Ruta If (Secreta): permite salvar a personajes trágicos clave como Four, Stella, Rey y Talia y enfrentarse a la verdadera amenaza.',
            'Alianza legendaria entre Turn A Gundam, Gundam Double X, Zeta Gundam y Destiny Gundam.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — DERROTA DE THE EDEL Y LA SEPARACIÓN DE LOS MUNDOS',
          title: 'El Precio de la Victoria y el Camino hacia Z2',
          chapters: 'Escenarios 49 al 60 (Final)',
          summary: 'ZEUTH asalta la dimensión de la singularidad y derrota tanto al enigmático Asakim Dowin como a la forma suprema de The Edel. Aunque el mundo logra estabilizarse, el colapso parcial de las barreras dimensionales fractura la realidad en la Tierra de ADW y la de UCW, sentando las bases directas para 2nd SRW Z (PSP).',
          highlights: [
            'Considerado el techo técnico-artístico de SRW en PlayStation 2.',
            'Inauguró la saga de 5 entregas (Z, Z2.1, Z2.2, Z3.1, Z3.2) que dominó la siguiente década.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Setsuko Ohara', role: 'Protagonista', faction: 'Glory Stars → ZEUTH', importance: 'Protagonista Real Robot y portadora de la Esfera "Dolor de la Virgen". Su resiliencia tras perder a sus mentores frente a Asakim conmovió a toda la comunidad SRW.', relations: 'Superviviente de Glory Stars; perseguida implacablemente por Asakim Dowin.', pilotId: 'setsuko-z' },
        { name: 'Rand Travis', role: 'Protagonista', faction: 'Beater Service → ZEUTH', importance: 'Mecánico itinerante, protagonista Super Robot y portador de la Esfera "León Herido" en el Gunleon. Su optimismo rudo equilibra la tragedia del juego.', relations: 'Viaja con Mail Beater; compañero de armas de Apollo y Renton.', pilotId: 'rand-z' },
        { name: 'Asakim Dowin', role: 'Antagonista', faction: 'Independiente (Cazador de Esferas)', importance: 'Inmortal maldito piloto del Shurouga. Busca reunir las 12 Esferas para morir definitivamente, actuando como el hilo oscuro de toda la saga Z.', relations: 'Némesis personal de Setsuko Ohara y Rand Travis.', pilotId: 'asakim-z' },
        { name: 'Shinn Asuka', role: 'Aliado Clave', faction: 'ZAFT → ZEUTH', importance: 'Piloto del Impulse y Destiny Gundam. SRW Z es célebre por ofrecerle el arco de redención y madurez junto a Kamille Bidan que su anime original le negó.', relations: 'Discípulo de Kamille Bidan; rival y eventual aliado de Kira Yamato.', pilotId: 'shinn-z' },
        { name: 'Apollo & Renton Thurston', role: 'Aliado Clave', faction: 'DEAVA / Gekkostate (ZEUTH)', importance: 'Símbolos de la nueva generación de anime en SRW Z: Apollo con el Solar Aquarion (Mugen Punch) y Renton con el Nirvash typeZERO.', relations: 'Renton junto a Eureka; Apollo junto a Silvia y Sirius.', pilotId: 'apollo-z' },
        { name: 'Edel Bernal (The Edel)', role: 'Antagonista', faction: 'Chimera', importance: 'Comandante excéntrico y tirano dimensional que manipula las bombas espacio-temporales para convertirse en el dios del mundo fusionado.', relations: 'Superior de los ases de Chimera.', pilotId: null }
      ],
      factions: [
        { name: 'ZEUTH (Z-Earth Union Task Force)', type: 'Fuerza Jugable', summary: 'Gran coalición nacida tras Break the World que reúne a Setsuko, Rand, Gundam (Z/X/Turn A/SEED Destiny), Eureka Seven, Aquarion, King Gainer, Gravion, Getter G, Mazinger, Orguss y Big O.', members: ['Setsuko Ohara', 'Rand Travis', 'Shinn Asuka', 'Renton Thurston', 'Apollo', 'Gainer Sanga'], note: 'El nombre más emblemático de la segunda gran saga de SRW.' },
        { name: 'Chimera & The Edel', type: 'Antagonista Principal', summary: 'Fuerza especial corrupta que orquesta los conflictos dimensionales bajo el mando del Coronel Edel Bernal.', members: ['Edel Bernal', 'Tine Espio', 'Leiben'], note: 'Antagonistas principales del tramo final.' },
        { name: 'Asakim Dowin (Shurouga)', type: 'Amenaza Multiversal', summary: 'Entidad solitaria que caza a los portadores de las 12 Esferas a través de toda la saga Z.', members: ['Asakim Dowin'], note: 'Su tema musical "Black Stranger" es icónico.' },
        { name: 'Shadow Angels, Titans & ZAFT Extremists', type: 'Antagonista', summary: 'Facciones de Aquarion, Zeta Gundam y SEED Destiny que agravan la guerra mundial tras la fusión de las Tierras.', members: ['Toma', 'Paptimus Scirocco', 'Gilbert Durandal'], note: 'En la Ruta If se logran rescatar varios pilotos trágicos.' }
      ],
      chronology: [
        { era: 'Septiembre 2008', title: 'Estreno de SRW Z en PlayStation 2', desc: 'Inaugura la Saga Z con Tri-Battle System, Eureka Seven, Aquarion y King Gainer.' },
        { era: 'Día del Cataclismo', title: 'Incidente Break the World', desc: 'La caída de Junius Seven fusiona varias dimensiones terrestres en una sola.' },
        { era: 'Arco Medio', title: 'Fundación de ZEUTH y Ataque de Asakim', desc: 'Despertar de las Esferas de Setsuko (Balgora Glory) y Rand (Gunleon Magna).' },
        { era: 'Arco Final', title: 'Conspiración de Chimera y Ruta If', desc: 'Redención de Shinn Asuka y ofensiva contra el Coronel Edel Bernal.' },
        { era: 'Epílogo', title: 'Caída de The Edel y Fractura hacia ADW', desc: 'La estabilización parcial abre la puerta a 2nd SRW Z (Hakai-hen y Saisei-hen).' }
      ]
    }
  };

  Object.keys(EXPANDED_2).forEach(function (gid) {
    var d = EXPANDED_2[gid];
    if (d.storyActs) L.storyActs[gid] = d.storyActs;
    if (d.keyCharacters) L.keyCharacters[gid] = d.keyCharacters;
    if (d.factions) L.factions[gid] = d.factions;
    if (d.chronology) L.chronology[gid] = d.chronology;
  });
})(window);

(function (root) {
  'use strict';
  var L = root.SRW_WOD.LORE_DB;
  var EXPANDED_3 = {
    srww: {
      storyActs: [
        {
          act: 'ACTO I — LA FAMILIA ARDYGUN Y EL ACORAZADO VALSTORK',
          title: 'Una Aventura Espacial en Dos Mitades (Primera Parte)',
          chapters: 'Escenarios 01 al 28',
          summary: 'Super Robot Wars W (Nintendo DS, 2007) es reverenciado por los fans por tener uno de los guiones más cálidos, inteligentes y bien hilados de la historia. Sigue a la familia de transportistas espaciales Ardygun —encabezada por Blessfield y su hijo Kazuma (piloto del Valhawk)— a bordo de la nave Valstork. En la primera mitad, la familia forma lazos profundos con GGG (GaoGaiGar), Gundam SEED, Astray Red Frame, Full Metal Panic!, Tekkaman Blade, Golion y Detonator Orgun.',
          highlights: [
            'Estructura narrativa en dos partes separadas por un salto temporal de 6 meses tras un giro devastador.',
            'Debut glorioso de Gundam SEED Astray (Lowe Guele), Golion (Voltron), Detonator Orgun y Tekkaman Blade II.',
            'Valhawk se combina con el Valstork para formar al colosal Valguard.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA TRAGEDIA DEL SALTO TEMPORAL Y EL DESPERTAR DE DATABASE',
          title: 'El Sacrificio de Blessfield y los Buscadores del Conocimiento',
          chapters: 'Escenarios 29 al 38',
          summary: 'En el punto medio de la campaña, los misteriosos Knowledge Seekers (agentes de la red galáctica de inteligencias artificiales Database: Critic, Regulate, Inference y Applause) atacan a la familia Ardygun para reclamar la tecnología perdida del Valstork. Blessfield desaparece defendiendo a sus hijos y el mundo queda sumido en crisis durante seis meses.',
          highlights: [
            'Giro emocional considerado entre los mejores de toda la franquicia portátil.',
            'Kazuma madura de joven impetuoso a verdadero capitán y heredero del legado familiar.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL NACIMIENTO DE VALZACARD Y LA REUNIÓN DE HÉROES',
          title: 'Fusión de la Familia Ardygun, Genesic GaoGaiGar y SEED Astray',
          chapters: 'Escenarios 39 al 49',
          summary: 'Seis meses después, Kazuma, Mihiro, Shihoru, Akane y la IA Caries reúnen a todos los aliados —incluyendo Genesic GaoGaiGar, Freedom/Justice, Arbalest, Tekkaman Blade y Golion— y desbloquean la combinación definitiva: **Valzacard**, un coloso de tamaño 2L con 6 bancos de Spirit Commands y poder descomunal.',
          highlights: [
            'Valzacard es una de las unidades originales más poderosas y queridas de todo SRW.',
            'Cierre magistral de los arcos de GaoGaiGar FINAL, Gundam SEED y Tekkaman Blade II.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — EL VEREDICTO DE DATABASE (INFERENCE & APPLAUSE)',
          title: 'Demostrando el Valor de la Memoria Humana',
          chapters: 'Escenarios 50 al 55 (Final)',
          summary: 'En el núcleo estelar de Database, la familia Ardygun y sus aliados derrotan a Critic, Regulate y la entidad final Inference, demostrando que el conocimiento sin amor ni vínculos humanos carece de propósito. La familia Ardygun se reúne y emprende un nuevo viaje por las estrellas.',
          highlights: [
            'Traducido íntegramente al inglés por la comunidad; considerado el rey indiscutible de SRW en Nintendo DS.',
            'Excelente equilibrio entre humor, emoción familiar y épica Super Robot.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Kazuma Ardygun', role: 'Protagonista', faction: 'Valstork Family', importance: 'Hijo menor de la familia de transportistas y piloto del Valhawk / Valguard / Valzacard. Su maduración tras la caída de su padre articula todo el juego.', relations: 'Hijo de Blessfield; hermano de Mihiro, Shihoru y Akane; acompañado por la IA Caries.', pilotId: 'kazuma-w' },
        { name: 'Lowe Guele', role: 'Aliado Clave', faction: 'Junk Guild (Gundam SEED Astray)', importance: 'Chatarrero de suerte legendaria y piloto del Gundam Astray Red Frame. Su Gerbera Straight y amistad con Kazuma son pilares de SRW W.', relations: 'Acompañado por la IA "8"; rival amistoso de Gai Murakumo.', pilotId: 'lowe-w' },
        { name: 'Guy Shishioh', role: 'Aliado Clave', faction: 'GGG (Genesic GaoGaiGar)', importance: 'Líder de GGG que protagoniza junto a la familia Ardygun la transición de GaoGaiGar TV a GaoGaiGar FINAL en el salto de 6 meses.', relations: 'Mentor espiritual de Kazuma en la segunda mitad.', pilotId: 'guy-w' },
        { name: 'Akira Kogane (Golion)', role: 'Aliado Clave', faction: 'Altean Knights / Golion', importance: 'Líder de los cinco leones del Rey Bestia Golion (Voltron). Sus 5 pilotos con SP independientes lo convierten en un titán táctico de DS.', relations: 'Defiende a la Princesa Fala frente al Imperio Galra.', pilotId: 'akira-w' },
        { name: 'Tomoru Shindo (Orgun)', role: 'Aliado Clave', faction: 'Evoluder / Alianza W', importance: 'Piloto fusionado con la armadura alienígena Detonator Orgun. Su increíble movilidad y Grand Cross Cannon brillan en el tramo medio y final.', relations: 'Combate a los Evoluders junto a D-Boy (Tekkaman Blade).', pilotId: 'tomoru-w' },
        { name: 'Inference & Critic (Database)', role: 'Antagonista', faction: 'Knowledge Seekers / Database', importance: 'Entidades de IA interestelares que recopilan y juzgan civilizaciones como meros datos; responsables del ataque a la familia Ardygun.', relations: 'Jefes de Applause y Regulate; némesis de Blessfield y Kazuma.', pilotId: null }
      ],
      factions: [
        { name: 'Valstork Family & Coalición W', type: 'Fuerza Jugable', summary: 'Alianza estelar nacida alrededor de la nave Valstork junto a GGG, SEED/Astray, FMP!, Tekkaman Blade, Golion, Orgun, Nadesico y Mazinkaiser.', members: ['Kazuma Ardygun', 'Lowe Guele', 'Guy Shishioh', 'Akira Kogane', 'Sousuke Sagara', 'D-Boy'], note: 'El elenco con mejor química interpersonal de Nintendo DS.' },
        { name: 'Knowledge Seekers (Database)', type: 'Antagonista Principal', summary: 'Red de recopiladores de información galáctica obsesionados con absorber el legado del Valstork y archivar a la humanidad.', members: ['Inference', 'Critic', 'Regulate', 'Applause'], note: 'Antagonistas originales con gran carga filosófica.' },
        { name: 'Sol 11 Masters & Imperio Galra', type: 'Antagonista', summary: 'Fuerzas cósmicas de GaoGaiGar FINAL y Golion que amenazan el espacio profundo en la segunda mitad.', members: ['Palparepa', 'Rey Daibazaal', 'Príncipe Sincline'], note: 'Protagonizan épicas batallas de Super Robots.' },
        { name: 'ZAFT, Radaam & Evoluders', type: 'Antagonista', summary: 'Facciones de Gundam SEED, Tekkaman Blade y Detonator Orgun entrelazadas con maestría en ambas mitades de la historia.', members: ['Rau Le Creuset', 'Tekkaman Omega', 'Zoa'], note: 'Sus tramas se resuelven de forma cruzada y orgánica.' }
      ],
      chronology: [
        { era: 'Marzo 2007', title: 'Estreno de SRW W en Nintendo DS', desc: 'Debut de SEED Astray, Golion, Orgun y estructura narrativa en dos partes.' },
        { era: 'Parte I', title: 'Viajes del Valstork y Alianza con GGG / SEED', desc: 'La familia Ardygun forja alianzas por todo el sistema solar.' },
        { era: 'Salto de 6 Meses', title: 'Ataque de Database y Caída de Blessfield', desc: 'Los Knowledge Seekers fracturan a la familia y sumen al cosmos en crisis.' },
        { era: 'Parte II', title: 'Despertar del Valzacard y Genesic GaoGaiGar', desc: 'Kazuma reúne a toda la coalición con su fusión definitiva de 6 pilotos.' },
        { era: 'Clímax Final', title: 'Derrota de Inference y Reunión Familiar', desc: 'La humanidad supera el juicio de Database y los Ardygun vuelven a surcar las estrellas.' }
      ]
    },

    srwz2: {
      storyActs: [
        {
          act: 'ACTO I — DEUDAS, DIMENSION BEASTS Y EL NACIMIENTO DE ZEXIS',
          title: 'Hakai-hen: El Nuevo Mundo ADW y el Mercenario Endeudado',
          chapters: 'Hakai-hen (Escenarios 01 al 50)',
          summary: '2nd Super Robot Wars Z (PSP, dividido en Hakai-hen 2011 y Saisei-hen 2012) continúa directamente la Saga Z en la Tierra paralela ADW. Su protagonista Crowe Broust —un ex-soldado obsesionado con pagar una deuda millonaria que pilota el Brasta con el sistema de deuda CDS— se convierte en el hilo conductor entre el debut apoteósico de Gurren Lagann, Code Geass, Gundam 00, Macross Frontier y Armored Trooper VOTOMS.',
          highlights: [
            'Debut monumental de Tengen Toppa Gurren Lagann, Code Geass (Lelouch/Kallen/Suzaku), Gundam 00 y Macross Frontier.',
            'Crowe Broust porta la Esfera "Cabra Mentirosa" (Swaying Scales) y aporta un humor inolvidable al drama global.',
            'Aparición de los Dimension Beasts (Damons) y el Rey de la Destrucción Gaiou.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — GUERRA POR AREA 11, CELESTIAL BEING Y LA BRIGADA DAI-GURREN',
          title: 'Convergencia de Rebeliones y el Muro de Gaiou',
          chapters: 'Final de Hakai-hen → Inicio de Saisei-hen',
          summary: 'Lelouch (Zero) coordina a los Caballeros Negros, Celestial Being realiza intervenciones armadas con Exia/00 Gundam, Simon despierta el poder Espiral tras la caída de Kamina y Alto Saotome defiende la flota Macross Frontier de los Vajra. Reunidos bajo el nombre **ZEXIS**, los héroes enfrentan a Gaiou (Emperador de la Ruina) en el cierre de Hakai-hen antes de que el mundo vuelva a sacudirse en Saisei-hen.',
          highlights: [
            'El regreso de los veteranos de ZEUTH (Setsuko, Rand, Shinn, Renton) une ambos mundos en Saisei-hen.',
            'Lelouch introduce el comando táctico Zero Command que revoluciona la estrategia de escuadrón.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — SAISEI-HEN: REBELIÓN DE ZERO, ANTI-SPIRAL Y LOS INNOVATORS',
          title: 'La Evolución del Brasta (Li-Brasta) y el Precio de la Libertad',
          chapters: 'Saisei-hen (Escenarios 01 al 45)',
          summary: 'En Saisei-hen, la escala alcanza niveles míticos: Crowe recibe el Li-Brasta, Simon asciende hasta Tengen Toppa Gurren Lagann, Setsuna desbloquea el 00 Raiser, y ZEXIS debe decidir entre la ruta del Zero Requiem de Lelouch o la ruta secreta donde rescatan a Zero antes de que el verdadero titiritero —Aim Liard y el Emperador Uther Insalaum / El Imperio Insalaum— ejecute su plan dimensional.',
          highlights: [
            'Dos rutas míticas en Saisei-hen: Ruta Zero Requiem vs Ruta Alianza Total con Lelouch.',
            'Combates espectaculares contra Ribbons Almark (Reborns Gundam), los Vajra y los generales de Insalaum.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CAÍDA DE INSALAUM, GAIOU Y EL CAMINO A Z3',
          title: 'Renacimiento del Mundo y la Sombra de Kronos',
          chapters: 'Saisei-hen (Escenarios 46 al 60 Final)',
          summary: 'ZEXIS vence finalmente a Uther Insalaum, al renacido Gaiou y a las manipulaciones de Asakim Dowin, salvando la Tierra de ADW del colapso dimensional. Sin embargo, las 12 Esferas siguen incompletas y la gran convergencia final aguarda en 3rd SRW Z (PS3/Vita).',
          highlights: [
            'Considerado el pináculo absoluto de la saga SRW en consolas portátiles Sony (PSP).',
            'Más de 110 escenarios combinados entre Hakai-hen y Saisei-hen.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Crowe Broust', role: 'Protagonista', faction: 'Axion Foundation → ZEXIS', importance: 'Piloto del Brasta / Li-Brasta y portador de la Esfera de la Cabra Mentirosa. Su obsesión cómica por saldar su deuda de 1 millón de G oculta un corazón de oro y una puntería letal.', relations: 'Asistido por la IA Ester/Marilyn y la mecánico Traia Scott; acosado por Aim Liard.', pilotId: 'crowe-z2' },
        { name: 'Simon el Excavador', role: 'Aliado Clave', faction: 'Brigada Dai-Gurren / ZEXIS', importance: 'Piloto de Gurren Lagann. Su evolución emocional y la Energía Espiral lo convierten en el Super Robot con mayor escala destructiva de PSP.', relations: 'Heredero espiritual de Kamina; aliado inseparable de Viral y Yoko.', pilotId: 'simon-z2' },
        { name: 'Lelouch Lamperouge (Zero)', role: 'Aliado Clave', faction: 'Orden de los Caballeros Negros / ZEXIS', importance: 'Genio estratega piloto del Shinkiro. Su habilidad Tactical Command potencia pasiva y activamente a toda la flota ZEXIS.', relations: 'Comandante de Kallen Kozuki; amigo y rival trágico de Suzaku Kururugi.', pilotId: 'lelouch-z2' },
        { name: 'Setsuna F. Seiei', role: 'Aliado Clave', faction: 'Celestial Being / ZEXIS', importance: 'Piloto del Gundam Exia y 00 Raiser. Su sistema Trans-Am y estado Innovator lo colocan en la cima absoluta de evasión y daño.', relations: 'Compañero de Lockon, Allelujah y Tieria Erde.', pilotId: 'setsuna-z2' },
        { name: 'Chirico Cuvie', role: 'Aliado Clave', faction: 'Independiente (VOTOMS) / ZEXIS', importance: 'Superviviente genético ("Overman / Untouchable") piloto del humilde Scopedog. Al bajar de HP activa su habilidad Abnormal Survivor volviéndose prácticamente invencible.', relations: 'Lucha por Fyana; respetado por todos los ases militares de ZEXIS.', pilotId: 'chirico-z2' },
        { name: 'Gaiou & Imperio Insalaum', role: 'Antagonista', faction: 'Imperio Insalaum / Dimension Beasts', importance: 'Gaiou, el Rey de la Destrucción sediento de combates dignos, y el Imperio Insalaum que busca invadir la Tierra para escapar de su dimensión agonizante.', relations: 'Comandan a Aim Liard y a los ejércitos de Dimension Beasts.', pilotId: null }
      ],
      factions: [
        { name: 'ZEXIS (Fuerza Especial Interdimensional)', type: 'Fuerza Jugable', summary: 'Super-coalición de PSP que reúne a Crowe, Gurren Lagann, Code Geass, Gundam 00, Macross Frontier, VOTOMS, Shin Mazinger, Getter Armageddon, Wing, X, Turn A y veteranos de ZEUTH.', members: ['Crowe Broust', 'Simon', 'Lelouch Lamperouge', 'Setsuna F. Seiei', 'Alto Saotome', 'Chirico Cuvie'], note: 'Uno de los repartos más populares de toda la historia moderna de SRW.' },
        { name: 'Imperio Sagrado de Insalaum & Gaiou', type: 'Antagonista Principal', summary: 'Imperio proveniente de una dimensión al borde del colapso, aliado con la fuerza primordial del Rey de la Destrucción Gaiou.', members: ['Gaiou', 'Uther Insalaum', 'Aim Liard', 'Marguerite'], note: 'Eje antagonista de Hakai-hen y Saisei-hen.' },
        { name: 'Sacro Imperio de Britannia & A-LAWS', type: 'Antagonista', summary: 'Superpotencias opresoras de Code Geass y Gundam 00 que chocan contra los Caballeros Negros y Celestial Being.', members: ['Charles zi Britannia', 'Suzaku Kururugi', 'Ribbons Almark'], note: 'Suzaku pasa a ser reclutable como pilar de Saisei-hen.' },
        { name: 'Hombres Bestia / Anti-Spiral & Vajra', type: 'Amenaza Cósmica', summary: 'Ejércitos de Gurren Lagann y la especie espacial Vajra de Macross Frontier.', members: ['Lordgenome', 'Vajra Queen', 'Grace O’Connor'], note: 'Resueltos mediante la sinergia entre canciones de Macross F y Energía Espiral.' }
      ],
      chronology: [
        { era: 'Abril 2011', title: 'Estreno de 2nd SRW Z: Hakai-hen (PSP)', desc: 'Debut explosivo de Gurren Lagann, Code Geass, Gundam 00 y Macross Frontier.' },
        { era: 'Arco Hakai-hen', title: 'Formación de ZEXIS y Primera Caída de Gaiou', desc: 'Crowe Broust reúne a las fuerzas rebeldes frente a los Dimension Beasts.' },
        { era: 'Abril 2012', title: 'Estreno de 2nd SRW Z: Saisei-hen (PSP)', desc: 'Segunda parte masiva con regreso de ZEUTH y cierre de Code Geass R2 / Gundam 00 S2.' },
        { era: 'Arco Saisei-hen', title: 'Rebelión de Zero, 00 Raiser y Li-Brasta', desc: 'Bifurcación clave entre la Ruta Zero Requiem y la Ruta Secreta de rescate.' },
        { era: 'Clímax Final', title: 'Victoria sobre Insalaum y Gaiou', desc: 'ZEXIS salva la Tierra de ADW y prepara el clímax de la saga en 3rd SRW Z.' }
      ]
    },

    srwux: {
      storyActs: [
        {
          act: 'ACTO I — LA MALDICIÓN DE LOS FESTUM Y EL DESPERTAR DE ORPHES',
          title: 'El Primer SRW en Nintendo 3DS con Voces Completas',
          chapters: 'Escenarios 01 al 15',
          summary: 'Super Robot Wars UX (Nintendo 3DS, 2013) rompió todos los moldes al debutar en 3DS con voces completas, la música más épica de la portátil y un reparto arriesgado y brillante: Fafner in the Azure, Demonbane, Linebarrels of Iron, Mazinkaiser SKL, Gundam 00 Movie (00 Qan[T]), Heroman, SD Gundam Sangokuden y la legendaria Virtual-On Fei-Yen HD (Hatsune Miku). El mercenario Richard Krueger y su pupilo Agnes Berge (Orphes) lideran la defensa junto a Kazuki Makabe (Mark Sein) y Kurou Daijuuji (Demonbane).',
          highlights: [
            'Guion reverenciado por la comunidad como uno de los mejores crossovers jamás escritos en SRW (cada franquicia se apoya emocionalmente en las demás).',
            'Introducción del sistema Tactical Command (bonos pasivos de ejército) y Skill Parts equipables libremente.',
            'Debut de Mazinkaiser SKL, Demonbane, Fafner, Heroman y SD Gundam en un SRW principal.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA GUERRA CONTRA LOS FESTUM, ELS Y MASTER THERION',
          title: 'Sacrificio en la Isla Tatsumiya y la Caída de Richard',
          chapters: 'Escenarios 16 al 32',
          summary: 'A medida que los Festum asimilan ciudades enteras y los extraterrestres ELS (Gundam 00 Movie) descienden desde Júpiter, el grupo oculto de los "Espectadores" y el enigmático Kali-Yuga revelan el verdadero ciclo de extinción cósmica. Tras el trágico sacrificio de su mentor Richard Krueger, Agnes Berge toma el mando del Orphes junto a Saya y lidera la coalición UX ("Unknown X").',
          highlights: [
            'Rescate emocional de múltiples personajes de Fafner (como Shouko y Kouyou) que murieron en el anime original.',
            'Kurou Daijuuji y Al Azif desatan el poder lovecraftiano del Demonbane frente a Master Therion.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL CICLO DE KALI-YUGA Y LA VOLUNTAD DE EXISTIR',
          title: 'Unión de Hombres, Máquinas, Dioses y Voces',
          chapters: 'Escenarios 33 al 46',
          summary: 'La coalición UX descubre que el antagonista final —Kali-Yuga y su heraldo Novel— representa el ciclo de reinicio eterno que borra universos agotados. En un giro inolvidable, las canciones de Fei-Yen HD, el diálogo cuántico del 00 Qan[T] de Setsuna, la magia del Necronomicon de Demonbane y el valor de los pilotos de Fafner y Linebarrel se entrelazan para romper el destino predeterminado.',
          highlights: [
            'El 00 Qan[T] y el Mark Sein forman la dupla más devastadora de la segunda mitad.',
            'Mazinkaiser SKL aporta destrucción pura sin concesiones con el dúo Kaidou & Magami.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — RUPTURA DEL FIN DEL MUNDO',
          title: 'Derrota de Kali-Yuga y el Futuro Escrito por la Humanidad',
          chapters: 'Escenarios 47 al 52 (Final)',
          summary: 'Agnes y Saya desatan la evolución final del Orphes junto a toda la fuerza UX para destruir a Kali-Yuga, negándose a aceptar el borrado cósmico. Cada universo del crossover alcanza un cierre luminoso que convirtió a SRW UX en una obra de culto instantánea.',
          highlights: [
            'Primer SRW en ofrecer DLC de escenarios de pago y modo Campaign.',
            'Considerado el estándar de oro de escritura narrativa entre los títulos independientes de SRW.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Agnes Berge (Ani)', role: 'Protagonista', faction: 'Unknown X (UX)', importance: 'Joven mercenario y piloto del Orphes junto a su compañera Saya. Tras la pérdida de su mentor Richard, encarna el tema central del juego: legar la voluntad de vivir.', relations: 'Pupilo de Richard Krueger; compañero inseparable de Saya Krueger.', pilotId: 'agnes-ux' },
        { name: 'Kazuki Makabe', role: 'Aliado Clave', faction: 'Alvis (Isla Tatsumiya) / UX', importance: 'Piloto del Fafner Mark Sein. Su capacidad de neutralizar la asimilación Festum y su desarrollo dramático junto a Soushi son el corazón emocional de UX.', relations: 'Vínculo telepático con Soushi Minashiro; aliado de Setsuna y Kouichi.', pilotId: 'kazuki-ux' },
        { name: 'Kurou Daijuuji & Al Azif', role: 'Aliado Clave', faction: 'Fundación Hadou / UX', importance: 'Detective ocultista y el grimorio viviente Necronomicon a los mandos del Deus Machina Demonbane. Aportan potencia mágica descomunal.', relations: 'Enfrentados a Master Therion y la Logia Negra.', pilotId: 'kurou-ux' },
        { name: 'Ken Kaidou & Ryo Magami', role: 'Aliado Clave', faction: 'Death Caprice Squad (SKL)', importance: 'Pilotos brutales del Mazinkaiser SKL. Su agresividad sin límites y el ataque Inferno Blaster destrozan cualquier jefe en segundos.', relations: 'Dúo inseparable respaldado por Yuki Tsubasa.', pilotId: 'kaidou-ux' },
        { name: 'Setsuna F. Seiei (00 Qan[T])', role: 'Aliado Clave', faction: 'Celestial Being / UX', importance: 'Innovator puro al mando del 00 Qan[T]. Su diálogo cuántico sirve de puente para resolver las crisis de ELS y Festum.', relations: 'Acompañado por Lockon, Allelujah, Tieria y Graham Aker.', pilotId: 'setsuna-ux' },
        { name: 'Kali-Yuga & Novel', role: 'Antagonista', faction: 'Entidad del Ciclo Cósmico', importance: 'Fuerza suprema encargada de cerrar y reiniciar el ciclo del universo cuando detecta estancamiento; jefe final absoluto de SRW UX.', relations: 'Manipulan el destino de los universos en crisis.', pilotId: null }
      ],
      factions: [
        { name: 'Fuerza Unknown X (UX)', type: 'Fuerza Jugable', summary: 'Coalición ecléctica pero brillantemente unida: Orphes, Fafner, Demonbane, Linebarrel, Mazinkaiser SKL, Gundam 00 Movie, SEED Destiny, Macross F, Heroman, Fei-Yen HD, Dunbine y SD Gundam.', members: ['Agnes Berge', 'Kazuki Makabe', 'Kurou Daijuuji', 'Kouichi Hayase', 'Ken Kaidou', 'Setsuna F. Seiei'], note: 'El crossover mejor entrelazado de Nintendo 3DS.' },
        { name: 'Kali-Yuga & Los Observadores', type: 'Antagonista Principal', summary: 'Fuerza cósmica que intenta forzar el cierre del ciclo universal en SRW UX.', members: ['Kali-Yuga', 'Novel', 'Jin Spencer'], note: 'Enlaza los temas de vida, muerte y memoria de todas las series.' },
        { name: 'Festum & ELS', type: 'Amenaza Alienígena', summary: 'Entidades asimiladoras de Fafner y organismos metálicos de Gundam 00 Movie que obligan a buscar el entendimiento mutuo.', members: ['Festum Master Type', 'ELS'], note: 'Sus mecánicas de asimilación exigen barreras y alta evasión.' },
        { name: 'Logia Negra, Kato Organization & Skrugg', type: 'Antagonista', summary: 'Villanos de Demonbane, Linebarrels of Iron y Heroman que dominan la primera y segunda mitad del juego.', members: ['Master Therion', 'Hisataka Kato', 'Kogorr'], note: 'Múltiples antagonistas se vuelven secretos reclutables.' }
      ],
      chronology: [
        { era: 'Marzo 2013', title: 'Lanzamiento de SRW UX en Nintendo 3DS', desc: 'Primer SRW en 3DS con voces completas, Tactical Command y Skill Parts.' },
        { era: 'Arco I', title: 'Ofensiva Festum y Caída de Richard Krueger', desc: 'Agnes y Saya asumen el legado del Orphes en la fuerza UX.' },
        { era: 'Arco II', title: 'Guerra de la Logia Negra, Kato y los Skrugg', desc: 'Demonbane, Linebarrel, Heroman y Mazinkaiser SKL consolidan el frente.' },
        { era: 'Arco III', title: 'Llegada de los ELS y Despertar del 00 Qan[T]', desc: 'Diálogo cuántico y rescate milagroso de la Isla Tatsumiya.' },
        { era: 'Clímax Final', title: 'Derrota de Kali-Yuga', desc: 'La humanidad rechaza el reinicio cósmico y afirma su derecho al mañana.' }
      ]
    },

    srwv: {
      storyActs: [
        {
          act: 'ACTO I — EL VIAJE DEL YAMATO HACIA ISCANDAR',
          title: 'Inicio de la Trilogía HD Internacional (25º Aniversario)',
          chapters: 'Escenarios 01 al 15',
          summary: 'Super Robot Wars V (PS4/Vita/Switch/PC, 2017) celebra el 25º aniversario inaugurando la trilogía independiente HD con localización oficial en inglés y el ágil sistema ExC / TacP. En un universo de tres Tierras paralelas (Nueva Era, Era Espacial UC y Era de los Tres Mundos), la Tierra del Yamato agoniza bajo la radiación de Gamilas. El protagonista Soji Murakumo o Chitose Kisaragi (piloto del VangRay, acompañado por la operadora Nine) se embarca en el acorazado espacial Yamato del Capitán Okita rumbo a Iscandar para recuperar el Cosmo Reverse System.',
          highlights: [
            'Debut inolvidable de Space Battleship Yamato 2199 (primera nave espacial protagonista de un SRW), Cross Ange y Might Gaine.',
            'Estreno del sistema ExC (Multi Action / Smash Hit / Direct Attack) que agiliza radicalmente el ritmo táctico.',
            'Incorporación directa de Mazinger ZERO y Full Metal Panic! (Laevatein).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — TRES MUNDOS, CROSS ANGE Y EL DESPERTAR DE MAZINGER ZERO',
          title: 'Fronteras Dimensionales y la Amenaza de los Siete Sellos',
          chapters: 'Escenarios 16 al 32',
          summary: 'Durante la travesía, el Yamato salta entre las tres Tierras paralelas reclutando a Ange (Villkiss), Banagher Links (Unicorn Gundam), Sousuke Sagara (ARX-8 Laevatein), Maito Senpuji (Great Might Gaine) y Shinji Ikari (EVA-01). En uno de los momentos más impactantes de la era HD, Koji Kabuto se ve obligado a despertar las Siete Cajas Negras del apocalíptico **Mazinger ZERO** para frenar a los invasores de Gamilas y al tirano Embryo.',
          highlights: [
            'Evolución del VangRay a su forma elegida: **VangNex** (alta velocidad) o **GranVang** (artillería pesada).',
            'El Wave Motion Gun del Yamato se convierte en el arma de limpieza más satisfactoria del juego.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL IMPERIO GAMILAS, EMBRYO Y LA VERDAD DE GUARDIAN',
          title: 'Iscandar, la Conspiración de Nebanlinna y el Juicio del Futuro',
          chapters: 'Escenarios 33 al 45',
          summary: 'Al alcanzar Gamilas e Iscandar, la tripulación derrota a Dessler, destruye los planes de dominación dimensional de Embryo (Cross Ange) y descubre el origen real de Nine y el VangRay: pertenecen a un sistema de preservación galáctica creado por los Guardianes del futuro lejano (Nebanlinna), quienes consideran a la humanidad demasiado destructiva para sobrevivir.',
          highlights: [
            'Ruta Normal vs Ruta Secreta (If Route): acumular 25+ puntos secretos y 35+ SR Points desbloquea el verdadero enfrentamiento contra Mazinger ZERO y el núcleo de Nebanlinna.',
            'Resolución triunfal del arco de Unicorn Gundam, 00 Movie y Rebuild of Evangelion.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — REGRESO A LA TIERRA Y EL AMANECER DE ISCANDAR',
          title: 'Caída de Nebanlinna y Purificación del Planeta',
          chapters: 'Escenarios 46 al 52 (Final)',
          summary: 'De vuelta en el sistema solar, el Yamato y toda la flota V derrotan a Nebanlinna (y a la sombra de Mazinger ZERO en la Ruta Secreta), activando el Cosmo Reverse System para devolver el azul a los océanos de la Tierra y reunir las esperanzas de las tres dimensiones.',
          highlights: [
            'Puerta de entrada ideal recomendada por la comunidad para nuevos jugadores de SRW.',
            'Sentó la base técnica y de calidad de vida para SRW X, T, 30 e Y.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Soji Murakumo & Chitose Kisaragi', role: 'Protagonista', faction: 'Proyecto V / Tripulación Yamato', importance: 'Protagonistas seleccionables de SRW V a los mandos del VangRay → VangNex / GranVang. Acompañados por la IA Nine, demuestran a los Guardianes que el futuro humano merece ser salvado.', relations: 'Forman un vínculo entrañable con la operadora artificial Nine; el otro protagonista actúa como aliado/rival según la elección.', pilotId: 'soji-v' },
        { name: 'Capitán Juzo Okita', role: 'Aliado Clave', faction: 'Acorazado Espacial Yamato', importance: 'Legendario comandante del Yamato. Su estoicismo y el poder del Wave Motion Gun guían emocional y tácticamente toda la campaña.', relations: 'Comandante de Susumu Kodai y Yuki Mori; respetado por Bright Noa y Tessa.', pilotId: 'okita-v' },
        { name: 'Ange (Angelise Ikaruga Misurugi)', role: 'Aliado Clave', faction: 'Arzenal → Flota Yamato', importance: 'Princesa caída convertida en guerrera indomable piloto del Villkiss. Su capacidad de evasión, Dischord Phaser y resurrección táctica la colocan en Tier S.', relations: 'Enfrentada a muerte contra Embryo; aliada inesperada de Kira y Sousuke.', pilotId: 'ange-v' },
        { name: 'Koji Kabuto (Mazinger ZERO)', role: 'Aliado Clave', faction: 'Instituto Fotónico / Flota V', importance: 'Portador del poder absoluto de Mazinger ZERO. Controlar la fuerza destructiva de las Siete Cajas Negras es clave tanto en la trama como contra los jefes finales.', relations: 'Acompañado por Tetsuya Tsurugi en Mazin Emperor G.', pilotId: 'koji-v' },
        { name: 'Banagher Links & Sousuke Sagara', role: 'Aliado Clave', faction: 'Nahel Argama / Mithril', importance: 'Pilotos del Full Armor Unicorn Gundam y ARX-8 Laevatein, pilares ofensivos de la rama Real Robot de SRW V.', relations: 'Banagher junto a Mineva Lao Zabi; Sousuke junto a Kaname Chidori.', pilotId: 'banagher-v' },
        { name: 'Nebanlinna & Embryo', role: 'Antagonista', faction: 'Guardianes del Futuro / Nuevo Mundo', importance: 'Embryo encarna la arrogancia tiránica de Cross Ange, mientras Nebanlinna representa el juicio frío de los Guardianes que buscan borrar la línea temporal.', relations: 'Controlan el sistema Guardian del cual escapó Nine.', pilotId: null }
      ],
      factions: [
        { name: 'Flota del Yamato (Alianza V)', type: 'Fuerza Jugable', summary: 'Coalición interdimensional construida alrededor del Space Battleship Yamato junto a Unicorn, 00 Movie, SEED Destiny, Crossbone, EVA, Cross Ange, FMP!, Might Gaine, Mazinger ZERO y Shin Getter.', members: ['Soji Murakumo', 'Chitose Kisaragi', 'Juzo Okita', 'Ange', 'Koji Kabuto', 'Banagher Links'], note: 'El acorazado Yamato es literalmente el eje narrativo del juego.' },
        { name: 'Guardianes del Futuro (Nebanlinna)', type: 'Antagonista Principal', summary: 'Administradores temporales venidos del futuro lejano que vigilan el experimento VangRay y sentencian a la Tierra.', members: ['Nebanlinna', 'Guardia', 'Nine (Ex-sistema)'], note: 'Antagonistas originales de SRW V.' },
        { name: 'Imperio Gamilas & Nuevo Mundo de Embryo', type: 'Antagonista', summary: 'Imperio espacial responsable de irradiar la Tierra del Yamato y el tirano dimensional Embryo.', members: ['Abelt Dessler', 'Embryo', 'Salia'], note: 'Protagonizan los arcos más intensos del viaje a Iscandar.' },
        { name: 'Neo Zeon (Sleeves), Amalgam & NERV/SEELE', type: 'Antagonista', summary: 'Facciones de Unicorn Gundam, Full Metal Panic! y Rebuild of Evangelion.', members: ['Full Frontal', 'Leonard Testarossa', 'Ángeles'], note: 'Full Frontal y varios rivales tienen eventos secretos.' }
      ],
      chronology: [
        { era: 'Febrero 2017', title: 'Estreno de SRW V (PS4 / PS Vita)', desc: 'Inicio de la trilogía HD VXT y primer SRW principal con Yamato 2199 y lanzamiento oficial en inglés.' },
        { era: 'Partida (365 días)', title: 'Despegue del Yamato y Activación del VangRay', desc: 'Soji/Chitose y Nine se unen a la misión de rescate hacia Iscandar.' },
        { era: 'Arco Medio', title: 'Despertar de Mazinger ZERO y Evolución VangNex / GranVang', desc: 'El equipo supera la crisis de Embryo y las tres Tierras paralelas.' },
        { era: 'Iscandar', title: 'Obtención del Cosmo Reverse System y Caída de Dessler', desc: 'Se revela el propósito original de Nine y los Guardianes.' },
        { era: 'Clímax Final', title: 'Derrota de Nebanlinna y Salvación de la Tierra', desc: 'El Yamato completa su viaje y restaura el planeta azul.' }
      ]
    },

    srwx: {
      storyActs: [
        {
          act: 'ACTO I — EL MUNDO MÁGICO DE AL-WARTH Y LA MAGIA DOGMA',
          title: 'Fantasía Isekai y el Guardián Xelguard',
          chapters: 'Escenarios 01 al 15',
          summary: 'Super Robot Wars X (PS4/Vita/Switch/PC, 2018) apuesta por una ambientación única en la franquicia: casi toda la campaña transcurre en el mundo fantástico de **Al-Warth**, gobernado por la magia y custodiado por el mago Ende. El aprendiz de mago Iori Iolite o Amari Aquamarine (a bordo del meca mágico Xelguard junto a la mascota parlante Spero) se encuentra con Wataru Ikusabe (Mashin Hero Wataru), Bellri Zenam (Gundam Reconguista in G), Aoba Watase (Buddy Complex), el Capitán Nemo (Nautilus) y el veterano Masaki Andoh (Cybuster).',
          highlights: [
            'Debut fantástico de Mashin Hero Wataru, Gundam: Reconguista in G, Nadia: The Secret of Blue Water y Buddy Complex.',
            'Sistema exclusivo de **Magia Dogma** del Xelguard: hechizos tácticos gratuitos sin gastar SP de otros pilotos.',
            'Retorno estelar de Masaki Andoh y el Cybuster como invitado especial desde el primer tramo.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LA MONTAÑA SOUKAIZAN, DOAKDAR Y LOS NEO-ATLANTES',
          title: 'Magia, Ciencia y la Alianza del Nautilus',
          chapters: 'Escenarios 16 al 32',
          summary: 'Mientras los héroes escalan simbólicamente las capas de Al-Warth enfrentando al demonio Doakdar (Wataru), al malvado Gargoyle (Nadia) y a las fuerzas de Capital Army y Zogilia, descubren que Al-Warth fue creado artificialmente como un "mundo jardín" donde convergen guerreros invocados de distintas realidades. El regreso de Lelouch (Code Geass), Simon (Gurren Lagann), Koji (Mazinkaiser) y Tetsuya (Mazin Emperor G) eleva la epopeya.',
          highlights: [
            'Duelos memorables entre Mazinkaiser, Mazin Emperor G y la sombra del Dark General / Mazinger ZERO.',
            'Nautilus del Capitán Nemo actúa como nave insignia cargada de nostalgia clásica de Gainax.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL SECRETO DE ENDE Y EL DOGMA DEL OLVIDO',
          title: 'Traición en la Orden de la Magia y Despertar de Ryujinmaru',
          chapters: 'Escenarios 33 al 45',
          summary: 'Iori/Amari y Wataru descubren que el verdadero creador detrás del sufrimiento de Al-Warth es el dios-mago **Ende**, quien absorbe el conocimiento, el miedo y los conflictos de los mundos invocados para alimentar su propia eternidad. Con Wataru desbloqueando al dorado Ryuo-Maru / Ryujinmaru definitivo y el Xelguard dominando el Dogma supremo, la fuerza X-Cross lanza su rebelión final.',
          highlights: [
            'Ruta Normal vs Ruta Secreta (If Route): cumplir los requisitos de X-Cross permite desafiar a la forma verdadera de Ende y a Mazinger ZERO.',
            'Bellri Zenam (G-Self Perfect Pack) y Aoba/Dio (Coupling System) alcanzan su máximo poder en el tramo final.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CAÍDA DE ENDE Y REGRESO A LOS MUNDOS DE ORIGEN',
          title: 'La Libertad de Al-Warth',
          chapters: 'Escenarios 46 al 52 (Final)',
          summary: 'En el corazón mágico de Al-Warth, X-Cross derrota a Ende demostrando que el valor de Wataru, la magia de Iori/Amari y los lazos forjados entre mundos son más fuertes que cualquier dogma impuesto. Cada héroe regresa a su dimensión llevando consigo la luz de Al-Warth.',
          highlights: [
            'La entrega más luminosa, mágica y nostálgica de la trilogía HD VXT.',
            'Su mecánica Dogma hace del protagonista uno de los mejores soportes tácticos de la era moderna.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Iori Iolite & Amari Aquamarine', role: 'Protagonista', faction: 'Orden de la Magia → X-Cross', importance: 'Aprendices de la Orden mágica que pilotan el Xelguard junto a Spero. Dominan los comandos Dogma para curar, potenciar y aniquilar enemigos con magia.', relations: 'Acompañados por el perico mágico Spero; descubren la traición de su maestro Ende.', pilotId: 'iori-x' },
        { name: 'Wataru Ikusabe', role: 'Protagonista', faction: 'Monte Soukaizan / X-Cross', importance: 'El niño salvador de Mashin Hero Wataru y piloto de Ryujinmaru. Su inocencia, coraje y el arco de Soukaizan actúan como la columna vertebral emocional de SRW X.', relations: 'Compañero de Shibaraku, Himiko y Toraoh.', pilotId: 'wataru-x' },
        { name: 'Bellri Zenam', role: 'Aliado Clave', faction: 'Megafauna (G-Reco) / X-Cross', importance: 'Piloto del G-Self. Al recibir el Perfect Pack se convierte en una de las unidades con mayor versatilidad de ataque MAP y defensa Photon Torpedo de SRW X.', relations: 'Acompañado por Aida Surugan y Raraiya.', pilotId: 'bellri-x' },
        { name: 'Capitán Nemo', role: 'Aliado Clave', faction: 'Nautilus / X-Cross', importance: 'Enigmático capitán del submarino/acorazado Nautilus (Nadia). Aporta solemnidad y liderazgo táctico a la flota X-Cross.', relations: 'Padre de Nadia; enemigo acérrimo de Gargoyle y Neo-Atlantis.', pilotId: 'nemo-x' },
        { name: 'Masaki Andoh (Cybuster)', role: 'Aliado Clave', faction: 'La Gias → Invitado en Al-Warth', importance: 'Se pierde una vez más y acaba en Al-Warth desde el principio del juego, regalando a los jugadores el clásico Cyflash MAP desde el acto inicial.', relations: 'Acompañado por Kuro y Shiro; se siente como en casa en el mundo mágico.', pilotId: 'masaki-x' },
        { name: 'Ende (El Mago Supremo)', role: 'Antagonista', faction: 'Creador de Al-Warth', importance: 'Entidad mágica suprema que controla el destino y los dogmas de Al-Warth, absorbiendo conflictos de otros universos para sostener su dominio.', relations: 'Antiguo maestro/creador de la Orden de Iori y Amari.', pilotId: null }
      ],
      factions: [
        { name: 'Fuerza X-Cross (Al-Warth)', type: 'Fuerza Jugable', summary: 'Alianza mágico-tecnológica liderada por Xelguard, Ryujinmaru, G-Self, Nautilus, Cybuster, Buddy Complex, Dunbine, Gurren Lagann, Code Geass, Hi-Nu, Wing Zero EW, Mazinkaiser y Mazin Emperor G.', members: ['Iori Iolite', 'Wataru Ikusabe', 'Bellri Zenam', 'Aoba Watase', 'Capitán Nemo', 'Masaki Andoh'], note: 'Único SRW moderno con ambientación predominantemente fantástica.' },
        { name: 'Corte de Ende (Dogma Oscuro)', type: 'Antagonista Principal', summary: 'Fuerza mágica gobernada por el Mago Supremo Ende y sus marionetas para controlar Al-Warth.', members: ['Ende', 'Selsia', 'Golem Magic Corps'], note: 'Antagonistas originales de SRW X.' },
        { name: 'Imperio Doakdar & Neo-Atlantis', type: 'Antagonista', summary: 'Villanos clásicos de Mashin Hero Wataru y la sociedad secreta de Gargoyle de Nadia.', members: ['Doakdar', 'Gargoyle', 'Emperador Neo'], note: 'Aportan el sabor clásico de aventura de los 80/90.' },
        { name: 'Zogilia, Capital Army & Anti-Spiral', type: 'Antagonista', summary: 'Facciones rivales de Buddy Complex, G-Reco y Gurren Lagann arrastradas hacia Al-Warth.', members: ['Bizon Gerafil', 'Mask (Luin Lee)', 'Anti-Spiral'], note: 'Sus conflictos se entrelazan con el misterio de los portales.' }
      ],
      chronology: [
        { era: 'Marzo 2018', title: 'Estreno de SRW X (PS4 / PS Vita)', desc: 'Segunda entrega de la trilogía HD con temática fantástica isekai.' },
        { era: 'Arco I', title: 'Invocación en Al-Warth y Unión con Wataru y Cybuster', desc: 'Iori/Amari despliegan el Xelguard junto a Ryujinmaru y el Nautilus.' },
        { era: 'Arco II', title: 'Ascenso por Al-Warth y Caída de Neo-Atlantis / Doakdar', desc: 'La alianza X-Cross reúne a los héroes de G-Reco, Buddy Complex y Mazinger.' },
        { era: 'Arco III', title: 'Revelación del Secreto de Ende', desc: 'X-Cross descubre la verdadera naturaleza artificial del mundo mágico.' },
        { era: 'Clímax Final', title: 'Derrota de Ende y Retorno a Casa', desc: 'Liberación de Al-Warth y despedida de los héroes hacia sus mundos.' }
      ]
    },

    srwt: {
      storyActs: [
        {
          act: 'ACTO I — ASALARIADOS EN EL ESPACIO: VTX UNION Y EL PROYECTO TYRANADO',
          title: 'El Cierre de la Trilogía VXT y el Debut de Cowboy Bebop y Rayearth',
          chapters: 'Escenarios 01 al 15',
          summary: 'Super Robot Wars T (PS4/Switch, 2019) cierra la trilogía HD internacional con una premisa ingeniosa y adulta: en una Tierra en declive económico y militar, los protagonistas Saizo Tokito o Sagiri Sakurai son empleados asalariados de la división de pruebas de la corporación **VTX Union**, encargados de validar el prototipo Tyranado junto a la astuta ejecutiva Rami Amasaki. A su alrededor debutan iconos legendarios: **Cowboy Bebop**, **Magic Knight Rayearth**, **Arcadia of My Youth (Capitán Harlock)**, **Expelled from Paradise** y **Gun x Sword**.',
          highlights: [
            'Debut soñado de Spike Spiegel (Swordfish II), Hikaru Shidou (Rayearth), Capitán Harlock (Arcadia), Angela Balzac y Van (Dann of Thursday).',
            'Retorno triunfal de G Gundam (Domon Kasshu), GaoGaiGar, Gunbuster, VOTOMS y Mazinger Z: Infinity.',
            'Mecánica de Supporter Commands (órdenes activas de personajes no combatientes como Rami, Jet o Mokona).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — PIRATAS ESPACIALES, CEFIRO Y LA AMENAZA DE UND',
          title: 'La Flota T3 y el Despertar de los Espíritus de Combate',
          chapters: 'Escenarios 16 al 32',
          summary: 'Mientras los protagonistas intentan cumplir las métricas corporativas de VTX Union, estalla una crisis cósmica: los alienígenas de **UND** (United Nations of the Dimension) imponen un bloqueo espacial y pretenden degradar a la humanidad a una especie de tercera categoría. El escuadrón **T3** une al Capitán Harlock, los cazarrecompensas del Bebop, las Guerreras Mágicas de Cefiro, Domon Kasshu y Noriko Takaya para desafiar la tiranía galáctica.',
          highlights: [
            'El Tyranado evoluciona al arrollador **Tyranado Rex** gracias al apoyo del acorazado Carrier.',
            'Uno de los mejores equilibrios de historia y comedia de oficina mezclada con épica espacial.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA CAÍDA DE LA GARRA, DEVA Y EL VEREDICTO DE UND',
          title: 'Justicia Espacial y Unidad de la Tierra',
          chapters: 'Escenarios 33 al 46',
          summary: 'El equipo T3 ajusta cuentas con "The Claw" (Gun x Sword), Zagato y Debonair (Rayearth), el Sindicato Red Dragon (Cowboy Bebop), el Imperio Mazon/Illumidas (Harlock) y el Devil Gundam. Con la humanidad demostrando su valía, la alta cúpula de UND encabezada por el consejero **Dyma** y la IA **Rudra** decide ejecutar la purga definitiva contra la Tierra.',
          highlights: [
            'Ruta Normal vs Ruta Secreta (If Route): cumplir los objetivos secretos desbloquea el cierre más épico y emotivo de toda la trilogía VXT.',
            'Van (Dann of Thursday) y Domon Kasshu protagonizan duelos inolvidables de pura fuerza de voluntad.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CONTRATO CUMPLIDO: LA VICTORIA DE LA TIERRA',
          title: 'Derrota de UND y Expansión Post-Juego',
          chapters: 'Escenarios 47 al 54 (+ Expansión DLC)',
          summary: 'Saizo/Sagiri en el Tyranado Rex lideran la carga final junto a Arcadia, Swordfish II, Rayearth, Gunbuster y Mazinger Infinity para derrotar a Dyma/UND y garantizar el derecho de la Tierra a existir libremente en la comunidad galáctica. Incluye además una expansión DLC post-juego que enlaza cameos con los protagonistas de SRW V y X.',
          highlights: [
            'Cierre sobresaliente de la era PS4/Switch antes del salto estructural de SRW 30.',
            'Aclamado por dar finales felices y épicos a Cowboy Bebop y Gun x Sword.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Saizo Tokito & Sagiri Sakurai', role: 'Protagonista', faction: 'VTX Union / T3', importance: 'Pilotos asalariados del Tyranado y Tyranado Rex. Su enfoque profesional y pragmático de "trabajadores con hipoteca y horas extra" aporta un carisma único frente a la épica galáctica.', relations: 'Acompañados por la sub-piloto/estratega Rami Amasaki y el director Amasaki.', pilotId: 'saizo-t' },
        { name: 'Spike Spiegel', role: 'Aliado Clave', faction: 'Bebop / T3', importance: 'Cazarrecompensas espacial a bordo del ágil Swordfish II. Su estilo relajado, altísima evasión y diálogos icónicos junto a Harlock y Van son oro puro.', relations: 'Compañero de Jet Black, Faye Valentine y Ed; rival de Vicious.', pilotId: 'spike-t' },
        { name: 'Hikaru Shidou (Rayearth)', role: 'Aliado Clave', faction: 'Guerreras Mágicas de Cefiro / T3', importance: 'Portadora del Mashin de Fuego Rayearth. Representa el corazón mágico y luminoso de SRW T, escalando hasta la combinación del Mashin combinado.', relations: 'Inseparable de Umi Ryuuzaki (Ceres) y Fuu Hououji (Windam).', pilotId: 'hikaru-t' },
        { name: 'Capitán Harlock', role: 'Aliado Clave', faction: 'Arcadia / T3', importance: 'El legendario pirata espacial libre bajo la bandera negra de la Arcadia. Su presencia impone respeto en toda la galaxia y convierte a la Arcadia en un acorazado imparable.', relations: 'Amigo de Tochiro Oyama; mentor espiritual de Spike y Saizo.', pilotId: 'harlock-t' },
        { name: 'Van (Dann of Thursday)', role: 'Aliado Clave', faction: 'Independiente / T3', importance: 'Espadachín vengativo piloto de la armadura orbital Dann of Thursday. Con su habilidad Counter y potencial explosivo, es uno de los mayores cazadores de jefes del juego.', relations: 'Acompañado por Wendy Garret; obsesionado con derrotar a The Claw.', pilotId: 'van-t' },
        { name: 'Dyma & Cúpula de UND', role: 'Antagonista', faction: 'UND (United Nations of the Dimension)', importance: 'Burocracia y fuerza militar intergaláctica que clasifica a la Tierra como planeta inferior sujeto a intervención y purga.', relations: 'Liderados por el Consejero Dyma y sus inspectores.', pilotId: null }
      ],
      factions: [
        { name: 'Flota T3 (VTX Union + Arcadia + Bebop)', type: 'Fuerza Jugable', summary: 'Coalición de ensueño: Tyranado Rex, Cowboy Bebop, Magic Knight Rayearth, Capitán Harlock, Gun x Sword, Expelled from Paradise, G Gundam, Gunbuster, GaoGaiGar, Mazinger Infinity, UC Gundam y VOTOMS.', members: ['Saizo Tokito', 'Spike Spiegel', 'Hikaru Shidou', 'Capitán Harlock', 'Angela Balzac', 'Van'], note: 'El reparto más querido por los fans occidentales de la trilogía VXT.' },
        { name: 'UND (United Nations of the Dimension)', type: 'Antagonista Principal', summary: 'Organización galáctica burocrática y autoritaria que busca someter o borrar la autonomía de la Tierra.', members: ['Dyma', 'Vasile', 'Cúpula UND'], note: 'Reflejo satírico de la burocracia frente al espíritu libre de Harlock y VTX.' },
        { name: 'Illumidas, The Claw & Fuerzas de Cefiro', type: 'Antagonista', summary: 'Ejércitos de ocupación de Harlock, los seguidores mesiánicos de "The Claw" (Gun x Sword) y las fuerzas oscuras de Cefiro.', members: ['The Claw', 'Zagato', 'Debonair', 'Illumidas'], note: 'Generan una gran variedad de duelos personales.' },
        { name: 'Neo Zeon, Devil Gundam & Zonder', type: 'Antagonista', summary: 'Amenazas clásicas que resurgen simultáneamente aprovechando la crisis terrestre.', members: ['Char Aznable', 'Master Asia', 'Z-Master'], note: 'Master Asia puede ser reclutado mediante cadena secreta.' }
      ],
      chronology: [
        { era: 'Marzo 2019', title: 'Estreno de SRW T (PS4 / Switch)', desc: 'Cierre de la trilogía HD con Cowboy Bebop, Rayearth y Capitán Harlock.' },
        { era: 'Arco I', title: 'Pruebas del Tyranado y Bloqueo de UND', desc: 'VTX Union forma el escuadrón T3 con la Arcadia y el Bebop.' },
        { era: 'Arco II', title: 'Despertar del Tyranado Rex y Crisis de Cefiro', desc: 'Los héroes liberan Cefiro y enfrentan a The Claw y los Illumidas.' },
        { era: 'Arco III', title: 'Juicio Galáctico de UND', desc: 'T3 demuestra la valía de la Tierra frente a la burocracia interestelar.' },
        { era: 'Clímax Final', title: 'Caída de Dyma y Expansión VXT', desc: 'Victoria definitiva de T3 y encuentro especial con los héroes de V y X.' }
      ]
    },

    srw30: {
      storyActs: [
        {
          act: 'ACTO I — 30º ANIVERSARIO: TACTICAL AREA SELECT Y EL DREISTRÄGER',
          title: 'Libertad Total de Campaña y el Regreso del Huckebein',
          chapters: 'Misiones Iniciales (Tierra o Espacio)',
          summary: 'Super Robot Wars 30 (PS4/Switch/PC, 2021) conmemora el 30º aniversario de la franquicia rompiendo la estructura lineal clásica con **Tactical Area Select** (un mapa estratégico libre con más de 150 misiones principales, secundarias y reliquias). El jugador elige entre el mercenario Edge Sainklaus (Tierra) o la ex-agente Az Sainklaus (Espacio) a los mandos del **Huckebein 30**, integrándose en el colosal acorazado **Dreisträger** comandado por la joven Capitana Mitsuba Greyvalley.',
          highlights: [
            'Debut estelar de SSSS.GRIDMAN, Knight’s & Magic (Ikaruga), Majestic Prince (Red Five), Brave Police J-Decker, GaoGaiGar vs Betterman (Final GaoGaiGar) y Gundam Narrative.',
            'AOS Update del Dreisträger: árbol permanente de mejoras de flota financiado con MxP.',
            'Lanzamiento mundial simultáneo en Steam/PC y récord de longevidad con 3 packs de DLC (incluyendo Sakura Wars, Ultraman, Sangoku, OG y más).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — LOS INVASORES QUAESTORS Y EL DESPERTAR DE HUCKEBEIN 30TH',
          title: 'La Flota Dreisträger Cruzando el Planeta',
          chapters: 'Misiones Intermedias (Tierra / Espacio / Reliquias)',
          summary: 'A medida que el Dreisträger recluta a Yuta Hibiki (Gridman), Ernesti Echevarria (Ikaruga), el Equipo Rabbits (Izuru en Red Five), Guy Shishioh (Final GaoGaiGar), Jona Basta (Narrative Gundam), Lelouch (Lancelot siN) y Amuro/Uso, emerge la misteriosa facción **Quaestors** (liderada por Caruleum Vaull), un imperio alienígena empeñado en juzgar si la humanidad merece tecnología avanzada. Edge/Az desbloquean la evolución definitiva **Huckebein 30th**.',
          highlights: [
            'Combinación espectacular de Full Powered Gridman y el debut jugable de Final GaoGaiGar.',
            'Sistema de misiones de Reliquias (Onboard / Relic Missions) que premian con partes exclusivas de élite.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA GUERRA CONTRA KARULEUM, BETTERMAN Y EL IMPERIO ZANSCARE',
          title: 'Convergencia de 30 Años de Historia Mecha',
          chapters: 'Arco Tardío (Desbloqueo de Rutas Finales)',
          summary: 'Los conflictos de Majestic Prince (Wulgaru), Code Geass: Lelouch of the Re;surrection, Gundam Narrative, Victory Gundam, Heavy Metal L-Gaim y Gridman (Alexis Kerib) alcanzan su clímax simultáneo. Mitsuba Greyvalley demuestra su talla como comandante suprema mientras Caruleum revela la sombra detrás de los Quaestors: el antiguo líder **Quest** y su visión extrema de la evolución.',
          highlights: [
            'Combates a gran escala con el Dreisträger plenamente mejorado mediante AOS.',
            'Eventos conmemorativos y unidades invitadas (Cybuster, SRX, Alteisen, Weissritter, Ulube/DLC).'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — EL LEGADO DE 30 AÑOS: CAÍDA DE QUEST',
          title: 'El Futuro Abierto de la Humanidad',
          chapters: 'Misiones Finales (Ruta Verdadera)',
          summary: 'En la batalla climática contra Caruleum y Quest (en el colosal Gravion/Gravalin y su forma suprema), el Huckebein 30th, el Dreisträger y el mayor escuadrón libre de la historia de SRW sellan la victoria del 30º aniversario, reafirmando que la humanidad escribe su propio destino.',
          highlights: [
            'Primera entrega moderna en incluir modo Auto-Battle y gran volumen de contenido post-juego.',
            'Superó las 500,000 copias globales y consolidó el mercado internacional de SRW en PC.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Edge Sainklaus & Az Sainklaus', role: 'Protagonista', faction: 'Dreisträger / Huckebein 30', importance: 'Protagonistas seleccionables (Edge mercenario frío; Az ex-agente solitaria) que pilotan el Huckebein 30 → Huckebein 30th rindiendo homenaje al linaje original de Banpresto.', relations: 'Vinculados al destino del Dreisträger y a la rivalidad directa con Caruleum Vaull.', pilotId: 'edge-30' },
        { name: 'Mitsuba Greyvalley', role: 'Protagonista', faction: 'Capitana del Dreisträger', importance: 'Joven prodigio táctica que asume el mando del acorazado Dreisträger. Su crecimiento como líder y sus órdenes de puente sostienen todo el arco original de SRW 30.', relations: 'Acompañada por Reynard y Lian; confronta ideológicamente a Caruleum.', pilotId: 'mitsuba-30' },
        { name: 'Yuta Hibiki (Gridman)', role: 'Aliado Clave', faction: 'Alianza Gridman / Dreisträger', importance: 'Héroe de SSSS.GRIDMAN. Sus combinaciones con los Assist Weapons hasta alcanzar **Full Powered Gridman** aportan un toque tokusatsu/mecha inolvidable.', relations: 'Acompañado por Rikka, Utsumi y los Neon Genesis Junior High Students.', pilotId: 'yuta-30' },
        { name: 'Ernesti Echevarria (Eru)', role: 'Aliado Clave', faction: 'Orden de los Caballeros del Fénix Plateado', importance: 'Fanático absoluto de los robots gigantes reencarnado en otro mundo; pilota su obra maestra **Ikaruga**. Su entusiasmo desbordante contagia a todos los pilotos de SRW 30.', relations: 'Diseñador y piloto del Ikaruga; admira profundamente a cada mecha de la flota.', pilotId: 'ernesti-30' },
        { name: 'Izuru Hitachi & Guy Shishioh', role: 'Aliado Clave', faction: 'Team Rabbits / GGG', importance: 'Izuru (Red Five) lidera la defensa contra los Wulgaru con modo Full Burst, mientras Guy despliega por primera vez en videojuego al descomunal **Final GaoGaiGar**.', relations: 'Izuru con el equipo Rabbits; Guy junto a Mamoru y Betterman.', pilotId: 'izuru-30' },
        { name: 'Caruleum Vaull & Quest', role: 'Antagonista', faction: 'Quaestors', importance: 'Caruleum (piloto del Gravalin) es el rival carismático de Mitsuba y Edge/Az, mientras Quest encarna la voluntad absolutista que busca someter la evolución humana.', relations: 'Líderes de los Quaestors y antagonistas del 30º aniversario.', pilotId: null }
      ],
      factions: [
        { name: 'Flota Dreisträger (Alianza SRW 30)', type: 'Fuerza Jugable', summary: 'Coalición masiva de libertad táctica: Huckebein 30th, Gridman, Ikaruga, Majestic Prince, Final GaoGaiGar, J-Decker, Narrative/UC/V Gundam, Code Geass Re;surrection, L-Gaim, Mazinkaiser Infinitism y Combattler V.', members: ['Edge Sainklaus', 'Mitsuba Greyvalley', 'Yuta Hibiki', 'Ernesti Echevarria', 'Izuru Hitachi', 'Guy Shishioh'], note: 'El mayor volumen de misiones opcionales en un SRW moderno.' },
        { name: 'Quaestors', type: 'Antagonista Principal', summary: 'Fuerza extraterrestre liderada por Caruleum Vaull y Quest que evalúa y ataca a la humanidad tras la llegada del Dreisträger.', members: ['Caruleum Vaull', 'Quest', 'Fuerzas Quaestor'], note: 'Antagonistas originales del 30º aniversario.' },
        { name: 'Wulgaru, Alexis Kerib & Imperio Zanscare', type: 'Antagonista', summary: 'Invasores genéticos de Majestic Prince, el ser digital Alexis Kerib de Gridman y el régimen Zanscare de Victory Gundam.', members: ['Jiart', 'Alexis Kerib', 'Chronicle Asher'], note: 'Protagonizan los arcos más intensos de Tierra y Espacio.' },
        { name: 'Zilkhstan, Poseidal & Neo Zeon', type: 'Antagonista', summary: 'Fuerzas de Code Geass Re;surrection, Heavy Metal L-Gaim y Gundam Narrative.', members: ['Shamna', 'Oldna Poseidal', 'Zoltan Akkanen'], note: 'Sus misiones pueden abordarse en el orden que elija el jugador.' }
      ],
      chronology: [
        { era: 'Octubre 2021', title: 'Lanzamiento Mundial de SRW 30 (PS4 / Switch / Steam)', desc: 'Celebración del 30º aniversario con lanzamiento global en PC y Tactical Area Select.' },
        { era: 'Inicio de Campaña', title: 'Despegue del Dreisträger y Huckebein 30', desc: 'Mitsuba y Edge/Az inician la campaña abierta en Tierra o Espacio.' },
        { era: 'Arco Medio', title: 'Reclutamiento Libre y Evolución a Huckebein 30th', desc: 'Unión de Gridman, Ikaruga, Red Five, J-Decker y Final GaoGaiGar.' },
        { era: 'Arco Final', title: 'Ofensiva Total de los Quaestors', desc: 'Duelos decisivos contra Caruleum Vaull y resolución de los conflictos terrestres y espaciales.' },
        { era: 'Clímax 30º Aniv.', title: 'Caída de Quest y Contenido Post-Juego', desc: 'Victoria conmemorativa de 30 años de Super Robot Wars.' }
      ]
    },

    srwy: {
      storyActs: [
        {
          act: 'ACTO I — LA CIUDAD MÓVIL A.ADVENT Y EL DESPERTAR DE LUNEDRACHE',
          title: 'La Nueva Era 2025: G-Witch, Dynazenon, Godzilla SP y Getter Arc',
          chapters: 'Arco Inicial (A.Advent)',
          summary: 'Super Robot Wars Y (PS5/Switch/Steam, 2025) inaugura una nueva generación de la franquicia combinando una presentación renovada con el innovador sistema **Assist Link** (tripulación de apoyo activa que evoluciona en combate). La joven heredera **Echika Y. Franburnett** comanda la ciudad móvil fortaleza **A.Advent**, escoltada por el ninja-piloto **Cross Tsukinowa** (o Forte) en el veloz **Lunedrache**, mientras debutan fenómenos contemporáneos: **Mobile Suit Gundam: The Witch from Mercury**, **SSSS.DYNAZENON**, **Godzilla Singular Point (Jet Jaguar PP)**, **Getter Robo Arc** y **Macross Delta**.',
          highlights: [
            'Debut histórico de Suletta Mercury (Gundam Aerial), Dynazenon, Jet Jaguar PP (Godzilla SP), Getter Arc y Hayate Immelmann (VF-31J Siegfried).',
            'Retorno triunfal de G Gundam (Domon), Aura Battler Dunbine (Billbine), Majestic Prince (Red Five), Code Geass Re;surrection, Combattler V y Brave Raideen.',
            'Sistema Assist Link y Assist Crew que renueva por completo la estrategia de apoyo táctico.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO II — DATA STORM, KAIJU Y EL POLVO ROJO DE SINGULAR POINT',
          title: 'El Choque entre Ciencia Imposible y Voluntad Humana',
          chapters: 'Arco Intermedio',
          summary: 'Mientras la A.Advent recorre un mundo fracturado tras grandes guerras pasadas, Suletta Mercury despierta el poder de los GUND-BITs y el Permet Score del Gundam Aerial, Yomogi y Gauma ensamblan a **Dynazenon** contra los Kaiju Eugenicists, Yun Arikawa despliega a **Jet Jaguar PP** para frenar la catástrofe del Polvo Rojo (Archetype) de Godzilla Ultima, y Takuma Nagare hereda la furia evolutiva de **Getter Robo Arc**.',
          highlights: [
            'Interacción única entre la física hiperdimensional de Godzilla Singular Point, la música Walküre de Macross Delta y el GUND-Format.',
            'Cross Tsukinowa profundiza el misterio detrás de su clan ninja y los orígenes de A.Advent.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO III — LA SOMBRA DEL NUEVO ORDEN Y LA CONVERGENCIA DE ERAS',
          title: 'Resonancia de A.Advent y Poderes Desatados',
          chapters: 'Arco Avanzado',
          summary: 'Las amenazas de cada universo —los Kaiju de Dynazenon, la singularidad de Godzilla Ultima, el Imperio Andrómeda de Getter Arc, los Caballeros Aéreos de Windermere y las conspiraciones corporativas de Benerit— convergen con la facción antagonista original que busca apropiarse del núcleo de A.Advent para reescribir el equilibrio mundial.',
          highlights: [
            'Desbloqueo de las formas definitivas y ataques combinados de los nuevos debutantes.',
            'Sinergias masivas al subir a rango máximo a la tripulación del sistema Assist Link.'
          ],
          status: 'Verified'
        },
        {
          act: 'ACTO IV — EL AMANECER DE LA GENERACIÓN Y',
          title: 'Victoria sobre la Singularidad y el Futuro de SRW',
          chapters: 'Arco Final',
          summary: 'Con A.Advent, Lunedrache, Gundam Aerial, Dynazenon, Jet Jaguar PP, Getter Arc, VF-31J Siegfried y los clásicos (God Gundam, Nu Gundam, Billbine, Raideen) luchando al unísono, la coalición detiene la catástrofe dimensional y abre una nueva década dorada para Super Robot Wars.',
          highlights: [
            'Primer SRW diseñado nativamente para la generación 2025 (PS5 / Switch / PC).',
            'Puente generacional perfecto entre clásicos de los 70/90 y los grandes animes mecha de los 2020.'
          ],
          status: 'Verified'
        }
      ],
      keyCharacters: [
        { name: 'Cross Tsukinowa', role: 'Protagonista', faction: 'Guardia de A.Advent', importance: 'Protagonista ninja piloto del ágil Lunedrache. Encargado de proteger a Echika y a la ciudad móvil A.Advent con técnicas de alta movilidad y sigilo.', relations: 'Escolta juramentado de Echika Y. Franburnett; compañero de Forte.', pilotId: 'cross-y' },
        { name: 'Echika Y. Franburnett', role: 'Protagonista', faction: 'Comandante de A.Advent', importance: 'Joven heredera y líder de la ciudad móvil A.Advent. Representa el corazón de la nueva mecánica Assist Link y el refugio de los héroes de SRW Y.', relations: 'Protegida por Cross Tsukinowa; líder civil y táctica de la coalición.', pilotId: 'echika-y' },
        { name: 'Suletta Mercury', role: 'Aliado Clave', faction: 'Asticassia / A.Advent', importance: 'Piloto del XVX-016 Gundam Aerial. Su vínculo único con el sistema Permet y los GUND-BITs la convierten en el rostro emblema de la nueva generación Gundam en SRW.', relations: 'Inseparable de Miorine Rembran; admirada por los veteranos Gundam.', pilotId: 'suletta-y' },
        { name: 'Yomogi Asanaka & Gauma', role: 'Aliado Clave', faction: 'Equipo Dynazenon / A.Advent', importance: 'Pilotos clave de la combinación Dynazenon. Sus 4 pilotos aportan una reserva de Spirit Commands sobresaliente contra los Kaiju y jefes pesados.', relations: 'Acompañados por Yume Minami y Koyomi Yamanaka.', pilotId: 'yomogi-y' },
        { name: 'Yun Arikawa (Jet Jaguar PP) & Takuma Nagare (Getter Arc)', role: 'Aliado Clave', faction: 'Otaki Factory / Instituto Saotome', importance: 'Yun combate la anomalía de Godzilla Ultima con ingenio y Jet Jaguar PP, mientras Takuma (hijo de Ryoma) desata el poder salvaje de Getter Robo Arc.', relations: 'Yun junto a Mei Kamino y Pelops II; Takuma junto a Kamui y Baku.', pilotId: 'yun-y' },
        { name: 'Hayate Immelmann & Amenaza de la Singularidad', role: 'Aliado Clave', faction: 'Escuadrón Delta / Walküre', importance: 'Piloto del VF-31J Siegfried que danza al ritmo de Walküre en el aire, liderando la vanguardia aérea frente a los Kaiju, Godzilla Ultima y los invasores originales.', relations: 'Acompañado por Freyja Wion y Mirage Farina Jenius.', pilotId: 'hayate-y' }
      ],
      factions: [
        { name: 'Coalición A.Advent (Fuerza Y)', type: 'Fuerza Jugable', summary: 'Nueva alianza generacional que une a Lunedrache y A.Advent con G-Witch, Dynazenon, Godzilla SP, Getter Arc, Macross Delta, G Gundam, Dunbine, Majestic Prince, Code Geass, Nu Gundam, Combattler V y Raideen.', members: ['Cross Tsukinowa', 'Echika Y. Franburnett', 'Suletta Mercury', 'Yomogi Asanaka', 'Yun Arikawa', 'Takuma Nagare', 'Hayate Immelmann'], note: 'El debut de licencias más fresco desde SRW Z2.' },
        { name: 'Catástrofe Singular Point & Kaiju Eugenicists', type: 'Amenaza Dimensional', summary: 'La anomalía del Polvo Rojo de Godzilla Ultima junto a los invocadores de Kaiju de SSSS.DYNAZENON.', members: ['Godzilla Ultima', 'Sizumu', 'Onija', 'Mujina', 'Juga'], note: 'Fuerzan tácticas de contención y daño concentrado.' },
        { name: 'Imperio Andrómeda & Caballeros de Windermere', type: 'Antagonista', summary: 'Invasores del futuro de Getter Robo Arc y la orden aérea de Macross Delta.', members: ['Emperador Andrómeda', 'Keith Aero Windermere'], note: 'Combates extremos entre Super Robots salvajes y cazas variables.' },
        { name: 'Facción Antagonista de A.Advent & Corporaciones', type: 'Antagonista Principal', summary: 'Fuerzas ocultas que persiguen el secreto de la ciudad móvil A.Advent y las facciones corporativas de Benerit.', members: ['Fuerzas Hostiles Y', 'Grupo Benerit', 'Wulgaru'], note: 'Articulan el misterio central de la campaña 2025.' }
      ],
      chronology: [
        { era: '2025', title: 'Lanzamiento Mundial de SRW Y (PS5 / Switch / Steam)', desc: 'Inaugura la nueva generación de Super Robot Wars con el sistema Assist Link.' },
        { era: 'Prólogo', title: 'Despliegue de la Ciudad Móvil A.Advent y Lunedrache', desc: 'Echika y Cross reúnen a los primeros defensores frente a la crisis mundial.' },
        { era: 'Arco I–II', title: 'Debut de Gundam Aerial, Dynazenon, Getter Arc y Jet Jaguar PP', desc: 'Convergencia de las nuevas licencias junto a los clásicos de la saga.' },
        { era: 'Arco III', title: 'Crisis del Polvo Rojo y Escalada Interdimensional', desc: 'La coalición frena la catástrofe de Singular Point y las conspiraciones globales.' },
        { era: 'Clímax Final', title: 'Triunfo de A.Advent', desc: 'Consolidación del nuevo futuro de la franquicia Super Robot Wars.' }
      ]
    }
  };

  Object.keys(EXPANDED_3).forEach(function (gid) {
    var d = EXPANDED_3[gid];
    if (d.storyActs) L.storyActs[gid] = d.storyActs;
    if (d.keyCharacters) L.keyCharacters[gid] = d.keyCharacters;
    if (d.factions) L.factions[gid] = d.factions;
    if (d.chronology) L.chronology[gid] = d.chronology;
  });
})(window);
