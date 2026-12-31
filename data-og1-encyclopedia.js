/* SRW WoD — OG1 Official Perfect File Master Dossiers
 * Expediente técnico e histórico exhaustivo para TODOS los 36 mechas y TODOS los 37 personajes
 * (jugables, enemigos y NPCs) de Super Robot Wars Original Generation (GBA, 2002).
 * Fuentes: SRW OG Official Perfect File (Enterbrain), Manual GBA, SRW Wiki y Akurasu Wiki.
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  // ===========================================================================
  // A. EXPEDIENTE MAESTRO DE MECHAS DE OG1 (36 UNIDADES)
  // ===========================================================================
  NS.OG1_UNIT_DOSSIER = {
    'r-1': {
      manufacturer: 'Proyecto SRX (Dr. Kenzo Kobayashi / Robert H. Ohmiya · EFG)',
      powerSource: 'Generador de Plasma compacto + Sistema T-Link (amplificador psicokinético)',
      armor: 'Aleación Z.O. (Zol Orichalconium) de peso ligero',
      cockpit: 'Cabina PT con interfaz neural T-Link System',
      etymology: 'Real Personal Trooper Type-1 ("Real" por su agilidad y tamaño PT estándar).',
      engineering: 'Diseñado como unidad de combate cercano, alta movilidad y reconocimiento. Puede transformarse en el caza R-Wing para despliegue rápido y forma la cabeza y el núcleo superior del SRX.',
      combatRecord: 'Estrenado por Ryusei Date en la Guerra DC; clave en los duelos contra Tenzan y en la formación del SRX frente a Divine Crusaders y los Aerogaters en L5.',
      trivia: 'Su movimiento T-Link Knuckle canaliza la telequinesis de Ryusei a través de un campo de fuerza; fue inspirado en los mechas clásicos de transformación de los años 80.'
    },
    'r-2-powered': {
      manufacturer: 'Proyecto SRX (EFG / Instituto de Investigación EOT)',
      powerSource: 'Motor Tronium (prototipo EOT de altísima densidad energética)',
      armor: 'Aleación Z.O. Reforzada (blindaje pesado de artillería)',
      cockpit: 'Cabina PT estándar reforzada (no requiere Psychodriver)',
      etymology: 'Real Personal Trooper Type-2 Powered (con módulos Plus Parts de soporte artillero).',
      engineering: 'Artillero de media y larga distancia encargado de albergar el Motor Tronium que alimenta al SRX completo. Los módulos Powered añaden el Hi-Zol Launcher y escudos de hombro masivos.',
      combatRecord: 'Pilotado con precisión quirúrgica por Raidiese F. Branstein; vital para destruir acorazados DC y proveer la energía del SRX.',
      trivia: 'Su desarrollo costó la vida del padre y la pérdida de la mano derecha de Rai durante un accidente previo del Motor Tronium.'
    },
    'r-3-powered': {
      manufacturer: 'Proyecto SRX (Dr. Kenzo Kobayashi · EFG)',
      powerSource: 'Generador de Plasma + Amplificador Psicokinético T-Link (Tipo Avanzado)',
      armor: 'Aleación Z.O. ligera + Campo Telekinético (T-Link Field)',
      cockpit: 'Cabina T-Link de sincronización cerebral completa',
      etymology: 'Real Personal Trooper Type-3 Powered (unidad de mando psíquico y piernas/alas del SRX).',
      engineering: 'Especializado en combate a larga distancia mediante Strike Shields telekinéticos. La versión Powered incorpora la enorme unidad dorsal de propulsión y generadores que forman el torso inferior y alas del SRX.',
      combatRecord: 'Pilotado por Aya Kobayashi; funciona como unidad de soporte de largo alcance, barrera defensiva y columna vertebral del SRX.',
      trivia: 'Sus Strike Shields son el equivalente OG a los Funnels de Gundam, pero controlados por telequinesis pura.'
    },
    'srx': {
      manufacturer: 'Proyecto SRX (Dr. Kenzo Kobayashi, Kirk Hamill & Robert H. Ohmiya)',
      powerSource: 'Motor Tronium (R-2) + Doble Sistema T-Link (R-1 y R-3)',
      armor: 'Aleación Z.O. de grado máximo + Campo Telekinético (T-Link Field)',
      cockpit: 'Triple cabina sincronizada (Ryusei al mando táctico, Rai gestión de energía, Aya soporte T-Link)',
      etymology: 'Super Robot Type-X ("Variable Formation" — fusión de los tres Real Personal Troopers).',
      engineering: 'Concebido como el arma definitiva de la humanidad contra invasores alienígenas. En OG1 GBA presenta un límite operativo crítico (coste extremo de EN y dependencia de Moral 130+ para combinar), pero su potencia de fuego no tiene rival.',
      combatRecord: 'Despierta en la recta final de la Guerra DC y se consagra en la Operación SRW y el asalto a White Star con el HTB Cannon.',
      trivia: 'Su ataque supremo Tenjou Tenga Ichigeki Hissatsu Hou (HTB Cannon) requiere al R-GUN Powered en modo Metal Genocider.'
    },
    'r-gun-powered': {
      manufacturer: 'Proyecto SRX / Mao Industries (supervisado por Ingram Prisken)',
      powerSource: 'Motor Tronium compacto + Convertidor de Energía Metálica',
      armor: 'Aleación Z.O. ligera de alta maniobrabilidad',
      cockpit: 'Cabina PT de respuesta directa (compatible con T-Link)',
      etymology: 'Real Personal Trooper Gunner Type ("R-GUN").',
      engineering: 'Unidad de soporte artillero capaz de transformarse en el cañón gigante "Metal Genocider Mode" para ser empuñado por el SRX. La versión Powered añade el Hi-Twin Launcher.',
      combatRecord: 'Originalmente pilotado por Ingram antes de su defección; si se derriba en el Cap. 30, Viletta Vadim y Mai Kobayashi lo llevan al clímax de L5.',
      trivia: 'En OG1 GBA conservarlo en el Cap. 30 es uno de los secretos más importantes de toda la campaña.'
    },
    'alteisen': {
      manufacturer: 'Proyecto ATX (Base Langley — Dra. Marion Radom)',
      powerSource: 'Generador de Plasma de alto torque (sin tecnología alienígena EOT)',
      armor: 'Blindaje pesado compuesto + Chasis Gespenst Mk-II modificado',
      cockpit: 'Cabina PT reforzada contra impactos G extremos',
      etymology: 'Alemán: "Hierro Viejo" / "Chatarra" (bautizado con ironía por Marion Radom).',
      engineering: 'Filosofía "todo o nada": sacrifica vuelo, equilibrio y largo alcance para montar un Revolving Stake en el brazo derecho, Square Claymore en los hombros y un Heat Horn frontal. Solo Kyosuke puede domar su centro de gravedad desequilibrado.',
      combatRecord: 'Símbolo absoluto de la Ruta Kyosuke y del ATX Team; lidera la defensa de Langley, la caída de DC y el asalto a White Star.',
      trivia: 'Debutó en SRW Compact 2 (WonderSwan, 2000). En OG2 evoluciona al legendario Alteisen Riese tras el asalto de los Einst.'
    },
    'weissritter': {
      manufacturer: 'Proyecto ATX (Base Langley — Dra. Marion Radom)',
      powerSource: 'Generador de Plasma ligero + Tesla Drive integrado (vuelo nativo)',
      armor: 'Aleación ligera de titanio-cerámica (prioriza evasión sobre blindaje)',
      cockpit: 'Cabina PT de alta visibilidad y control de tiro',
      etymology: 'Alemán: "Caballero Blanco" (contraparte directa del Alteisen).',
      engineering: 'Diseñado sobre el chasis Gespenst Mk-II para operar en binomio con el Alteisen: cubre media y larga distancia con su Oxtongue Launcher (modos B, E y W) y compensa la falta de movilidad aérea de Kyosuke.',
      combatRecord: 'Pilotado por Excellen Browning en toda la campaña; juntos ejecutan el ataque combinado Rampage Ghost.',
      trivia: 'Su diseño alado y su cañón Oxtongue se convirtieron en uno de los íconos más queridos de Banpresto.'
    },
    'cybuster': {
      manufacturer: 'Reino Sagrado de Langran (La Gias — Familia Real / Wendy Rasm Iknart)',
      powerSource: 'Motor de Energía Astral (Perpetuum Mobile conectado al Espíritu Elemental del Viento, Cyfis)',
      armor: 'Orihalconium mágico de La Gias (auto-reparable con prana)',
      cockpit: 'Cabina Masouki con enlace pránico directo y familiares (Kuro y Shiro)',
      etymology: 'Cybuster ("Cyber" + "Buster", Señor Elemental del Viento / Kaze no Masouki).',
      engineering: 'Unidad mágica de otro mundo capaz de transformarse en Cybird, volar a velocidades supersónicas y barrer mapas enteros con Cyflash (MAP amigo-seguro que NO daña aliados).',
      combatRecord: 'Llega desde La Gias persiguiendo a Shu Shirakawa y apoya decisivamente a la flota terrestre en ambas rutas de OG1.',
      trivia: 'Debutó en Super Robot Wars 2 (NES, 1991), siendo el primer mecha original protagonista en la historia de toda la franquicia.'
    },
    'valsione': {
      manufacturer: 'Instituto EOTI / Divine Crusaders (Dr. Bian Zoldark)',
      powerSource: 'Generador de Plasma de alta respuesta + Amplificador psíquico',
      armor: 'Aleación ligera flexible de articulación antropomórfica',
      cockpit: 'Cabina de seguimiento de movimiento directo (DML)',
      etymology: 'Femenino de "Valsion" (creado personalmente por Bian para su hija Lune).',
      engineering: 'Construido con silueta femenina y rostro expresivo para que Lune aceptara pilotarlo. Posee una evasión sobresaliente, Divine Arm y el potente ataque MAP Psy Blaster.',
      combatRecord: 'Tras la derrota de Bian, Lune lleva el Valsione a la coalición terrestre para combatir a los Aerogaters.',
      trivia: 'En SRW 3 y EX ya era famoso por su apariencia única de mecha femenino sin casco.'
    },
    'grungust': {
      manufacturer: 'Proyecto Grungust (Instituto Tesla Leicht — Dr. Jonathan Kazahara)',
      powerSource: 'Generador de Plasma dual de alta salida',
      armor: 'Aleación Z.O. (blindaje Super Robot puro)',
      cockpit: 'Cabina de transformación triple (Grungust / Wing Gust / Gust Lander)',
      etymology: 'Nombre original creado para SRW 4 (1995), pilar de la línea Super Robot de Banpresto.',
      engineering: 'Super Robot clásico transformable en caza (Wing Gust) y tanque (Gust Lander). Armado con la gigantesca espada Keiryuuken (Calamity Sword) y el cañón de pecho Final Beam.',
      combatRecord: 'Pilotado por Irmgard Kazahara; también obtenible como unidad extra secreta en Ruta Kyosuke (Cap. 37).',
      trivia: 'Fue el Super Robot original seleccionable en SRW 4 (1995), contraparte directa del Huckebein.'
    },
    'grungust-type2': {
      manufacturer: 'Instituto Tesla Leicht (Dr. Jonathan Kazahara / Dra. Marion Radom)',
      powerSource: 'Generador de Plasma mejorado + Núcleo T-Link experimental',
      armor: 'Aleación Z.O. de segunda generación',
      cockpit: 'Cabina Super Robot compatible con Psychodrivers (doble transformación con G-Hawk)',
      etymology: 'Grungust Nishiki (Tipo-2), evolución estilizada y más ágil del Grungust original.',
      engineering: 'Sacrifica la transformación en tanque para ganar movilidad, velocidad y compatibilidad con la espada Shishioh Blade / Maxi Blaster.',
      combatRecord: 'Pilotado por Brooklyn "Bullet" Luckfield y Kusuha Mizuha durante la Guerra DC y el arco L5.',
      trivia: 'Debutó en Super Robot Wars Alpha (2000) como Super Robot protagonista.'
    },
    'grungust-type0': {
      manufacturer: 'Instituto Tesla Leicht / Bian Zoldark (Prototipo N.º 0)',
      powerSource: 'Reactor de Plasma de potencia extrema',
      armor: 'Blindaje Z.O. ultra-pesado (sin sistemas de transformación)',
      cockpit: 'Cabina de combate cuerpo a cuerpo directo',
      etymology: 'Grungust Reishiki (Tipo-0), el prototipo primigenio diseñado para combate con espada gigante.',
      engineering: 'Elimina los mecanismos de transformación para reforzar al máximo la estructura y empuñar la Colossal Blade (Zankantou), capaz de partir acorazados de un tajo.',
      combatRecord: 'La montura icónica de Sanger Zonvolt durante su etapa en OG1.',
      trivia: 'Precursor directo de la serie DGG (Dynamic General Guardian) — Dygenguard — en OG2.'
    },
    'schutzwald': {
      manufacturer: 'Mao Industries / Federación Terrestre (Rama de Artillería Pesada)',
      powerSource: 'Generador de Plasma estándar de alto rendimiento',
      armor: 'Blindaje compuesto pesado con escudo montado',
      cockpit: 'Cabina PT de control de fuego multipropósito',
      etymology: 'Alemán: "Bosque Protector" (Schutz + Wald).',
      engineering: 'Personal Trooper especializado en apoyo de fuego pesado, cañones gemelos en hombros y gran resistencia estructural.',
      combatRecord: 'Usado como unidad de soporte artillero y primera línea resistente por el equipo ATX/Federación.',
      trivia: 'Su diseño robusto contrasta con la silueta estilizada del Wildraubtier y Huckebein.'
    },
    'wildschwein': {
      manufacturer: 'Mao Industries (Prototipo de evaluación previo al Huckebein)',
      powerSource: 'Generador de Plasma estándar',
      armor: 'Aleación titánica ligera de prueba',
      cockpit: 'Cabina PT de alta respuesta',
      etymology: 'Alemán: "Jabalí" (Wildschwein).',
      engineering: 'Prototipo ágil que sirvió de banco de pruebas para el armamento Circle Zanber y el rifle de haz de la serie Huckebein.',
      combatRecord: 'Pilotado inicialmente por Ingram Prisken y luego heredado por el equipo aliado como excelente Real Robot versátil.',
      trivia: 'Uno de los mechas más rentables de OG1 por su bajo coste de mejora y gran precisión.'
    },
    'gespenst-mk2-m': {
      manufacturer: 'Mao Industries / Federación Terrestre',
      powerSource: 'Generador de Plasma de producción en masa',
      armor: 'Aleación de titanio estándar',
      cockpit: 'Cabina PT universal (estándar federal)',
      etymology: 'Alemán: "Fantasma" / "Espectro" (Mk-II Mass Production).',
      engineering: 'Columna vertebral del ejército federal. Muy equilibrado, con 3 ranuras de partes y gran capacidad de W-Gauge para personalizarlo con armas equipables.',
      combatRecord: 'Pilotado por Latooni, Katina, Russell, Giada y Kai en distintas fases de OG1.',
      trivia: 'Los modelos personalizados (rojo de Katina, azul de Russell) destacan por sus colores de escuadrón.'
    },
    'gespenst-mk2-tt': {
      manufacturer: 'Proyecto SRX / Mao Industries (Unidad de Pruebas T-Link)',
      powerSource: 'Generador de Plasma + Sensor T-Link experimental',
      armor: 'Aleación ligera federal',
      cockpit: 'Cabina de evaluación Psychodriver',
      etymology: 'Gespenst Mk-II Type-TT (T-Link Test).',
      engineering: 'Banco de pruebas para pilotos con habilidades telekinéticas antes de pasar al R-1 o R-3.',
      combatRecord: 'Utilizado en las misiones iniciales de evaluación del equipo SRX.',
      trivia: 'Permite probar armas T-Link a bajo coste energético en los primeros capítulos.'
    },
    'huckebein-008l': {
      manufacturer: 'Mao Industries (Proyecto Huckebein — Unidad 008L)',
      powerSource: 'Motor de Agujero Negro (Black Hole Engine — Tecnología EOT)',
      armor: 'Aleación Z.O. ligera de alto rendimiento',
      cockpit: 'Cabina PT de élite',
      etymology: 'Alemán: "Hans Huckebein" (el cuervo de la mala suerte, alusión al accidente del 008R).',
      engineering: 'Unidad secreta legendaria equipada con el Black Hole Cannon y Leap Slasher. Altísima movilidad y poder de fuego concentrado.',
      combatRecord: 'Secreto emblemático del Cap. 37 en ambas rutas de OG1 (Ingram en Ryusei / Viletta+R-GUN en Kyosuke).',
      trivia: 'Es el descendiente directo del Huckebein original de SRW 4 (1995).'
    },
    'hagane': {
      manufacturer: 'Federación Terrestre (Astillero Espacial — Clase Space Noah N.º 2)',
      powerSource: 'Reactor de Fusión / Motor Tronium auxiliar (tras mejora de mitad de campaña)',
      armor: 'Blindaje multicapa de acorazado + E-Field',
      cockpit: 'Puente de mando principal (Capitán Daitetsu Minase / 1.er Oficial Tetsuya Onodera)',
      etymology: 'Japonés: "Acero" (鋼 — Hagane).',
      engineering: 'Acorazado espacial clase Space Noah capaz de operar en atmósfera y espacio. En OG1 GBA equipa Homing Missile, Impact Cannon y el devastador Tronium Buster Cannon (sin arma MAP en OG1 GBA).',
      combatRecord: 'Nave insignia de la Ruta Ryusei y fortaleza flotante durante la Operación SRW y White Star.',
      trivia: 'Subir de nivel al Capitán Daitetsu rematando jefes con el Hagane es requisito clave para Hero\'s Mark / Steel Soul.'
    },
    'hiryu-custom': {
      manufacturer: 'Federación Terrestre (Crucero Clase Hiryu reconstruido con EOT)',
      powerSource: 'Reactor de Plasma de crucero + Propulsores de alta maniobrabilidad espacial',
      armor: 'Blindaje naval reforzado + Beam Coat (rango S en Espacio)',
      cockpit: 'Puente de mando (Capitana Lefina Enfield / 1.er Oficial Sean Webley)',
      etymology: 'Japonés: "Dragón Volador Modificado" (ヒリュウ改).',
      engineering: 'Más ágil y rápido que el Hagane, especializado en operaciones espaciales (rango S en Espacio). Equipa Homing Missile y Gravity Impact Cannon (sin arma MAP en OG1 GBA).',
      combatRecord: 'Nave insignia de la Ruta Kyosuke; sobrevive al asalto inicial y lidera la contraofensiva en el espacio.',
      trivia: 'La combinación de Cheer/Bless de Lefina con Accel/Guard de Sean lo convierte en el mejor soporte táctico de OG1.'
    },
    'huckebein-mk2': {
      manufacturer: 'Mao Industries (Kirk Hamill — Sucesor seguro del 008)',
      powerSource: 'Generador de Plasma de alta densidad (reemplaza el inestable Black Hole Engine)',
      armor: 'Aleación ligera de alto rendimiento + G-Territory / Chakram Shooter',
      cockpit: 'Cabina PT de segunda generación',
      etymology: 'Huckebein Mark II (RTX-010).',
      engineering: 'Conserva la agilidad extrema del 008 eliminando el riesgo de colapso gravitatorio. Armado con Chakram Shooter y G-Impact Cannon.',
      combatRecord: 'Pilotado por Bullet, Ryoto y Rio en distintos arcos; uno de los Real Robots más completos de OG1.',
      trivia: 'Debutó en SRW Alpha (2000) como Real Robot protagonista.'
    },
    'huckebein-mk2-trombe': {
      manufacturer: 'Mao Industries (Unidad 002 personalizada para Elzam V. Branstein)',
      powerSource: 'Generador de Plasma afinado para sobrecarga de empuje',
      armor: 'Aleación ligera pintada en negro y carmesí ("Trombe")',
      cockpit: 'Cabina calibrada para reflejos de as',
      etymology: 'Alemán: "Trombe" (Tornado / Torbellino — sello personal de Elzam).',
      engineering: 'Versión superior del Mk-II con mayor movilidad, movimiento base y ajustes de precisión para exprimir el G-Impact Cannon.',
      combatRecord: 'Montura insignia de Elzam tras unirse a la coalición terrestre.',
      trivia: 'Su tema musical "Trombe!" es famoso en toda la comunidad SRW por sobrescribir incluso los temas de los jefes finales.'
    },
    'huckebein-mk2-m': {
      manufacturer: 'Mao Industries (Modelo de Producción en Masa)',
      powerSource: 'Generador de Plasma estándar',
      armor: 'Aleación estándar ligera',
      cockpit: 'Cabina PT universal',
      etymology: 'Huckebein Mk-II Mass Production.',
      engineering: 'Versión simplificada y económica del Mk-II que conserva gran movilidad y versatilidad W-Gauge.',
      combatRecord: 'Desplegado en la segunda mitad de OG1 como mejora directa sobre los Gespenst Mk-II M.',
      trivia: 'Excelente plataforma para pilotos de soporte con armas equipables como Photon Rifle o Shishioh Blade.'
    },
    'wildraubtier': {
      manufacturer: 'Mao Industries / Federación Terrestre (PT Transformable)',
      powerSource: 'Generador de Plasma ligero con propulsores de vuelo',
      armor: 'Aleación aeroespacial ligera',
      cockpit: 'Cabina PT/Caza bi-modo',
      etymology: 'Alemán: "Bestia de Presa Salvaje" (Wild + Raubtier).',
      engineering: 'Personal Trooper transformable en caza de alta velocidad. Sobresale en evasión, movilidad y ataques rápidos post-movimiento.',
      combatRecord: 'Usado en misiones de intercepción aérea y reconocimiento en OG1.',
      trivia: 'Su modo Flyer permite cruzar mapas extensos en pocos turnos para asegurar Battle Masteries.'
    },
    'gespenst-mk2-s': {
      manufacturer: 'Mao Industries (Variante de Asalto Pesado — Kai Kitamura)',
      powerSource: 'Generador de Plasma reforzado',
      armor: 'Blindaje pesado Tipo-S',
      cockpit: 'Cabina PT de asalto cercano',
      etymology: 'Gespenst Mk-II Type-S (Strength / Assault).',
      engineering: 'Variante secreta de la Ruta Ryusei (Cap. 40) equipada con Mega Blaster Cannon y el icónico puñetazo Jet Magnum.',
      combatRecord: 'Se une en la recta final de OG1 como uno de los mejores rematadores cuerpo a cuerpo.',
      trivia: 'Homenaje directo al Gespenst original de Hero Senki (1992) y al estilo marcial de Kai.'
    },
    'gespenst-mk2-r': {
      manufacturer: 'Mao Industries (Variante de Alta Movilidad — Gilliam Yeager)',
      powerSource: 'Generador de Plasma afinado para aceleración',
      armor: 'Aleación ligera Tipo-R (Response)',
      cockpit: 'Cabina PT de respuesta instantánea',
      etymology: 'Gespenst Mk-II Type-R (Rapid / Response).',
      engineering: 'Maximiza movilidad y precisión, ideal para explotar la habilidad Genius de Gilliam y el arma Neutron Beam.',
      combatRecord: 'Utilizado por Gilliam y Viletta durante las operaciones de inteligencia federal.',
      trivia: 'Con partes de movilidad alcanza evasiones cercanas al 100%.'
    },
    'gespenst-type-r': {
      manufacturer: 'Mao Industries (PTX-001 — El Primer Personal Trooper de la Historia)',
      powerSource: 'Generador de Plasma prototipo original',
      armor: 'Chasis PTX-001 restaurado y afinado por Gilliam',
      cockpit: 'Cabina PT original con sensores avanzados',
      etymology: 'PTX-001 Gespenst Type-R (unidad secreta exclusiva de Ruta Kyosuke).',
      engineering: 'El legendario prototipo original de toda la línea Personal Trooper. Equipado con Neutron Beam y gran movilidad.',
      combatRecord: 'Secreto exclusivo de Ruta Kyosuke (subir a Gilliam a Nv. 23+ antes del fin del Cap. 19 → llega en Cap. 31).',
      trivia: 'Su número de serie PTX-001 lo convierte en una reliquia histórica dentro del lore de OG.'
    },
    'gespenst-type-s': {
      manufacturer: 'Mao Industries (PTX-002 — Prototipo de Fuerza)',
      powerSource: 'Generador de Plasma de alto rendimiento',
      armor: 'Blindaje reforzado PTX-002',
      cockpit: 'Cabina PT de combate cerrado',
      etymology: 'PTX-002 Gespenst Type-S.',
      engineering: 'Hermano pesado del Type-R enfocado en ataques físicos directos y resistencia en primera línea.',
      combatRecord: 'Base de diseño para los futuros Gespenst Mk-II S y el concepto del Alteisen.',
      trivia: 'Junto al Type-R representa el origen dual (Velocidad vs Fuerza) de todos los PT federales.'
    },
    'guarlion-custom': {
      manufacturer: 'Divine Crusaders (Serie Armored Module — Versión de Ases)',
      powerSource: 'Tesla Drive de alto rendimiento (vuelo nativo superior)',
      armor: 'Aleación ligera aerodinámica',
      cockpit: 'Cabina AM de respuesta extrema',
      etymology: 'Guard + Lion (evolución de élite del Lion estándar de DC).',
      engineering: 'Armored Module de altísima velocidad armado con Sonic Breaker (perfora barreras a velocidad supersónica) y Railgun.',
      combatRecord: 'Pilotado por Leona Garstein y Tenzan Nakajima; obtenible como unidad secreta en el Cap. 24.',
      trivia: 'Su ataque Sonic Breaker es uno de los más elegantes y rentables de todo OG1.'
    },
    'guarlion-trombe': {
      manufacturer: 'Divine Crusaders (Personalizado por Elzam V. Branstein)',
      powerSource: 'Tesla Drive sobrecargado',
      armor: 'Blindaje negro y rojo carmesí con detalles dorados',
      cockpit: 'Cabina AM personalizada',
      etymology: 'Guarlion "Trombe" (montura temporal de Elzam antes del Huckebein Mk-II Trombe).',
      engineering: 'Versión de mando del Guarlion con movilidad y potencia incrementadas para combate en solitario.',
      combatRecord: 'Usado por Elzam en sus primeras apariciones en la Guerra DC.',
      trivia: 'Demuestra la versatilidad de Elzam para dominar tanto Armored Modules como Personal Troopers.'
    },
    'giganscudo': {
      manufacturer: 'Proyecto Giganscudo (Federación Terrestre — Fortaleza Móvil)',
      powerSource: 'Reactor de Plasma dual de gran capacidad',
      armor: 'Blindaje ultra-pesado + G-Territory (barrera gravitatoria)',
      cockpit: 'Cabina blindada de defensa pesada',
      etymology: 'Italiano/Latín: "Escudo Gigante" (Gigan + Scudo).',
      engineering: 'Tanque absoluto de OG1 con enorme HP, armadura descomunal y ataque Giga Knuckle / Sheol.',
      combatRecord: 'Pilotado por Tasuku Shinguji; ancla defensiva perfecta para atraer fuego enemigo y proteger unidades frágiles.',
      trivia: 'En OG2 evoluciona al Giganscudo Duro con mayor arsenal.'
    },
    'calion': {
      manufacturer: 'Divine Crusaders / Proyecto Series 77 (Armored Module de Élite)',
      powerSource: 'Tesla Drive avanzado de maniobra vectorial',
      armor: 'Aleación ligera de ultra-baja resistencia',
      cockpit: 'Cabina AM de combate acrobático',
      etymology: 'Cavalry + Lion (evolución de alta velocidad del Guarlion).',
      engineering: 'AM diseñado para combate aéreo extremo con Sonic Accel y movilidad deslumbrante.',
      combatRecord: 'Unidad rival de élite pilotada por Tenzan Nakajima y comandantes DC en la segunda mitad de OG1.',
      trivia: 'Sirve de puente evolutivo hacia el Fairlion y Siegerlion de OG2.'
    },
    'f-28-messer': {
      manufacturer: 'Federación Terrestre (Caza Táctico Espacial/Atmosférico)',
      powerSource: 'Turbina híbrida aeroespacial',
      armor: 'Fuselaje ligero de caza',
      cockpit: 'Cabina de caza convencional',
      etymology: 'Alemán: "Cuchillo" (Messer).',
      engineering: 'Caza de apoyo rápido utilizado en misiones tempranas antes de la masificación de Personal Troopers.',
      combatRecord: 'Pilotado inicialmente por Garnet Sandi y pilotos federales en los primeros compases de la campaña.',
      trivia: 'Conviene transferir a Garnet a un PT mejorado en cuanto haya chasis disponibles.'
    },
    'lion-type-f': {
      manufacturer: 'Divine Crusaders (Modelo Base Armored Module)',
      powerSource: 'Tesla Drive estándar',
      armor: 'Aleación estándar DC',
      cockpit: 'Cabina AM estándar',
      etymology: 'Lion Type-F (Flight — unidad básica voladora de DC).',
      engineering: 'Primer Armored Module de producción masiva con Tesla Drive que otorgó a DC superioridad aérea inicial sobre la Federación.',
      combatRecord: 'Espina dorsal de las fuerzas de Divine Crusaders durante todo el Acto I y II.',
      trivia: 'Su facilidad de producción explica la rápida expansión militar de Bian Zoldark.'
    },
    'r-gun-rivale': {
      manufacturer: 'Aerogaters / Imperio Ze Balmary (Reconstrucción del R-GUN por Ingram)',
      powerSource: 'Motor Tronium modificado con tecnología balmaria',
      armor: 'Aleación Z.O. + Barrera defensiva Aerogater',
      cockpit: 'Cabina T-Link de sincronización oscura',
      etymology: 'Italiano: "Rival" (R-GUN Rivale — contraparte oscura del R-GUN y del SRX).',
      engineering: 'Transformación corrupta del R-GUN equipada con Axion Buster y Gun Slave telekinéticos.',
      combatRecord: 'Jefe mayor del Arco L5 pilotado por Ingram Prisken frente a sus antiguos alumnos del SRX Team.',
      trivia: 'Su tema musical "Time Diver" es uno de los más emblemáticos de toda la saga OG.'
    },
    'valsion': {
      manufacturer: 'Instituto EOTI / Divine Crusaders (Obra Maestra de Bian Zoldark)',
      powerSource: 'Reactor de Plasma de clase fortaleza',
      armor: 'Blindaje ultra-pesado + Barrera de distorsión',
      cockpit: 'Cabina de mando supremo',
      etymology: 'Derivado de "Val" (poder/valor) — primer jefe final original de SRW 2 (1991).',
      engineering: 'Coloso blindado con armamento Cross Smasher y Mega Graviton Wave diseñado como prueba de fuego para la humanidad.',
      combatRecord: 'Jefe culminante del Arco DC en la Isla Aidoneus pilotado por el propio Bian Zoldark.',
      trivia: 'Representa la prueba definitiva que Bian creó para asegurar que los pilotos terrestres pudieran enfrentar a los Aerogaters.'
    },
    'granzon': {
      manufacturer: 'Shu Shirakawa / Instituto EOTI (Tecnología Antigravitatoria y Agujero Negro)',
      powerSource: 'Motor de Singularidad / Agujero Negro (Perpetuum Mobile)',
      armor: 'Blindaje especial + Distortion Field (reduce drásticamente todo daño)',
      cockpit: 'Cabina singular de control gravitatorio directo',
      etymology: 'Nombre icónico creado por Banpresto para SRW 2 (1991).',
      engineering: 'Una de las máquinas más temidas de toda la historia de SRW: combina Distortion Field, Worm Smasher, Graviton Cannon y el devastador Black Hole Cluster.',
      combatRecord: 'Jefe secreto supremo del Episodio 42 (Star of Hope) en OG1 GBA si acumulas ≥ 33 Battle Masteries.',
      trivia: 'En SRW 3 y EX evoluciona al legendario Neo Granzon, capaz de destruir planetas con Shukutaihou.'
    }
  };

  // ===========================================================================
  // B. EXPEDIENTE MAESTRO DE PILOTOS, ENEMIGOS Y NPCS DE OG1 (37 PERSONAJES)
  // ===========================================================================
  NS.OG1_PILOT_DOSSIER = {
    ryusei: {
      seiyuu: 'Shin-ichiro Miki (三木 眞一郎)',
      callsign: 'SRX-01 / "El Otaku de los Super Robots"',
      origin: 'Estudiante japonés y campeón del juego arcade Burning PT reclutado por Ingram tras demostrar potencial Psychodriver.',
      psychology: 'Apasionado, leal, soñador y fanático enciclopédico de los anime de mechas; en combate su determinación y fe en sus compañeros despiertan un poder telekinético extraordinario.',
      relationships: ['Raidiese F. Branstein (Mejor amigo y rival complementario)', 'Aya Kobayashi (Capitana y mentora)', 'Ingram Prisken (Mentor y traidor)', 'Tenzan Nakajima (Némesis personal)'],
      quotes: ['"¡Si esto es un sueño, no me despierten nunca! ¡T-Link Knuckle!"', '"¡Variable Formation! ¡SRX, a la carga!"'],
      trivia: 'Debutó en Shin Super Robot Wars (PS1, 1996). Su obsesión por nombrar ataques con nombres épicos es un guiño directo a los fans de SRW.'
    },
    rai: {
      seiyuu: 'Ryōtarō Okiayu (置鮎 龍太郎)',
      callsign: 'SRX-02 / "Ice Man"',
      origin: 'Segundo hijo de la noble casa Branstein y hermano menor de Elzam; perdió su mano derecha en el accidente del Motor Tronium.',
      psychology: 'Frío, metódico, disciplinado y autocrítico; bajo su coraza estoica es profundamente protector con Ryusei, Aya y su sobrina Leona.',
      relationships: ['Elzam V. Branstein (Hermano mayor con relación tensa que sana en OG1)', 'Ryusei Date (Compañero inseparable)', 'Leona Garstein (Prima)'],
      quotes: ['"La emoción nubla la puntería; confía en los números y el gatillo."'],
      trivia: 'Su tema "Ice Man" refleja su precisión quirúrgica y su pasado trágico en la familia Branstein.'
    },
    aya: {
      seiyuu: 'Yumi Tōma (冬馬 由美)',
      callsign: 'SRX-03 / Líder de Campo SRX',
      origin: 'Hija mayor del Dr. Kenzo Kobayashi y sujeto de pruebas original del sistema T-Link.',
      psychology: 'Responsable, empática y con gran sentido del deber, aunque carga con secuelas psicológicas y el trauma por la desaparición de su hermana Mai.',
      relationships: ['Dr. Kenzo Kobayashi (Padre)', 'Mai Kobayashi / Levi Tolar (Hermana menor)', 'Ryusei y Rai (Escuadrón SRX)'],
      quotes: ['"¡No dejaré que el Proyecto SRX destruya a nadie más!"'],
      trivia: 'Su evolución emocional al rescatar a Mai de las garras de los Aerogaters es uno de los corazones narrativos de OG1.'
    },
    kyosuke: {
      seiyuu: 'Toshiyuki Morikawa (森川 智之)',
      callsign: 'ATX-01 / "Steel Beowulf"',
      origin: 'Sobreviviente de un accidente aéreo en el que demostró una sangre fría sobrehumana; líder táctico del ATX Team en Langley.',
      psychology: 'Estoico, directo, pragmático y aficionado a las apuestas de alto riesgo; prefiere perforar el problema de frente antes que rodearlo.',
      relationships: ['Excellen Browning (Pareja sentimental y compañera de Rampage Ghost)', 'Dra. Marion Radom (Mentora técnica)', 'Brooklyn Luckfield (Alumno)', 'Sanger Zonvolt (Ex-comandante)'],
      quotes: ['"Si el blindaje enemigo es demasiado grueso, solo hay que perforarlo de frente."', '"Una apuesta arriesgada... pero nunca pierdo."'],
      trivia: 'Debutó en SRW Compact 2 (2000). Su nombre y estilo de combate "todo o nada" lo convirtieron en uno de los protagonistas más populares de toda la saga.'
    },
    excellen: {
      seiyuu: 'Yūko Mizutani (水谷 優子)',
      callsign: 'ATX-02 / "Flapper Girl"',
      origin: 'Sobreviviente del mismo accidente de transbordador que Kyosuke (evento clave que en OG2 revela su vínculo con los Einst).',
      psychology: 'Alegre, coqueta, bromista y aparentemente despreocupada, pero posee una mente táctica aguda y una puntería letal.',
      relationships: ['Kyosuke Nanbu (Pareja y compañero ATX)', 'Alfimi (Contraparte Einst en OG2)', 'Bullet y Sanger (Equipo ATX)'],
      quotes: ['"¡Apunta, dispara y sonríe! Así trabaja el ATX Team."'],
      trivia: 'Su tema "Flapper Girl" y sus diálogos humorísticos alivian la tensión de los momentos más oscuros de la guerra.'
    },
    masaki: {
      seiyuu: 'Hikaru Midorikawa (緑川 光)',
      callsign: 'Señor Elemental del Viento (Masouki)',
      origin: 'Joven de la superficie invocado al mundo subterráneo de La Gias y elegido por el Espíritu del Viento Cyfis.',
      psychology: 'Impulsivo, noble, de sangre caliente y famoso por su catastrófico sentido de la orientación (se pierde incluso en pasillos rectos).',
      relationships: ['Shu Shirakawa (Rival jurado)', 'Lune Zoldark (Interés amoroso y aliada)', 'Kuro y Shiro (Familiares gatos del Cybuster)'],
      quotes: ['"¡Viento de La Gias, barre el campo de batalla! ¡Cyflash!"'],
      trivia: 'Primer protagonista original de toda la franquicia SRW (debutó en SRW 2, 1991).'
    },
    lune: {
      seiyuu: 'Narumi Hidaka (日高 奈留美)',
      callsign: 'Hija de Bian Zoldark / Piloto de Valsione',
      origin: 'Hija única del fundador de Divine Crusaders, entrenada en artes marciales y pilotaje de alta respuesta.',
      psychology: 'Directa, enérgica, orgullosa y con fuerte sentido de la justicia; aunque inicialmente choca con la Federación, lucha por honrar el verdadero propósito de su padre.',
      relationships: ['Bian Zoldark (Padre)', 'Masaki Andoh (Compañero e interés amoroso)'],
      quotes: ['"¡No subestimes al Valsione solo por su apariencia! ¡Psy Blaster!"'],
      trivia: 'Su nombre oficial en inglés alterna entre "Lune" (OG GBA) y "Ryune" (traducciones clásicas de SRW 3/EX).'
    },
    irm: {
      seiyuu: 'Keiichi Nanba (難波 圭一)',
      callsign: 'Piloto de Pruebas Grungust / "El Hermano Mayor"',
      origin: 'Hijo del Dr. Jonathan Kazahara (diseñador del Grungust) y veterano piloto de pruebas de la Federación.',
      psychology: 'Relajado, galante, con humor pícaro hacia las mujeres, pero un profesional implacable y un hermano mayor confiable en el campo de batalla.',
      relationships: ['Dr. Jonathan Kazahara (Padre)', 'Ring Mao (Ex-pareja)', 'Bullet y Ryusei (Compañeros de combate)'],
      quotes: ['"Hora de ponerse serios... ¡Grungust, Keiryuuken!"'],
      trivia: 'Uno de los protagonistas originales seleccionables de SRW 4 (1995).'
    },
    sanger: {
      seiyuu: 'Kenichi Ono (小野 健一)',
      callsign: 'La Espada que Parte el Mal / Ex-Líder ATX',
      origin: 'Antiguo comandante del ATX Team y maestro espadachín; en OG1 atraviesa una crisis de lealtad al ver la corrupción federal y el ideal de Bian.',
      psychology: 'Solemnemente honorable, leal hasta la muerte y devoto del camino de la espada.',
      relationships: ['Elzam V. Branstein (Amigo jurado)', 'Kyosuke Nanbu (Discípulo y sucesor en ATX)', 'Bian Zoldark (Mentor ideológico)'],
      quotes: ['"¡Soy Sanger Zonvolt, la espada que parte el mal! ¡No hay nada que mi Zankantou no pueda cortar!"'],
      trivia: 'Debutó en SRW Alpha Gaiden (2001) y se convirtió en uno de los personajes más icónicos de todo Banpresto.'
    },
    latooni: {
      seiyuu: 'Riko Hirai (平井 理子)',
      callsign: 'Sujeto de "The School" / As Real Robot',
      origin: 'Niña prodigio escapada del cruel programa de entrenamiento de pilotos "The School", rescatada y protegida por la Federación.',
      psychology: 'Tímida y reservada al principio, pero poseedora de reflejos prodigiosos y una enorme valentía cuando protege a sus amigos.',
      relationships: ['Ryusei, Garnet y Giada (Familia adoptiva en el escuadrón)', 'Arado y Seolla (Compañeros de The School en OG2)'],
      quotes: ['"No volveré a huir... ¡protegeré a todos!"'],
      trivia: 'Por su combinación de stats de evasión y habilidades, es considerada uno de los mejores pilotos Real Robot de OG1 y OG2.'
    },
    kusuha: {
      seiyuu: 'Mikako Takahashi (高橋 美佳子)',
      callsign: 'Psychodriver / Creadora de la "Kusuha Drink"',
      origin: 'Compañera de clase de Ryusei Date que despierta latentes habilidades Psychodriver durante la guerra.',
      psychology: 'Dulce, amable y dedicada, famosa en toda la flota por preparar una bebida energética nutritiva de sabor absolutamente aterrador.',
      relationships: ['Brooklyn "Bullet" Luckfield (Pareja y compañero)', 'Ryusei Date (Amigo de la escuela)'],
      quotes: ['"¡Tomaré el Grungust Type-2 y protegeré a Bullet!"'],
      trivia: 'En OG2 se convierte en piloto principal del RyuKoOh / KoRyuOh.'
    },
    ingram: {
      seiyuu: 'Tōru Furusawa (古澤 徹)',
      callsign: 'Comandante SRX → Agente Balmarian',
      origin: 'Creador operativo del SRX Team, en realidad un clon/agente creado por los Aerogaters (Ze Balmary) para recopilar datos de combate terrestres.',
      psychology: 'Enigmático, calculador y atormentado por un conflicto oculto: incluso traicionando al equipo, entrena deliberadamente a Ryusei para que pueda derrotar a sus amos.',
      relationships: ['Viletta Vadim (Clon/Compañera creada a partir de él)', 'Ryusei, Rai y Aya (Alumnos del SRX Team)'],
      quotes: ['"Supera tus límites, Ryusei Date... demuéstrame el verdadero poder del SRX."'],
      trivia: 'Su nivel (Nv. 32+) y kills (20+) antes del fin del Cap. 29 en Ruta Ryusei desbloquean el Huckebein 008L.'
    },
    viletta: {
      seiyuu: 'Atsuko Tanaka (田中 敦子)',
      callsign: 'Agente Federal / Piloto del R-GUN Powered',
      origin: 'Oficial de inteligencia creada por Ingram como respaldo libre del control mental Aerogater para guiar al SRX Team tras su traición.',
      psychology: 'Serena, profesional, perceptiva y fiel a la última voluntad oculta de Ingram.',
      relationships: ['Ingram Prisken (Creador)', 'Gilliam Yeager (Colega de inteligencia)', 'SRX Team (Escuadrón)'],
      quotes: ['"Ejecutando protocolo Metal Genocider. SRX, listo para disparar."'],
      trivia: 'Subirla a Nv. 23+ antes del fin del Cap. 19 en Ruta Kyosuke es la clave del Huckebein 008L (o dejarla debajo para el Grungust extra).'
    },
    daitetsu: {
      seiyuu: 'Hiroshi Naka (中 博史)',
      callsign: 'Capitán del Hagane',
      origin: 'Veterano comandante naval federal de la vieja escuela que lideró innumerables misiones antes de asumir el mando del acorazado Hagane.',
      psychology: 'Imperturbable, paternal pero estricto, siempre con su pipa en la boca; inspira calma absoluta incluso rodeado por flotas alienígenas.',
      relationships: ['Tetsuya Onodera (Primer oficial y sucesor)', 'Lefina Enfield (Joven colega capitana)', 'Ryusei y equipo SRX'],
      quotes: ['"¡Todas las baterías al frente! ¡Fuego con el Tronium Buster Cannon!"'],
      trivia: 'Alcanzar Nv. 35 en Cap. 34 (Ruta Ryusei) o Nv. 38 en Cap. 37 (Ruta Kyosuke) desbloquea Hero\'s Mark / Steel Soul.'
    },
    lefina: {
      seiyuu: 'Yumi Kakazu (かかず ゆみ)',
      callsign: 'Capitana del Hiryu Custom',
      origin: 'Joven prodigio de la academia naval promovida de emergencia al mando del crucero Hiryu Custom.',
      psychology: 'Educada, valiente y decidida a estar a la altura de sus veteranos; su liderazgo crece enormemente a lo largo de la campaña.',
      relationships: ['Sean Webley (Primer oficial y mentor)', 'Daitetsu Minase (Modelo a seguir)', 'Kyosuke y ATX Team'],
      quotes: ['"¡Hiryu Custom, avance a máxima velocidad! ¡No abandonaremos a nadie!"'],
      trivia: 'Sus Spirit Commands Cheer y Bless son el motor económico y de experiencia más valioso de OG1.'
    },
    elzam: {
      seiyuu: 'Tetsu Inada (稲田 徹)',
      callsign: '"Trombe" / Ex-Comandante de Colonias',
      origin: 'Hijo mayor de la casa Branstein y hermano mayor de Rai; tras la tragedia de su esposa Cattleya abandona el ejército federal para luchar por su cuenta.',
      psychology: 'Aristocrático, sofisticado, excelente cocinero y piloto de reflejos legendarios; mantiene una dignidad inquebrantable.',
      relationships: ['Raidiese F. Branstein (Hermano menor)', 'Sanger Zonvolt (Amigo del alma)', 'Leona Garstein (Prima)'],
      quotes: ['"Llámalo como quieras... donde cabalga Trombe, la victoria le sigue."'],
      trivia: 'En OG2 adopta el célebre alias enmascarado de "Rätsel Feinschmecker".'
    },
    leona: {
      seiyuu: 'Yūko Miyamura (宮村 優子)',
      callsign: 'La Rosa de los Branstein / Piloto de Guarlion',
      origin: 'Prima de Elzam y Rai perteneciente a la rama Garstein; inicialmente sirve bajo DC hasta comprender la amenaza real de los Aerogaters.',
      psychology: 'Orgullosa, elegante y sumamente competitiva, aunque esconde una profunda admiración por Elzam y afecto por Tasuku.',
      relationships: ['Elzam y Rai (Primos)', 'Tasuku Shinguji (Compañero e interés romántico)'],
      quotes: ['"¡Mi Sonic Breaker atravesará tus defensas antes de que parpadees!"'],
      trivia: 'Derrotar su Guarlion en el Cap. 24 permite añadir su unidad secreta al hangar.'
    },
    bullet: {
      seiyuu: 'Tomokazu Sugita (杉田 智和)',
      callsign: 'ATX-03 / "Bullet"',
      origin: 'Joven cadete federal apasionado por el combate con espada y las artes marciales, asignado como tercer miembro del ATX Team.',
      psychology: 'Honesto, trabajador, a veces ingenuo frente a las bromas de Excellen, pero con un corazón de oro y un enorme crecimiento como piloto.',
      relationships: ['Kusuha Mizuha (Interés amoroso)', 'Kyosuke y Excellen (Mentores en ATX)', 'Ryusei (Amigo cercano)'],
      quotes: ['"¡No me quedaré atrás del Teniente Kyosuke! ¡Allá voy!"'],
      trivia: 'Uno de los mejores usuarios de la espada secreta Shishioh Blade en OG1 y OG2.'
    },
    tasuku: {
      seiyuu: 'Kappei Yamaguchi (山口 勝平)',
      callsign: 'Piloto del Giganscudo / "El Suertudo"',
      origin: 'Cadete federal bromista conocido por su increíble buena suerte en combate y su devoción por Leona.',
      psychology: 'Optimista, parlanchín y valiente cuando toca resistir la primera línea con el pesado Giganscudo.',
      relationships: ['Leona Garstein (Amor declarado)', 'Katina y Russell (Compañeros de base)'],
      quotes: ['"¡Mientras el Giganscudo siga en pie, nadie tocará a Leona!"'],
      trivia: 'Posee la habilidad innata Lucky, que puede convertir un ataque cualquiera en golpe crítico asegurado.'
    },
    ryoto: {
      seiyuu: 'Atsushi Kisaichi (私市 淳)',
      callsign: 'Piloto de Pruebas de Mao Industries',
      origin: 'Joven huérfano adoptado por Mao Industries y entrenado por Kirk Hamill y Rin Mao como piloto de pruebas de la línea Huckebein.',
      psychology: 'Amable, sensato, modesto y excepcionalmente hábil en el control fino de Personal Troopers.',
      relationships: ['Rio Mei Long (Pareja y compañera)', 'Kirk Hamill y Rin Mao (Mentores en Mao Industries)'],
      quotes: ['"Haré honor al trabajo de Mao Industries... ¡Huckebein, saliendo!"'],
      trivia: 'En OG2 se convierte en el piloto principal del Huckebein Mk-III con módulos AM Boxer y AM Gunner.'
    },
    rio: {
      seiyuu: 'Satsuki Yukino (ゆきの さつき)',
      callsign: 'Heredera de Mao Industries',
      origin: 'Hija del presidente de Mao Industries y compañera inseparable de Ryoto Hikawa.',
      psychology: 'Enérgica, decidida y protectora con Ryoto; combina talento en combate con espíritu de equipo.',
      relationships: ['Ryoto Hikawa (Pareja)', 'Rin Mao (Tía/Familiar en Mao Industries)'],
      quotes: ['"¡Ryoto y yo cubriremos el flanco juntos!"'],
      trivia: 'Su combinación con Ryoto es clave para desbloquear el Huckebein Mk-III R en OG2.'
    },
    mai: {
      seiyuu: 'Ai Orikasa (折笠 愛)',
      callsign: 'Hermana de Aya / Piloto Psychodriver',
      origin: 'Hermana adoptiva menor de Aya Kobayashi, rescatada tras perder su identidad como Levi Tolar y restaurada por el Dr. Kenzo Kobayashi.',
      psychology: 'Gentil, inocente y con un potencial telekinético descomunal heredado de su pasado como Sacerdotisa de Judecca.',
      relationships: ['Aya Kobayashi (Hermana mayor)', 'Dr. Kenzo Kobayashi (Padre)', 'Levi Tolar (Su alter ego Aerogater)'],
      quotes: ['"Ahora lucho por el futuro que Aya y todos protegieron."'],
      trivia: 'En OG2 es pieza clave en el Cap. 27 para conservar el Wildwurger-L secreto.'
    },
    kai: {
      seiyuu: 'Shōzō Iizuka (飯塚 昭三)',
      callsign: 'Mayor Kai / "El Instructor Legendario"',
      origin: 'Veterano as federal, antiguo líder del escuadrón Aggressors y mentor directo de Sanger, Elzam y Gilliam.',
      psychology: 'Sobrio, estricto y respetado universalmente por aliados y enemigos por igual.',
      relationships: ['Sanger, Elzam y Gilliam (Antiguos subordinados)', 'Latooni y Katina (Reclutas bajo su tutela)'],
      quotes: ['"Un verdadero piloto no culpa a su máquina... ¡Jet Magnum!"'],
      trivia: 'En OG1 GBA su Gespenst Mk-II S (secreto de Ruta Ryusei) lo vuelve una bestia de combate cercano.'
    },
    katina: {
      seiyuu: 'Yūko Satō (佐藤 ゆうこ)',
      callsign: 'Líder del Escuadrón Octopus',
      origin: 'Oficial federal temperamental famosa por pintar su Gespenst de rojo brillante y liderar al escuadrón Octopus.',
      psychology: 'Impulsiva, gritona y competitiva, pero ferozmente leal a sus subordinados.',
      relationships: ['Russell Bergman (Subordinado fiel)', 'Tasuku y Kai (Colegas federales)'],
      quotes: ['"¡Nadie le roba la presa al Escuadrón Octopus!"'],
      trivia: 'Su fuerte personalidad protagoniza algunos de los diálogos más divertidos del hangar.'
    },
    russell: {
      seiyuu: 'Masayuki Kato (加藤 将之)',
      callsign: 'Escuadrón Octopus / Especialista en Defensa',
      origin: 'Soldado federal disciplinado y paciente mano derecha de Katina Tarask.',
      psychology: 'Modesto, confiable y centrado en el apoyo defensivo del equipo.',
      relationships: ['Katina Tarask (Comandante de escuadrón)', 'Giada y Garnet (Compañeros)'],
      quotes: ['"¡Teniente Katina, cubro su retaguardia!"'],
      trivia: 'Su combinación de Spirit Commands defensivos y Support Defend lo hace ideal para proteger unidades frágiles.'
    },
    giada: {
      seiyuu: 'Kōji Yusa (遊佐 浩二)',
      callsign: 'Piloto Veterano Federal',
      origin: 'Piloto federal carismático y despreocupado con gran experiencia en combate aéreo y PT.',
      psychology: 'Relajado, solidario y protector con Garnet y los pilotos más jóvenes como Latooni.',
      relationships: ['Garnet Sandi (Pareja)', 'Latooni Subbota (Protegida)'],
      quotes: ['"Tómalo con calma, hermano; despejemos este cielo."'],
      trivia: 'Su relación con Garnet aporta calidez humana en medio del conflicto militar.'
    },
    garnet: {
      seiyuu: 'Rie Tanaka (田中 理恵)',
      callsign: 'Piloto de Apoyo Federal',
      origin: 'Piloto federal alegre y empática que opera junto a Giada Venerdi.',
      psychology: 'Optimista, cariñosa y clave para mantener la moral alta en la flota; es una de las mejores usuarias de Cheer.',
      relationships: ['Giada Venerdi (Pareja)', 'Latooni Subbota (Amiga cercana)'],
      quotes: ['"¡Ánimo todos, hoy también volveremos a salvo!"'],
      trivia: 'Su Cheer temprano es fundamental para subir niveles de Gilliam, Viletta, Daitetsu y Lefina para los secretos.'
    },
    gilliam: {
      seiyuu: 'Hideyuki Tanaka (田中 秀幸)',
      callsign: 'Mayor de Inteligencia / "Helios Olympus"',
      origin: 'Misterioso agente de inteligencia federal y creador original de la serie Gespenst, viajero entre dimensiones (origen en Hero Senki).',
      psychology: 'Sereno, analítico y reservado; conoce secretos sobre el multiverso y Shadow-Mirror que oculta hasta el momento justo.',
      relationships: ['Viletta Vadim (Colega de inteligencia)', 'Kai Kitamura (Antiguo compañero)', 'Vindel Mauser (Enemigo en OG2)'],
      quotes: ['"Cada cálculo tiene un margen de error... el mío es cero."'],
      trivia: 'Subirlo a Nv. 23+ antes del fin del Cap. 19 en Ruta Kyosuke desbloquea el Gespenst Type-R (PTX-001).'
    },
    tetsuya: {
      seiyuu: 'Kenji Nomura (乃村 健次)',
      callsign: 'Primer Oficial del Hagane',
      origin: 'Segundo al mando del acorazado Hagane bajo las órdenes directas del Capitán Daitetsu Minase.',
      psychology: 'Firme, recto y comprometido con la tripulación; hereda la voluntad de Daitetsu.',
      relationships: ['Daitetsu Minase (Mentor y Capitán)', 'Sean Webley (Homólogo en el Hiryu Custom)'],
      quotes: ['"¡Hagane a máxima potencia! ¡Mantengan la formación!"'],
      trivia: 'Su comando Accel permite que el Hagane se posicione en primera línea desde el turno 1.'
    },
    sean: {
      seiyuu: 'Kōji Ishii (石井 康嗣)',
      callsign: 'Primer Oficial del Hiryu Custom',
      origin: 'Oficial veterano asignado para asesorar y respaldar a la joven Capitana Lefina Enfield.',
      psychology: 'Sereno, ingenioso, diplomático y con un sentido del humor elegante que calma cualquier crisis en el puente.',
      relationships: ['Lefina Enfield (Capitana)', 'Tetsuya Onodera (Homólogo en el Hagane)'],
      quotes: ['"Deje los cálculos de maniobra en mis manos, Capitana."'],
      trivia: 'Permite que Lefina dedique el 100% de su SP a Cheer y Bless mientras él aporta Accel y Guard.'
    },
    bian: {
      seiyuu: 'Shōzō Iizuka (飯塚 昭三)',
      callsign: 'Comandante Supremo de Divine Crusaders',
      origin: 'Brillante científico fundador del Instituto EOTI que descubrió la amenaza inminente de los Aerogaters y comprendió que la Federación era demasiado corrupta y débil para sobrevivir.',
      psychology: 'Trágico, visionario y dispuesto a cargar con el papel de villano absoluto para templar a la humanidad en el fuego de la guerra.',
      relationships: ['Lune Zoldark (Hija)', 'Shu Shirakawa (Colaborador enigmático)', 'Sanger Zonvolt (Discípulo ideológico)'],
      quotes: ['"¡Si no pueden derrotar a mi Valsion, la humanidad no tiene futuro frente a las estrellas!"'],
      trivia: 'Su sacrificio en Aidoneus marca el paso del Acto II (Guerra DC) al Acto III (Guerra L5).'
    },
    levi: {
      seiyuu: 'Ai Orikasa (折笠 愛)',
      callsign: 'Sacerdotisa de Judecca / Comandante Aerogater',
      origin: 'Identidad artificial implantada sobre Mai Kobayashi tras ser secuestrada de niña por los Aerogaters.',
      psychology: 'Fría, devota de Ze Balmary y convencida de ser una guerrera alienígena; sus ojos heterocromáticos y su marca frontal simbolizan su acondicionamiento.',
      relationships: ['Aya Kobayashi (Hermana real)', 'Ingram Prisken (Aliado Aerogater)', 'Mai Kobayashi (Su verdadera identidad)'],
      quotes: ['"Los habitantes de la Tierra serán juzgados por el poder del Judecca."'],
      trivia: 'Debutó en SRW Alpha (2000) como jefe central antes de integrarse definitivamente en OG1.'
    },
    shu: {
      seiyuu: 'Takehito Koyasu (子安 武人)',
      callsign: 'El Científico Singular / Piloto del Granzon',
      origin: 'Genio de la física cuántica y gravedad vinculado al Instituto EOTI y a pactos oscuros en La Gias.',
      psychology: 'Cortés, enigmático, brillante e inescrutable; jamás sirve realmente a ningún bando salvo a sus propios designios.',
      relationships: ['Masaki Andoh (Rival acérrimo)', 'Bian Zoldark (Antiguo socio científico)', 'Saphine Grace (Seguidora en La Gias)'],
      quotes: ['"Interesante... veamos si pueden sobrevivir al horizonte de sucesos del Granzon."'],
      trivia: 'Es el jefe secreto definitivo del Cap. 42 (Star of Hope) en OG1 GBA.'
    },
    tenzan: {
      seiyuu: 'Tetsu Shiratori (白鳥 哲)',
      callsign: 'El Gamer Psicópata / Rival de Ryusei',
      origin: 'Campeón rival de Burning PT expulsado del ejército federal por su total desprecio por la vida humana.',
      psychology: 'Sádico, arrogante e infantil: trata cada batalla real como una partida arcade buscando "puntos y jefes".',
      relationships: ['Ryusei Date (Némesis obsesivo)', 'Ingram Prisken (Quien lo manipula)'],
      quotes: ['"¡Game Over para ti, Ryusei! ¡Esto es solo un juego!"'],
      trivia: 'En OG1 GBA pilota variantes personalizadas de Lion, Guarlion y Calion.'
    },
    marion: {
      seiyuu: 'Hiromi Tsuru (鶴 ひろみ)',
      callsign: 'Directora del Proyecto ATX',
      origin: 'Científica aeroespacial de élite del Instituto Tesla Leicht y arquitecta de la filosofía de potencia bruta terrestre.',
      psychology: 'Irónica, perfeccionista y ferozmente orgullosa de sus diseños; desprecia la dependencia de tecnología alienígena (EOT).',
      relationships: ['Kyosuke Nanbu y Excellen Browning (Sus pilotos estrella)', 'Dr. Kenzo Kobayashi (Rival académico)'],
      quotes: ['"Si una máquina necesita magia alienígena para ganar, está mal diseñada."'],
      trivia: 'Es la creadora intelectual tanto del Alteisen como del Weissritter.'
    },
    kenzo: {
      seiyuu: 'Kenichi Ogata (緒方 賢一)',
      callsign: 'Director del Proyecto SRX',
      origin: 'Pionero de la investigación Psychodriver y antiguo colega de Bian Zoldark.',
      psychology: 'Dedica su vida a proteger a la humanidad con el SRX mientras carga con el dolor familiar del accidente de Aya y Mai.',
      relationships: ['Aya Kobayashi (Hija)', 'Mai Kobayashi (Hija adoptiva)', 'Robert H. Ohmiya y Kirk Hamill (Equipo técnico)'],
      quotes: ['"El SRX no es solo un arma; es la esperanza de la humanidad."'],
      trivia: 'Gracias a su investigación logra restaurar los recuerdos de Mai tras la caída del Judecca.'
    },
    kirk: {
      seiyuu: 'Masaharu Satō (佐藤 正治)',
      callsign: 'Ingeniero Jefe de Mao Industries',
      origin: 'Maestro diseñador de Personal Troopers en las instalaciones lunares de Mao Industries.',
      psychology: 'Práctico, cálido y mentor incansable de las nuevas generaciones de ingenieros y pilotos de prueba.',
      relationships: ['Ryoto Hikawa (Discípulo)', 'Rin Mao (Directora de Mao Industries)', 'Marion Radom y Kenzo Kobayashi (Colegas)'],
      quotes: ['"Un buen Personal Trooper responde al corazón de su piloto."'],
      trivia: 'Creador técnico de las líneas Gespenst Mk-II, Huckebein Mk-II y Mk-III.'
    },
    kuro: {
      seiyuu: 'Rei Sakuma (佐久間 レイ)',
      callsign: 'Familiar Negro del Cybuster (High Familiar #1)',
      origin: 'Familiar mágico creado por alquimia en el Reino Sagrado de Langran (La Gias) y asignado al piloto del Cybuster.',
      psychology: 'Sarcástico, astuto, sensato y ligeramente gruñón; suele suspirar ante la impulsividad y la nula orientación espacial de Masaki.',
      relationships: ['Masaki Andoh (Maestro y piloto del Cybuster)', 'Shiro (Compañera familiar)', 'Lune Zoldark (Aliada a la que suele molestar sobre Masaki)'],
      quotes: ['"¡Masaki, otra vez te equivocaste de dirección, nya!"', '"¡High Familiars listos para el ataque!"'],
      trivia: 'A diferencia de los Funnels de Gundam que usan Newtypes, los High Familiars del Cybuster funcionan porque Kuro y Shiro los pilotan remotamente con magia.'
    },
    shiro: {
      seiyuu: 'Ai Orikasa (折笠 愛)',
      callsign: 'Familiar Blanca del Cybuster (High Familiar #2)',
      origin: 'Familiar mágico creado en Langran (La Gias) junto a Kuro para acompañar a Masaki Andoh.',
      psychology: 'Alegre, entusiasta, optimista y curiosa; adora el pescado y anima constantemente a Masaki y a sus compañeros.',
      relationships: ['Masaki Andoh (Maestro y piloto del Cybuster)', 'Kuro (Compañero familiar)', 'Aya y Latooni (Amigas en la flota)'],
      quotes: ['"¡Déjanos los High Familiars a Kuro y a mí, nya!"', '"¡Vamos, Masaki, tú puedes!"'],
      trivia: 'Comparte actriz de voz japonesa (Ai Orikasa) con Mai Kobayashi y Levi Tolar dentro del propio SRW OG1.'
    },
    eita: {
      seiyuu: 'Hirofumi Tanaka (田中 宏文)',
      callsign: 'Operador de Puente del Hagane',
      origin: 'Joven oficial de comunicaciones y sensores de la Federación Terrestre asignado al puente del acorazado Hagane.',
      psychology: 'Aplicado, nervioso ante amenazas colosales pero sumamente leal y eficiente en el análisis táctico en tiempo real.',
      relationships: ['Daitetsu Minase (Capitán)', 'Tetsuya Onodera (Primer Oficial)', 'Tripulación del Hagane y equipo SRX'],
      quotes: ['"¡Capitán, múltiples señales enemigas acercándose a gran velocidad!"', '"¡Compuertas de lanzamiento abiertas, SRX Team listo para despegar!"'],
      trivia: 'Uno de los rostros más reconocibles del puente del Hagane a lo largo de toda la saga Original Generation.'
    },
    attad: {
      seiyuu: 'Yayoi Nakazawa (中澤 やよい)',
      callsign: 'Subcomandante Aerogater / Guardia de Judecca',
      origin: 'Oficial de la expedición balmaria asignada como segunda al mando de Levi Tolar en el sector L5.',
      psychology: 'Fría, despiadada, elitista y absolutamente leal a la misión de subyugación de Ze Balmary.',
      relationships: ['Levi Tolar (Superior directa)', 'Ingram Prisken (Aliado en la sombra)', 'Flota Aerogater'],
      quotes: ['"¡Insolentes terrícolas, jamás atravesarán la defensa de White Star!"'],
      trivia: 'Su diseño de cabello carmesí, ojos fucsia y corona frontal balmaria destaca como una de las oficiales alienígenas clásicas de OG1.'
    },
    rishu: {
      seiyuu: 'Masaharu Satō (佐藤 正治)',
      callsign: 'Gran Maestro de Jigen-Ryu ("Sensei")',
      origin: 'Maestro de esgrima tradicional japonesa y ex-piloto veterano vinculado al desarrollo de combate cercano de la línea Grungust.',
      psychology: 'Sabio, sereno, severo en el entrenamiento pero profundamente cálido y protector con sus discípulos.',
      relationships: ['Sanger Zonvolt (Discípulo predilecto)', 'Brooklyn "Bullet" Luckfield y Kusuha Mizuha (Alumnos)', 'Dr. Jonathan Kazahara (Viejo amigo)'],
      quotes: ['"Una hoja sin espíritu es solo chatarra. ¡Corta con tu determinación!"'],
      trivia: 'Es el hombre que forjó la filosofía marcial detrás del célebre grito de guerra de Sanger Zonvolt.'
    },
    norman: {
      seiyuu: 'Hōchū Ōtsuka / Archivo Oficial OG (2007)',
      callsign: 'Mayor General · Presidente del Comité de Defensa',
      origin: 'Oficial visionario del Estado Mayor Federal que comprendió la amenaza Aerogater antes que el resto del alto mando.',
      psychology: 'Pragmático, estratégico y decidido; navegó la burocracia militar federal para aprobar el Plan PT-X, los Space Noah y el Proyecto SRX.',
      relationships: ['Laker Randolph (Designado por Norman como director del Proyecto SRX en Izu)', 'Dra. Marion Radom y ATX Team (Base Langley)', 'Mao Industries (Plan PT-X)'],
      quotes: ['"Si esperamos a ver al invasor sobre nuestras cabezas, ya habremos perdido la guerra."'],
      trivia: 'Según el Official Perfect File (2007, pp. 100 y 106), fue él quien propuso en enero de S.E. 182 el Plan de Defensa de la Esfera Terrestre y en S.E. 185 el Proyecto SRX.'
    },
    sakae: {
      seiyuu: 'Archivo Oficial OG (GBA / OGs)',
      callsign: 'Oficial de Operaciones · Base Izu',
      origin: 'Oficial de carrera del Ejército de la Federación Terrestre destinado a la Base Izu en Japón.',
      psychology: 'Estricto, metódico y pragmático; antepone la seguridad de la base y la cadena de mando, aunque termina reconociendo el coraje de los jóvenes pilotos del Equipo SRX.',
      relationships: ['Laker Randolph (Superior directo)', 'Equipo SRX (Ryusei, Rai, Aya)', 'Dr. Kenzo Kobayashi (Director técnico)'],
      quotes: ['"La defensa de la Base Izu es prioridad absoluta. Preparen el despliegue de los R-Series."'],
      trivia: 'Es uno de los oficiales secundarios de la Base Izu más presentes en los interludios de la Ruta Ryusei en OG1.'
    },
    laker: {
      seiyuu: 'Kōji Yada (矢田 耕司)',
      callsign: 'Comandante de la Base Izu / Jefe del Proyecto SRX',
      origin: 'Veterano coronel de la Federación Terrestre nombrado en S.E. 185 por Norman Slay como comandante supremo del Proyecto SRX.',
      psychology: 'Noble, sereno, justo y protector; asume personalmente la responsabilidad política ante el alto mando para que el Equipo SRX pueda combatir con libertad.',
      relationships: ['Norman Slay (Colega y superior)', 'Equipo SRX (Ryusei, Rai, Aya, Ingram)', 'Dr. Kenzo Kobayashi y Robert H. Ohmiya', 'Daitetsu Minase (Viejo amigo)'],
      quotes: ['"El Proyecto SRX no existe para conquistar, sino para proteger el futuro de la Tierra."'],
      trivia: 'En el Official Perfect File (2007, p. 106) figura explícitamente como el mando elegido para consolidar el Proyecto SRX en Izu.'
    },
    eun: {
      seiyuu: 'Archivo Oficial OG (GBA / OGs)',
      callsign: 'Operadora de Puente del Hiryu Custom',
      origin: 'Oficial de comunicaciones y sensores de la Federación Terrestre asignada al puente del crucero Hiryu Custom.',
      psychology: 'Serena, profesional, amable y muy atenta a la seguridad de los pilotos desplegados desde el Hiryu Custom.',
      relationships: ['Lefina Enfield (Capitana)', 'Sean Webley (Primer Oficial)', 'Eita Nadaka (Homólogo en el Hagane)'],
      quotes: ['"¡Capitana Lefina, lecturas múltiples en aproximación! ¡Escuadrones listos para lanzamiento!"'],
      trivia: 'En la traducción de Atlus USA en GBA su nombre aparece romanizado como "Eun" (de Yun Hyojin).'
    },
    yukiko: {
      seiyuu: 'Archivo Oficial OG (GBA / Divine Wars)',
      callsign: 'Madre de Ryusei Date',
      origin: 'Ciudadana de Tokio y madre de Ryusei Date, internada en un hospital al inicio de S.E. 186.',
      psychology: 'Dulce, comprensiva y abnegada; aunque se preocupa por el peligro que corre Ryusei en el ejército, respeta su noble deseo de proteger a los demás.',
      relationships: ['Ryusei Date (Hijo único)', 'Kusuha Mizuha (Amiga de Ryusei que suele visitarla)', 'Laker Randolph / Ingram Prisken (Garantes médicos federales)'],
      quotes: ['"Ryusei... por favor cuídate mucho y no hagas imprudencias."'],
      trivia: 'El compromiso del Ejército Federal de cubrir su tratamiento hospitalario es la razón canónica por la que Ryusei acepta pilotar el R-1.'
    },
    nurse: {
      seiyuu: 'Archivo Oficial OG1 (GBA)',
      callsign: 'Enfermera del Hospital / Cuerpo Médico',
      origin: 'Profesional sanitaria del hospital donde permanece ingresada Yukiko Date en Japón.',
      psychology: 'Amable, serena y atenta con los pacientes y familiares en medio de la crisis desatada por la Guerra DC.',
      relationships: ['Yukiko Date (Paciente a su cargo)', 'Ryusei Date & Kusuha Mizuha'],
      quotes: ['"Su madre se encuentra estable; puede pasar a verla unos minutos."'],
      trivia: 'Cuenta con un sprite de retrato dedicado de cabello lavanda/plateado en los diálogos originales de SRW OG1 GBA.'
    }
  };
})(window);
