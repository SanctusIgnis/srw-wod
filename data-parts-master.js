/* SRW WoD — Master Equipable Power Parts Encyclopedia (1993–2025)
 * Fuentes verificadas: Akurasu Wiki (OG1/OG2, A/R/D/J, Alpha 1-3, Z/Z2, V/X/T/30),
 * Manuales Oficiales GBA/PS1/PS2/Switch y SRW Official Perfect File.
 * Nota histórica: SRW 1 (GB) y SRW 2 (NES) no poseen sistema de partes equipables;
 * las Power Parts debutaron en SRW 3 (SNES, 1993).
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.COMBAT_DB = NS.COMBAT_DB || {};

  var ALL_PARTS_GAMES = [
    'og1', 'og2', 'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'mk1', 'mk2', 'mk3', 'mkf', 'ef',
    'srw3', 'srwex', 'srw4', 'srwf',
    'srwalpha', 'srwag', 'srwa', 'srwr', 'srwalpha2', 'srwd', 'srwalpha3',
    'srwj', 'srww', 'srwz', 'srwz2', 'srwux',
    'srwv', 'srwx', 'srwt', 'srw30', 'srwy'
  ];
  var CLASSIC_PLUS = [
    'og1', 'og2', 'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'mk1', 'mk2', 'mk3', 'mkf', 'ef', 'srw4', 'srwf',
    'srwalpha', 'srwag', 'srwa', 'srwr', 'srwalpha2', 'srwd', 'srwalpha3',
    'srwj', 'srww', 'srwz', 'srwz2', 'srwux',
    'srwv', 'srwx', 'srwt', 'srw30', 'srwy'
  ];
  var ALPHA_TO_MODERN = [
    'og1', 'og2', 'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'mk1', 'mk2', 'mk3', 'mkf', 'ef',
    'srwalpha', 'srwag', 'srwa', 'srwr', 'srwalpha2', 'srwd', 'srwalpha3',
    'srwj', 'srww', 'srwz', 'srwz2', 'srwux',
    'srwv', 'srwx', 'srwt', 'srw30', 'srwy'
  ];
  var NON_OG_ALL = [
    'srw3', 'srwex', 'srw4', 'srwf',
    'srwalpha', 'srwag', 'srwa', 'srwr', 'srwalpha2', 'srwd', 'srwalpha3',
    'srwj', 'srww', 'srwz', 'srwz2', 'srwux',
    'srwv', 'srwx', 'srwt', 'srw30', 'srwy'
  ];
  var ALPHA2_TO_MODERN = [
    'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'mk2', 'mk3', 'mkf',
    'srwalpha2', 'srwalpha3', 'srww', 'srwz', 'srwz2', 'srwux',
    'srwv', 'srwx', 'srwt', 'srw30', 'srwy'
  ];
  var MODERN_VXT30Y = ['srwv', 'srwx', 'srwt', 'srw30', 'srwy'];
  var OG_ONLY = ['og1', 'og2', 'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'mk1', 'mk2', 'mk3', 'mkf', 'ef'];

  NS.COMBAT_DB.parts = [
    // =========================================================================
    // 1. MOVILIDAD Y DESPLAZAMIENTO
    // =========================================================================
    {
      id: 'booster', name: 'Booster', jp: 'ブースター',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movimiento +1 casilla.',
      details: 'Aumenta en +1 el rango de desplazamiento base por turno. Se acumula con otros propulsores, con el Spirit Command Accel y con el bono de terreno.',
      obtain: 'Drops tempranos de enemigos estándar, recompensas de mapa y Bazar/Tienda desde el inicio.',
      synergy: 'Imprescindible en Super Robots lentos (Move 5) y naves nodrizas (Hagane / Hiryu Custom / White Base) para mantener el ritmo del frente.',
      status: 'Verified', source: 'Akurasu Wiki / Manual GBA', games: ALL_PARTS_GAMES
    },
    {
      id: 'megabooster', name: 'Megabooster', jp: 'メガブースター',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movimiento +2 casillas.',
      details: 'Versión avanzada del Booster que otorga +2 casillas permanentes de movimiento. Es la pieza fundamental para cumplir Battle Masteries / SR Points con límite estricto de turnos.',
      obtain: 'Drops de jefes intermedios, cofres/objetivos de escenario o compra en Factory / Bazar / AOS.',
      synergy: 'Ideal para unidades de asalto cuerpo a cuerpo (Alteisen, Grungust, Mazinger, Getter, Shining/God Gundam) o naves nodrizas.',
      status: 'Verified', source: 'Akurasu Wiki / Manual GBA', games: ALL_PARTS_GAMES
    },
    {
      id: 'apogee-motor', name: 'Apogee Motor', jp: 'アポジモーター',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movimiento +1 · Movilidad +5 (en entregas modernas hasta +10).',
      details: 'Combina desplazamiento extra con un incremento de evasión/precisión derivada de la Movilidad del mecha. En OG2 GBA su valor de venta es 15,000 créditos.',
      obtain: 'Drops de ases enemigos y recompensas de mapas de primera mitad.',
      synergy: 'Excelente parte híbrida para Real Robots de vanguardia (Weissritter, R-1, Zeta Gundam, Huckebein).',
      status: 'Verified', source: 'Akurasu OG1/OG2 Parts', games: ALL_PARTS_GAMES
    },
    {
      id: 'servo-motor', name: 'Servo Motor / Magnet Coating', jp: 'マグネットコーティング / サーボモーター',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movilidad +5 (OG GBA) / +5 a +10 (Universal Century / Clásicos).',
      details: 'Pieza de entrada que eleva la Movilidad del chasis, reduciendo la probabilidad de impacto enemigo en la fórmula de evasión.',
      obtain: 'Disponible desde los primeros capítulos y drops de unidades básicas.',
      synergy: 'Útil en los primeros 10 capítulos para Real Robots con 3–4 ranuras de partes.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'bio-sensor', name: 'Bio Sensor', jp: 'バイオセンサー',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movilidad +15 a +20 (según entrega; +20 en OG1/OG2 GBA).',
      details: 'Eleva drásticamente la capacidad de evasión del mecha. En la era clásica (SRW 3/4/F/Alpha) también ayudaba a mitigar el tope de Limit.',
      obtain: 'Drops de jefes de tramo medio y recompensas de Battle Mastery.',
      synergy: 'Ideal para Real Robots esquivadores (Cybuster, Valsione, Gespenst Mk-II R, Gundam F91, Billbine).',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'thruster', name: 'High-Performance Thruster', jp: '高性能スラスター',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movilidad +25.',
      details: 'Una de las mejores partes puras de evasión sin contar piezas secretas. Empuja a los Real Robots con Genius o Focus cerca del 0% de hit enemigo.',
      obtain: 'Drops de comandantes en la segunda mitad de campaña o Factory/Tienda.',
      synergy: 'Perfecta para pilotos con alta Evasión/Genius (Gilliam, Leona, Amuro, Kira, Alto).',
      status: 'Verified', source: 'Akurasu OG / Alpha / VXT Parts', games: ALPHA_TO_MODERN
    },
    {
      id: 'psychoframe', name: 'Psychoframe', jp: 'サイコフレーム',
      cat: 'Movilidad', kind: 'Pasiva', stackable: 'Sí',
      effect: 'SRW A: Movilidad +15 · Alpha: Mov +10, Limit +30 · Alpha 2/3/Z/VXT: Movilidad +25, Crítico +10%.',
      details: 'Tecnología Newtype emblemática de Char\'s Counterattack. En entregas con stat Limit (Alpha/Alpha Gaiden) eleva el techo de evasión/precisión del piloto; desde Alpha 2 añade además +10% de Crítico a todas las armas.',
      obtain: 'Arco Universal Century / drops de jefes Neo Zeon / Tienda avanzada.',
      synergy: 'Sobresaliente en Gundams Newtype (Nu, Hi-Nu, Zeta, Sazabi) y Real Robots enfocados en críticos.',
      status: 'Verified', source: 'Akurasu SRW A / Alpha 1-3 Parts', games: NON_OG_ALL
    },

    // =========================================================================
    // 2. BLINDAJE Y PUNTOS DE VIDA (HP)
    // =========================================================================
    {
      id: 'chobham-armor', name: 'Chobham Armor', jp: 'チョバムアーマー',
      cat: 'Blindaje / HP', kind: 'Pasiva', stackable: 'Sí',
      effect: 'HP Máx +500 · Armadura +100.',
      details: 'Blindaje compuesto básico que reduce el daño entrante en la fórmula de defensa y amplía el margen de supervivencia ante golpes críticos.',
      obtain: 'Drops frecuentes en los primeros capítulos y recompensas estándar.',
      synergy: 'Ideal para proteger unidades frágiles de soporte (reparadores/reabastecedores) o tanques en el inicio.',
      status: 'Verified', source: 'Akurasu OG1/OG2 / Manual GBA', games: ALL_PARTS_GAMES
    },
    {
      id: 'hybrid-armor', name: 'Hybrid Armor', jp: 'ハイブリッドアーマー',
      cat: 'Blindaje / HP', kind: 'Pasiva', stackable: 'Sí',
      effect: 'HP Máx +1000 · Armadura +150.',
      details: 'Salto intermedio de blindaje muy eficiente en capítulos medios. Permite que un Super Robot aguante rondas completas de contraataques en fase enemiga.',
      obtain: 'Drops de acorazados y jefes de tramo medio.',
      synergy: 'Grungust, Alteisen, Mazinger Z, Combattler V, Voltes V y naves nodrizas.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'orichalconium', name: 'Orichalconium / Super Alloy Z', jp: 'オリハルコニウム / 超合金Z',
      cat: 'Blindaje / HP', kind: 'Pasiva', stackable: 'Sí',
      effect: 'HP Máx +1000 · Armadura +200 (en algunos títulos +200 a +250 Armadura).',
      details: 'Aleación de grado Super Robot (llamada Orichalconium en OG y Super Alloy Z en entregas crossover). Reduce drásticamente el daño de enemigos masivos.',
      obtain: 'Drops de jefes principales de mitad de campaña y recompensas del Instituto Fotónico.',
      synergy: 'Tanques de primera línea con habilidad Prevail (cuanto mayor es la armadura base, más brutal escala Prevail).',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: CLASSIC_PLUS
    },
    {
      id: 'zo-armor', name: 'Z.O. Armor / Super Alloy New Z', jp: 'Z.O.アーマー / 超合金ニューZ',
      cat: 'Blindaje / HP', kind: 'Pasiva', stackable: 'Sí',
      effect: 'HP Máx +1500 · Armadura +250 (hasta +300 en entregas modernas).',
      details: 'El blindaje no-secreto más resistente de la saga (Zol Orichalconium en OG; Super Alloy New Z en crossovers). Convierte a cualquier acorazado o Super Robot en un muro casi impenetrable.',
      obtain: 'Drops de jefes de recta final, Battle Masteries avanzadas o Factory/AOS.',
      synergy: 'SRX, Grungust Type-0/Type-3, Mazinkaiser, Shin Getter, GaoGaiGar, Hagane.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },

    // =========================================================================
    // 3. ENERGÍA (EN) Y REGENERACIÓN
    // =========================================================================
    {
      id: 'generator', name: 'Generator', jp: 'ジェネレーター',
      cat: 'Energía / EN', kind: 'Pasiva', stackable: 'Sí',
      effect: 'EN Máx +50.',
      details: 'Amplía la reserva máxima de Energía, permitiendo disparar 1 o 2 veces adicionales tus armas finales o mantener activas barreras de consumo EN.',
      obtain: 'Drops tempranos y tiendas iniciales.',
      synergy: 'Unidades con ataques definitivos de alto coste de EN en la primera mitad.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'large-generator', name: 'Mega Generator / Large Generator', jp: 'メガジェネレーター / 大型ジェネレーター',
      cat: 'Energía / EN', kind: 'Pasiva', stackable: 'Sí',
      effect: 'EN Máx +100 (en entregas modernas +150).',
      details: 'Incremento masivo de energía máxima. En combinación con Solar Panel o EN Regen (10%), además incrementa la cantidad neta de EN recuperada por turno.',
      obtain: 'Drops de jefes intermedios/avanzados y Factory/Bazar.',
      synergy: 'SRX (HTB Cannon), Cybuster, Mazinkaiser, Granzon, Gundam DX y naves con cañones de energía.',
      status: 'Verified', source: 'Akurasu OG / VXT Parts', games: ALL_PARTS_GAMES
    },
    {
      id: 'solar-panel', name: 'Solar Panel', jp: 'ソーラーパネル',
      cat: 'Energía / EN', kind: 'Pasiva', stackable: 'No (usa el mayor % de regen)',
      effect: 'Restaura 10% del EN máximo al inicio de cada turno aliado.',
      details: 'Otorga regeneración pasiva de energía a cualquier mecha que no la posea de fábrica. Permite combatir en solitario lejos de unidades Resupply.',
      obtain: 'Drops de mitad de campaña y recompensas de mapas.',
      synergy: 'Excelente en SRX, Weissritter, Wing Zero, Zeta Gundam o cualquier unidad con armas de 20–40 EN.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'giga-generator', name: 'Giga Generator / Hyper Generator', jp: 'ギガジェネレーター',
      cat: 'Energía / EN', kind: 'Pasiva', stackable: 'No (regen)',
      effect: 'EN Máx +150 a +200 · Restaura 20–30% o 100% de EN al inicio de turno (según entrega).',
      details: 'Reactor de gama alta de las entregas modernas (Z2/V/X/T/30/Y). Elimina prácticamente cualquier restricción de energía incluso disparando ataques finales cada turno.',
      obtain: 'Misiones secretas / Relic / Factory avanzada en el último tercio.',
      synergy: 'Unidades con ataques definitivos de 80–120 EN (Mazinger ZERO, Gurren Lagann, Shin Getter Dragon, V2AB).',
      status: 'Verified', source: 'Akurasu SRW V/X/T/30 Parts', games: MODERN_VXT30Y
    },

    // =========================================================================
    // 4. SENSORES, PRECISIÓN Y RANGO
    // =========================================================================
    {
      id: 'dual-sensor', name: 'Dual Sensor', jp: 'デュアルセンサー',
      cat: 'Sensores / Rango', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Precisión de todas las armas +10%.',
      details: 'Suma +10% plano al modificador de acierto de cada arma equipada en el mecha.',
      obtain: 'Drops iniciales.',
      synergy: 'Super Robots pesados con baja precisión base en los primeros capítulos.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: CLASSIC_PLUS
    },
    {
      id: 'multisensor', name: 'Multisensor', jp: 'マルチセンサー',
      cat: 'Sensores / Rango', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Precisión de todas las armas +20%.',
      details: 'Mejora sólida de puntería para enfrentar jefes de alta evasión sin gastar SP en Strike cada turno.',
      obtain: 'Drops de mitad de campaña.',
      synergy: 'Super Robots y naves nodrizas (Hagane / Hiryu Custom).',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: CLASSIC_PLUS
    },
    {
      id: 'custom-hud', name: 'Custom Head-Up Display / High-Perf Sight', jp: '高性能照準器',
      cat: 'Sensores / Rango', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Precisión de todas las armas +30%.',
      details: 'El visor puro de mayor precisión. Equivale a un Focus ofensivo permanente en todas las armas, incluyendo ataques de alto poder con penalización de acierto.',
      obtain: 'Drops de jefes avanzados y recompensas de escenario.',
      synergy: 'Imprescindible en Alteisen (Trump Card), Grungust o Super Robots frente a jefes rápidos (Inspectors / Shadow-Mirror / Aura Battlers).',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },
    {
      id: 'radar-module', name: 'High-Performance Radar', jp: '高性能レーダー',
      cat: 'Sensores / Rango', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Rango de todas las armas +1 (excepto armas de Rango 1 y MAP).',
      details: 'Extiende en +1 casilla el alcance máximo de armas a distancia. No afecta ataques cuerpo a cuerpo de rango 1 ni armas MAP. Se acumula con la habilidad Gunfight y el Spirit Snipe.',
      obtain: 'Drops frecuentes desde tramo temprano-medio.',
      synergy: 'Francotiradores y unidades de Support Attack (R-2 Powered, Weissritter, Schutzwald, Dynames, Nu Gundam).',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'hyper-jammer', name: 'Hyper Jammer', jp: 'ハイパージャマー',
      cat: 'Sensores / Rango', kind: 'Pasiva', stackable: 'No',
      effect: 'Otorga habilidad especial Double Image / Afterimage (50% evasión total al tener Moral ≥ 130).',
      details: 'Equipa una capacidad de evasión tipo Bunshin a cualquier unidad. Al superar 130 de Moral, cada ataque enemigo tiene un 50% de probabilidad de fallar automáticamente antes del cálculo de daño (anulado por Strike/Direct Attack).',
      obtain: 'Drops especiales de mitad/final de campaña.',
      synergy: 'Brutal en Super Robots sin evasión natural o en Real Robots para hacerlos prácticamente intocables.',
      status: 'Verified', source: 'Akurasu Wiki / SRW Perfect File', games: NON_OG_ALL
    },

    // =========================================================================
    // 5. ADAPTACIÓN DE TERRENO
    // =========================================================================
    {
      id: 'tesla-drive', name: 'Tesla Drive / Minovsky Craft', jp: 'テスラ・ドライブ / ミノフスキークラフト',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No',
      effect: 'Habilita vuelo; cambia el rango de Aire de la unidad y sus armas a "A".',
      details: 'Permite que mechas estrictamente terrestres (como Alteisen, R-2 o Ground Gundams) ignoren obstáculos del terreno, ahorren movimiento en bosques/montañas y peleen en Aire con rango A sin penalización de daño ni evasión.',
      obtain: 'Drops de jefes y recompensas clave en mapas terrestres.',
      synergy: 'La parte #1 más importante para Alteisen en OG1/OG2 y para mechas terrestres en mapas montañosos o marítimos.',
      status: 'Verified', source: 'Akurasu OG / Alpha / A Parts', games: ALL_PARTS_GAMES
    },
    {
      id: 'minovsky-drive', name: 'Minovsky Drive', jp: 'ミノフスキードライブ',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No (terreno)',
      effect: 'Alpha 1: Mov +2, vuelo y Aire "A" · Alpha 2/3/Z/VXT: Mov +1 a +2, vuelo y Aire "S".',
      details: 'Evolución superior del Minovsky Craft (tecnología Victory Gundam). Además de habilitar vuelo, otorga desplazamiento extra y eleva el rendimiento aéreo a rango S en entregas modernas (+10% daño/defensa/evasión en el aire).',
      obtain: 'Rutas avanzadas / secretos de Universal Century / Factory.',
      synergy: 'Super Robots terrestres o unidades de asalto que se beneficien de +2 Movimiento y rango Aéreo S.',
      status: 'Verified', source: 'Akurasu SRW Alpha 1-3 Parts', games: NON_OG_ALL
    },
    {
      id: 'thruster-set', name: 'Thruster Set / Apogee Vernier (Espacio A)', jp: 'スラスターモジュール',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No',
      effect: 'Cambia el rango de Espacio de la unidad y sus armas a "A".',
      details: 'Elimina las penalizaciones de rango B/C en escenarios espaciales (en SRW, un rango B reduce daño y defensa en ~10–20%, y C aún más).',
      obtain: 'Antes de la transición a los arcos espaciales.',
      synergy: 'Obligatoria para Super Robots terrestres (Grungust, Mazinger, Getter, Alteisen) al entrar al espacio.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: CLASSIC_PLUS
    },
    {
      id: 'dustproof', name: 'Dustproof / Land Module', jp: '防塵装置',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No',
      effect: 'Cambia el rango de Tierra de la unidad y sus armas a "A".',
      details: 'Corrige la baja adaptación terrestre de unidades diseñadas para el espacio o cazas aéreos.',
      obtain: 'Capítulos terrestres iniciales.',
      synergy: 'Útil en unidades espaciales que despliegan en mapas de Tierra o desierto.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },
    {
      id: 'water-jet', name: 'Water Jet / Screw Module', jp: 'スクリューモジュール',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No',
      effect: 'Cambia el rango de Agua de la unidad y sus armas a "A" y evita penalización de movimiento submarino.',
      details: 'Anula la severa penalización de movimiento y daño de armas de haz/físicas bajo el agua.',
      obtain: 'Previo a mapas oceánicos o costeros.',
      synergy: 'Clave en mapas navales (como asaltos a bases submarinas o defensas costeras).',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },
    {
      id: 'a-adapter', name: 'A-Adapter', jp: 'A-アダプター',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No',
      effect: 'Eleva TODOS los terrenos (Aire, Tierra, Agua, Espacio) de unidad y armas a rango "A".',
      details: 'Versión todo-en-uno de los módulos de terreno. Garantiza rendimiento óptimo sin cambiar partes entre arcos de Tierra y Espacio.',
      obtain: 'Drops de jefes avanzados o recompensas de mitad/final de campaña.',
      synergy: 'Unidades híbridas o acorazados con debilidad en uno o más terrenos.',
      status: 'Verified', source: 'Akurasu Wiki', games: ALPHA_TO_MODERN
    },
    {
      id: 's-adapter', name: 'S-Adapter', jp: 'S-アダプター',
      cat: 'Terreno', kind: 'Pasiva', stackable: 'No',
      effect: 'Eleva TODOS los terrenos (Aire, Tierra, Agua, Espacio) de unidad y armas a rango "S".',
      details: 'Una de las partes más rotas de todo Super Robot Wars. El rango S otorga un bono multiplicativo (~+10% en daño, armadura, precisión y evasión) en absolutamente cualquier mapa. Nota: no existe en SRW A ni Alpha 1; debuta desde Alpha 2.',
      obtain: 'Recompensa de secretos finales, objetivos de daño masivo o Tienda/Factory de final de juego.',
      synergy: 'Tu unidad carry principal (SRX, Mazinger ZERO, Hi-Nu, GaoGaiGar, Wing Zero, Huckebein 30th).',
      status: 'Verified', source: 'Akurasu Alpha 2/3, W, V, 30 Parts', games: ALPHA2_TO_MODERN
    },

    // =========================================================================
    // 6. BARRERAS DEFENSIVAS
    // =========================================================================
    {
      id: 'beam-coat', name: 'Beam Coat', jp: 'ビームコート',
      cat: 'Barreras', kind: 'Pasiva', stackable: 'No (usa la barrera más fuerte)',
      effect: 'Reduce el daño recibido por armas tipo Beam (haz) en ~900–1200 puntos (coste ~5–10 EN por bloqueo).',
      details: 'Añade una barrera anti-haz estándar. Si el daño entrante es menor al umbral, lo anula por completo; si supera el umbral, resta el valor de la barrera (salvo armas Barrier-Piercing).',
      obtain: 'Drops de enemigos con tecnología Beam y recompensas de mapas.',
      synergy: 'Muy rentable en arcos contra Aerogators, Zeon/Titans/ZAFT o fuerzas que abusan de rifles de haz.',
      status: 'Verified', source: 'Manual GBA p.57 / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'ab-field', name: 'AB Field (Anti-Beam Field)', jp: 'ABフィールド',
      cat: 'Barreras', kind: 'Pasiva', stackable: 'No',
      effect: 'Barrera anti-haz avanzada: reduce daño Beam en ~1200–1500 puntos por impacto (coste EN).',
      details: 'Exclusiva de la rama Original Generation (OG1/OG2). Versión superior al Beam Coat capaz de anular por completo ataques de haz de tropas avanzadas.',
      obtain: 'Drops de jefes DC / Aerogators / Inspectores en OG1 y OG2.',
      synergy: 'Super Robots con buena reserva de EN o tanques de vanguardia como Grungust y Alteisen.',
      status: 'Verified', source: 'Manual GBA p.57 / Akurasu OG', games: OG_ONLY
    },
    {
      id: 'g-wall', name: 'G Wall (Gravity Wall)', jp: 'Gウォール',
      cat: 'Barreras', kind: 'Pasiva', stackable: 'No',
      effect: 'Anula ataques físicos y de energía cuyo daño sea ≤ 1500 (coste 10 EN por activación).',
      details: 'Barrera omnidireccional de OG1/OG2 que bloquea TODO tipo de ataque (no solo Beam) por debajo de su umbral. Si el ataque supera 1500 de daño, atraviesa la barrera.',
      obtain: 'Drops de jefes avanzados en OG1 y OG2.',
      synergy: 'Combinada con alta Armadura (Z.O. Armor / Prevail), vuelve a tus Super Robots inmunes a todos los enemigos estándar.',
      status: 'Verified', source: 'Manual GBA p.57 / Akurasu OG', games: OG_ONLY
    },
    {
      id: 'barrier-field', name: 'Barrier Field / I-Field Generator', jp: 'バリア・フィールド / Iフィールド発生装置',
      cat: 'Barreras', kind: 'Pasiva', stackable: 'No',
      effect: 'Reduce todo daño recibido en 1000–1500 puntos (coste 5–10 EN por activación).',
      details: 'Versiones de barrera omnidireccional (Barrier Field) o anti-haz total (I-Field) presentes en Alpha, Z, V, X, T y 30.',
      obtain: 'Factory / Bazar / Drops de jefes avanzados.',
      synergy: 'Tanques de primera línea y acorazados con Solar Panel o EN Regen.',
      status: 'Verified', source: 'Akurasu SRW V/X/T/30 Parts', games: ALPHA2_TO_MODERN
    },

    // =========================================================================
    // 7. CONSUMIBLES DE CAMPO (1 USO POR MAPA)
    // =========================================================================
    {
      id: 'repair-kit', name: 'Repair Kit', jp: 'リペアキット',
      cat: 'Consumible', kind: 'Consumible (1 uso/mapa)', stackable: 'Sí (en ranuras distintas)',
      effect: 'Restaura el 100% del HP de la unidad (o 50% en entregas modernas).',
      details: 'Se activa mediante comando en el turno del jugador sin gastar SP. En juegos clásicos se consume permanentemente; en entregas modernas (V/X/T/30) se recarga automáticamente al terminar cada escenario.',
      obtain: 'Drops frecuentes y recompensas de mapas.',
      synergy: 'Salvavidas para unidades que combaten aisladas o tanques que absorben daño de jefes.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'fuel-tank', name: 'Propellant Tank / Fuel Tank', jp: 'プロペラントタンク',
      cat: 'Consumible', kind: 'Consumible (1 uso/mapa)', stackable: 'Sí',
      effect: 'Restaura el 100% del EN de la unidad (sin penalización de Moral).',
      details: 'A diferencia del comando Resupply de una nave/unidad de apoyo (que reduce la Moral en -10), el Propellant Tank restaura todo el EN manteniendo intacta tu Moral.',
      obtain: 'Drops comunes y tienda.',
      synergy: 'Vital para SRX, Cybuster, Mazinkaiser y naves antes de rematar al jefe final del mapa.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'cartridge', name: 'Cartridge', jp: 'カートリッジ',
      cat: 'Consumible', kind: 'Consumible (1 uso/mapa)', stackable: 'Sí',
      effect: 'Restaura el 100% de la munición (Balas) de todas las armas.',
      details: 'Recarga instantáneamente armas limitadas por munición (como Trump Card, Revolving Stake, Tronium Buster Cannon o Micro Missiles) sin bajar la Moral.',
      obtain: 'Drops de enemigos y tiendas.',
      synergy: 'Alteisen (1 bala de Trump Card!), Hagane (1 disparo de Tronium Buster Cannon en OG), Heavyarms y unidades de misiles.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALL_PARTS_GAMES
    },
    {
      id: 'sp-drink', name: 'SP Drink / Pro-Pack / Super Repair Kit', jp: 'SPドリンク / スーパーリペアキット',
      cat: 'Consumible', kind: 'Consumible (1 uso/mapa)', stackable: 'Sí',
      effect: 'SP Drink: +50 SP al piloto · Super Repair Kit: Restaura 100% HP, EN y Munición.',
      details: 'Consumibles de élite para batallas prolongadas contra jefes multi-fase. Un SP Drink permite lanzar un Valor, Zeal, Cheer o Bless adicional en el momento decisivo.',
      obtain: 'Drops de jefes, secretos de escenario y tiendas avanzadas.',
      synergy: 'Pilotos de soporte (Lefina, Garnet, Radha) o tu rematador principal para encadenar Valor + Zeal.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },

    // =========================================================================
    // 8. MORAL, SP, ExC Y ECONOMÍA
    // =========================================================================
    {
      id: 'emblem', name: 'Emblem / Fighting Spirit', jp: '闘争心 / エンブレム',
      cat: 'Moral / SP / Economía', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Moral (Will) inicial +5 al comenzar cada mapa.',
      details: 'Acelera el desbloqueo de armas finales y habilidades basadas en Moral (como Attacker, Prevail o Bunshin) desde el turno 1.',
      obtain: 'Drops tempranos y recompensas de capítulos.',
      synergy: 'Unidades cuyo ataque fuerte exige Moral 110–120.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },
    {
      id: 'medal', name: 'Medal / Soldier\'s Medallion', jp: '勇者のメダル / 戦士のメダル',
      cat: 'Moral / SP / Economía', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Moral (Will) inicial +10 al comenzar cada mapa.',
      details: 'Permite empezar con 110 de Moral (115 si el piloto es Ace), activando casi de inmediato armas clave, barreras y ataques combinados.',
      obtain: 'Drops de jefes intermedios y recompensas de Battle Mastery.',
      synergy: 'SRX, Alteisen+Weissritter, Cybuster, GaoGaiGar y protagonistas con modos de despertar por Moral.',
      status: 'Verified', source: 'Manual GBA / Akurasu Wiki', games: ALPHA_TO_MODERN
    },
    {
      id: 'gold-emblem', name: 'Gold Emblem / Fortune Charm', jp: 'ゴールドエンブレム',
      cat: 'Moral / SP / Economía', kind: 'Pasiva', stackable: 'Se apila con Luck/Bless',
      effect: 'Duplica el dinero (Créditos) ganado al destruir enemigos.',
      details: 'Multiplicador económico de la era moderna (V/X/T/30/Y). Según Akurasu, se acumula con el Spirit Command Luck/Fortune (multiplicando las ganancias de jefes).',
      obtain: 'Logro de dinero acumulado / Emblemas de campaña (SRW V/X/T/30).',
      synergy: 'Tu unidad de ataque MAP principal para financiar mejoras al 100% de todo el escuadrón.',
      status: 'Verified', source: 'Akurasu SRW V/30 Parts', games: MODERN_VXT30Y
    },
    {
      id: 'prana-converter', name: 'Prana Converter', jp: 'プラーナコンバーター',
      cat: 'Moral / SP / Economía', kind: 'Pasiva', stackable: 'No apila con otras partes de ganancia',
      effect: 'Con Moral ≥ 150, duplica los Créditos y TacP/PP obtenidos al destruir enemigos.',
      details: 'La herramienta de farmeo más eficiente de SRW V, X, T y 30. Al llegar a 150 de Moral duplica tanto dinero como puntos de habilidad/TacP por cada derribo (no se acumula con otras partes multiplicadoras de ganancia).',
      obtain: 'Factory / Tienda avanzada / Logro de Ace.',
      synergy: 'Equípalo en tu unidad con mayor limpieza MAP junto con partes de Moral inicial para activar 150 Moral en turno 1–2.',
      status: 'Verified', source: 'Akurasu SRW V/30 Parts', games: MODERN_VXT30Y
    },
    {
      id: 'exc-boost', name: 'ExC Laser / ExC Bank / Hype Boost', jp: 'ExCレーザー / ハイテンション・ターボ',
      cat: 'Moral / SP / Economía', kind: 'Pasiva / Activa', stackable: 'Sí (según efecto)',
      effect: 'ExC Laser: +1 ExC extra por ganancia · ExC Bank: +5 ExC (1 vez/mapa) · Hype Boost (30): +2 ExC inicial y +10 Moral.',
      details: 'Controla el sistema Extra Command (Multi-Action, Direct Attack, Smash Hit) de SRW V, X, T, 30 y Y. Permite encadenar múltiples turnos seguidos con Multi-Action desde el turno 1.',
      obtain: 'Factory / AOS Upgrades / Recompensas de misiones.',
      synergy: 'Imprescindible para limpiar mapas en 1–2 turnos con Multi-Action.',
      status: 'Verified', source: 'Akurasu SRW V/30 Parts', games: MODERN_VXT30Y
    },

    // =========================================================================
    // 9. PARTES DE ÉLITE, ESPECIALES Y SECRETAS
    // =========================================================================
    {
      id: 'heros-mark', name: "Hero's Mark (Yuusha no Shirushi)", jp: '勇者の印',
      cat: 'Élite / Secreta', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Armadura +200 · Movilidad +25 · Precisión de armas +30% (en SRW T además otorga 1 uso de Bravery por mapa).',
      details: 'Una de las dos partes secretas legendarias clásicas de Banpresto. Combina la mejor defensa de una aleación con la evasión de un propulsor y la puntería de un visor de élite en una sola ranura.',
      obtain: 'OG1: Cap. 34 (Capitán principal Nv. 35+ y ≥ 27 BM). Otras entregas: hitos de SR Points / secretos de campaña / Emblemas.',
      synergy: 'Alteisen, SRX, Cybuster o tu protagonista principal.',
      status: 'Verified', source: 'Akurasu OG / OGMD / T Parts', games: ALPHA_TO_MODERN
    },
    {
      id: 'steel-soul', name: 'Steel Soul (Hagane no Tamashii)', jp: '鋼の魂',
      cat: 'Élite / Secreta', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Armadura +250 · Movilidad +30 · Precisión de armas +35% (en SRW T además otorga 1 uso de Soul por mapa).',
      details: 'La parte pasiva de estadísticas más poderosa de la historia de Super Robot Wars. En OG2 GBA su valor de venta referencia es 35,000 créditos, pero jamás conviene venderla.',
      obtain: 'OG1: Cap. 37 (Capitán secundario Nv. 38+ y ≥ 30 BM). Otras entregas: secretos avanzados, Ruta Hard o logros de final de campaña.',
      synergy: 'Equipar Steel Soul + Hero\'s Mark en tu unidad estrella la vuelve imparable frente a cualquier jefe final.',
      status: 'Verified', source: 'Akurasu OG / OG2 / T Parts', games: ALPHA_TO_MODERN
    },
    {
      id: 'high-perf-cpu', name: 'High-Performance CPU (Electronic Brain)', jp: '高性能電子頭脳',
      cat: 'Élite / Secreta', kind: 'Pasiva', stackable: 'Sí',
      effect: 'Movimiento +2 · Movilidad +25 · Precisión armas +20 · Rango armas +1 (salvo Rango 1 y MAP).',
      details: 'El equivalente en la saga Original Generation al legendario Haro. Fusiona Megabooster + High-Performance Thruster + Multisensor + High-Performance Radar en una sola ranura.',
      obtain: 'Drops de jefes finales o recompensas secretas de Battle Mastery.',
      synergy: 'Cybuster, Huckebein 008L / Mk-III, Weissritter, R-GUN Powered o SRX.',
      status: 'Verified', source: 'Akurasu OG Parts', games: OG_ONLY
    },
    {
      id: 'haro', name: 'Haro', jp: 'ハロ',
      cat: 'Élite / Secreta', kind: 'Pasiva', stackable: 'Sí',
      effect: 'SRW A: Movilidad +20, Rango +2, Hit +25 · Alpha 1: Move +2, Mob +20, Limit +30 · Alpha 2/3/Z/VXT/30: Move +2, Mob +25, Hit +20–25, Rango +1.',
      details: 'La mascota de Gundam convertida en la parte multi-estadística más codiciada de los crossovers. Fusiona movimiento, evasión, puntería y alcance en una sola ranura.',
      obtain: 'Eventos secretos de Universal Century, hitos de SR Points o Bazar/Factory de recta final.',
      synergy: 'Nu / Hi-Nu Gundam, Zeta Gundam, Wing Zero, Mazinkaiser o cualquier unidad todoterreno.',
      status: 'Verified', source: 'Akurasu SRW A / Alpha 1-3 Parts', games: NON_OG_ALL
    },
    {
      id: 'v-up-units', name: 'V-UP Unit (U) / (W) / W-UP Unit', jp: 'V-UPユニット',
      cat: 'Élite / Secreta', kind: 'Pasiva', stackable: 'Sí (escala por ranuras)',
      effect: 'Escala estadísticas de unidad (U) o potencia de armas (W) multiplicadas por el número total de ranuras de partes del mecha.',
      details: 'Mecánica icónica de SRW A (y A Portable): las unidades de producción en masa o clásicas con 4 ranuras obtienen bonos gigantescos (hasta +400/+800 ATK por ranura), volviendo viables incluso a mechas secundarios frente a jefes finales.',
      obtain: 'Drops de jefes y recompensas de escenarios clave en SRW A.',
      synergy: 'Unidades con 4 ranuras de partes (como Dragonar, GMs, Gundam básicos o Super Robots de 3–4 slots).',
      status: 'Verified', source: 'Akurasu SRW A Parts', games: ['srwa']
    },
    {
      id: 'spiral-effector', name: 'Spiral Effector', jp: 'スパイラルエフェクター',
      cat: 'Élite / Secreta', kind: 'Pasiva', stackable: 'No (efectos especiales)',
      effect: 'Potencia de todas las armas +300 · Añade Ignore Size (Ignorar Tamaño) y Barrier Pierce (Romper Barrera).',
      details: 'Parte ofensiva definitiva de SRW V/X/T/30. Permite que unidades tamaño S o M golpeen a jefes gigantes tamaño LL/2L sin penalización de tamaño y atravesando cualquier barrera enemiga.',
      obtain: 'Logro de combate: infligir ≥ 15,000 de daño a un solo enemigo en un ataque (SRW V) o misión secreta avanzada.',
      synergy: 'Unidades tamaño S/M de altísimo crítico (Billbine, Sirbine, Crossbone, Code Geass, Dunbine, Layzner).',
      status: 'Verified', source: 'Akurasu SRW V/X/T/30 Parts', games: MODERN_VXT30Y
    }
  ];
})(window);
