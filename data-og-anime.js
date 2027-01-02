/* =============================================================================
 * SRW WoD — ARCHIVO OFICIAL DEL ANIME SUPER ROBOT WARS ORIGINAL GENERATION
 * Cobertura integral de las 3 producciones animadas canónicas del universo OG:
 *   1. SRW OG: The Animation (OVA, 3 Episodios, 2005 — Brain's Base)
 *   2. SRW OG: Divine Wars (TV, 25 + Ep. 26 DVD Special, 2006–2007 — OLM)
 *   3. SRW OG: The Inspector (TV, 26 Episodios, 2010–2011 — Asahi Production)
 * Total: 55 episodios verificados + staff + música JAM Project + ediciones
 * físicas Blu-ray/DVD + rarezas y diferencias canon vs los videojuegos.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  NS.OG_ANIME_DB = {
    meta: {
      title: 'Serie Animada — Super Robot Wars Original Generation',
      subtitle: 'Guía enciclopédica de las 3 producciones oficiales de anime del universo OG (2005–2011): 55 episodios, orden de visionado, música de JAM Project, diferencias canon y rarezas de coleccionismo.',
      watchOrder: [
        { step: '1.º', seriesId: 'divine-wars', label: 'OG: Divine Wars (2006–2007)', note: 'Adapta los eventos de SRW OG1 (Guerra DC y Guerra L5). Incluye el Ep. 26 exclusivo de DVD.' },
        { step: '2.º', seriesId: 'the-inspector', label: 'OG: The Inspector (2010–2011)', note: 'Adapta SRW OG2 (Inspectores, Shadow-Mirror y Einst) con animación 2D magistral dirigida por Masami Obari.' },
        { step: '3.º', seriesId: 'the-animation', label: 'OG: The Animation (OVA, 2005)', note: 'Aunque fue la primera en estrenarse en 2005, cronológicamente ocurre DESPUÉS de OG2 / The Inspector (Incidente Bartoll, adaptado luego en SRW OG Gaiden).' }
      ]
    },

    series: [
      // =======================================================================
      // 1. SUPER ROBOT WARS OG: DIVINE WARS (2006–2007 · 25 TV + 1 OVA)
      // =======================================================================
      {
        id: 'divine-wars',
        code: 'DIVINE WARS',
        title: 'Super Robot Wars OG: Divine Wars',
        jpTitle: 'スーパーロボット大戦OG -ディバイン・ウォーズ-',
        format: 'Serie TV (25 Eps.) + Ep. 26 OVA Especial DVD',
        years: 'Oct 2006 – Mar 2007 (Ep. 26: Oct 2007)',
        studio: 'OLM (Team Iwasa)',
        director: 'Hiroyuki Kakudou',
        adaptationOf: 'Super Robot Wars: Original Generation (OG1 — Ruta Ryusei)',
        animationStyle: 'Personajes 2D tradicionales + Combates Mecha en 3D CG',
        heroArt: './assets/landing/og-kaida-srx.jpg',
        music: {
          op: ['OP1: "Break Out" — JAM Project (Eps. 1–16)', 'OP2: "RISING FORCE" — JAM Project (Eps. 17–25)'],
          ed: ['ED1: "Yell!" — Minami Kuribayashi (Eps. 1–13)', 'ED2: "Mou Ai shika Iranai" — Aki Misato (Eps. 14–25)']
        },
        synopsis: 'Primera serie televisiva de larga duración de Super Robot Wars. Sigue a Ryusei Date tras ser reclutado por Ingram Prisken para el Proyecto SRX, entrelazando la rebelión de los Divine Crusaders (Bian Zoldark), la aparición de Masaki Andoh (Cybuster) y Shu Shirakawa (Granzon), el dúo ATX (Kyosuke y Excellen) y la invasión extraterrestre de los Aerogaters hasta la Operación SRW.',
        homeVideo: [
          '9 Volúmenes DVD individuales (Bandai Visual, 2007) — El Vol. 9 incluye el codiciado Episodio 26 inédito en TV.',
          'Edición Limitada Bandai Visual con portadas ilustradas, libretos técnicos y tarjetas coleccionables OG.',
          'Lanzamiento oficial en Norteamérica (DVD Collection) por Bandai Entertainment / Media Blasters.'
        ],
        episodes: [
          { id: 'dw-01', num: 1, title: 'El Fantasma de Acero', origTitle: 'The Steel Ghost (鋼鉄の亡霊)', airDate: '4 Oct 2006', arc: 'Prólogo SRX', mechas: ['R-1', 'Gespenst Mk-II', 'Lions'], summary: 'Ryusei Date, campeón del juego Burning PT, es reclutado por Ingram Prisken tras sobrevivir a un ataque de los misteriosos invasores Aerogaters.' },
          { id: 'dw-02', num: 2, title: 'Poder que Despierta', origTitle: 'Awakening Power (目覚める力)', airDate: '11 Oct 2006', arc: 'Prólogo SRX', mechas: ['R-1', 'R-2', 'R-3'], summary: 'Ryusei ingresa al equipo SRX junto a Raidiese F. Branstein y Aya Kobayashi, demostrando por primera vez su potencial telekinético en simulador.' },
          { id: 'dw-03', num: 3, title: 'El Tercer Hombre', origTitle: 'The Third Man (3人目の男)', airDate: '18 Oct 2006', arc: 'Prólogo SRX', mechas: ['R-1', 'Huckebein 008L', 'Guarlion'], summary: 'Tenzan Nakajima, rival de videojuegos de Ryusei, reaparece como piloto enemigo; el equipo SRX entra en combate real.' },
          { id: 'dw-04', num: 4, title: 'Las Alas de la Catástrofe', origTitle: 'The Wings of Disaster (災厄の翼)', airDate: '25 Oct 2006', arc: 'Prólogo SRX', mechas: ['Alteisen', 'Weissritter', 'Wildschwein'], summary: 'Presentación del escuadrón ATX (Kyosuke Nanbu, Excellen Browning y Bullet) en la base Langley enfrentando fuerzas hostiles.' },
          { id: 'dw-05', num: 5, title: 'Los Invitados del Más Allá', origTitle: 'The Guests from Beyond (遥かなるゲスト)', airDate: '1 Nov 2006', arc: 'Guerra DC', mechas: ['R-1', 'Granzon', 'Cybuster'], summary: 'Los Aerogaters intensifican sus incursiones mientras Shu Shirakawa observa desde las sombras a bordo del enigmático Granzon.' },
          { id: 'dw-06', num: 6, title: 'El Demonio Azul', origTitle: 'Blue Devil (蒼い悪魔)', airDate: '8 Nov 2006', arc: 'Guerra DC', mechas: ['R-1', 'R-2 Powered', 'Guarlion Custom'], summary: 'El pasado de Raidiese y el accidente del prototipo Huckebein salen a la luz en un tenso duelo táctico.' },
          { id: 'dw-07', num: 7, title: 'Los Divine Crusaders', origTitle: 'The Divine Crusaders (ディバイン・クルセイダーズ)', airDate: '15 Nov 2006', arc: 'Guerra DC', mechas: ['Valsion', 'Grungust', 'Hagane'], summary: 'El Dr. Bian Zoldark declara la rebelión de los Divine Crusaders (DC) para forzar a la humanidad a prepararse contra la amenaza alienígena.' },
          { id: 'dw-08', num: 8, title: 'El Arca de Acero', origTitle: 'The Steel Ark (鋼鉄の孤舟)', airDate: '22 Nov 2006', arc: 'Guerra DC', mechas: ['Hiryu Custom', 'Hagane', 'Wildraubtier'], summary: 'La capitana Lefina Enfield y el crucero espacial Hiryu Custom resisten el asedio orbital de los DC.' },
          { id: 'dw-09', num: 9, title: '¡Hagane, Despegue!', origTitle: 'Hagane, Move Out! (ハガネ発進!)', airDate: '29 Nov 2006', arc: 'Guerra DC', mechas: ['Hagane', 'R-1', 'R-2 Powered', 'R-3 Powered'], summary: 'El acorazado Hagane comandado por Daitetsu Minase zarpa con el SRX Team a bordo rumbo al frente principal contra DC.' },
          { id: 'dw-10', num: 10, title: 'El Señor Elemental del Viento', origTitle: 'The Elemental Lord of the Wind (風の魔装機神)', airDate: '6 Dic 2006', arc: 'Guerra DC', mechas: ['Cybuster', 'Granzon'], summary: 'Masaki Andoh irrumpe en la superficie pilotando al Cybuster en busca de Shu Shirakawa, deslumbrando al equipo Hagane con Cyflash.' },
          { id: 'dw-11', num: 11, title: 'La Decisión de Masaki', origTitle: 'Masaki\'s Decision (マサキの決意)', airDate: '13 Dic 2006', arc: 'Guerra DC', mechas: ['Cybuster', 'R-1', 'Granzon'], summary: 'Tras un feroz choque contra el Granzon de Shu, Masaki decide cooperar temporalmente con el Hagane.' },
          { id: 'dw-12', num: 12, title: 'La Trampa', origTitle: 'The Trap (罠)', airDate: '20 Dic 2006', arc: 'Guerra DC', mechas: ['Alteisen', 'Weissritter', 'Huckebein Mk-II'], summary: 'El escuadrón ATX y el Hagane caen en una emboscada coordinada por las fuerzas de élite de DC.' },
          { id: 'dw-13', num: 13, title: 'Premoniciones de Guerra', origTitle: 'Premonitions of War (戦場の予感)', airDate: '27 Dic 2006', arc: 'Guerra DC', mechas: ['SRX (Ensayo)', 'Alteisen', 'Cybuster'], summary: 'Convergencia de fuerzas aliadas mientras se preparan las pruebas de combinación del proyecto SRX antes de asaltar Isla Aidoneus.' },
          { id: 'dw-14', num: 14, title: 'Operación Ruptura', origTitle: 'Operation Breakout (局地戦突破)', airDate: '10 Ene 2007', arc: 'Isla Aidoneus', mechas: ['Alteisen', 'Weissritter', 'R-1', 'R-2', 'R-3'], summary: 'El Hagane y el Hiryu Custom rompen el perímetro defensivo de los Divine Crusaders en una batalla coordinada.' },
          { id: 'dw-15', num: 15, title: 'Un Disparo desde los Cielos', origTitle: 'A Shot from the Skies (天空からの撃墜王)', airDate: '17 Ene 2007', arc: 'Isla Aidoneus', mechas: ['SRX', 'Valsion', 'Guarlion Trombe'], summary: '¡Debut animado de la combinación SRX (Variable Formation)! Elzam V. Branstein aparece con su Guarlion Trombe.' },
          { id: 'dw-16', num: 16, title: 'El Testamento de Bian', origTitle: 'Bian\'s Last Words (ビアンの遺言)', airDate: '24 Ene 2007', arc: 'Isla Aidoneus', mechas: ['Valsion', 'SRX', 'Alteisen', 'Cybuster'], summary: 'Clímax de la Guerra DC en Isla Aidoneus: Bian Zoldark combate a bordo del Valsion y confía el futuro de la Tierra a los pilotos.' },
          { id: 'dw-17', num: 17, title: 'Pequeña Princesa', origTitle: 'Little Princess (リトル・プリンセス)', airDate: '31 Ene 2007', arc: 'Guerra L5', mechas: ['Fairlion', 'Wildraubtier', 'Hiryu Custom'], summary: 'Latooni Subota y la princesa Shine Hausen cobran protagonismo mientras la amenaza Aerogater pasa al frente principal.' },
          { id: 'dw-18', num: 18, title: 'Lune y el Valsione', origTitle: 'Lune and the Valsione (リュウネとヴァルシオーネ)', airDate: '7 Feb 2007', arc: 'Guerra L5', mechas: ['Valsione', 'Cybuster', 'Grungust'], summary: 'Lune Zoldark, hija de Bian, aparece pilotando al ágil Valsione y tras un duelo emocional se une a la causa de Masaki y el Hagane.' },
          { id: 'dw-19', num: 19, title: 'Aparece la Estrella Maldita', origTitle: 'Enter the Hellstar (凶星現る)', airDate: '14 Feb 2007', arc: 'Guerra L5', mechas: ['Judecca', 'SRX', 'R-GUN'], summary: 'La fortaleza White Star y Levi Tolar a bordo del temible Judecca desatan la ofensiva total de los Aerogaters.' },
          { id: 'dw-20', num: 20, title: 'El Crepúsculo de DC', origTitle: 'Twilight of the DC (落日の一党)', airDate: '21 Feb 2007', arc: 'Guerra L5', mechas: ['Grungust Type-0', 'Alteisen', 'Weissritter'], summary: 'Los remanentes de DC se enfrentan a su destino final mientras Sanger Zonvolt demuestra su código de honor en combate.' },
          { id: 'dw-21', num: 21, title: 'Sospechas', origTitle: 'Misgivings (疑惑)', airDate: '28 Feb 2007', arc: 'Guerra L5', mechas: ['R-GUN', 'R-1', 'Wildschwein'], summary: 'Aumentan las dudas sobre los verdaderos objetivos de Ingram Prisken y su misteriosa conexión con Levi Tolar.' },
          { id: 'dw-22', num: 22, title: 'El Cañón de la Traición', origTitle: 'The Muzzle of Betrayal (裏切りの銃口)', airDate: '7 Mar 2007', arc: 'Guerra L5', mechas: ['R-GUN Rivale', 'SRX', 'Alteisen'], summary: 'Giro dramático: Ingram revela ser un agente de los Aerogaters, abandona al equipo SRX y desata el R-GUN Rivale.' },
          { id: 'dw-23', num: 23, title: 'El Día de la Despedida', origTitle: 'The Day of Parting (別離の日)', airDate: '14 Mar 2007', arc: 'Operación SRW', mechas: ['R-GUN Rivale', 'SRX', 'Judecca'], summary: 'El equipo SRX supera el golpe de la traición y rescata la conciencia de Mai Kobayashi en los preparativos del asalto final.' },
          { id: 'dw-24', num: 24, title: 'Fuerzas Reunidas', origTitle: 'Gathering Power (集う力)', airDate: '21 Mar 2007', arc: 'Operación SRW', mechas: ['SRX', 'Alteisen', 'Weissritter', 'Cybuster', 'Valsione', 'Grungust'], summary: 'Inicia la Operación SRW: el Hagane, el Hiryu Custom y todos los escuadrones OG lanzan el asalto masivo contra White Star.' },
          { id: 'dw-25', num: 25, title: 'Divine Wars (Final TV)', origTitle: 'Divine Wars (ディバイン・ウォーズ)', airDate: '28 Mar 2007', arc: 'Operación SRW', mechas: ['SRX', 'R-GUN Powered', 'Septuagint', 'Alteisen'], summary: 'Batalla final contra Septuagint y el sacrificio redentor de Ingram. El SRX dispara el HTB Cannon definitivo para salvar la Tierra.' },
          { id: 'dw-26', num: 26, title: 'El Camino de Cada Uno (OVA Especial DVD)', origTitle: 'Each One\'s Path (それぞれの道) — Exclusivo DVD Vol. 9', airDate: '26 Oct 2007', arc: 'Epílogo Especial', mechas: ['SRX', 'Alteisen', 'Cybuster'], summary: 'Episodio extra nunca emitido en televisión. Muestra las consecuencias de la Guerra L5, el futuro de Ryusei, Kyosuke, Excellen y Masaki, y siembra las semillas de SRW OG2 / The Inspector.' }
        ]
      },

      // =======================================================================
      // 2. SUPER ROBOT WARS OG: THE INSPECTOR (2010–2011 · 26 EPISODIOS)
      // =======================================================================
      {
        id: 'the-inspector',
        code: 'THE INSPECTOR',
        title: 'Super Robot Wars OG: The Inspector',
        jpTitle: 'スーパーロボット大戦OG -ジ・インスペクター-',
        format: 'Serie TV (26 Episodios)',
        years: 'Oct 2010 – Abr 2011',
        studio: 'Asahi Production',
        director: 'Masami Obari (大張正己)',
        adaptationOf: 'Super Robot Wars: Original Generation 2 (OG2 / OGs)',
        animationStyle: '100% Animación 2D Dibujada a Mano (Estilo Dinámico Masami Obari)',
        heroArt: './assets/landing/og-kaida-dygenguar.jpg',
        music: {
          op: ['OP1: "MAXON" — JAM Project (Eps. 1–16)', 'OP2: "Ryuusei Lovers" — JAM Project (Eps. 17–26)'],
          ed: ['ED1: "Bokura no Jiyuu" — Aki Misato (Eps. 1–13)', 'ED2: "Saigo no Tabi" — Aki Misato (Eps. 14–25)', 'Insert: "Trombe!" / "The Sword That Cleaves Evil"']
        },
        synopsis: 'Obra de culto absoluta entre los fans del anime mecha. Dirigida por el legendario Masami Obari, abandona por completo el 3D CG de Divine Wars para ofrecer combates 2D explosivos y coreografiados a mano adaptando la trama de SRW OG2: la infiltración de Lamia Loveless (Shadow-Mirror), la invasión de los Inspectores (Wendolo, Mekibos, Vigagi), el despertar de Dygenguar & Aussenseiter, Alteisen Riese, Rein Weissritter, RyuKoOh y la crisis final de los Einst.',
        homeVideo: [
          '9 Volúmenes Blu-ray y DVD (Bandai Visual, 2011) con ilustraciones exclusivas de Kazue Saito y Masami Obari.',
          'Ediciones Limitadas japonesas con Drama CDs, libretos de diseño mecha a color y comentarios de audio de Terada y Obari.',
          'Blu-ray Box Completo (Japón) altamente cotizado hoy por coleccionistas de anime mecha clásico.'
        ],
        episodes: [
          { id: 'ti-01', num: 1, title: 'Impacto Rojo', origTitle: 'Red Impact', airDate: '3 Oct 2010', arc: 'Infiltración Shadow-Mirror', mechas: ['Alteisen', 'Weissritter', 'Angelg', 'Soulgain'], summary: 'Kyosuke y Excellen enfrentan a Axel Almer (Soulgain) mientras Lamia Loveless (Angelg) se infiltra en el equipo ATX.' },
          { id: 'ti-02', num: 2, title: 'Voz Desconocida', origTitle: 'Unknown Voice', airDate: '10 Oct 2010', arc: 'Infiltración Shadow-Mirror', mechas: ['Alteisen', 'Weissritter', 'Angelg', 'Persoenlichkeit'], summary: 'Excellen comienza a escuchar extrañas voces provenientes de los Einst; Alfimi hace su inquietante aparición.' },
          { id: 'ti-03', num: 3, title: 'La Cruz que Cargamos', origTitle: 'The Cross Borne', airDate: '17 Oct 2010', arc: 'The School', mechas: ['Wildwürger', 'Wildfalken', 'Alteisen'], summary: 'Introducción de Arado Balanga y Seolla Schweizer, pilotos entrenados en la instalación secreta The School.' },
          { id: 'ti-04', num: 4, title: 'Lazos y Promesas', origTitle: 'Bonds And Promises', airDate: '24 Oct 2010', arc: 'The School', mechas: ['Wildwürger', 'Wildfalken', 'Huckebein Mk-III'], summary: 'Arado deserta de The School buscando salvar a Seolla; debut del Huckebein Mk-III Boxer.' },
          { id: 'ti-05', num: 5, title: 'En Nombre de DC', origTitle: 'In the Name of DC', airDate: '31 Oct 2010', arc: 'Neue DC', mechas: ['Thrudgelmir', 'Grungust Type-3', 'Hagane'], summary: 'El resurgimiento de Neue DC liderado por Archibald Grims; Wodan Ymir aparece a bordo del colosal Thrudgelmir.' },
          { id: 'ti-06', num: 6, title: 'Fantasma de los Cerezos', origTitle: 'Cherry Blossom Phantom', airDate: '7 Nov 2010', arc: 'Neue DC', mechas: ['Valsione', 'Cybuster', 'Fairlion'], summary: 'Ouka Nagisa y el escuadrón escolar ejecutan una operación letal mientras el Hagane defiende el continente.' },
          { id: 'ti-07', num: 7, title: 'Infiltrador Negro', origTitle: 'Black Infiltrator', airDate: '14 Nov 2010', arc: 'Shadow-Mirror', mechas: ['Ashsaviour', 'Vysaga', 'Alteisen'], summary: 'Axel Almer y Lemon Browning aceleran los planes de Shadow-Mirror para desestabilizar la Federación Terrestre.' },
          { id: 'ti-08', num: 8, title: 'Sirvientes del Pájaro Oscuro', origTitle: 'Servants of the Dark Bird', airDate: '21 Nov 2010', arc: 'Project TD', mechas: ['Altairion', 'Vegalion', 'Hiryu Custom'], summary: 'Ibis Douglas y el Proyecto TD prueban los interceptores de alta velocidad de la serie Lion contra los enemigos.' },
          { id: 'ti-09', num: 9, title: 'Inspector', origTitle: 'Inspector', airDate: '28 Nov 2010', arc: 'Invasión Inspector', mechas: ['Silbelwind', 'Galgau', 'Drukin', 'SRX'], summary: 'Los alienígenas Inspectores (Mekibos, Aguija, Vigagi y Sikalog) irrumpen en el espacio terrestre tomando la base lunar.' },
          { id: 'ti-10', num: 10, title: 'Un Hada Baila bajo la Luna', origTitle: 'A Fairy Dances In The Moonlight', airDate: '5 Dic 2010', arc: 'Invasión Inspector', mechas: ['Fairlion Type-S', 'Fairlion Type-G', 'Cybuster'], summary: 'Latooni y la princesa Shine ejecutan el icónico Royal Heart Breaker con los Fairlion.' },
          { id: 'ti-11', num: 11, title: 'La Hoz de Harpe', origTitle: 'The Harpe Sickle', airDate: '12 Dic 2010', arc: 'Invasión Inspector', mechas: ['Alteisen', 'Weissritter', 'Soulgain', 'Persoenlichkeit'], summary: 'Combate desesperado en el que Excellen es secuestrada por los Einst y el Alteisen queda severamente dañado.' },
          { id: 'ti-12', num: 12, title: 'Shadow Mirror', origTitle: 'Shadow Mirror', airDate: '19 Dic 2010', arc: 'Shadow-Mirror', mechas: ['Angelg', 'Soulgain', 'Zweizergain'], summary: 'Se revela la verdadera identidad de Lamia Loveless (W17) y el origen interdimensional de Shadow-Mirror y Beowulf.' },
          { id: 'ti-13', num: 13, title: 'Exiliados del Paraíso', origTitle: 'Exiles from Paradise', airDate: '26 Dic 2010', arc: 'Crisis Einst', mechas: ['Alteisen Riese', 'Rein Weissritter'], summary: 'Marion Radom reconstruye el Alteisen en el brutal Alteisen Riese, mientras Excellen reaparece corrompida en el Rein Weissritter.' },
          { id: 'ti-14', num: 14, title: 'Con Esos Ojos Puros', origTitle: 'With Those Pure Eyes', airDate: '9 Ene 2011', arc: 'Crisis Einst', mechas: ['Alteisen Riese', 'Rein Weissritter', 'Persoenlichkeit'], summary: 'Duelo inolvidable entre Kyosuke y Excellen: el amor y el Revolving Bunker liberan a Excellen del control Einst.' },
          { id: 'ti-15', num: 15, title: '¡Armamento del Dios de la Guerra, Dygenguar!', origTitle: 'War God\'s Armament Dygenguard!', airDate: '16 Ene 2011', arc: 'Earth Cradle', mechas: ['Dygenguar', 'Aussenseiter', 'Thrudgelmir'], summary: 'Uno de los episodios más legendarios de la historia del anime mecha: Masami Obari desata a Sanger Zonvolt en el Dygenguar frente a Wodan Ymir.' },
          { id: 'ti-16', num: 16, title: 'Only One Crash', origTitle: 'Only One Crash', airDate: '23 Ene 2011', arc: 'Earth Cradle', mechas: ['Dygenguar', 'Aussenseiter', 'Thrudgelmir'], summary: 'Duelo de espadas colosales entre Sanger y Wodan; debut animado del Tatsumaki Zankantou (Aussenseiter Pferd Mode).' },
          { id: 'ti-17', num: 17, title: 'Grito de Acero', origTitle: 'Steel Cry', airDate: '30 Ene 2011', arc: 'Asalto Terrestre', mechas: ['Kurogane', 'Dygenguar', 'Alteisen Riese'], summary: 'El acorazado subterráneo Kurogane emerge para respaldar al Hagane y al Hiryu Custom en la contraofensiva.' },
          { id: 'ti-18', num: 18, title: 'Los Fuegos Invitadores de los Demonios', origTitle: 'The Inviting Fires of Demons', airDate: '5 Feb 2011', arc: 'Choukijin', mechas: ['Grungust Type-3', 'RyuKoOh (Sello)'], summary: 'Kusuha Mizuha y Bullet descubren el santuario antiguo de los Choukijin (RyuOhKi y KoOhKi).' },
          { id: 'ti-19', num: 19, title: 'Aparece RyuKoOh', origTitle: 'RyuKohOh Appears', airDate: '12 Feb 2011', arc: 'Choukijin', mechas: ['RyuKoOh', 'KoRyuOh', 'Kurogane'], summary: 'Despertar apoteósico de RyuKoOh (el Rey Dragón-Tigre) con animación 2D explosiva de Masami Obari.' },
          { id: 'ti-20', num: 20, title: 'El Joven Ave de Presa', origTitle: 'The Young Raptor', airDate: '19 Feb 2011', arc: 'The School Clímax', mechas: ['Wildwürger', 'Wildfalken', 'Raptor'], summary: 'Arado y Seolla se reúnen finalmente ejecutando el Twin Bird Strike en homenaje a Ouka.' },
          { id: 'ti-21', num: 21, title: 'Descansa en la Cuna', origTitle: 'Rest in the Cradle', airDate: '26 Feb 2011', arc: 'Earth Cradle', mechas: ['Granzon', 'Cybuster', 'Dygenguar'], summary: 'Batalla decisiva en Earth Cradle con la intervención estratégica de Shu Shirakawa y el Granzon.' },
          { id: 'ti-22', num: 22, title: 'Es Sabiendo el Momento de Caer', origTitle: 'It Is by Knowing the Time to Fall', airDate: '5 Mar 2011', arc: 'Ofensiva White Star', mechas: ['Angelg', 'Soulgain', 'Alteisen Riese'], summary: 'Enfrentamiento emocional definitivo entre Lamia, Lemon Browning y Axel Almer en el corazón de Shadow-Mirror.' },
          { id: 'ti-23', num: 23, title: 'El Corazón de un Ángel Caído', origTitle: 'The Heart of a Fallen Angel', airDate: '12 Mar 2011', arc: 'Ofensiva White Star', mechas: ['Dikastes', 'Silbelwind', 'SRX'], summary: 'Caída de Wendolo y los Inspectores; Mekibos realiza una elección inesperada ante la verdadera amenaza Einst.' },
          { id: 'ti-24', num: 24, title: 'Hacia la Estrella Demoníaca Blanca', origTitle: 'To the White Demonic Star', airDate: '19 Mar 2011', arc: 'Clímax Final', mechas: ['Zweizergain', 'Alteisen Riese', 'Rein Weissritter', 'SRX'], summary: 'Asalto final a White Star: la coalición completa OG enfrenta a Vindel Mauser en su colosal Zweizergain.' },
          { id: 'ti-25', num: 25, title: 'Lo que Quedó Atrás', origTitle: 'What Has Passed Away', airDate: '26 Mar 2011', arc: 'Clímax Final', mechas: ['Stern Regisseur', 'Alteisen Riese', 'Dygenguar', 'RyuKoOh'], summary: 'El núcleo supremo Stern Regisseur amenaza con absorber la dimensión entera; todos los ases desatan sus ataques definitivos.' },
          { id: 'ti-26', num: 26, title: '¡Atraviesa! ¡Más Rápido que Ese Tipo!', origTitle: 'Pierce Through! Faster than That Guy!', airDate: '2 Abr 2011', arc: 'Final & Guiño OG Gaiden', mechas: ['Alteisen Riese', 'Rein Weissritter', 'SRX', 'Compatible Kaiser (Cameo)'], summary: 'Gran desenlace contra Stern Regisseur con Rampage Ghost al máximo y un épico cameo final de Fighter Roar y Compatible Kaiser anticipando OG Gaiden.' }
        ]
      },

      // =======================================================================
      // 3. SUPER ROBOT WARS OG: THE ANIMATION (OVA, 2005 · 3 EPISODIOS)
      // =======================================================================
      {
        id: 'the-animation',
        code: 'THE ANIMATION (OVA)',
        title: 'Super Robot Wars OG: The Animation',
        jpTitle: 'スーパーロボット大戦ORIGINAL GENERATION THE ANIMATION',
        format: 'OVA Original (3 Episodios de 30 min)',
        years: 'May 2005 – Dic 2005',
        studio: 'Brain\'s Base',
        director: 'Jun Kawagoe (川越淳)',
        adaptationOf: 'Historia Original Post-OG2 (luego adaptada a juego en SRW OG Gaiden, PS2 2007)',
        animationStyle: 'Animación 2D de Alto Presupuesto OVA (Estudio de Getter Robo Armageddon)',
        heroArt: './assets/landing/og-kaida-alteisen.jpg',
        music: {
          op: ['OP: "Meikyuu no Prisoner" (迷宮のプリズナー) — JAM Project'],
          ed: ['ED1: "Protect You" — JAM Project (Ep. 1)', 'ED2: "Name of the Truth" — JAM Project (Ep. 2)', 'ED3: "Hoshizora no Requiem" — JAM Project (Ep. 3)']
        },
        synopsis: 'El primer anime oficial de Super Robot Wars Original Generation (estrenado en 2005, un año antes que Divine Wars). Cronológicamente transcurre DESPUÉS de OG2 / The Inspector y narra el siniestro "Incidente Bartoll": el científico Jurgen desata un enjambre de máquinas autónomas impulsadas por mentes humanas secuestradas (el Sistema ODE), obligando al ATX Team, al SRX Team, a Cybuster y a Lamia a librar una batalla desesperada.',
        homeVideo: [
          '3 Volúmenes DVD Edición Limitada (Bandai Visual, 2005) — Incluían figuras coleccionables en miniatura, folletos técnicos de diseño y cajas metálicas/slipcase.',
          'Edición DVD USA por ADV Films (2006) con doblaje oficial al inglés (único anime OG con doblaje oficial en inglés!).',
          'Reeditado en Japón en formato Blu-ray Disc Box conmemorativo.'
        ],
        episodes: [
          { id: 'ova-01', num: 1, title: 'El Enjambre de los Bartoll', origTitle: 'Swarm of the Bartoll (バルトールの群れ)', airDate: '27 May 2005', arc: 'Incidente Bartoll', mechas: ['Alteisen Riese', 'Rein Weissritter', 'Bartoll', 'Wildwürger'], summary: 'Durante una exhibición civil, cientos de máquinas autónomas Bartoll se salen de control atacando bases federales y secuestrando pilotos veteranos.' },
          { id: 'ova-02', num: 2, title: 'Personas = Piezas', origTitle: 'People = Parts (人＝部品)', airDate: '26 Ago 2005', arc: 'Incidente Bartoll', mechas: ['R-1', 'R-2 Powered', 'R-3 Powered', 'Cybuster', 'Angelg'], summary: 'El equipo descubre el horror del Sistema ODE creado por Jurgen: los Bartoll utilizan pilotos humanos capturados (incluyendo miembros del equipo) como procesadores biológicos.' },
          { id: 'ova-03', num: 3, title: 'Prisionero del Laberinto', origTitle: 'Prisoner of the Maze (迷宮の囚人)', airDate: '23 Dic 2005', arc: 'Incidente Bartoll', mechas: ['Alteisen Riese', 'Rein Weissritter', 'SRX', 'Cybuster', 'R-GUN Powered'], summary: 'Asalto final a la fortaleza del Sistema ODE. Alteisen Riese, SRX y Cybuster desatan todo su arsenal para liberar a los pilotos atrapados antes de que el planeta sea asimilado.' }
        ]
      }
    ],

    // =========================================================================
    // RAREZAS, CURIOSIDADES Y DIFERENCIAS CANON (ANIME VS VIDEOJUEGOS)
    // =========================================================================
    rarities: [
      {
        tag: 'RAREZA HISTÓRICA #1',
        title: 'The Animation (2005) ocurrió PRIMERO en Anime y LUEGO se adaptó a Videojuego',
        detail: 'Es el único caso inverso en toda la franquicia SRW: Banpresto estrenó primero el OVA de 3 episodios (Incidente Bartoll) en 2005 cuando OG2 acababa de salir en GBA, y dos años después (2007) reescribió y amplió esa misma trama como la primera mitad jugable de Super Robot Wars OG Gaiden en PlayStation 2.'
      },
      {
        tag: 'ESTILO & POLÉMICA',
        title: 'El salto de 3D CG (Divine Wars) al 2D puro de Masami Obari (The Inspector)',
        detail: 'En 2006, Divine Wars (OLM) apostó por mechas en 3D CG para abaratar combates semanales, lo que dividió a los fans. Para la secuela de 2010 (The Inspector), el productor Takanobu Terada fichó a Masami Obari y volvió a la animación 2D 100% dibujada a mano, convirtiendo escenas como el debut de Dygenguar (Ep. 15) y RyuKoOh (Ep. 19) en iconos absolutos del anime mecha.'
      },
      {
        tag: 'EPISODIO OCULTO',
        title: 'El Episodio 26 de Divine Wars nunca se emitió en televisión',
        detail: 'Titulado "Sorezore no Michi" (El Camino de Cada Uno), fue producido exclusivamente como bono en el Volumen 9 del DVD japonés (octubre 2007). Sirve como puente narrativo oficial entre OG1 y OG2.'
      },
      {
        tag: 'DOBLAJE EXCLUSIVO',
        title: 'The Animation OVA es el ÚNICO anime de SRW con doblaje oficial al inglés',
        detail: 'Distribuido en 2006 por ADV Films en Norteamérica, contó con doblaje completo al inglés. Ni Divine Wars ni The Inspector recibieron doblaje inglés posterior (solo subtítulos oficiales).'
      },
      {
        tag: 'CAMEO SECRETO',
        title: 'Compatible Kaiser & Fighter Roar en el cierre de The Inspector (Ep. 26)',
        detail: 'En los minutos finales del episodio 26 de The Inspector aparece un cameo sorpresa de Kota Azuma (Fighter Roar) y Compatible Kaiser — un guiño directo a los eventos de SRW OG Gaiden y a los fans que esperaban una tercera temporada animada.'
      },
      {
        tag: 'LEYENDA MUSICAL',
        title: 'JAM Project como columna vertebral sonora de las 3 producciones',
        detail: 'El supergrupo japonés JAM Project (Hironobu Kageyama, Masaaki Endoh, Hiroshi Kitadani, Masami Okui y Yoshiki Fukuyama) interpretó TODOS los openings de la saga animada OG: "Meikyuu no Prisoner" (OVA), "Break Out" y "RISING FORCE" (Divine Wars), y "MAXON" y "Ryuusei Lovers" (The Inspector).'
      },
      {
        tag: 'DIFERENCIAS CANON',
        title: 'Cambios de guion y destinos de personajes respecto a GBA / PS2',
        detail: 'En The Inspector, algunos personajes y mechas de OG2/OGs reciben cambios de diseño (como la armadura de los Inspectores y el aspecto orgánico de los Einst), se condensan varias rutas paralelas en una sola línea temporal continua y se adelantaron apariciones de unidades como el Huckebein Mk-III Boxer y Fairlion.'
      },
      {
        tag: 'COLECCIONISMO FÍSICO',
        title: 'Ediciones Limitadas DVD/Blu-ray con portadas de Kazue Saito y Drama CDs',
        detail: 'Las tiradas iniciales japonesas de Bandai Visual para The Animation (3 DVDs con mini-figuras), Divine Wars (9 DVDs) y The Inspector (9 Blu-rays con portadas dobles de Kazue Saito/Obari y Drama CDs inéditos) son hoy piezas de vitrina muy buscadas en Mandarake y Yahoo Auctions Japan.'
      }
    ]
  };
})(window);
