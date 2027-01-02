/* =============================================================================
 * SRW WoD — PARTES ESPECIALES (POWER PARTS) PARA LAS 19 ENTREGAS AKURASU
 * Habilita las partes clásicas y modernas más importantes en la pestaña
 * "Armas y Partes" para los 19 títulos recién incorporados desde Akurasu.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var C = NS.COMBAT_DB = NS.COMBAT_DB || { parts: [], skills: [], spirits: [] };
  C.parts = C.parts || [];

  var AKURASU_IDS = [
    'srwoe', 'srwz3', 'srwshin', 'srw64', 'srwcompact', 'srwcompact2', 'srwcompact3',
    'srwimpact', 'srwmx', 'srwgc', 'srwap', 'srwk', 'srwneo', 'srwl', 'srwbx',
    'srwxo', 'srwdd', 'srwsc', 'srwgakuen'
  ];

  // Propagar partes clásicas universales ya existentes en COMBAT_DB a las 19 entregas nuevas
  var UNIVERSAL_NAMES = /haro|chobham|apogee|booster|radar|solar|generator|thruster|barrier|cartridge|propellant|repair|sensor|minovsky|thruster|flight|a-adapter|s-adapter/i;
  C.parts.forEach(function (pt) {
    if (!pt || !Array.isArray(pt.games)) return;
    if (UNIVERSAL_NAMES.test(pt.name || '')) {
      AKURASU_IDS.forEach(function (gid) {
        if (pt.games.indexOf(gid) === -1) pt.games.push(gid);
      });
    }
  });

  // Añadir partes icónicas exclusivas de las eras Z3 / OE / MX / Impact / A Portable / K / L / BX / DD
  var EXTRA_PARTS = [
    { id: 'ak-steel-soul', name: 'Steel Soul (Alma de Acero)', cat: 'Élite / Multi-Stat', games: AKURASU_IDS.slice(), effect: 'HP +1500, Blindaje +300, Movilidad +25, Puntería +25, Armas +200.', tip: 'Parte definitiva de final de campaña ideal para tu protagonista principal.' },
    { id: 'ak-brave-emblem', name: 'Brave Emblem (Emblema del Valor)', cat: 'Élite / Multi-Stat', games: AKURASU_IDS.slice(), effect: 'Blindaje +250, Movilidad +25, Puntería +25, Movimiento +1, Terreno Aire/Espacio S.', tip: 'Imprescindible en Super Robots lentos como Dancouga, GaoGaiGar o Godmars.' },
    { id: 'ak-spiral-effector', name: 'Spiral Effector (Efecto Espiral)', cat: 'Ofensiva / Barrera', games: ['srwoe', 'srwz3', 'srwdd', 'srwxo'], effect: 'Armas +300, ignora tamaño enemigo y perfora barreras (Barrier Piercing).', tip: 'Devastador contra jefes con AT Field o Dimension Coupler.' },
    { id: 'ak-z-crystal', name: 'D-Trader Z-Crystal / ExC Booster', cat: 'Sistema Z3 / Moderno', games: ['srwz3', 'srwbx', 'srwdd'], effect: 'Aumenta Tag Tension / ExC al inicio del mapa y +10 Will inicial.', tip: 'Permite activar Multi-Action y Maximum Break desde el turno 1 en 3rd SRW Z.' },
    { id: 'ak-ewac-booster', name: 'High-Perf EWAC Module', cat: 'Táctica / Precisión', games: ['srwap', 'srwimpact', 'srwmx', 'srwk', 'srwl', 'srwbx'], effect: 'Precisión +30%, Evasión +20% y rango de armas +1.', tip: 'Clave en SRW A Portable e Impact para contrarrestar jefes de evasión extrema.' },
    { id: 'ak-cas-module', name: 'Connect Force CAS / Weapon Pack', cat: 'Operación Extend / NEO', games: ['srwoe', 'srwneo', 'srwgc'], effect: 'Aumenta alcance circular 3D, daño de empuje (knockback) y +50 EN.', tip: 'Maximiza el control de área en el motor 3D sin cuadrícula de OE y NEO.' },
    { id: 'ak-sp-drink', name: 'SP Drink / Mental Recovery', cat: 'Soporte SP', games: AKURASU_IDS.slice(), effect: 'Recupera +50 SP a un piloto una vez por mapa (consumible reutilizable).', tip: 'Equípalo en pilotos con Valor/Soul/Bless para doblar tu pico de daño contra jefes.' }
  ];

  var haveId = {};
  C.parts.forEach(function (p) { if (p && p.id) haveId[p.id] = true; });
  EXTRA_PARTS.forEach(function (p) {
    if (!haveId[p.id]) C.parts.push(p);
  });
})(window);
