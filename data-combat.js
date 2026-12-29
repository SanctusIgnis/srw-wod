/* =============================================================================
 * SRW WoD — MÓDULO DE COMBATE, VERIFICACIÓN HISTÓRICA Y CATÁLOGOS GBA
 * Contiene: estados de verificación, fuentes, discrepancias GBA vs PS2,
 * etiquetas de armas, partes (Manual GBA), habilidades PP, Spirit Commands,
 * armas W-Gauge y ataques combinados.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};

  // Etiquetas de armamento táctico
  root.SRW_WOD.WEAPON_BADGES = {
    M: { label: 'M', name: 'Melee (Cuerpo a Cuerpo)', cls: 'bg-rose-500/15 text-rose-300 border-rose-500/40' },
    R: { label: 'R', name: 'Ranged (Disparo)', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/40' },
    P: { label: 'P', name: 'Post-Movimiento', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40' },
    MAP: { label: 'MAP', name: 'Ataque de Área (Mapa)', cls: 'bg-red-500/20 text-red-300 border-red-500/50' },
    COMB: { label: 'COMB', name: 'Ataque Combinado (GBA)', cls: 'bg-violet-500/15 text-violet-300 border-violet-500/40' },
    B: { label: 'B', name: 'Barrier Piercing (Perfora Barreras)', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/40' }
  };

  // Estándares de rigor histórico
  root.SRW_WOD.VERIFICATION_STATUS = {
    Verified: {
      label: 'Verified',
      cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/50',
      desc: 'Contrastado directamente con el Manual Oficial GBA o tabla directa del cartucho GBA.'
    },
    'Secondary Source': {
      label: 'Secondary Source',
      cls: 'bg-sky-500/15 text-sky-300 border-sky-400/50',
      desc: 'Documentado en guías veteranas (Akurasu/GameFAQs GBA) o libros oficiales de la saga.'
    },
    Disputed: {
      label: 'Disputed',
      cls: 'bg-amber-500/15 text-amber-300 border-amber-500/50',
      desc: 'Existen diferencias de localización (JP/USA GBA) o divergencias frente al remake PS2 OGs.'
    },
    Unverified: {
      label: 'Unverified',
      cls: 'bg-rose-500/15 text-rose-300 border-rose-500/50',
      desc: 'Valores exactos pendientes de volcado directo desde ROM o guía verificada de GBA.'
    }
  };

  // Registro maestro de fuentes documentales
  root.SRW_WOD.SOURCES_REGISTRY = {
    og1_manual: { id: 'og1_manual', name: 'SRW: Original Generation (GBA) Official Instruction Booklet (USA/EUR)', scope: 'GBA OG1' },
    og1_gamefaqs_walk: { id: 'og1_gamefaqs_walk', name: 'GameFAQs — OG1 GBA Walkthrough & Battle Masteries (#32993 / #52617)', scope: 'GBA OG1' },
    og1_gamefaqs_pilots: { id: 'og1_gamefaqs_pilots', name: 'GameFAQs — OG1 GBA Pilot & Spirit Guide (#20592)', scope: 'GBA OG1' },
    og1_akurasu: { id: 'og1_akurasu', name: 'Akurasu Wiki — SRW OG (GBA) Secrets & Mechanics', scope: 'GBA OG1' },
    og2_gamefaqs_walk: { id: 'og2_gamefaqs_walk', name: 'GameFAQs — OG2 GBA Walkthrough (#35278)', scope: 'GBA OG2' },
    og2_gamefaqs_units: { id: 'og2_gamefaqs_units', name: 'GameFAQs — OG2 GBA Units & Weapons (#44601 / #41985)', scope: 'GBA OG2' },
    og2_akurasu: { id: 'og2_akurasu', name: 'Akurasu Wiki — SRW OG2 (GBA) Secrets', scope: 'GBA OG2' },
    ogs_perfect_file: { id: 'ogs_perfect_file', name: 'SRW OG Official Perfect File (Banpresto, 2007)', scope: 'Solo Lore/Medidas — NO usar para stats GBA' }
  };

  // Matriz de cobertura real esperada por entrega GBA
  root.SRW_WOD.EXPECTED_COVERAGE = {
    og1: { units: 36, pilots: 32, scenarios: 62, weapons: 65, parts: 35, secrets: 12, achievements: 20 },
    og2: { units: 48, pilots: 44, scenarios: 43, weapons: 80, parts: 42, secrets: 22, achievements: 20 }
  };

  // Control estricto de discrepancias entre GBA (2002/2005) y PS2 OGs (2007)
  root.SRW_WOD.VERSION_DISCREPANCIES = [
    {
      topic: 'Sistema de Combate (Individual GBA vs Twin PS2)',
      gba: 'Unidades individuales con Support Attack / Support Defend (hasta 4 usos por turno según nivel).',
      ps2: 'Introduce el Twin Battle System (parejas de unidades) y reequilibra daño, críticos y habilidades.',
      status: 'Verified'
    },
    {
      topic: 'Nomenclatura Localizada (Atlus/505 GBA vs JP)',
      gba: 'Cybuster, Lune Zoldark, Sanger Zonvolt, Raidiese F. Branstein, Wildraubtier.',
      ps2: 'Official Perfect File (JP) usa: Cybaster, Ryune Zoldark, Zengar Zonvolt, Rätsel.',
      status: 'Disputed'
    },
    {
      topic: 'Secretos de OG1 (Huckebein 008L / Gespenst Mk-II S)',
      gba: 'En OG1 GBA el Gespenst Mk-II S (Ruta Ryusei) se obtiene destruyendo el R-GUN en Ep. 30; el 008L pide Ingram Nv. 32 + 20 kills (Ep. 29) o Viletta Nv. 23 (Ep. 19).',
      ps2: 'En PS2 OGs se modificaron capítulos límite, requisitos de nivel y exclusiones entre unidades.',
      status: 'Verified'
    },
    {
      topic: 'Dimensiones de R-2 y Alteisen',
      gba: 'Manual GBA: R-2 (18.2m / 80.4t), Alteisen (22.2m / 85.4t).',
      ps2: 'Official Perfect File (2007): R-2 (19.1m / 50.2t), Alteisen (22.3m / 85.4t).',
      status: 'Disputed'
    },
    {
      topic: 'Modos Post-Game (OG1 vs OG2 GBA)',
      gba: 'OG1 GBA posee 10 barras de mejora y Ep. 42 secreto (32+ BM). OG2 GBA introduce EX-Hard (sin mejoras/PP), Full Upgrade Bonus y Special Mode (15 barras).',
      ps2: 'OGs (PS2) unifica OG1 y OG2 en un mismo disco y agrega OG2.5.',
      status: 'Verified'
    }
  ];

  // Enciclopedia de Combate (Partes, Habilidades PP, Spirit Commands, W-Gauge, Combos)
  root.SRW_WOD.COMBAT_DB = {
    parts: [
      { id: 'booster', name: 'Booster', cat: 'Movilidad', effect: 'Movimiento +1.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'megabooster', name: 'Megabooster', cat: 'Movilidad', effect: 'Movimiento +2.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'thruster', name: 'Thruster', cat: 'Movilidad', effect: 'Movilidad +25.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'bio-sensor', name: 'Bio Sensor', cat: 'Movilidad', effect: 'Movilidad +20.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'servo-motor', name: 'Servo Motor', cat: 'Movilidad', effect: 'Movilidad +5.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'apogee-motor', name: 'Apogee Motor', cat: 'Movilidad', effect: 'Movimiento +1, Movilidad +5.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'tesla-drive', name: 'Tesla Drive / Minovsky Craft', cat: 'Terreno', effect: 'Habilita vuelo; cambia rendimiento en Aire de unidad y armas a "A".', status: 'Verified', source: 'Manual GBA / Saturn-PS1-GBA', games: ['og1', 'og2', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'thruster-set', name: 'Thruster Set / Vernier', cat: 'Terreno', effect: 'Cambia rendimiento en Espacio de unidad y armas a "A".', status: 'Verified', source: 'Manual GBA / Saturn-PS1-GBA', games: ['og1', 'og2', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'dustproof', name: 'Dustproof', cat: 'Terreno', effect: 'Cambia rendimiento en Tierra de unidad y armas a "A".', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'water-jet', name: 'Water Jet', cat: 'Terreno', effect: 'Cambia rendimiento en Agua de unidad y armas a "A".', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'radar-module', name: 'Radar Module / High-Perf Radar', cat: 'Sensores', effect: 'Aumenta el rango de todas las armas en +1 (excepto MAP y Rango 1).', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'custom-hud', name: 'Custom Head-Up Display / V-UP', cat: 'Sensores', effect: 'Precisión de todas las armas +30%.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'multisensor', name: 'Multisensor', cat: 'Sensores', effect: 'Precisión de todas las armas +20%.', status: 'Verified', source: 'Manual GBA / Saturn-PS1-GBA', games: ['og1', 'og2', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'dual-sensor', name: 'Dual Sensor', cat: 'Sensores', effect: 'Precisión de todas las armas +10%.', status: 'Verified', source: 'Manual GBA / Saturn-PS1-GBA', games: ['og1', 'og2', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'chobham-armor', name: 'Chobham Armor', cat: 'Blindaje', effect: 'HP Máx +500, Armadura +100.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'hybrid-armor', name: 'Hybrid Armor', cat: 'Blindaje', effect: 'HP Máx +1000, Armadura +150.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'orichalconium', name: 'Orichalconium / Super Alloy Z', cat: 'Blindaje', effect: 'HP Máx +1000, Armadura +200.', status: 'Verified', source: 'Manual GBA / Saturn-PS1-GBA', games: ['og1', 'og2', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'zo-armor', name: 'Z.O. Armor / Super Alloy New Z', cat: 'Blindaje', effect: 'HP Máx +1500, Armadura +250.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'generator', name: 'Generator', cat: 'Energía', effect: 'EN Máx +50.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'large-generator', name: 'Large Generator', cat: 'Energía', effect: 'EN Máx +100.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'solar-panel', name: 'Solar Panel', cat: 'Energía', effect: 'Restaura 10% del EN máximo al inicio de cada turno.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'beam-coat', name: 'Beam Coat', cat: 'Barreras', effect: 'Añade la habilidad especial Beam Coat (reduce daño de armas de haz).', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'ab-field', name: 'AB Field', cat: 'Barreras', effect: 'Añade la habilidad especial AB Field (barrera anti-haz avanzada).', status: 'Verified', source: 'Manual GBA p.57', games: ['og1', 'og2'] },
      { id: 'g-wall', name: 'G Wall', cat: 'Barreras', effect: 'Añade la habilidad especial G Wall (barrera gravitatoria).', status: 'Verified', source: 'Manual GBA p.57', games: ['og1', 'og2'] },
      { id: 'cartridge', name: 'Cartridge', cat: 'Consumible', effect: 'Restaura toda la munición de la unidad. Consumible.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'fuel-tank', name: 'Fuel Tank / Propellant Tank', cat: 'Consumible', effect: 'Restaura todo el EN de la unidad. Consumible.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'repair-kit', name: 'Repair Kit', cat: 'Consumible', effect: 'Restaura todo el HP de la unidad. Consumible.', status: 'Verified', source: 'Manual GBA / Clásicos Saturn-PS1-GBA', games: ['og1', 'og2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'sp-drink', name: 'SP Drink / Pro-Pack', cat: 'Consumible', effect: 'Restaura 50 Spirit Points (SP) del piloto. Consumible.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'emblem', name: 'Emblem', cat: 'Moral', effect: 'Moral (Will) inicial +5 al desplegarse.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'medal', name: 'Medal', cat: 'Moral', effect: 'Moral (Will) inicial +10 al desplegarse.', status: 'Verified', source: 'Manual GBA / Alpha / GBA', games: ['og1', 'og2', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'heros-mark', name: "Hero's Mark (Yuusha no Shirushi)", cat: 'Élite (Secreta)', effect: 'Armadura +200, Movilidad +25, Precisión +25 (Parte secreta legendaria).', status: 'Secondary Source', source: 'Akurasu / Saturn-PS1-GBA', games: ['og1', 'og2', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] },
      { id: 'steel-soul', name: 'Steel Soul (Hagane no Tamashii)', cat: 'Élite (Secreta)', effect: 'Armadura +250, Movilidad +30, Precisión +30 (Parte secreta suprema).', status: 'Secondary Source', source: 'Akurasu / Saturn-PS1-GBA', games: ['og1', 'og2', 'srwf', 'srwalpha', 'srwag', 'srwa', 'srwr', 'srwd', 'srwj', 'srwalpha2', 'srwalpha3', 'srwz', 'srww', 'srwz2', 'srwux', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy'] }
    ],

    skills: [
      { id: 'support', name: 'Support', type: 'Nivel (+1)', learnable: true, effect: 'Permite Apoyo Ofensivo o Defensivo a aliados adyacentes (hasta 4 veces/turno según nivel).', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'prevail', name: 'Prevail', type: 'Nivel (+1)', learnable: true, effect: 'Al bajar el HP, aumenta EVD, HIT, Crítico y Armadura.', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'counter', name: 'Counter', type: 'Nivel (+1)', learnable: true, effect: 'Permite golpear primero al recibir un ataque enemigo.', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'in-fight', name: 'In-Fight', type: 'Nivel (+1)', learnable: true, effect: 'Incrementa el movimiento y el daño con armas Melee (cuerpo a cuerpo).', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'gunfight', name: 'Gunfight', type: 'Nivel (+1)', learnable: true, effect: 'Incrementa el rango y el daño con armas Ranged (disparo).', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'sp-up', name: 'SP Up', type: 'Nivel (+1)', learnable: true, effect: 'Aumenta los Spirit Points (SP) máximos del piloto.', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'lucky', name: 'Lucky', type: 'Pasiva', learnable: false, effect: 'Activación aleatoria: eleva HIT, EVD y Crítico al 100% en ese combate.', status: 'Verified', source: 'Manual GBA p.36' },
      { id: 'sp-regenerate', name: 'SP Regenerate', type: 'Pasiva', learnable: true, effect: 'Restaura 10 Spirit Points (SP) al inicio de cada turno aliado.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'mental', name: 'Mental', type: 'Pasiva', learnable: true, effect: 'Reduce el coste de SP de los Spirit Commands (80% del coste base).', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'hit-away', name: 'Hit & Away', type: 'Pasiva', learnable: true, effect: 'Si atacas sin haberte movido primero, permite desplazarte después de atacar.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'genius', name: 'Genius', type: 'Pasiva', learnable: false, effect: 'Aumenta permanentemente HIT, Crítico y EVD.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'fortune', name: 'Fortune', type: 'Pasiva', learnable: false, effect: 'Obtiene más dinero al derrotar enemigos.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'attacker', name: 'Attacker', type: 'Pasiva', learnable: true, effect: 'Aumenta el poder ofensivo (+20%) cuando la Moral (Will) supera 130.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'expert', name: 'Expert', type: 'Pasiva', learnable: true, effect: 'Reduce el consumo de EN de las armas en un 30%.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'telekinesis', name: 'Telekinesis', type: 'Nivel', learnable: false, effect: 'Aumenta HIT y EVD según nivel y habilita armas T-Link.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'command', name: 'Command', type: 'Nivel (+1)', learnable: true, effect: 'Aumenta HIT y EVD de aliados cercanos según nivel de mando.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'revenge', name: 'Revenge', type: 'Pasiva', learnable: true, effect: 'Aumenta en +20% el daño infligido en contraataques.', status: 'Verified', source: 'Manual GBA p.37' },
      { id: 'prophesy', name: 'Prophesy', type: 'Pasiva', learnable: false, effect: 'Aumenta EVD cuando la Moral supera 130 (solo en contraataques).', status: 'Verified', source: 'Manual GBA p.37' }
    ],

    spirits: [
      { name: 'Valor', effect: 'Duplica el daño infligido en el próximo ataque.', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Daunt', effect: 'Reduce la Moral (Will) del objetivo en 10.', cat: 'Debuff', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Mercy', effect: 'Deja el HP enemigo en 10 si la Maniobra (Man) del piloto es mayor.', cat: 'Táctico', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Snipe', effect: 'Aumenta el rango de armas en +2 (excepto MAP y Rango 1).', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Alert', effect: 'Esquiva completamente el próximo ataque recibido.', cat: 'Defensivo', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Gain', effect: 'Duplica la EXP obtenida en el siguiente combate.', cat: 'Progreso', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Cheer', effect: 'Duplica la EXP obtenida por un aliado en su siguiente combate.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Luck', effect: 'Duplica el dinero obtenido en el siguiente combate.', cat: 'Progreso', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Bless', effect: 'Duplica el dinero obtenido por un aliado en su siguiente combate.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Focus', effect: 'Aumenta Precisión y Evasión en +30% por 1 turno.', cat: 'Táctico', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Strike', effect: 'Precisión al 100% durante 1 turno; anula Double Image.', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Attune', effect: 'Otorga Precisión al 100% a un aliado por 1 turno.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Sense', effect: 'Combina los efectos de Strike y Alert.', cat: 'Táctico', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Guard', effect: 'Reduce el daño recibido a 1/4 durante 1 turno.', cat: 'Defensivo', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Accel', effect: 'Aumenta el Movimiento en +3.', cat: 'Movilidad', status: 'Verified', source: 'Manual GBA p.54' },
      { name: 'Zeal', effect: 'Concede 1 acción adicional en el turno.', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Vigor', effect: 'Restaura el 30% del HP máximo propio.', cat: 'Curación', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Guts', effect: 'Restaura el 100% del HP propio.', cat: 'Curación', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Spirit', effect: 'Aumenta la Moral (Will) propia en +10.', cat: 'Moral', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Drive', effect: 'Aumenta la Moral (Will) propia en +30.', cat: 'Moral', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Trust', effect: 'Restaura 2000 HP a un aliado.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Faith', effect: 'Restaura el 100% del HP de un aliado.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Renew', effect: 'Restaura al máximo la munición y el EN de un aliado sin bajar Moral.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Enable', effect: 'Permite que un aliado que ya actuó pueda actuar de nuevo.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Scan', effect: 'Revela los datos y estado de una unidad enemiga.', cat: 'Táctico', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Rouse', effect: 'Aumenta la Moral (Will) de un aliado adyacente en +10.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Hope', effect: 'Restaura 50 SP a un piloto aliado.', cat: 'Soporte', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Assail', effect: 'Permite usar cualquier arma (excepto MAP) tras moverse.', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Fury', effect: 'Anula habilidades defensivas y Support Defend enemigos.', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.55' },
      { name: 'Love', effect: 'Activa múltiples comandos combinados (Accel, Strike, Alert, Valor, Spirit).', cat: 'Ofensivo', status: 'Verified', source: 'Manual GBA p.55' }
    ],

    specialWeaponEffects: [
      { name: 'Energy Taker', effect: 'Reduce el EN enemigo en un 25%.', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Energy Drain', effect: 'Drena un 30% del EN enemigo y lo suma al EN del usuario.', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Spirit Taker', effect: 'Reduce la Moral (Will) enemiga en 5 puntos (mínimo 50).', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Spirit Drain', effect: 'Drena 30 SP del enemigo y los suma al SP del usuario.', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Spider Net', effect: 'Reduce la Movilidad enemiga a la mitad.', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Armor Breaker', effect: 'Reduce la Armadura enemiga a la mitad por 1 turno (clave contra jefes).', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Chaff Grenade', effect: 'Reduce la tasa de acierto (Hit) enemiga a la mitad.', status: 'Verified', source: 'Manual GBA p.41' },
      { name: 'Jam Grenade', effect: 'Reduce el daño infligido por el enemigo a la mitad.', status: 'Verified', source: 'Manual GBA p.41' }
    ],

    wGaugeWeapons: [
      { id: 'wg-plasma-cutter', name: 'Plasma Cutter', tags: ['M', 'P'], wSize: 20, atk: 2300, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-', secret: false, status: 'Verified', source: 'Manual GBA p.46', games: ['og1', 'og2'] },
      { id: 'wg-m95-mg', name: 'M95 Machine Gun', tags: ['R', 'P'], wSize: 15, atk: 2100, range: '1-3', hit: '+40', crit: '+10', cost: '10 Bal', will: '-', secret: false, status: 'Verified', source: 'Manual GBA p.18/46', games: ['og1', 'og2'] },
      { id: 'wg-m13-shotgun', name: 'M13 Shotgun', tags: ['R', 'P'], wSize: 20, atk: 2500, range: '2-3', hit: '+35', crit: '+20', cost: '8 Bal', will: '-', secret: false, status: 'Verified', source: 'Akurasu OG1/OG2 Weapons', games: ['og1', 'og2'] },
      { id: 'wg-assault-blade', name: 'Assault Blade', tags: ['M', 'P'], wSize: 25, atk: 2700, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-', secret: false, status: 'Verified', source: 'Akurasu OG1/OG2 Weapons', games: ['og1', 'og2'] },
      { id: 'wg-split-missile', name: 'Split Missile', tags: ['R'], wSize: 25, atk: 1900, range: '1-5', hit: '+45', crit: '+10', cost: '6 Bal', will: '-', secret: false, status: 'Verified', source: 'Manual GBA p.18/46', games: ['og1', 'og2'] },
      { id: 'wg-g-revolver', name: 'G-Revolver', tags: ['R', 'P'], wSize: 25, atk: 2800, range: '1-4', hit: '+30', crit: '+25', cost: '6 Bal', will: '-', secret: false, status: 'Verified', source: 'Akurasu OG1/OG2 Weapons', games: ['og1', 'og2'] },
      { id: 'wg-armor-breaker', name: 'Armor Breaker', tags: ['R', 'P'], wSize: 30, atk: 1800, range: '1-4', hit: '+30', crit: '+0', cost: '3 Bal', will: '-', secret: false, status: 'Verified', source: 'Manual GBA p.41', games: ['og1', 'og2'] },
      { id: 'wg-chakram', name: 'Chakram Shooter', tags: ['M', 'P'], wSize: 30, atk: 3200, range: '1-3', hit: '+35', crit: '+25', cost: '15 EN', will: '105', secret: false, status: 'Verified', source: 'Akurasu / GameFAQs OG1 #32993', games: ['og1', 'og2'] },
      { id: 'wg-photon-rifle', name: 'Photon Rifle', tags: ['R'], wSize: 35, atk: 3100, range: '1-6', hit: '+25', crit: '+15', cost: '20 EN', will: '-', secret: false, status: 'Verified', source: 'Akurasu OG1/OG2 Weapons', games: ['og1', 'og2'] },
      { id: 'wg-linear-launcher', name: 'Linear Launcher', tags: ['R'], wSize: 40, atk: 3500, range: '2-7', hit: '+20', crit: '+15', cost: '6 Bal', will: '105', secret: false, status: 'Verified', source: 'Akurasu OG1/OG2 Weapons', games: ['og1', 'og2'] },
      { id: 'wg-stealth-wing', name: 'Stealth Wing', tags: ['R', 'P'], wSize: 30, atk: 3100, range: '2-5', hit: '+35', crit: '+25', cost: '6 Bal', will: '105', secret: true, status: 'Verified', source: 'Akurasu OG2 Secrets', games: ['og2'] },
      { id: 'wg-stealth-boomerang', name: 'Stealth Boomerang', tags: ['M', 'P'], wSize: 35, atk: 3600, range: '3-5', hit: '+35', crit: '+30', cost: '6 Bal', will: '110', secret: true, status: 'Verified', source: 'Akurasu OG Weapons', games: ['og1', 'og2'] },
      { id: 'wg-boost-hammer', name: 'Boost Hammer', tags: ['M', 'P', 'B'], wSize: 40, atk: 3400, range: '1', hit: '+15', crit: '+25', cost: '20 EN', will: '110', secret: true, status: 'Verified', source: 'Akurasu OG1/OG2 Secrets', games: ['og1', 'og2'] },
      { id: 'wg-shishioh-blade', name: 'Shishioh Blade', tags: ['M', 'P', 'B'], wSize: 45, atk: 4000, range: '1', hit: '+40', crit: '+40', cost: '10 EN', will: '115', secret: true, status: 'Verified', source: 'Akurasu OG1/OG2 Secrets', games: ['og1', 'og2'] },
      { id: 'wg-graviton-launcher', name: 'Graviton Launcher', tags: ['R', 'MAP'], wSize: 60, atk: 3600, range: '1-5', hit: '+20', crit: '+10', cost: '45 EN', will: '120', secret: true, status: 'Verified', source: 'Akurasu OG1/OG2 Secrets', games: ['og1', 'og2'] },
      { id: 'wg-g-impact-stake', name: 'G-Impact Stake', tags: ['M', 'P', 'B'], wSize: 50, atk: 4300, range: '1', hit: '+25', crit: '+35', cost: '4 Bal', will: '120', secret: true, status: 'Verified', source: 'Akurasu OG2 Secrets', games: ['og2'] }
    ],

    combinedAttacks: {
      og1: [
        {
          id: 'ca-og1-rampage', name: 'Rampage Ghost', atk: 5400, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '50 EN', will: '135',
          participants: [{ unitId: 'alteisen', pilotId: 'kyosuke' }, { unitId: 'weissritter', pilotId: 'excellen' }],
          req: 'Alteisen y Weissritter adyacentes con Moral >= 135 y 50 EN disponibles.',
          desc: 'Fuego de supresión del Weissritter seguido del impacto perforante a quemarropa del Alteisen.',
          status: 'Secondary Source', source: 'GameFAQs OG1 #32993'
        },
        {
          id: 'ca-og1-htb', name: 'HTB Cannon (Hyper Tronium Buster Cannon)', atk: 6500, range: '2-7', tags: ['R', 'COMB', 'B'], cost: '100 EN (SRX) / 80 EN (R-GUN)', will: '140',
          participants: [{ unitId: 'srx', pilotId: 'ryusei' }, { unitId: 'r-gun-powered', pilotId: 'viletta' }],
          req: 'SRX formado y R-GUN Powered adyacentes con Moral >= 140.',
          desc: 'R-GUN Powered entra en modo Metal Genocider y canaliza la descarga total del Motor Tronium del SRX.',
          status: 'Secondary Source', source: 'GameFAQs OG1 #32993'
        },
        {
          id: 'ca-og1-form-r', name: 'Formation R', atk: 4500, range: '1-4', tags: ['R', 'P', 'COMB'], cost: '35 EN', will: '120',
          participants: [{ unitId: 'r-1', pilotId: 'ryusei' }, { unitId: 'r-2-powered', pilotId: 'rai' }, { unitId: 'r-3-powered', pilotId: 'aya' }],
          req: 'R-1, R-2 Powered y R-3 Powered desplegados separados y adyacentes.',
          desc: 'Ofensiva coordinada del trío Serie R previa a la combinación Variable Formation.',
          status: 'Unverified', source: 'Pendiente verificación GBA OG1'
        }
      ],
      og2: [
        {
          id: 'ca-og2-tatsumaki', name: 'Tatsumaki Zankantou', atk: 6800, range: '1-2', tags: ['M', 'P', 'COMB', 'B'], cost: '70 EN', will: '140',
          participants: [{ unitId: 'dygenguar', pilotId: 'sanger' }],
          req: 'Dygenguar y Aussenseiter (Rätsel) adyacentes tras el Ep. 28 con Moral >= 140.',
          desc: 'Aussenseiter adopta Pferd Mode y Dygenguar cabalga a velocidad supersónica para ejecutar el corte definitivo.',
          status: 'Secondary Source', source: 'GameFAQs OG2 #44601'
        },
        {
          id: 'ca-og2-twinbird', name: 'Twin Bird Strike', atk: 5300, range: '1-2', tags: ['M', 'P', 'COMB', 'B'], cost: '50 EN', will: '130',
          participants: [{ unitId: 'wildwurger', pilotId: 'arado' }],
          req: 'Wildwurger (High Mobility) y Wildfalken (Seolla) adyacentes con Moral >= 130.',
          desc: 'Asalto combinado supersónico diseñado por el equipo de la Dra. Radom y Kirk Hamill.',
          status: 'Secondary Source', source: 'Perfect File / GameFAQs OG2'
        },
        {
          id: 'ca-og2-rampage', name: 'Rampage Ghost (OG2)', atk: 5800, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '50 EN', will: '130',
          participants: [{ unitId: 'alteisen-riese', pilotId: 'kyosuke-og2' }],
          req: 'Alteisen Riese y Rein Weissritter adyacentes con Moral >= 130.',
          desc: 'Versión potenciada del asalto insignia del ATX Team con Revolving Bunker y Howling Launcher.',
          status: 'Secondary Source', source: 'GameFAQs OG2 #44601'
        }
      ],
      srwa: [
        {
          id: 'ca-srwa-fds', name: 'Final Dynamic Special', atk: 6400, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '70 EN', will: '130',
          participants: [{ unitId: 'mazinger-z-srwa', pilotId: 'koji-srwa' }, { unitId: 'grendizer-srwa', pilotId: 'duke-srwa' }, { unitId: 'getter-dragon-srwa', pilotId: 'ryoma-srwa' }],
          req: 'Mazinger Z, Great Mazinger, Grendizer y Getter Dragon adyacentes con Moral >= 130.',
          desc: 'El legendario ataque conjunto de los cuatro pilares de Go Nagai que debutó en los clásicos SRW portátiles.',
          status: 'Verified', source: 'SRW Advance (GBA 2001) / Akurasu'
        },
        {
          id: 'ca-srwa-double-burning', name: 'Double Burning Fire', atk: 5100, range: '1-3', tags: ['R', 'P', 'COMB'], cost: '40 EN', will: '120',
          participants: [{ unitId: 'mazinger-z-srwa', pilotId: 'koji-srwa' }, { unitId: 'grendizer-srwa', pilotId: 'duke-srwa' }],
          req: 'Mazinger Z y Grendizer (o Great Mazinger) adyacentes con Moral >= 120.',
          desc: 'Descarga sincronizada de Breast Fire y Space Thunder capaz de fundir jefes mecánicos en una sola fase.',
          status: 'Verified', source: 'SRW Advance (GBA 2001)'
        },
        {
          id: 'ca-srwa-shuffle', name: 'Shuffle Doumei Ken', atk: 6200, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '130',
          participants: [{ unitId: 'god-gundam-srwa', pilotId: 'domon-srwa' }],
          req: 'God Gundam adyacente a los demás miembros de la Shuffle Alliance con Hyper Mode (Moral >= 130).',
          desc: 'Los cinco escudos dorados de la Shuffle Alliance convergen en un puño incandescente sobre el objetivo.',
          status: 'Verified', source: 'SRW Advance (GBA 2001)'
        },
        {
          id: 'ca-srwa-sekiha-master', name: 'Choukyuu Haou Deneidan (Dúo Maestro-Discípulo)', atk: 6000, range: '1-3', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '130',
          participants: [{ unitId: 'god-gundam-srwa', pilotId: 'domon-srwa' }, { unitId: 'master-gundam-srwa', pilotId: 'master-asia-srwa' }],
          req: 'Solo si desbloqueaste a Master Asia secreto; God Gundam y Master Gundam adyacentes con Moral >= 130.',
          desc: 'Técnica secreta exclusiva de la escuela Touhou Fuhai ejecutada por Domon Kasshu junto a su maestro.',
          status: 'Verified', source: 'SRW Advance (GBA 2001) Secrets'
        }
      ],
      srwalpha: [
        {
          id: 'ca-alpha-choudenji', name: 'Choudenji Spin V-no-Ji Giri', atk: 6100, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '135',
          participants: [{ unitId: 'combattler-v-alpha', pilotId: 'hyouma-alpha' }, { unitId: 'voltes-v-alpha', pilotId: 'kenichi-alpha' }],
          req: 'Combattler V y Voltes V adyacentes con Moral >= 135.',
          desc: 'El sueño histórico de los fans de Nagahama hecho realidad en PS1: Choudenji Spin y Tenkuuken V-no-Ji Giri ejecutados al unísono.',
          status: 'Verified', source: 'SRW Alpha (PS1, 2000)'
        },
        {
          id: 'ca-alpha-htb', name: 'Hyper Tronium Buster Cannon (Alpha)', atk: 6800, range: '2-8', tags: ['R', 'COMB', 'B'], cost: '100 EN', will: '140',
          participants: [{ unitId: 'srx-alpha', pilotId: 'ryusei-alpha' }],
          req: 'SRX formado y R-GUN Powered adyacentes con Moral >= 140.',
          desc: 'Primera versión 100% animada en 2D del cañón supremo del Proyecto SRX contra Euzeth Gozzo.',
          status: 'Verified', source: 'SRW Alpha (PS1, 2000)'
        },
        {
          id: 'ca-alpha-unison', name: 'Unison Kick (EVA-01 & EVA-02)', atk: 4950, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '45 EN', will: '125',
          participants: [{ unitId: 'eva-01-alpha', pilotId: 'shinji-alpha' }],
          req: 'Evangelion Unit-01 y Unit-02 adyacentes tras superar el episodio de entrenamiento sincronizado.',
          desc: 'La famosa patada aérea sincronizada de Shinji y Asuka animada con coreografía completa.',
          status: 'Verified', source: 'SRW Alpha (PS1, 2000)'
        },
        {
          id: 'ca-alpha-fds', name: 'Final Dynamic Special (Alpha)', atk: 6600, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '75 EN', will: '135',
          participants: [{ unitId: 'mazinkaiser-alpha', pilotId: 'koji-alpha' }, { unitId: 'shin-getter-alpha', pilotId: 'ryoma-alpha' }],
          req: 'Mazinkaiser (o Mazinger Z), Great Mazinger y Shin Getter-1 adyacentes con Moral >= 135.',
          desc: 'Descarga conjunta de Fire Blaster y Stoner Sunshine contra los comandantes Balmar.',
          status: 'Verified', source: 'SRW Alpha (PS1, 2000)'
        }
      ],
      srwag: [
        {
          id: 'ca-ag-fds', name: 'Final Dynamic Special (α Gaiden)', atk: 6700, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '75 EN', will: '135',
          participants: [{ unitId: 'mazinkaiser-srwag', pilotId: 'koji-srwag' }, { unitId: 'shin-getter-srwag', pilotId: 'ryoma-srwag' }],
          req: 'Mazinkaiser, Great Mazinger y Shin Getter-1 adyacentes en el futuro post-apocalíptico.',
          desc: 'El asalto definitivo de Go Nagai para perforar la regeneración extrema de Magus y Thrudgelmir en Ruta Hard.',
          status: 'Verified', source: 'SRW Alpha Gaiden (PS1, 2001)'
        },
        {
          id: 'ca-ag-gfalcon', name: 'Twin Satellite Cannon (Acoplado G-Falcon)', atk: 6200, range: '1-10', tags: ['R', 'MAP', 'COMB', 'B'], cost: 'Carga Lunar', will: '125',
          participants: [{ unitId: 'gundam-dx-srwag', pilotId: 'garrod-srwag' }],
          req: 'Gundam Double X acoplado con el G-Falcon (secreto de Bazar/Freeden) bajo luz lunar.',
          desc: 'Potencia aérea y de disparo duplicada para barrer formaciones completas de Ancestors.',
          status: 'Verified', source: 'SRW Alpha Gaiden (PS1, 2001)'
        },
        {
          id: 'ca-ag-masou', name: 'Doble Ráfaga Elemental (Cyflash + Psy-Blaster)', atk: 5400, range: '1-5', tags: ['R', 'COMB'], cost: '55 EN', will: '125',
          participants: [{ unitId: 'cybuster-srwag', pilotId: 'masaki-srwag' }, { unitId: 'valsione-r-srwag', pilotId: 'lune-srwag' }],
          req: 'Cybuster y Valsione R adyacentes aprovechando el nuevo sistema Support Attack de Alpha Gaiden.',
          desc: 'Coordinación letal de los guerreros de La Gias desplazados en el tiempo.',
          status: 'Secondary Source', source: 'SRW Alpha Gaiden (PS1, 2001)'
        }
      ],
      srwr: [
        {
          id: 'ca-srwr-choudenji', name: 'Choudenji Spin V-no-Ji Giri (SRW R)', atk: 5800, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '130',
          participants: [{ unitId: 'combattler-v-srwr', pilotId: 'hyouma-srwr' }, { unitId: 'voltes-v-srwr', pilotId: 'kenichi-srwr' }],
          req: 'Combattler V y Voltes V adyacentes con Moral >= 130.',
          desc: 'Asalto electromagnético definitivo entre los dos titanes de 5 pilotos en Game Boy Advance.',
          status: 'Verified', source: 'SRW Reversal (GBA, 2002)'
        },
        {
          id: 'ca-srwr-sunmoon', name: 'Combination Assault (Daitarn 3 + Zambot 3)', atk: 5900, range: '1-4', tags: ['R', 'COMB', 'B'], cost: '60 EN', will: '130',
          participants: [{ unitId: 'daitarn-3-srwr', pilotId: 'banjo-srwr' }, { unitId: 'zambot-3-srwr', pilotId: 'kappei-srwr' }],
          req: 'Daitarn 3 y Zambot 3 adyacentes con Moral >= 130.',
          desc: 'Unión del Sun Attack y el Zambot Moon Attack en un doble impacto solar-lunar.',
          status: 'Verified', source: 'SRW Reversal (GBA, 2002)'
        },
        {
          id: 'ca-srwr-sekiha', name: 'Choukyuu Haou Deneidan (Domon & Master Asia)', atk: 6000, range: '1-4', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '135',
          participants: [{ unitId: 'god-gundam-srwr', pilotId: 'domon-srwr' }, { unitId: 'master-gundam-srwr', pilotId: 'master-asia-srwr' }],
          req: 'Master Asia reclutado en la ruta temporal; God Gundam y Master Gundam adyacentes.',
          desc: 'Técnica suprema de la Escuela del Este Invencible desatada por maestro y discípulo.',
          status: 'Verified', source: 'SRW Reversal (GBA, 2002)'
        }
      ],
      srwd: [
        {
          id: 'ca-srwd-doublefunnel', name: 'Double Funnel Attack (Amuro & Char)', atk: 5600, range: '1-7', tags: ['R', 'COMB', 'B'], cost: '45 EN', will: '130',
          participants: [{ unitId: 'nu-srwd', pilotId: 'amuro-srwd' }, { unitId: 'sazabi-srwd', pilotId: 'char-srwd' }],
          req: 'Nu Gundam y Sazabi adyacentes con Moral >= 130 (Char es aliado permanente en SRW D!).',
          desc: 'El sueño de todo fan de Universal Century: Fin Funnels y Funnels rodeando al objetivo en perfecta sincronía Newtype.',
          status: 'Verified', source: 'SRW Destiny (GBA, 2003)'
        },
        {
          id: 'ca-srwd-twin-chevalier', name: 'Resonance Twin Slash (Joshua & Rim)', atk: 5400, range: '1-3', tags: ['M', 'P', 'COMB', 'B'], cost: '50 EN', will: '130',
          participants: [{ unitId: 'aile-chevalier-srwd', pilotId: 'joshua-srwd' }, { unitId: 'blanche-neige-srwd', pilotId: 'rim-srwd' }],
          req: 'Aile Chevalier y Blanche Neige adyacentes con Moral >= 130.',
          desc: 'Ofensiva sincronizada de los hermanos Radcliff que preludia la fusión definitiva Forte Gigas.',
          status: 'Verified', source: 'SRW Destiny (GBA, 2003)'
        },
        {
          id: 'ca-srwd-fds', name: 'Final Dynamic Special (SRW D)', atk: 6500, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '70 EN', will: '135',
          participants: [{ unitId: 'mazinger-z-srwd', pilotId: 'koji-srwd' }, { unitId: 'shin-getter-arm-srwd', pilotId: 'ryoma-srwd' }],
          req: 'Mazinger Z, Great Mazinger, Grendizer y Shin Getter Armageddon adyacentes.',
          desc: 'El asalto conjunto definitivo de Go Nagai contra la desesperación de Perfectio.',
          status: 'Verified', source: 'SRW Destiny (GBA, 2003)'
        }
      ],
      srwj: [
        {
          id: 'ca-srwj-seed', name: 'Combination Assault (Freedom & Justice)', atk: 5850, range: '1-5', tags: ['R', 'COMB', 'B'], cost: '55 EN', will: '130',
          participants: [{ unitId: 'freedom-srwj', pilotId: 'kira-srwj' }, { unitId: 'justice-srwj', pilotId: 'athrun-srwj' }],
          req: 'Freedom Gundam y Justice Gundam adyacentes con SEED Mode / Moral >= 130.',
          desc: 'Kira Yamato y Athrun Zala ejecutan un asalto coordinado a máxima velocidad con sables y cañones de plasma.',
          status: 'Verified', source: 'SRW Judgement (GBA, 2005)'
        },
        {
          id: 'ca-srwj-choudenji', name: 'Choudenji Spin V-no-Ji Giri (SRW J)', atk: 6100, range: '1', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '135',
          participants: [{ unitId: 'combattler-v-srwj', pilotId: 'hyouma-srwj' }, { unitId: 'voltes-v-srwj', pilotId: 'kenichi-srwj' }],
          req: 'Combattler V y Voltes V adyacentes con Moral >= 135.',
          desc: 'Versión visualmente remasterizada para la cumbre gráfica de Game Boy Advance.',
          status: 'Verified', source: 'SRW Judgement (GBA, 2005)'
        },
        {
          id: 'ca-srwj-orgone', name: 'Orgone Synchronized Burst (Touya & Calvina)', atk: 6000, range: '1-4', tags: ['M', 'P', 'COMB', 'B'], cost: '60 EN', will: '135',
          participants: [{ unitId: 'granteed-srwj', pilotId: 'touya-srwj' }, { unitId: 'bellzelute-srwj', pilotId: 'calvina-srwj' }],
          req: 'Granteed y Bellzelute desplegados juntos en la ofensiva lunar contra los Fury.',
          desc: 'Convergencia de la energía Orgone de las dos máquinas protagonistas de SRW J.',
          status: 'Secondary Source', source: 'SRW Judgement (GBA, 2005)'
        }
      ]
    }
  };
})(window);