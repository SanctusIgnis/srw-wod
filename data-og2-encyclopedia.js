/* SRW WoD — OG2 Official Perfect File Master Dossiers
 * Expediente técnico e histórico exhaustivo para TODOS los 28 mechas y TODOS los 27 personajes
 * (jugables, enemigos y NPCs) de Super Robot Wars Original Generation 2 (GBA, 2005).
 * Fuentes: SRW OG Official Perfect File (Banpresto / MediaWorks, 2007), SRW OG Dengeki Spirits (2013),
 * Manual OG2 GBA, SRW Wiki y Akurasu Wiki.
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  // ===========================================================================
  // A. EXPEDIENTE MAESTRO DE MECHAS DE OG2 (28 UNIDADES)
  // ===========================================================================
  NS.OG2_UNIT_DOSSIER = {
    'angelg': {
      manufacturer: 'Shadow-Mirror (Dimensión Alterna · Laboratorio de Lemon Browning)',
      powerSource: 'Generador de Plasma de alta respuesta + Motor de Salto Dimensional (deshabilitado tras cruzar)',
      armor: 'Aleación ligera de grado espacial Shadow-Mirror (perfil aerodinámico alado)',
      cockpit: 'Cabina de sincronización neuronal dedicada para la serie W (W17)',
      etymology: 'Del inglés "Angel" + sufijo "g" (estética serafínica; designación de prototipo EG-X / A-Series).',
      engineering: 'Unidad de combate de largo y medio alcance diseñada en exclusiva para Lamia Loveless. Emplea un arco de energía Illusion Arrow y el cañón de haces Phantom Phoenix, sacrificando blindaje bruto por una evasión sobresaliente y capacidad de vuelo nativo.',
      combatRecord: 'Cruza desde el universo Shadow-Mirror al inicio de OG2; combate junto al ATX Team tras la infiltración de Lamia y se enfrenta a los Inspectores, Shadow-Mirror y los Einst.',
      trivia: 'Debutó como unidad Real Robot protagonista de Super Robot Wars Advance (GBA, 2001). Su silueta angelical fue diseñada por Kazue Saito.'
    },
    'alteisen-riese': {
      manufacturer: 'Proyecto ATX (Dra. Marion Radom · Reconstrucción en Base Tesla Leicht)',
      powerSource: 'Generador de Plasma de salida extrema + Impulsores Tesla parciales (para contrarrestar el peso)',
      armor: 'Blindaje pesado compuesto reforzado + Chasis PTX-003C reconstruido',
      cockpit: 'Cabina PT reforzada anti-G calibrada exclusivamente a los reflejos de Kyosuke Nanbu',
      etymology: 'Alemán: "Hierro Viejo Gigante" (Riese = Gigante), bautizado por Marion Radom.',
      engineering: 'Reconstrucción radical del Alteisen tras ser destrozado por los Einst. Reemplaza el Revolving Stake por un masivo Revolving Bunker de carga explosiva, el 3-Barrel Machine Cannon por un cañón de 5 cilindros Avalanche Claymore en ambos hombros y añade el Plasmas Horn. Sigue sin poder volar con libertad, pero su potencia de asalto frontal es devastadora.',
      combatRecord: 'Debuta en el rescate de Excellen frente a los Einst y lidera la vanguardia de la Coalición en la Batalla de Earth Cradle, la caída de Shadow-Mirror y la destrucción de Einst Regisseur.',
      trivia: 'Su ataque supremo en pareja con el Rein Weissritter, Rampage Ghost, fue rediseñado con una coreografía explosiva que se volvió insignia de la saga OG.'
    },
    'rein-weissritter': {
      manufacturer: 'Einst (Reconstrucción biomecánica sobre el chasis PTX-007-03C de Marion Radom)',
      powerSource: 'Núcleo Einst fusionado con Generador de Plasma + Tesla Drive evolucionado',
      armor: 'Tejido orgánico-metálico Einst regenerativo (HP Regen nativo) de estética orgánica blanca y dorada',
      cockpit: 'Cabina PT adaptada con interfaz neuronal resonante con Excellen Browning',
      etymology: 'Alemán: "Caballero Blanco Puro" (Rein = Puro).',
      engineering: 'Tras el secuestro de Excellen, los Einst reconfiguran el Weissritter fusionándolo con su propia materia biológica. Obtiene regeneración automática de HP, alas estilizadas de altísima agilidad y el Howling Launcher (capaz de disparar haces de energía Einst penetrantes).',
      combatRecord: 'Inicialmente controlado bajo el influjo Einst contra Kyosuke; una vez liberada Excellen, conserva sus mejoras biomecánicas hasta el fin de la guerra.',
      trivia: 'A diferencia del Alteisen Riese (obra puramente humana), el Rein Weissritter es un híbrido alienígena-terrestre; en OG2 GBA conserva HP Regen (S) de serie.'
    },
    'dygenguar': {
      manufacturer: 'Instituto Tesla Leicht (Dr. Jonathan Kazahara / Bian Zoldark · Proyecto Dynamic General Guardian)',
      powerSource: 'Generador de Plasma de doble núcleo + Sistema de control por captura de movimiento DML (Direct Motion Link)',
      armor: 'Aleación superpesada de titanio-orichalconium sin recubrimiento defensivo pasivo (confía en su espada)',
      cockpit: 'Cabina DML de cuerpo completo que replica literalmente los movimientos de esgrima de Sanger Zonvolt',
      etymology: 'Acrónimo de "Dynamic General Guardian Unit-1" (DGG-XAM1), apodado "El Dios de la Espada que corta el mal".',
      engineering: 'Prototipo experimental diseñado originalmente para combate cuerpo a cuerpo absoluto. Carece de armamento de largo alcance y toda su ofensiva gira en torno a la colosal espada Colossal Blade (Sanshikizankanto), capaz de transformarse en hoja de energía líquida.',
      combatRecord: 'Despierta en Earth Cradle cuando Sanger reclama su destino, destruye a Thrudgelmir y, junto al Aussenseiter de Rätsel, ejecuta el legendario ataque combinado Tatsumaki Zankanto.',
      trivia: 'Fue diseñado por Masami Obari y Kazutaka Miyatake; debutó en Super Robot Wars Alpha 2 (PS2, 2003) antes de integrarse al canon OG.'
    },
    'aussenseiter': {
      manufacturer: 'Instituto Tesla Leicht (Proyecto Dynamic General Guardian · Unidad 2)',
      powerSource: 'Generador de Plasma de alta movilidad + Sistema de Transformación Equina (Pferd Mode)',
      armor: 'Aleación ligera de alta velocidad + Capa balística anti-haces (Schulter Platte)',
      cockpit: 'Cabina DML adaptada al estilo ecuestre y de tiro de precisión de Rätsel Feinschmecker',
      etymology: 'Alemán: "Forastero / Caballo Negro" (en hípica, el competidor inesperado que vence al favorito).',
      engineering: 'DGG-XAM2, concebido como complemento artillero y montura de alta velocidad del Dygenguard. Equipa los dos cañones Lanze Kanone de largo alcance y puede transformarse en Pferd Mode (un corcel mecánico gigante) para que Dygenguard lo monte en el Tatsumaki Zankanto.',
      combatRecord: 'Rescatado en secreto por Elzam bajo la identidad de Rätsel Feinschmecker; acude en auxilio de Sanger y cambia el curso de la batalla contra los Inspectores y Shadow-Mirror.',
      trivia: 'Su tema musical "Trombe!" sobrescribe automáticamente la música de casi cualquier jefe en la saga SRW — una broma canónica conocida como el "Efecto Trombe Override".'
    },
    'wildwurger': {
      manufacturer: 'Proyecto ATX / Mao Industries (Dr. Kirk Hamill & Dra. Marion Radom · Serie PTX-015)',
      powerSource: 'Generador de Plasma + Tesla Drive integrado (operación aérea sostenida)',
      armor: 'Blindaje Jacket Armor desmontable (puede eyectar la armadura pesada para ganar velocidad extrema)',
      cockpit: 'Cabina PT de respuesta directa con interfaz optimizada para pilotos de "The School"',
      etymology: 'Alemán: "Alcaudón Salvaje" (Wild = Salvaje, Würger = Alcaudón, ave rapaz carnicera).',
      engineering: 'Personal Trooper de asalto cercano concebido como sucesor espiritual del Alteisen pero con vuelo real. Equipa el Stag Beetle Crusher en el brazo derecho y el cañón de impacto M90 Assault Machine Gun; al desprender su Jacket Armor revela un chasis ultra-ágil.',
      combatRecord: 'Asignado a Arado Balanga tras escapar de The School; forma dúo letal con el Wildfalken de Seolla ejecutando el ataque combinado Twin Bird Strike.',
      trivia: 'Originalmente planeado por Banpresto para debutar en OG2; su diseño mezcla la brutalidad del Alteisen con la agilidad moderna de la línea PTX.'
    },
    'wildfalken': {
      manufacturer: 'Proyecto ATX / Mao Industries (Serie PTX-016 · Gemelo del Wildwurger)',
      powerSource: 'Generador de Plasma de alta aceleración + Tesla Drive de empuje vectorial',
      armor: 'Aleación ultraligera aerodinámica (prioriza velocidad punta y evasión)',
      cockpit: 'Cabina PT de combate aéreo de alta precisión',
      etymology: 'Alemán: "Halcón Salvaje" (contraparte aérea y veloz del Wildwurger).',
      engineering: 'Unidad hermana del Wildwurger diseñada bajo la filosofía del Weissritter: combate a media y larga distancia con el rifle Oxtongue Rifle y cuchillas de plasma Roche Saber para intercepciones rápidas.',
      combatRecord: 'Pilotado por Seolla Schweizer bajo órdenes de Aguila Setme hasta que Arado logra liberarla del condicionamiento de The School; desde entonces lucha con el ATX Team.',
      trivia: 'El diseño conjunto Wildwurger + Wildfalken fue bautizado internamente como el "Proyecto Bilk / Twin Bird" para relevar al binomio Alteisen/Weissritter.'
    },
    'ashsaviour': {
      manufacturer: 'Shadow-Mirror (Dimensión Alterna · Producción de élite de Lemon Browning)',
      powerSource: 'Generador de Plasma de alto rendimiento + Impulsores de vuelo direccional',
      armor: 'Blindaje balanceado de aleación militar Shadow-Mirror con recubrimiento anti-beam',
      cockpit: 'Cabina de combate táctica compatible con drones autónomos Sword Breaker',
      etymology: 'Inglés: "Salvador de las Cenizas" (Ash + Saviour), reflejando el mundo devastado de Shadow-Mirror.',
      engineering: 'Unidad Real Robot multipropósito armada con el Halberd Launcher, Gun Rapier y sus icónicos drones remotos Sword Breaker (capaces de rodear y pulverizar objetivos a distancia). Extremadamente equilibrado en ofensiva, alcance y movilidad.',
      combatRecord: 'Unidad secreta desbloqueable en OG2 GBA si se cumplen los requisitos de Lamia/Axel; también es empleado por tropas de élite de Shadow-Mirror.',
      trivia: 'Debutó en Super Robot Wars Advance (2001) como una de las opciones de protagonista Real Robot junto al Angelg y el Vysaga.'
    },
    'vysaga': {
      manufacturer: 'Shadow-Mirror (Prototipo único de combate silencioso · Laboratorio de Lemon Browning)',
      powerSource: 'Generador de Plasma silencioso con sistema de camuflaje óptico (Afterimage / Bunshin)',
      armor: 'Aleación ligera de carbono-titanio optimizada para velocidad hipersónica y sigilo',
      cockpit: 'Cabina de interfaz refleja para artes marciales y esgrima de alta velocidad',
      etymology: 'Posible derivación de "Visage" / "Baisaga" (estética ninja/samurái oscura).',
      engineering: 'El prototipo más escurridizo de Shadow-Mirror: integra generador de imágenes residuales (Bunshin / Double Image), escudo de energía y la katana Rekka Blade capaz de ejecutar el ataque supremo Koujin Sen.',
      combatRecord: 'Unidad secreta de alto prestigio en OG2 GBA (exclusiva de ruta/requisitos estrictos de Lamia); rivaliza en velocidad con los mejores Real Robots de la Federación.',
      trivia: 'En SRW Advance (GBA) era el mecha secreto más codiciado; en OG2 GBA es una de las recompensas más buscadas por los veteranos.'
    },
    'ryukooh': {
      manufacturer: 'Antigua Civilización / Choukijin (Fusión mística de RyuOhKi y KoOhKi sobre el Grungust Type-3)',
      powerSource: 'Energía Espiritual Choukijin (Qi / Fuerza Vital de los Cuatro Símbolos)',
      armor: 'Caparazón vivo Choukijin con capacidad de autorreparación y barrera espiritual',
      cockpit: 'Santuario neural interno controlado por Kusuha Mizuha mediante resonancia espiritual',
      etymology: 'Chino/Japonés: "Rey Dragón-Tigre" (Ryu = Dragón, Ko = Tigre, Oh = Rey).',
      engineering: 'Super Robot místico nacido cuando las máquinas vivientes RyuOhKi y KoOhKi absorben al Grungust Type-3. El RyuKoOh prioriza fuerza bruta, defensa colosal y poder elemental de fuego/tierra, culminando en la espada Ryuo Ha Zan Ken.',
      combatRecord: 'Resurge en OG2 cuando Kusuha y Bullet enfrentan las fuerzas de Earth Cradle y los Einst, convirtiéndose en uno de los pilares de daño pesado del equipo.',
      trivia: 'Inspirado en la mitología china de los Cuatro Símbolos (Dragón Azul y Tigre Blanco); debutó originalmente en Super Robot Wars Alpha (PS1, 2000).'
    },
    'koryuoh': {
      manufacturer: 'Antigua Civilización / Choukijin (Forma invertida de RyuKoOh: KoOhKi dominante)',
      powerSource: 'Energía Espiritual Choukijin en modo cinético de alta velocidad',
      armor: 'Blindaje articulado flexible optimizado para artes marciales supersónicas',
      cockpit: 'Santuario neural interno liderado por Brooklyn "Bullet" Luckfield',
      etymology: 'Chino/Japonés: "Rey Tigre-Dragón" (invierte la jerarquía poniendo al Tigre al frente).',
      engineering: 'Transformación alternativa del RyuKoOh donde KoOhKi asume el control principal. Sacrifica parte del blindaje y el vuelo sostenido para ganar velocidad extrema, evasión y combos devastadores de artes marciales como Sonic Javelin y Tyrant Over Break.',
      combatRecord: 'Alterna en pleno combate con el RyuKoOh según las necesidades tácticas de Kusuha y Bullet durante toda la campaña de OG2.',
      trivia: 'Puede cambiar de forma en cualquier turno sin perder Moral, lo que lo convierte en una de las unidades más versátiles de OG2 GBA.'
    },
    'huckebein-mk3-l': {
      manufacturer: 'Mao Industries (Desarrollo conjunto con Proyecto SRX · Serie RTX-011L)',
      powerSource: 'Motor Tronium de segunda generación (compacto y estabilizado, sin el riesgo del Black Hole Engine)',
      armor: 'Aleación Z.O. ligera de alta resistencia',
      cockpit: 'Cabina PT modular compatible con sistemas AM (Boxer y Gunner)',
      etymology: 'Huckebein (del cuervo de mala suerte de Wilhelm Busch) Mark III Type-L ("Left" / unidad asignada a Ryoto Hikawa).',
      engineering: 'Evolución definitiva de la serie Huckebein. Diseñado como núcleo modular capaz de acoplarse tanto a la armadura de combate cuerpo a cuerpo AM Boxer como a la plataforma aérea de artillería AM Gunner.',
      combatRecord: 'Pilotado por Ryoto Hikawa tras el robo de la unidad Type-R por los Inspectores; combate en todos los frentes clave de OG2.',
      trivia: 'Debido a disputas de diseño visual similares a Gundam, la línea Huckebein fue omitida del Official Perfect File 2007 y posteriormente reemplazada en el anime por la serie Exbein.'
    },
    'huckebein-mk3-boxer': {
      manufacturer: 'Mao Industries (Acoplamiento RTX-011L + Módulo AMPT-01A Boxer)',
      powerSource: 'Motor Tronium del Mk-III reforzado por condensadores de impacto del módulo Boxer',
      armor: 'Exoesqueleto pesado AM Boxer con guanteletes de impacto cinético',
      cockpit: 'Cabina Mk-III con actuadores de fuerza ampliados para combate cuerpo a cuerpo',
      etymology: 'Boxer ("Boxeador"), en referencia a su estilo de combate de puños y patadas de alto tonelaje.',
      engineering: 'Transforma al ágil Huckebein Mk-III en un coloso cuerpo a cuerpo de blindaje superior. Su ataque definitivo G-Sword Diver combina aceleración gravitatoria con un corte masivo de energía.',
      combatRecord: 'Una de las armas más letales de Ryoto Hikawa en OG2 para derribar jefes de alto HP en distancias cortas.',
      trivia: 'Si el módulo Boxer es destruido en batalla, el Huckebein Mk-III se eyecta intacto y puede seguir combatiendo como unidad base.'
    },
    'huckebein-mk3-gunner': {
      manufacturer: 'Mao Industries (Acoplamiento RTX-011 + Plataforma AMPT-02G Gunner)',
      powerSource: 'Motor Tronium del Mk-III + Generadores de haz de la plataforma Gunner',
      armor: 'Chasis aerodinámico Gunner con barrera defensiva anti-proyectiles',
      cockpit: 'Cabina doble sincronizada (piloto del Mk-III + artillero copiloto en la plataforma Gunner)',
      etymology: 'Gunner ("Artillero"), configuración aérea de bombardeo de largo alcance.',
      engineering: 'Acopla el Huckebein Mk-III sobre una nave artillera de alta velocidad equipada con el Full Impact Cannon, capaz de disparar descargas masivas de energía a gran distancia.',
      combatRecord: 'Opera con dos pilotos simultáneos (idealmente Ryoto + Rio o Ryusei + copiloto), duplicando la reserva de Spirit Commands en un solo despliegue.',
      trivia: 'El concepto de "mobile armor de acoplamiento trasero" rinde homenaje directo al Gundam GP03 Dendrobium y al G-Defenser.'
    },
    'huckebein-mk3-trombe': {
      manufacturer: 'Mao Industries (Unidad RTX-011R personalizada en negro y rojo por Elzam / Rätsel)',
      powerSource: 'Motor Tronium estabilizado con ajuste manual de salida',
      armor: 'Aleación Z.O. pintada con el esquema icónico negro, rojo y dorado de la casa Branstein',
      cockpit: 'Cabina PT recalibrada al estilo agresivo de Rätsel Feinschmecker',
      etymology: 'Alemán/Francés: "Trombe" ("Tornado / Tromba"), nombre tradicional de las monturas personales de Elzam.',
      engineering: 'Versión personalizada de la segunda unidad Mk-III con mayor movilidad base y respuesta de disparo afinada, equipada con el Gravicon System y el Fang Slasher.',
      combatRecord: 'Utilizado por Rätsel antes de recibir el Aussenseiter, demostrando superioridad técnica frente a los Armored Modules de los Inspectores.',
      trivia: 'Al igual que el Guarlion Trombe y el Aussenseiter, activa automáticamente la melodía "Trombe!" en cada combate.'
    },
    'astelion': {
      manufacturer: 'Instituto Tesla Leicht (Proyecto TD — Dr. Filio Presti · Unidad RAM-005)',
      powerSource: 'Tesla Drive de ultra-alta salida + Propulsores de maniobra espacial',
      armor: 'Aleación ultraligera espacial (diseño sin compromiso para velocidad hipersónica)',
      cockpit: 'Cabina biplaza en tándem (Ibis Douglas como piloto, Tsugumi Takakura como operadora de sistemas)',
      etymology: 'Del griego "Asterion" (Estrella / Constelación de los Perros de Caza).',
      engineering: 'Armored Module experimental del Proyecto TD concebido para vuelos interestelares de alta velocidad. Alcanza aceleraciones que pocos humanos pueden soportar sin perder el conocimiento y ejecuta la temible Maneuver GRaMXs.',
      combatRecord: 'Llevado al límite por Ibis Douglas y Tsugumi para cumplir el sueño del Dr. Filio Presti y enfrentar a Sleigh Presty.',
      trivia: 'Debutó en Super Robot Wars Alpha 2; en OG2 GBA su combinación de dos pilotos con Spirit Commands de apoyo y altísima evasión lo hace un as aéreo.'
    },
    'altairion': {
      manufacturer: 'Instituto Tesla Leicht (Proyecto TD — Unidad RAM-006 / Evolución directa del Astelion)',
      powerSource: 'Doble Tesla Drive sincronizado con núcleo de propulsión espacial de rango interestelar',
      armor: 'Aleación aeroespacial avanzada capaz de resistir reentradas y maniobras de alta gravedad',
      cockpit: 'Cabina biplaza de alta resistencia G (Ibis Douglas y Tsugumi Takakura)',
      etymology: 'De "Altair" (la estrella más brillante de la constelación del Águila) + sufijo "-lion" de los Armored Modules.',
      engineering: 'La culminación del Proyecto TD en OG2. Supera al Astelion en empuje, autonomía y potencia de fuego, introduciendo ataques de hipervelocidad como el Sonic Slicer y el Ultimate Maneuver.',
      combatRecord: 'Sustituye al Astelion en la segunda mitad de OG2 y encabeza las intercepciones espaciales contra los Inspectores y el crucero White Star.',
      trivia: 'En futuras entregas de la saga OG (2nd OG) se combina con el Vegalion de Sleigh para formar el colosal Hyperion.'
    },
    'fairlion-s': {
      manufacturer: 'Instituto Tesla Leicht / Principado de Riksent (Dr. Filio Presti · Unidad AM-006S)',
      powerSource: 'Tesla Drive miniaturizado de respuesta instantánea',
      armor: 'Aleación ultraligera con estética de vestido gótico-loli (diseñada deliberadamente para ocultar su letalidad)',
      cockpit: 'Cabina AM compacta de alta sensibilidad',
      etymology: 'Inglés: "Fairy" (Hada) + "Lion" (serie Armored Module) · Type-S ("Silver" / Latooni).',
      engineering: 'Uno de los mechas más pequeños y difíciles de impactar de toda la saga OG (tamaño S). A pesar de su apariencia delicada, posee aceleración brutal, Sonic Driver y el ataque combinado Royal Heart Breaker junto al Fairlion Type-G.',
      combatRecord: 'Pilotado por Latooni Subbota en OG2; junto a Shine Hausen forma un dúo casi intocable en el campo de batalla.',
      trivia: 'Su diseño causó sensación entre los fans por romper todos los moldes militares tradicionales de la línea Armored Module.'
    },
    'fairlion-g': {
      manufacturer: 'Instituto Tesla Leicht / Principado de Riksent (Dr. Filio Presti · Unidad AM-006G)',
      powerSource: 'Tesla Drive miniaturizado calibrado para combate sincronizado',
      armor: 'Aleación ultraligera con acabado dorado/blanco (emblema real de Riksent)',
      cockpit: 'Cabina AM personalizada para la princesa Shine Hausen',
      etymology: 'Fairlion Type-G ("Gold" / unidad gemela del Type-S).',
      engineering: 'Gemelo técnico del Fairlion Type-S, construido expresamente para operar en pareja con Latooni. Combina evasión extrema con la capacidad precognitiva de Shine para esquivar fuego concentrado.',
      combatRecord: 'Desplegado por Shine Hausen en defensa de la Federación y en el ataque combinado Royal Heart Breaker.',
      trivia: 'En OG2 GBA ambos Fairlion se benefician enormemente de la habilidad de soporte y del tamaño S para actuar como cebos invencibles.'
    },
    'grungust-type3': {
      manufacturer: 'Instituto Tesla Leicht (Dr. Jonathan Kazahara · Serie SRG-03)',
      powerSource: 'Generador de Plasma de altísima salida con arquitectura modular tri-separable',
      armor: 'Blindaje superpesado VG Alloy (Variable Geometry) de nueva generación',
      cockpit: 'Cabina biplaza modular (en OG2 operada inicialmente por Bullet y Kusuha antes del despertar del RyuKoOh)',
      etymology: 'Grungust ("Grün" + "Gust") Type-3, tercera generación de la línea Super Robot terrestre.',
      engineering: 'Super Robot de combate pesado capaz de separarse en los módulos G-Bison y G-Raptor. Equipa el Drill Boost Knuckle y el colosal cañón de energía Omega Blaster.',
      combatRecord: 'Sirve como unidad de choque de la Coalición en OG2 y como recipiente temporal en la resurrección del RyuKoOh.',
      trivia: 'En OG2 GBA puede quedar disponible como unidad independiente de refuerzo para pilotos de tipo Super Robot.'
    },
    'giganscudo-duro': {
      manufacturer: 'Ejército de la Federación Terrestre (Actualización del prototipo DC / Proyecto Gigan)',
      powerSource: 'Generador de Plasma de alto tonelaje + Amplificador de Campo Gravitatorio (G-Territory)',
      armor: 'Blindaje colosal ultra-reforzado con escudo frontal masivo tipo fortaleza móvil',
      cockpit: 'Cabina Super Robot reforzada (pilotada por Tasuku Shinguji)',
      etymology: 'Italiano/Latín: "Gigan" (Gigante) + "Scudo" (Escudo) + "Duro" (Fortificado).',
      engineering: 'Evolución definitiva del Giganscudo de OG1. Incorpora el campo de gravedad defensivo G-Territory (anula daño bajo/medio) y los enormes brazos Gigant Knuckle / Giga Wide Blaster.',
      combatRecord: 'Actúa como el muro inquebrantable de la Coalición en OG2 bajo el mando de Tasuku Shinguji, absorbiendo los ataques más feroces de los jefes.',
      trivia: 'Gracias a su combinación de blindaje extremo, HP masivo y G-Territory, es considerado el mejor tanque puro de OG2 GBA.'
    },
    'r-blade': {
      manufacturer: 'Mao Industries / Proyecto SRX (Derivado táctico de producción limitada del R-1)',
      powerSource: 'Generador de Plasma estándar de alto rendimiento (sin necesidad de sistema T-Link)',
      armor: 'Aleación ligera de titanio-cerámica (más económica que el Z.O. Armor)',
      cockpit: 'Cabina PT estándar compatible con cualquier piloto experimentado',
      etymology: 'Alblade / R-Blade ("Real Blade", versión estandarizada de combate del R-1).',
      engineering: 'Concebido para llevar la agilidad del R-1 a pilotos no-psychodriver. Mantiene el perfil esbelto y el G-Railgun, aunque prescinde de la transformación en R-Wing y del T-Link System.',
      combatRecord: 'Pilotado por Ryusei Date al comienzo de OG2 mientras el R-1 se encuentra en mantenimiento y pruebas.',
      trivia: 'En japonés se escribe アルブレード (Alblade), aunque la localización oficial de Atlus USA en OG2 GBA lo tradujo como "R-Blade".'
    },
    'srx-og2': {
      manufacturer: 'Proyecto SRX (Dr. Kenzo Kobayashi, Kirk Hamill & Robert H. Ohmiya · Versión Estabilizada OG2)',
      powerSource: 'Motor Tronium estabilizado (R-2) + Doble Amplificador T-Link (R-1 y R-3)',
      armor: 'Aleación Z.O. de grado máximo + Campo Telekinético (T-Link Field)',
      cockpit: 'Triple cabina sincronizada (Ryusei, Rai y Aya) con tres reservas independientes de SP',
      etymology: 'Super Robot Type-X — forma definitiva Variable Formation.',
      engineering: 'En OG2 los ingenieros logran mitigar las restricciones críticas de OG1, permitiendo desplegar al SRX con mayor consistencia y desatar el temible Tenjou Tenga Ichigeki Hissatsu Hou (HTB Cannon) junto al R-GUN Powered.',
      combatRecord: 'Columna vertebral de la ofensiva federal contra los Inspectores, Shadow-Mirror y el núcleo Einst en White Star.',
      trivia: 'Su combinación de tres pilotos con Spirit Commands completos (incluyendo Valor, Strike, Focus y Gain) lo mantiene como el mayor destructor de jefes del juego.'
    },
    'cybuster-og2': {
      manufacturer: 'Reino Sagrado de Langran (La Gias — Espíritu Elemental del Viento, Cyfis)',
      powerSource: 'Motor de Energía Astral (Perpetuum Mobile alimentado por prana y Cyfis)',
      armor: 'Orihalconium mágico de La Gias',
      cockpit: 'Cabina Masouki con asistencia de los familiares Kuro y Shiro',
      etymology: 'Señor Elemental del Viento (Kaze no Masouki Cybuster).',
      engineering: 'Regresa desde La Gias en OG2 con su icónica transformación Cybird, movilidad terrestre/aérea inigualable, el ataque MAP amigo-seguro Cyflash y el Cosmo Nova como técnica definitiva.',
      combatRecord: 'Masaki Andoh cruza nuevamente a la superficie terrestre para frenar la distorsión dimensional causada por Shadow-Mirror y los Einst.',
      trivia: 'Sigue siendo la unidad favorita para limpiar oleadas masivas de enemigos y obtener Battle Masteries de límite de turnos en OG2 GBA.'
    },
    'kurogane': {
      manufacturer: 'Federación Terrestre / Divine Crusaders (Acorazado clase Space Noah · Unidad 2)',
      powerSource: 'Doble Reactor de Fusión + Generador de Campo EOT',
      armor: 'Blindaje de acorazado espacial reforzado + Ariete frontal giratorio Titanium Drill',
      cockpit: 'Puente de mando subterráneo/espacial liderado por el Capitán Lee Linjun (y posteriormente Tetsuya / Daitetsu según la fase)',
      etymology: 'Japonés: "Hierro Negro" (Kurogane), nave gemela del Hagane ("Acero").',
      engineering: 'Segundo acorazado de la clase Space Noah, equipado con un gigantesco taladro frontal capaz de perforar corteza terrestre y cascos enemigos a quemarropa (Titanium Drill) además de sus cañones Tronium Buster.',
      combatRecord: 'Tras las crisis políticas y la deserción del capitán Lee, el Kurogane pasa a servir como nave insignia de apoyo junto al Hagane y el Hiryu Custom en la recta final de OG2.',
      trivia: 'Su ataque de embestida con el taladro gigante se volvió uno de los momentos más memorables de las batallas de acorazados en la saga OG.'
    },
    'soulgain': {
      manufacturer: 'Shadow-Mirror (Prototipo Super Robot de combate cuerpo a cuerpo · Laboratorio de Lemon Browning)',
      powerSource: 'Generador de Plasma de alta compresión + Sistema de Autorreparación directa',
      armor: 'Blindaje pesado bio-metálico de alta densidad con HP Regen nativo',
      cockpit: 'Cabina de combate marcial sincronizada con el estilo agresivo de Axel Almer',
      etymology: 'Inglés: "Soul" (Alma) + "Gain" (Ganancia / Poder), unidad emblema de fuerza bruta.',
      engineering: 'Super Robot de combate cercano puro. Desprecia las armas de fuego convencionales en favor de golpes de energía cinética devastadores: Genbu Kongou Dan, Kirin y Byakko Kou.',
      combatRecord: 'Unidad personal de Axel Almer durante su obsesiva persecución de Kyosuke Nanbu ("Beowulf") a lo largo de toda la campaña de OG2.',
      trivia: 'Debutó como opción Super Robot protagonista en SRW Advance (2001). Su técnica Kirin es famosa por su altísimo multiplicador de crítico y penetración de barreras.'
    },
    'thrudgelmir': {
      manufacturer: 'Earth Cradle / Magus (Prototipo DGG corrompido y asimilado por células Machine Cell)',
      powerSource: 'Generador de Plasma fusionado con tejido auto-regenerativo Machine Cell',
      armor: 'Blindaje orgánico-metálico Machine Cell con regeneración masiva de HP',
      cockpit: 'Cabina de enlace neural dedicada a Wodan Ymir',
      etymology: 'Mitología nórdica: "Thrudgelmir", el gigante de escarcha hijo de Ymir (a juego con el nombre de su piloto, Wodan Ymir).',
      engineering: 'Versión monstruosa y biomecánica del concepto Grungust/DGG. Empuña el hacha-espada colosal Zankanto (en su forma orgánica) y proyecta zarcillos Machine Cell capaces de empalar unidades enteras.',
      combatRecord: 'Guardián absoluto de Earth Cradle y de Sophia Nate (Magus); protagoniza uno de los duelos de espadas más legendarios de la historia de SRW contra el Dygenguard de Sanger.',
      trivia: 'Su estética infernal y su duelo contra Sanger Zonvolt son considerados el clímax emocional de la línea de Earth Cradle en OG2.'
    },
    'persoenlichkeit': {
      manufacturer: 'Einst (Unidad personal creada para Alfimi, espejo biomecánico del Weissritter)',
      powerSource: 'Núcleo de Energía Einst de regeneración continua',
      armor: 'Caparazón biomecánico Einst carmesí y hueso con HP Regen y EN Regen integrados',
      cockpit: 'Interfaz directa orgánica fusionada con el sistema nervioso de Alfimi',
      etymology: 'Alemán: "Personalidad" (Persönlichkeit), simbolizando el anhelo de Alfimi por comprender la individualidad humana.',
      engineering: 'Unidad sumamente ágil y resistente que refleja la silueta del Weissritter pero con estética orgánica oscura. Dispara descargas Einst y ejecuta el devastador ataque Mabui-dachi.',
      combatRecord: 'Pilotado por Alfimi en sus constantes encuentros con Kyosuke y Excellen, hasta su sacrificio final frente a Einst Regisseur.',
      trivia: 'A pesar de ser enemigo durante casi todo OG2, en futuras entregas (OG Gaiden / 2nd OG) Alfimi y el Persoenlichkeit pasan a ser aliados jugables.'
    }
  };

  // ===========================================================================
  // B. EXPEDIENTE BIOGRÁFICO MAESTRO DE PERSONAJES DE OG2 (27 PERSONAJES)
  // ===========================================================================
  NS.OG2_PILOT_DOSSIER = {
    'lamia': {
      seiyuu: 'Ai Shimizu',
      callsign: 'W17 (Shadow-Mirror) / Infiltrada del ATX Team',
      origin: 'Androide de combate serie W creada por Lemon Browning en el universo paralelo Shadow-Mirror. Enviada a la dimensión principal para infiltrarse en el ATX Team y preparar el golpe de Vindel Mauser.',
      psychology: 'Inicialmente fría, lógica y con un fallo en su módulo de habla formal japonesa (que le provoca muletillas cómicas), pero al convivir con Kyosuke, Excellen y Bullet desarrolla verdadera empatía y libre albedrío.',
      relationships: ['Lemon Browning (creadora)', 'Axel Almer (rival/compañero W-Series)', 'Kyosuke Nanbu (comandante ATX)', 'Excellen Browning (amiga cercana)', 'Vindel Mauser (ex-líder)'],
      quotes: ['"Soy W17, Lamia Loveless... ¡pero mi corazón ya no pertenece a Shadow-Mirror!"', '"¡Phantom Phoenix, fuego!"'],
      trivia: 'Protagonista femenina original de SRW Advance (GBA, 2001). Su arco de redención es el eje narrativo central de OG2.'
    },
    'kyosuke-og2': {
      seiyuu: 'Toshiyuki Morikawa',
      callsign: 'Alteisen Riese / Comandante del ATX Team',
      origin: 'Veterano de la Guerra DC y L5. En OG2 asume el liderazgo táctico del ATX Team tras los sucesos de OG1, viéndose obligado a enfrentar tanto a su némesis de otra dimensión (Axel) como al secuestro de Excellen por los Einst.',
      psychology: 'Aún más sereno, calculador y protector que en OG1. Conserva su pasión silenciosa por las apuestas de alto riesgo cuando todo parece perdido.',
      relationships: ['Excellen Browning (pareja)', 'Axel Almer (némesis dimensional)', 'Lamia Loveless (subordinada)', 'Alfimi (conexión Einst)', 'Dra. Marion Radom (ingeniera)'],
      quotes: ['"Si el blindaje no aguanta, atravesaré al enemigo antes de que dispare."', '"¡Excellen! ¡Vamos a acabar con esto juntos!"'],
      trivia: 'En el universo de Shadow-Mirror, su contraparte ("Beowulf") fue asimilado por los Einst y se convirtió en una pesadilla imparable, razón por la cual Axel lo odia a muerte.'
    },
    'excellen-og2': {
      seiyuu: 'Yuko Mizutani',
      callsign: 'Rein Weissritter / Subcomandante ATX',
      origin: 'Piloto de élite del ATX Team y sobreviviente del accidente de transbordador que la dejó misteriosamente vinculada a los Einst. En OG2 es secuestrada y remodelada junto al Weissritter antes de ser rescatada por Kyosuke.',
      psychology: 'Usa el humor, el coqueteo y los apodos para mantener la moral alta incluso bajo trauma extremo, ocultando el temor de perder su humanidad frente a la influencia Einst.',
      relationships: ['Kyosuke Nanbu (pareja)', 'Alfimi (vínculo Einst / "hija" espiritual)', 'Lemon Browning (contraparte de otro universo)', 'Lamia Loveless (amiga)'],
      quotes: ['"¡Kyosuke, no te preocupes! Tu caballero blanco siempre vuelve a casa."', '"¡Howling Launcher, modo completo!"'],
      trivia: 'Lemon Browning, la científica jefe de Shadow-Mirror, es literalmente la contraparte alterna de Excellen Browning de esa dimensión.'
    },
    'sanger': {
      seiyuu: 'Kenichi Ono',
      callsign: 'La Espada que Corta el Mal (Dygenguard)',
      origin: 'Ex-líder de los Aggressors y antiguo aliado de Bian Zoldark. En OG2 regresa para impedir que el sistema Magus de Earth Cradle y los remanentes de DC destruyan la civilización.',
      psychology: 'Honor samurái inquebrantable, voz atronadora y devoción absoluta por proteger a los inocentes. No tolera la cobardía ni las medias tintas.',
      relationships: ['Rätsel Feinschmecker / Elzam (hermano de armas)', 'Wodan Ymir (clon / espejo trágico)', 'Rishu Tougou (maestro de esgrima)', 'Bian Zoldark (mentor caído)'],
      quotes: ['"¡Soy Sanger! ¡Sanger Zonvolt! ¡La espada que corta el mal!"', '"¡No hay nada que mi Zankanto no pueda partir en dos!"'],
      trivia: 'Su grito de batalla "Chesto!" proviene del dialecto Satsuma (Kagoshima) y del arte marcial Jigen-ryu.'
    },
    'ratsel': {
      seiyuu: 'Tetsu Inada',
      callsign: 'Rätsel Feinschmecker ("El Misterioso Gourmet") / Trombe',
      origin: 'Identidad encubierta adoptada por Elzam V. Branstein tras la Guerra DC para operar fuera de la jurisdicción de la Federación y apoyar en secreto a Sanger y a la tripulación del Kurogane/Hagane.',
      psychology: 'Aristocrático, teatral, excelente cocinero y estratega frío. Aunque todos sospechan quién es bajo sus gafas oscuras, mantiene el personaje con dignidad impecable.',
      relationships: ['Sanger Zonvolt (compañero inseparable)', 'Raidiese F. Branstein (hermano menor)', 'Leona Garstein (prima)', 'Aussenseiter (su corcel mecánico)'],
      quotes: ['"Soy Rätsel Feinschmecker... un simple viajero que acude donde es necesario."', '"¡Corre, Trombe! ¡Tatsumaki Zankanto!"'],
      trivia: 'En alemán, "Rätsel" significa "Acertijo/Misterio" y "Feinschmecker" significa "Gourmet", reflejando su famosa pasión por la alta cocina.'
    },
    'arado': {
      seiyuu: 'Hiroshi Kamiya',
      callsign: 'Bronzo-28 (The School) / Piloto del Wildwurger',
      origin: 'Huérfano entrenado en la clase más baja ("Bronzo") de la siniestra academia militar The School. Considerado un "fracaso" por sus instructores, escapa y es acogido por el ATX Team.',
      psychology: 'Impulsivo, glotón, optimista y con un corazón enorme. Su tenacidad compensa su falta de talento académico y termina salvando a Seolla del lavado de cerebro.',
      relationships: ['Seolla Schweizer (interés romántico y compañera)', 'Ouka Nagisa (hermana mayor / mentora)', 'Latooni Subbota (compañera de The School)', 'Kyosuke Nanbu (mentor)'],
      quotes: ['"¡Aunque sea un Bronzo, no voy a dejar que te sigan utilizando, Seolla!"', '"¡Twin Bird Strike!"'],
      trivia: 'Junto a Seolla y Ouka, protagoniza la subtrama más emotiva sobre la redención de los niños soldados en OG2.'
    },
    'seolla': {
      seiyuu: 'Yumi Kakazu',
      callsign: 'Bronzo-29 (The School) / Piloto del Wildfalken',
      origin: 'Compañera de clase de Arado en The School. Tras la aparente muerte de Arado, Aguila Setme manipula sus recuerdos para convertirla en una piloto implacable al servicio de los remanentes de DC.',
      psychology: 'Responsable, disciplinada y muy protectora con Arado una vez recupera su memoria; suele regañarlo por su apetito y su temeridad en combate.',
      relationships: ['Arado Balanga (compañero inseparable)', 'Ouka Nagisa (hermana mayor)', 'Aguila Setme (ex-instructora manipuladora)', 'Latooni Subbota (amiga)'],
      quotes: ['"Arado... ¡por fin recuerdo quién soy y por qué lucho!"', '"¡Wildfalken, interceptando objetivo!"'],
      trivia: 'Su ataque combinado Twin Bird Strike con Arado requiere que ambos pilotos estén adyacentes en sus respectivos Wildwurger y Wildfalken.'
    },
    'ibis': {
      seiyuu: 'Akeno Watanabe',
      callsign: 'Shooting Star / Piloto de pruebas del Proyecto TD',
      origin: 'Piloto de pruebas del Instituto Tesla Leicht elegida por el Dr. Filio Presti para llevar al espacio el sueño del Proyecto TD (Astelion y Altairion).',
      psychology: 'Apasionada, terca y a veces consumida por la duda frente al talento natural de Sleigh, pero con una fuerza de voluntad que le permite superar límites humanos de aceleración.',
      relationships: ['Tsugumi Takakura (copiloto y apoyo emocional)', 'Dr. Filio Presti (mentor)', 'Sleigh Presty (rival y amiga)', 'Ryusei Date (colega)'],
      quotes: ['"¡Alcanzaré las estrellas aunque tenga que romper el cielo para lograrlo!"', '"¡Maneuver GRaMXs, aceleración máxima!"'],
      trivia: 'Protagonista de la ruta Real Robot femenina en Super Robot Wars Alpha 2 antes de integrarse a OG2.'
    },
    'tsugumi': {
      seiyuu: 'Yukana',
      callsign: 'Ingeniera y Copiloto del Proyecto TD',
      origin: 'Joven ingeniera brillante del Instituto Tesla Leicht y discípula directa del Dr. Filio Presti. Acompaña a Ibis en la cabina trasera del Astelion y Altairion gestionando el Tesla Drive.',
      psychology: 'Tranquila, analítica y cariñosa; actúa como el ancla emocional de Ibis y la traductora técnica del sueño de Filio.',
      relationships: ['Ibis Douglas (mejor amiga y piloto)', 'Dr. Filio Presti (mentor)', 'Sleigh Presty (conocida del instituto)'],
      quotes: ['"Los datos del Tesla Drive están en verde. ¡Confía en tu instinto, Ibis!"'],
      trivia: 'En OG2 GBA aporta una reserva completa de Spirit Commands de soporte (incluyendo Bless/Focus/Accel según nivel) dentro de la misma unidad que Ibis.'
    },
    'sleigh': {
      seiyuu: 'Miki Nagasawa',
      callsign: 'Calion / Hermana menor de Filio Presti',
      origin: 'Hermana menor del Dr. Filio Presti y prodigio del vuelo de alta velocidad. Al sentirse desplazada cuando Filio elige a Ibis como piloto principal del Astelion, se une temporalmente a la facción rival.',
      psychology: 'Orgullosa, perfeccionista y marcada por el peso del legado de su hermano. Tras comprender los verdaderos deseos de Filio, reconcilia su rivalidad con Ibis.',
      relationships: ['Dr. Filio Presti (hermano mayor)', 'Ibis Douglas (rival y futura compañera)', 'Tsugumi Takakura (colega)'],
      quotes: ['"¡Yo demostraré que soy la única digna de heredar las alas de mi hermano!"'],
      trivia: 'Su diseño y rivalidad con Ibis evolucionan hasta formar un equipo imparable en entregas posteriores (2nd OG).'
    },
    'shine': {
      seiyuu: 'Kumi Sakuma',
      callsign: 'Princesa de Riksent / Fairlion Type-G',
      origin: 'Princesa heredera del Principado europeo de Riksent y poseedora de una misteriosa capacidad precognitiva. Tras sobrevivir a varios atentados, decide tomar los controles del Fairlion Type-G para proteger a sus amigos.',
      psychology: 'Dulce, educada, valiente y sorprendentemente serena bajo fuego enemigo. Su vínculo fraternal con Latooni es inquebrantable.',
      relationships: ['Latooni Subbota (mejor amiga y protectora)', 'Rai Branstein (interés afectivo)', 'Garnet Sandi (amiga)'],
      quotes: ['"No dejaré que el futuro que vi se cumpla... ¡Latooni, vamos juntas!"', '"¡Royal Heart Breaker!"'],
      trivia: 'Su habilidad innata Precognition (Previsión) le otorga bonos de evasión y puntería excepcionales en OG2 GBA.'
    },
    'latooni-og2': {
      seiyuu: 'Riko Hirai',
      callsign: 'Clase-11 (ex-The School) / Fairlion Type-S',
      origin: 'Antigua prodigio de The School rescatada antes de OG1. En OG2 florece por completo: deja atrás su timidez extrema, adopta el Fairlion Type-S y ayuda a liberar a sus antiguos compañeros Arado y Seolla.',
      psychology: 'Reservada pero ferozmente leal. Su precisión de pilotaje es una de las más altas de toda la Federación.',
      relationships: ['Shine Hausen (mejor amiga)', 'Ryusei Date (admiración secreta)', 'Arado & Seolla (ex-compañeros de The School)', 'Garnet Sandi (figura maternal)'],
      quotes: ['"El pasado en The School ya no me define. Ahora lucho por quienes amo."'],
      trivia: 'Con el Fairlion Type-S en OG2 GBA es estadísticamente uno de los pilotos con mayor evasión efectiva de todo el juego.'
    },
    'kusuha-og2': {
      seiyuu: 'Mikako Takahashi',
      callsign: 'Piloto del RyuKoOh / Psychodriver',
      origin: 'Joven con gran potencial psicokinético que en OG1 fue secuestrada por los Aerogaters. En OG2 recupera su vínculo con el Choukijin RyuOhKi y pilota el RyuKoOh junto a Bullet.',
      psychology: 'Amable, empática y con una fortaleza interior sorprendente. Es célebre por preparar su infame "Kusuha Health Drink", una bebida energética de sabor letal.',
      relationships: ['Brooklyn "Bullet" Luckfield (pareja)', 'RyuOhKi (espíritu Choukijin)', 'Ryusei Date (amigo de infancia)', 'Aya Kobayashi (amiga)'],
      quotes: ['"¡RyuOhKi, préstame tu fuerza para proteger a todos!"', '"¡Ryuo Ha Zan Ken!"'],
      trivia: 'El chiste recurrente del "Kusuha Health Drink" es uno de los gags más antiguos y queridos de toda la franquicia SRW.'
    },
    'bullet-og2': {
      seiyuu: 'Tomokazu Sugita',
      callsign: 'Bullet / Piloto del KoRyuOh y Grungust Type-3',
      origin: 'Antiguo miembro del ATX Team entrenado por Kyosuke y Sanger. En OG2 se convierte en el compañero definitivo de Kusuha al mando del KoRyuOh, canalizando su espíritu marcial y su determinación.',
      psychology: 'Directo, noble, testarudo y profundamente devoto de Kusuha. Ha madurado notablemente desde su etapa de novato en OG1.',
      relationships: ['Kusuha Mizuha (pareja)', 'Kyosuke Nanbu (mentor ATX)', 'Sanger Zonvolt (maestro de espada)', 'KoOhKi (espíritu Choukijin)'],
      quotes: ['"¡Yo protegeré la sonrisa de Kusuha aunque tenga que enfrentarme al mundo entero!"', '"¡Tyrant Over Break!"'],
      trivia: 'Su actor de voz, Tomokazu Sugita, es uno de los mayores fans reales de Super Robot Wars y ha colaborado incluso en guiones y podcasts oficiales de la saga.'
    },
    'ryusei-og2': {
      seiyuu: 'Shinichiro Miki',
      callsign: 'R-1 / Piloto Principal del SRX',
      origin: 'Campeón de videojuegos mecha convertido en as Psychodriver del Proyecto SRX. En OG2 lidera el escuadrón SRX frente a la invasión de los Inspectores y la amenaza de Shadow-Mirror.',
      psychology: 'Entusiasta de los super robots, apasionado y valiente, pero ya con la madurez táctica de un veterano de la Guerra L5.',
      relationships: ['Raidiese F. Branstein (mejor amigo)', 'Aya & Mai Kobayashi (compañeras SRX)', 'Ingram Prisken (mentor caído)', 'Kusuha Mizuha (amiga)'],
      quotes: ['"¡Variable Formation! ¡SRX, a toda potencia!"', '"¡Tenjou Tenga Ichigeki Hissatsu Hou!"'],
      trivia: 'En OG2 comienza pilotando el R-Blade antes de recuperar su icónico R-1 y volver a formar el SRX.'
    },
    'ryoto-og2': {
      seiyuu: 'Koki Miyata',
      callsign: 'Piloto de Pruebas de Mao Industries / Huckebein Mk-III',
      origin: 'Antiguo civil reclutado durante la Guerra DC y aprendiz de Rin Mao. En OG2 se consolida como el piloto oficial del Huckebein Mk-III Type-L y de sus configuraciones Boxer y Gunner.',
      psychology: 'Amable, sensato y modesto, pero con reflejos prodigiosos cuando se sienta en un Personal Trooper de alta velocidad.',
      relationships: ['Rio Mei Long (pareja)', 'Rin Mao (mentora)', 'Irmgard Kazahara (tutor)', 'Kirk Hamill (jefe técnico)'],
      quotes: ['"¡Huckebein Mk-III, acoplamiento Boxer completado!"', '"¡No subestimen el poder de Mao Industries!"'],
      trivia: 'Su habilidad innata Telekinesis (nivel bajo) y sus altos stats de disparo/evasión lo hacen ideal tanto para Boxer como para Gunner.'
    },
    'masaki-og2': {
      seiyuu: 'Hikaru Midorikawa',
      callsign: 'Señor Elemental del Viento / Cybuster',
      origin: 'Piloto elegido del Masouki Cybuster procedente del mundo subterráneo de La Gias. En OG2 regresa a la superficie acompañado de sus gatos familiares Kuro y Shiro para detener la crisis dimensional.',
      psychology: 'Impulsivo, de sangre caliente y con un sentido de la orientación catastrófico (se pierde incluso en pasillos rectos), pero con un sentido de la justicia inquebrantable.',
      relationships: ['Kuro & Shiro (familiares)', 'Lune Zoldark (interés romántico)', 'Shu Shirakawa (némesis eterna)', 'Ryusei Date (amigo)'],
      quotes: ['"¡No me perdí, simplemente tomé un atajo dimensional!"', '"¡Cyflash! ¡Cosmo Nova!"'],
      trivia: 'Masaki Andoh y el Cybuster fueron los primeros personajes 100% originales creados por Banpresto en 1991 (SRW 2 NES).'
    },
    'tasuku-og2': {
      seiyuu: 'Kappei Yamaguchi',
      callsign: 'El Chico de la Suerte / Giganscudo Duro',
      origin: 'Piloto de apoyo de la Federación famoso por su suerte sobrenatural y su devoción por Leona Garstein. En OG2 actualiza su Giganscudo al imparable Giganscudo Duro.',
      psychology: 'Alegre, despistado y aparentemente relajado, pero absolutamente implacable cuando debe proteger a Leona o sostener la línea frontal.',
      relationships: ['Leona Garstein (pareja)', 'Katina Tarask (compañera)', 'Russell Bergman (amigo)'],
      quotes: ['"¡Con el blindaje del Giganscudo Duro y mi suerte, nada nos detendrá!"', '"¡Giga Wide Blaster!"'],
      trivia: 'Su habilidad innata Lucky (Suerte) le permite lograr críticos y evasiones improbables incluso pilotando el mecha más pesado del equipo.'
    },
    'gilliam-og2': {
      seiyuu: 'Hideyuki Tanaka',
      callsign: 'Agente de Inteligencia Federal / Helios Olympus',
      origin: 'Misterioso veterano del Escuadrón Aggressors y viajero interdimensional originario de la línea temporal de Hero Senki. En OG2 reconoce de inmediato la amenaza de Shadow-Mirror y el sistema de salto dimensional.',
      psychology: 'Reservado, sereno, observador y portador de secretos que trascienden universos. Actúa siempre un paso por delante de todos.',
      relationships: ['Vindel Mauser (viejo conocido de otra dimensión)', 'Sanger Zonvolt & Kai Kitamura (ex-Aggressors)', 'Elzam V. Branstein (aliado)'],
      quotes: ['"Esta distorsión... Shadow-Mirror ha vuelto a cruzar el umbral."', '"¡Gespenst Type-RV, entrando en acción!"'],
      trivia: 'Gilliam Yeager es el nexo viviente entre los juegos clásicos de Banpresto (Hero Senki, SRW 4) y el universo moderno de Original Generation.'
    },
    'ouka': {
      seiyuu: 'Mikako Takahashi',
      callsign: 'Clase-01 (The School) / Piloto del Rapiecage',
      origin: 'La estudiante más brillante y trágica de The School, hermana mayor adoptiva de Arado, Seolla y Latooni. Sometida a drogas experimentales Geas por Aguila Setme para elevar su rendimiento al límite fatal.',
      psychology: 'Cariñosa, noble y dispuesta a sacrificarse por los pequeños de su clase. Incluso bajo el dolor físico del condicionamiento, lucha por recuperar su voluntad.',
      relationships: ['Arado Balanga (hermano menor adoptivo)', 'Seolla Schweizer (hermana menor)', 'Latooni Subbota (compañera)', 'Aguila Setme (verdugo)'],
      quotes: ['"Arado... Seolla... prometan que vivirán libres lejos de este lugar."'],
      trivia: 'Su destino trágico en el Rapiecage es una de las escenas más conmovedoras de todo OG2 (y de toda la saga OG).'
    },
    'axel': {
      seiyuu: 'Nobutoshi Canna',
      callsign: 'Comandante de Asalto Shadow-Mirror / Soulgain',
      origin: 'As indiscutible de las fuerzas especiales Shadow-Mirror en su dimensión alterna. Su odio hacia Kyosuke Nanbu nace del trauma causado por "Beowulf" (el Kyosuke corrompido de su mundo).',
      psychology: 'Orgulloso, feroz, obsesivo y con un extraño sentido del honor guerrero. A medida que avanza OG2, empieza a dudar de la locura de Vindel Mauser.',
      relationships: ['Kyosuke Nanbu (némesis obsesiva)', 'Lamia Loveless (compañera / traidora)', 'Lemon Browning (aliada cercana)', 'Vindel Mauser (comandante)'],
      quotes: ['"¡Beowulf! ¡Esta vez te aplastaré con mis propias manos!"', '"¡Soulgain! ¡Kirin!"'],
      trivia: 'Originalmente el protagonista masculino de SRW Advance (GBA, 2001); convertirlo en antagonista rival en OG2 fue uno de los giros más celebrados por los fans.'
    },
    'wodan': {
      seiyuu: 'Kenichi Ono',
      callsign: 'La Espada de Magus / Thrudgelmir',
      origin: 'Clon genético de Sanger Zonvolt creado en el universo Shadow-Mirror (identificado como W15) y programado para proteger a Sophia Nate (el sistema Magus de Earth Cradle).',
      psychology: 'Lacónico, implacable y atormentado por ecos de la memoria de Sanger. Encuentra su propia identidad y honor al enfrentarse a Sanger en un duelo definitivo.',
      relationships: ['Sanger Zonvolt (original y rival definitivo)', 'Sophia Nate / Magus (protegida)', 'Vindel Mauser (creador/comandante)'],
      quotes: ['"¡Soy Wodan Ymir! ¡La espada que protege a Magus!"', '"¡Ven, Sanger Zonvolt! ¡Veamos qué hoja es más fuerte!"'],
      trivia: 'Comparte actor de voz (Kenichi Ono) con Sanger Zonvolt; su nombre une a Wodan (Odín) e Ymir de la mitología nórdica.'
    },
    'alfimi': {
      seiyuu: 'Yuko Mizutani',
      callsign: 'Emisaria Einst / Persoenlichkeit',
      origin: 'Entidad humanoide creada por la conciencia colectiva Einst a partir de los datos genéticos y recuerdos de Excellen Browning tras su accidente de transbordador.',
      psychology: 'Etérea, melancólica y fascinada por el concepto humano del amor y la individualidad. Habla en tono pausado y siente una profunda devoción hacia Kyosuke.',
      relationships: ['Excellen Browning (molde original)', 'Kyosuke Nanbu (objeto de devoción)', 'Einst Regisseur (creador)'],
      quotes: ['"Kyosuke... quiero entender qué es lo que los humanos llaman corazón."'],
      trivia: 'Comparte seiyuu (Yuko Mizutani) con Excellen Browning y debutó en Super Robot Wars Impact (PS2, 2002).'
    },
    'vindel': {
      seiyuu: 'Kenji Utsumi',
      callsign: 'Comandante Supremo de Shadow-Mirror / Zweizergain',
      origin: 'Líder de la facción rebelde Shadow-Mirror en el universo paralelo. Convencido de que la paz debilita a la humanidad, cruza a la dimensión principal para instaurar un estado de guerra perpetua que fuerce la evolución.',
      psychology: 'Carismático, implacable, darwinista social extremo y estratega brillante. Cree sinceramente que el caos eterno es la única salvación de la especie humana.',
      relationships: ['Lemon Browning (mano derecha)', 'Axel Almer (campeón)', 'Gilliam Yeager (viejo enemigo)', 'Lamia Loveless (creación)'],
      quotes: ['"La paz es estancamiento. ¡Solo en las llamas del conflicto evoluciona la humanidad!"'],
      trivia: 'Su mecha final, el Zweizergain, es uno de los jefes más difíciles de todo OG2 GBA gracias a su HP Regen y su ataque Code Kirin.'
    },
    'echidna': {
      seiyuu: 'Michiko Neya',
      callsign: 'W16 (Shadow-Mirror) / Asesina Encubierta',
      origin: 'Androide de combate de la serie W creada por Lemon Browning justo antes que Lamia (W17). Se infiltra en la Federación y apoya las operaciones encubiertas de Shadow-Mirror.',
      psychology: 'Fría, obediente y letalmente eficiente; a diferencia de Lamia, jamás cuestiona su naturaleza de máquina ni la voluntad de Vindel.',
      relationships: ['Lamia Loveless (hermana menor W17)', 'Lemon Browning (creadora)', 'Vindel Mauser (comandante)'],
      quotes: ['"W17, has fallado en tu propósito. Procederé a eliminarte."'],
      trivia: 'Su nombre proviene de Equidna, la ninfa monstruosa de la mitología griega conocida como la "Madre de todos los monstruos".'
    },
    'mekibos': {
      seiyuu: 'Tetsuya Iwanaga',
      callsign: 'Comandante de los Inspectores / Grayterkin',
      origin: 'Líder diplomático y militar de la fuerza de avanzada alienígena conocida como los Inspectores (provenientes del Imperio Zuvorg). Enviado para evaluar y subyugar a la Tierra antes de que su tecnología EOT sea una amenaza.',
      psychology: 'Aristocrático, razonable y menos cruel que sus colegas Aguija, Sikalog o Vigagi. Respeta el coraje humano y evita masacres innecesarias cuando es posible.',
      relationships: ['Wendolo (hermano mayor y líder supremo)', 'Vigagi, Sikalog & Aguija (comandantes subordinados)', 'Ryusei Date (adversario respetado)'],
      quotes: ['"Interesante... los habitantes de este planeta poseen una voluntad digna de respeto."'],
      trivia: 'Inspirado en los enemigos clásicos de Super Robot Wars 3 (SNES, 1993), donde Mekibos era el antagonista más honorable de los Inspectores.'
    },
    'kenzo-og2': {
      seiyuu: 'Eiji Maruyama',
      callsign: 'Director Científico del Proyecto SRX',
      origin: 'Padre de Aya y Mai Kobayashi y genio creador del sistema psicokinético T-Link. En OG2 supervisa el mantenimiento del SRX, la estabilidad del Motor Tronium y el análisis de la amenaza Einst.',
      psychology: 'Científico brillante, reservado y cargado de remordimiento por el peso que sus experimentos impusieron sobre sus propias hijas.',
      relationships: ['Aya Kobayashi (hija mayor)', 'Mai Kobayashi (hija menor)', 'Kirk Hamill (colega)', 'Robert H. Ohmiya (colaborador)'],
      quotes: ['"El sistema T-Link no es solo tecnología; responde al vínculo entre quienes pilotan."'],
      trivia: 'En OG2 logra finalmente estabilizar las secuelas psicológicas de Mai, permitiéndole integrarse plenamente al equipo.'
    }
  };
})(window);
