/* =============================================================================
 * SRW WoD — GLOSARIO MAESTRO EXPANDIDO (+20 ENTRADAS TÁCTICAS Y DE LORE AKURASU)
 * Cubre las mecánicas clave, fuentes de energía, dimensiones y facciones de
 * toda la franquicia Super Robot Wars (1991–2025).
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var L = NS.LORE_DB = NS.LORE_DB || {};
  L.glossary = L.glossary || [];

  var EXTRA_GLOSSARY = [
    {
      term: 'Connect Force & Exert (SRW OE)',
      category: 'Facciones & Originales',
      games: ['all'],
      def: 'Organización multinacional protagonista de Super Robot Wars Operation Extend (PSP, 2013). Liderada en campo por Seishiro Kusanagi y Himari Yaegaki a bordo del prototipo Exert, unifica a fuerzas tan dispares como Patlabor, Zoids, Keroro Gunsou, VOTOMS, Gurren Lagann y Eldran frente a la amenaza dimensional Mu.'
    },
    {
      term: 'Las 12 Esferas Dimensionales (Saga Z)',
      category: 'Cosmología & Lore',
      games: ['all'],
      def: 'Doce reliquias cósmicas ligadas a los signos del zodiaco que otorgan poder casi divino a sus portadores (como Setsuko, Rand, Crowe y Hibiki) a cambio de una maldición emocional. Son el eje central de toda la trilogía SRW Z, Z2 y Z3, perseguidas por Asakim Dowin (Shurouga Sin) y los Chronos.'
    },
    {
      term: 'Shadow-Mirror',
      category: 'Facciones & Originales',
      games: ['all'],
      def: 'Fuerza militar proveniente de una dimensión paralela sumida en una paz estancada. Liderada por Vindel Mauser y Lemon Browning (creadora de la serie W, incluyendo a Lamia Loveless), protagonizan el conflicto central de SRW A, A Portable y SRW OG2 con máquinas icónicas como Soulgain, Vysaga, Angelg y Ashsaviour.'
    },
    {
      term: 'Einst (Einst Regisseur / Alfimi)',
      category: 'Facciones & Originales',
      games: ['all'],
      def: 'Entidades biomecánicas nacidas en Compact 2, Impact y OG2 cuya misión es "reiniciar" el universo eliminando la evolución caótica. Su relación directa con Kyosuke Nanbu, Excellen Browning (Rein Weissritter) y Alfimi (Persoenlichkeit) constituye uno de los pilares dramáticos del universo OG.'
    },
    {
      term: 'Imperio Shura & Shurajin',
      category: 'Facciones & Originales',
      games: ['all'],
      def: 'Civilización guerrera interdimensional que debutó en SRW Compact 3 (WonderSwan Color) y se integró al canon principal en SRW OG Gaiden. Sus mechas, los Shurajin (como el Ialdabaoth de Folka Albark), canalizan directamente el Ki y las artes marciales del piloto.'
    },
    {
      term: 'La Gias & Masou Kishin',
      category: 'Cosmología & Lore',
      games: ['all'],
      def: 'Mundo subterráneo místico ubicado en el interior de la Tierra, custodiado por los cuatro Señores Elementales (Masou Kishin: Cybuster, Granveil, Gaddess y Zamzeed). Su tecnología combina alquimia y espíritus elementales (Prana) y dio origen a Masaki Andoh y Shu Shirakawa.'
    },
    {
      term: 'EWAC (Electronic Warfare / Guerra Electrónica)',
      category: 'Mecánica Táctica',
      games: ['all'],
      def: 'Aura de soporte electrónico que otorga bonificaciones masivas de Precisión y Evasión (+10% a +30%) a todos los aliados dentro de su radio. En entregas de alta dificultad como SRW A Portable (donde Dragonar-3 Lifter es considerado Tier S+), dominar el posicionamiento EWAC es vital para acertar a jefes evasivos.'
    },
    {
      term: 'Partner Battle System (DS / 3DS)',
      category: 'Mecánica Táctica',
      games: ['all'],
      def: 'Sistema de parejas estrenado en SRW K y perfeccionado en SRW L, UX y BX. Permite agrupar dos mechas en una sola casilla para combinar bonificaciones de estadísticas, ataques simultáneos (Combo/Center/Wide) y proteger unidades frágiles.'
    },
    {
      term: 'Tag Team, Tag Tension & Maximum Break (3rd SRW Z)',
      category: 'Mecánica Táctica',
      games: ['all'],
      def: 'Evolución HD del sistema de parejas en 3rd SRW Z (Jigoku-hen y Tengoku-hen). Al acumular Tag Tension se activan comandos tácticos como Multi-Action (acciones extra por derribo) y Maximum Break (ataque total simultáneo que ignora barreras y defensas).'
    },
    {
      term: 'Assist Link (SRW Y)',
      category: 'Mecánica Táctica',
      games: ['all'],
      def: 'Sistema insignia de Super Robot Wars Y (2025) vinculado a la ciudad móvil A.Advent. Permite asignar personajes de apoyo no combatientes a un enlace táctico activo que dispara efectos de combate, recuperación y bonificaciones pasivas en plena batalla.'
    },
    {
      term: 'Cross-Pilot (SRW DD)',
      category: 'Eventos & Mecánica',
      games: ['all'],
      def: 'Mecánica exclusiva de Super Robot Wars DD donde pilotos icónicos intercambian oficialmente sus máquinas con animaciones y voces inéditas — como Amuro Ray pilotando a Mazinger Z, Heero Yuy en el Wing Gundam Zero con equipo OG o Char Aznable en máquinas de otras franquicias.'
    },
    {
      term: 'Dimension Coupler System (Zeorymer)',
      category: 'Tecnología Mecha',
      games: ['all'],
      def: 'Motor dimensional casi omnipotente de Zeorymer of the Heavens (SRW MX y SRW J). Otorga regeneración masiva de EN, barrera absoluta contra la mayoría de ataques y alimenta el temido Meiou Attack (y el secreto Great Zeorymer).'
    },
    {
      term: 'Lambda Driver (Full Metal Panic!)',
      category: 'Tecnología Mecha',
      games: ['all'],
      def: 'Dispositivo que convierte la fuerza de voluntad agresiva del piloto (Sousuke Sagara en Arbalest / ARX-8 Laevatein) en fuerza física real, generando barreras impenetrables y multiplicadores de daño al superar cierto umbral de Will.'
    },
    {
      term: 'AT Field (Absolute Terror Field)',
      category: 'Tecnología Mecha',
      games: ['all'],
      def: 'Barrera física generada por las unidades Evangelion y los Ángeles. En SRW (F, Alpha, MX, L, Z3, V) bloquea por completo cualquier ataque cuyo daño sea inferior a 3000–4000 puntos, exigiendo ataques perforantes (Barrier Piercing) o potencia masiva con Valor/Soul.'
    },
    {
      term: 'Energía Espiral (Tengen Toppa Gurren Lagann)',
      category: 'Tecnología Mecha',
      games: ['all'],
      def: 'Fuerza evolutiva ligada a la determinación del piloto (Simon). En SRW Z2, Z3, X y OE escala directamente con el Will del piloto, otorgando regeneración, bonificaciones crecientes de daño y acceso a transformaciones cósmicas hasta Tengen Toppa Gurren Lagann.'
    },
    {
      term: 'Permet Score & GUND-BITs (Witch from Mercury)',
      category: 'Tecnología Mecha',
      games: ['all'],
      def: 'Interfaz neural de Mobile Suit Gundam: The Witch from Mercury, debutante en SRW Y (2025). Eleva el rendimiento de Gundam Aerial y sus 11 Bit Staves (Escutcheon) conforme aumenta el Permet Score y el Will de Suletta Mercury.'
    },
    {
      term: 'ZERO System (Gundam Wing)',
      category: 'Tecnología Mecha',
      games: ['all'],
      def: 'Computadora predictiva táctica equipada en Wing Gundam Zero y Gundam Epyon. Al superar 130 Will incrementa simultáneamente todos los atributos de combate de Heero Yuy (Evasión, Precisión, Habilidad y Daño).'
    },
    {
      term: 'T-Link System & Telekinesis (SRX Project)',
      category: 'Tecnología OG',
      games: ['all'],
      def: 'Interfaz psíquica creada por el Dr. Kirk Hamill para el Proyecto SRX (R-1, R-3 Powered, SRX, Art-1). Amplifica las ondas telekinéticas de pilotos como Ryusei Date, Aya Kobayashi y Mai para proyectar barreras T-Link y el devastador Tenjou Tenga Nendou Bakusai Ken.'
    },
    {
      term: 'Tronium Engine & Black Hole Engine',
      category: 'Tecnología OG',
      games: ['all'],
      def: 'Los dos reactores experimentales de tecnología extraterrestre (EOT) más peligrosos del universo OG: el Tronium impulsa al R-2 Powered y al SRX (HTB Cannon), mientras que el Black Hole Engine alimenta al Huckebein y al devastador Granzon de Shu Shirakawa.'
    },
    {
      term: 'Full Upgrade Bonus (FUB) & W-Gauge',
      category: 'Mecánica Táctica',
      games: ['all'],
      def: 'Pilares tácticos de SRW OG1/OG2/OGs: el W-Gauge permite equipar armas intercambiables según el peso disponible del mecha, mientras que el Full Upgrade Bonus (FUB) otorga una mejora permanente única (ej. +1 Movimiento, +20% EN o +1 rango) al llevar todas las estadísticas base al 100%.'
    }
  ];

  var have = {};
  L.glossary.forEach(function (g) { have[String(g.term || '').toLowerCase()] = true; });
  EXTRA_GLOSSARY.forEach(function (item) {
    if (!have[item.term.toLowerCase()]) L.glossary.push(item);
  });
})(window);
