/* =============================================================================
 * SRW WoD — BASE DE DATOS DE SUPER ROBOT WARS: ORIGINAL GENERATION (GBA, 2002)
 * Incluye: Unidades, Pilotos, 62 Escenarios y Battle Masteries, 12 Secretos GBA
 * verificados, Recomendaciones tácticas de mejora/PP, NG+ y Logros.
 * Separación estricta: NO mezcla mecánicas ni datos de PS2 OGs (2007).
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  root.SRW_WOD.GAMES_DB = root.SRW_WOD.GAMES_DB || {};
  root.SRW_WOD.SECRETS_DB = root.SRW_WOD.SECRETS_DB || {};
  root.SRW_WOD.UNIT_RECOMMENDATIONS = root.SRW_WOD.UNIT_RECOMMENDATIONS || {};
  root.SRW_WOD.PILOT_RECOMMENDATIONS = root.SRW_WOD.PILOT_RECOMMENDATIONS || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE OG1 (GBA, 2002)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.GAMES_DB.og1 = {
    id: 'og1',
    shortCode: 'OG1',
    title: 'Super Robot Wars: Original Generation',
    jpTitle: 'スーパーロボット大戦ORIGINAL GENERATION',
    platform: 'Game Boy Advance',
    year: 2002,
    developer: 'Banpresto',
    publisher: 'Banpresto (JP) / Atlus USA (NA) / 505 Games (EU)',
    accent: 'sky',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    raGameId: 4994,
    heroTagline: 'Guerra Divine Crusaders & Campaña L5 — Cartucho Original GBA',
    heroDesc: 'Base de datos táctica dedicada exclusivamente a la versión de Game Boy Advance (2002). Incluye las dos rutas iniciales (Ryusei / Kyosuke), convergencia en Isla Aidoneus, asalto a White Star, los 12 secretos GBA verificados y recomendaciones de mejoras.',

    featuredUnitIds: ['alteisen', 'r-1', 'cybuster', 'srx'],
    featuredPilotIds: ['kyosuke', 'ryusei', 'excellen', 'masaki'],

    // Unidades / Mechas de OG1 GBA
    units: [
      {
        id: 'r-1', name: 'R-1', code: 'R-1', jp: 'R-1 (リアル・パーソナルトルーパー・タイプ1)', romaji: 'Real Personal Trooper Type-1', aliases: ['R-Wing', 'Type-1'],
        type: 'Personal Trooper', faction: 'SRX Team', pilotId: 'ryusei', height: '19.1m', weight: '50.2t',
        stats: { hp: 3800, en: 130, move: 7, mob: 110, armor: 1100, size: 'M', wSpace: 100, cost: 4000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (R-Wing)', 'T-Link System', 'Combine (SRX)'],
        weapons: [
          { name: 'Cold Metal Knife', tags: ['M', 'P'], atk: 2400, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'G-Revolver', tags: ['R', 'P'], atk: 2700, range: '1-4', hit: '+30', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Boosted Rifle', tags: ['R'], atk: 3200, range: '2-6', hit: '+20', crit: '+10', cost: '20 EN', will: '105' },
          { name: 'T-Link Knuckle', tags: ['M', 'P', 'B'], atk: 3700, range: '1', hit: '+35', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Tenjou Tenge Nendou Bakusai Ken', tags: ['M', 'P', 'B'], atk: 4400, range: '1', hit: '+30', crit: '+35', cost: '50 EN', will: '130' }
        ],
        lore: 'Unidad de vanguardia del Proyecto SRX equipada con T-Link System. Destaca por su movilidad, transformación a R-Wing y ataques cuerpo a cuerpo psíquicos.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Altura (19.1m) y peso (50.2t) verificados en Manual GBA. Crecimiento exacto por barra pendiente de volcado ROM GBA.'
      },
      {
        id: 'r-2-powered', name: 'R-2 Powered', code: 'R-2P', jp: 'R-2パワード', romaji: 'R-2 Pawaado', aliases: ['R-2', 'Tronium Unit'],
        type: 'Personal Trooper (Artillería)', faction: 'SRX Team', pilotId: 'rai', height: '24.2m', weight: '152.4t',
        stats: { hp: 4800, en: 160, move: 5, mob: 80, armor: 1600, size: 'M', wSpace: 110, cost: 4500 },
        terrain: { air: 'B', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['AB Field', 'Tronium Engine', 'Combine (SRX)'],
        weapons: [
          { name: 'Magna Beam Rifle', tags: ['R'], atk: 2800, range: '2-6', hit: '+25', crit: '+10', cost: '15 EN', will: '-' },
          { name: 'Beam Chakram', tags: ['R', 'P'], atk: 2600, range: '1-4', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Hi-Zol Launcher', tags: ['R', 'B'], atk: 4200, range: '2-7', hit: '+20', crit: '+15', cost: '40 EN', will: '120' }
        ],
        lore: 'Unidad pesada de apoyo de fuego del equipo SRX impulsada por un Motor Tronium experimental. Aporta la energía y blindaje central al SRX.',
        status: 'Disputed', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Discrepancia registrada: Manual GBA lista R-2 base en 18.2m / 80.4t vs Perfect File en 19.1m / 50.2t (base) y 24.2m / 152.4t (Powered).'
      },
      {
        id: 'r-3-powered', name: 'R-3 Powered', code: 'R-3P', jp: 'R-3パワード', romaji: 'R-3 Pawaado', aliases: ['R-3'],
        type: 'Personal Trooper (Telekinesis)', faction: 'SRX Team', pilotId: 'aya', height: '15.3m', weight: '49.4t',
        stats: { hp: 3600, en: 150, move: 6, mob: 100, armor: 1050, size: 'M', wSpace: 90, cost: 4200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Telekinesis Field', 'T-Link System', 'Combine (SRX)'],
        weapons: [
          { name: 'Laser Cannon', tags: ['R', 'P'], atk: 2400, range: '1-4', hit: '+35', crit: '+10', cost: '10 EN', will: '-' },
          { name: 'Strike Shield', tags: ['R', 'B'], atk: 3500, range: '2-7', hit: '+45', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Telekinesis Missile', tags: ['R'], atk: 3900, range: '3-8', hit: '+40', crit: '+15', cost: '35 EN', will: '120' }
        ],
        lore: 'Unidad de soporte a larga distancia equipada con el sistema Telekinesis Plus. Forma las piernas y propulsores principales del SRX.',
        status: 'Secondary Source', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Medidas base confirmadas (15.3m / 49.4t). Valores exactos de crecimiento GBA por verificar.'
      },
      {
        id: 'srx', name: 'SRX', code: 'SRX-00', jp: 'SRX (スーパーロボットXタイプ)', romaji: 'Super Robot X-Type', aliases: ['Variable Formation'],
        type: 'Super Robot Combinado', faction: 'SRX Team', pilotId: 'ryusei', height: '51.2m', weight: '388.8t',
        stats: { hp: 7800, en: 240, move: 6, mob: 90, armor: 2000, size: 'LL', wSpace: 0, cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Telekinesis Field', 'Tronium Engine', '3-Pilot Pool (Ryusei/Rai/Aya)'],
        weapons: [
          { name: 'Z.O. Sword', tags: ['M', 'P', 'B'], atk: 4300, range: '1', hit: '+35', crit: '+30', cost: '20 EN', will: '115' },
          { name: 'Hi-Finger Launcher', tags: ['R', 'P'], atk: 3800, range: '1-5', hit: '+30', crit: '+15', cost: '25 EN', will: '110' },
          { name: 'Dominion Ball', tags: ['R', 'B'], atk: 4700, range: '2-6', hit: '+25', crit: '+20', cost: '45 EN', will: '125' },
          { name: 'Tenjou Tenge Nendou Hasaiken', tags: ['M', 'P', 'B'], atk: 5600, range: '1', hit: '+30', crit: '+35', cost: '60 EN', will: '135' },
          { name: 'HTB Cannon', tags: ['R', 'COMB', 'B'], atk: 6500, range: '2-7', hit: '+25', crit: '+25', cost: '100 EN', will: '140' }
        ],
        lore: 'Arma definitiva de la Federación nacida de la combinación Variable Formation de R-1, R-2 Powered y R-3 Powered. Reúne los tres pools de Spirit Commands.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Dimensiones (51.2m / 388.8t) de Perfect File. Costes exactos de mejora GBA pendientes de volcado.'
      },
      {
        id: 'r-gun-powered', name: 'R-GUN Powered', code: 'RW-1P', jp: 'R-GUNパワード', romaji: 'R-GUN Pawaado', aliases: ['ARGAN', 'Metal Genocider'],
        type: 'Personal Trooper Especial', faction: 'SRX Team', pilotId: 'viletta', height: '19.5m', weight: '62.3t',
        stats: { hp: 4300, en: 180, move: 6, mob: 112, armor: 1300, size: 'M', wSpace: 100, cost: 5200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Transform (Metal Genocider)', 'HTB Cannon Partner'],
        weapons: [
          { name: 'Beam Katarsword', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Twin Magna Rifle', tags: ['R', 'P'], atk: 3100, range: '1-5', hit: '+35', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Hi-Twin Launcher', tags: ['R', 'B'], atk: 4300, range: '2-7', hit: '+25', crit: '+20', cost: '40 EN', will: '120' },
          { name: 'HTB Cannon (Partner)', tags: ['R', 'COMB', 'B'], atk: 6500, range: '2-7', hit: '+25', crit: '+25', cost: '80 EN', will: '140' }
        ],
        lore: 'Cuarta unidad del Proyecto SRX diseñada para transformarse en el cañón HTB (Metal Genocider Mode). Si se derrota en el Ep. 30 se conserva para Viletta.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_akurasu'],
        auditNote: 'Código ARGAN y lore verificados. Condición de conservación GBA confirmada en Akurasu (destruir en Ep. 30).'
      },
      {
        id: 'alteisen', name: 'Alteisen', code: 'PTX-003C', jp: 'アルトアイゼン', romaji: 'Arutoaizen', aliases: ['Old Iron', 'Gespenst Mk-III'],
        type: 'Personal Trooper (Asalto)', faction: 'ATX Team', pilotId: 'kyosuke', height: '22.2m', weight: '85.4t',
        stats: { hp: 4200, en: 120, move: 6, mob: 90, armor: 1500, size: 'M', wSpace: 130, cost: 4400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Heavy Armor Frame', 'Rampage Ghost Partner'],
        weapons: [
          { name: '3-Barrel Machine Cannon', tags: ['R', 'P'], atk: 2200, range: '1-3', hit: '+40', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Heat Horn', tags: ['M', 'P'], atk: 2800, range: '1', hit: '+35', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Revolving Stake', tags: ['M', 'P', 'B'], atk: 3700, range: '1', hit: '+30', crit: '+45', cost: '6 Bal', will: '105' },
          { name: 'Square Claymore', tags: ['M', 'P'], atk: 3400, range: '1-2', hit: '+35', crit: '+25', cost: '3 Bal', will: '110' },
          { name: 'Trump Card', tags: ['M', 'P', 'B'], atk: 4400, range: '1', hit: '+25', crit: '+40', cost: '1 Bal', will: '125' },
          { name: 'Rampage Ghost', tags: ['M', 'P', 'COMB', 'B'], atk: 5400, range: '1', hit: '+30', crit: '+35', cost: '50 EN', will: '135' }
        ],
        lore: 'Prototipo extremo diseñado por Marion Radom sobre el concepto "atravesar todo de frente". Sacrifica equilibrio aerodinámico por blindaje grueso y pegada brutal a quemarropa.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.32 y p.61) confirma stats exactos: HP 4200, EN 120, Move 6, Mob 90, Armor 1500, W-Space 130, Air A / Gnd S / Wtr B / Spc A.'
      },
      {
        id: 'weissritter', name: 'Weissritter', code: 'PTX-007-03C', jp: 'ヴァイスリッター', romaji: 'Vaisurittaa', aliases: ['White Knight', 'Weiss'],
        type: 'Personal Trooper (Alta Movilidad)', faction: 'ATX Team', pilotId: 'excellen', height: '21.7m', weight: '60.3t',
        stats: { hp: 3500, en: 130, move: 7, mob: 115, armor: 1050, size: 'M', wSpace: 110, cost: 4200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Flight (Tesla Drive)', 'Rampage Ghost Partner'],
        weapons: [
          { name: '3-Barrel Beam Cannon', tags: ['R', 'P'], atk: 2400, range: '1-4', hit: '+40', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Plasma Cutter', tags: ['M', 'P'], atk: 2300, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'Oxtongue Launcher B', tags: ['R', 'P'], atk: 3200, range: '1-5', hit: '+35', crit: '+20', cost: '8 Bal', will: '105' },
          { name: 'Oxtongue Launcher E', tags: ['R', 'B'], atk: 3900, range: '2-7', hit: '+30', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Rampage Ghost', tags: ['M', 'P', 'COMB', 'B'], atk: 5400, range: '1', hit: '+30', crit: '+35', cost: '50 EN', will: '135' }
        ],
        lore: 'Contraparte ágil y voladora del Alteisen. Armado con el Oxtongue Launcher de doble modo (sólido/energía) para cobertura a larga distancia.',
        status: 'Secondary Source', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Altura (21.7m) y peso (60.3t) verificados en Manual GBA y Perfect File.'
      },
      {
        id: 'cybuster', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Cybaster', 'Elemental Lord of Wind', 'Cybird'],
        type: 'Masou Kishin (Señor Elemental)', faction: 'La Gias', pilotId: 'masaki', height: '28.48m', weight: '38.4t',
        stats: { hp: 4600, en: 160, move: 8, mob: 120, armor: 1350, size: 'M', wSpace: 0, cost: 5500 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Cybird)', 'Prana Converter', 'MAP Seguro (Solo Enemigos)'],
        weapons: [
          { name: 'Caloric Missile', tags: ['R', 'P'], atk: 2400, range: '1-4', hit: '+45', crit: '+15', cost: '12 Bal', will: '-' },
          { name: 'Discutter', tags: ['M', 'P'], atk: 3100, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'High Familiar', tags: ['R'], atk: 3500, range: '2-6', hit: '+40', crit: '+20', cost: '20 EN', will: '110' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 3300, range: '1-5', hit: '+35', crit: '+15', cost: '40 EN', will: '120' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 4700, range: '1-2', hit: '+35', crit: '+30', cost: '45 EN', will: '130' }
        ],
        lore: 'Señor Elemental del Viento forjado en el reino subterráneo de La Gias. Su ataque de área Cyflash no daña aliados, lo que lo convierte en una pieza estratégica inigualable.',
        status: 'Disputed', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Variante ortográfica: "Cybuster" (Manual GBA) vs "Cybaster" (Perfect File JP). Medidas 28.48m / 38.4t confirmadas.'
      },
      {
        id: 'valsione', name: 'Valsione', code: 'VAL-02', jp: 'ヴァルシオーネ', romaji: 'Varushioone', aliases: ['Valsion Unit 2'],
        type: 'Armored Module Especial', faction: 'Independiente / EFG', pilotId: 'lune', height: '24.6m', weight: '39.7t',
        stats: { hp: 4200, en: 150, move: 7, mob: 118, armor: 1250, size: 'M', wSpace: 0, cost: 4800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Flight', 'MAP Seguro (Psy-Blaster)'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Hyper Beam Cannon', tags: ['R'], atk: 3500, range: '2-6', hit: '+30', crit: '+15', cost: '25 EN', will: '110' },
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 4300, range: '2-6', hit: '+30', crit: '+25', cost: '40 EN', will: '125' },
          { name: 'Psy-Blaster', tags: ['R', 'MAP'], atk: 3500, range: '1-5', hit: '+30', crit: '+15', cost: '45 EN', will: '125' }
        ],
        lore: 'Obra personal del Dr. Bian Zoldark construida para su hija Lune. Combina estética humanoide con una agilidad sobresaliente y el devastador Psy-Blaster.',
        status: 'Secondary Source', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Altura (24.6m) y peso (39.7t) verificados en Manual GBA y Perfect File.'
      },
      {
        id: 'grungust', name: 'Grungust (Type-1)', code: 'SRG-01', jp: 'グルンガスト', romaji: 'Gurungasuto', aliases: ['Type-1', 'Wing Gust', 'Gust Lander'],
        type: 'Super Robot', faction: 'Federación Terrestre', pilotId: 'irm', height: '50.0m', weight: '310.0t',
        stats: { hp: 7000, en: 180, move: 5, mob: 75, armor: 1950, size: 'LL', wSpace: 0, cost: 6000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Transform (Wing Gust / Gust Lander)', 'Heavy Super Armor'],
        weapons: [
          { name: 'Boost Knuckle', tags: ['M', 'P'], atk: 3100, range: '1-3', hit: '+30', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Final Beam', tags: ['R'], atk: 3900, range: '2-5', hit: '+25', crit: '+15', cost: '35 EN', will: '115' },
          { name: 'Keito Raikoken', tags: ['M', 'P', 'B'], atk: 5200, range: '1', hit: '+30', crit: '+35', cost: '55 EN', will: '130' }
        ],
        lore: 'Super Robot insignia del Proyecto Grungust. En Ruta Ryusei llega con Irmgard Kazahara; en Ruta Kyosuke es desbloqueable como unidad secreta.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'En Ruta Kyosuke su obtención es excluyente con el Huckebein 008L.'
      },
      {
        id: 'grungust-type2', name: 'Grungust Type-2', code: 'SRG-02', jp: 'グルンガスト弐式', romaji: 'Gurungasuto Nishiki', aliases: ['Type-2', 'G-Hawk'],
        type: 'Super Robot', faction: 'Federación Terrestre', pilotId: 'kusuha', height: '50.2m', weight: '295.0t',
        stats: { hp: 6500, en: 170, move: 5, mob: 80, armor: 1850, size: 'LL', wSpace: 0, cost: 5800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (G-Hawk)', 'T-Link Compatible'],
        weapons: [
          { name: 'Eye Solid Laser', tags: ['R', 'P'], atk: 2700, range: '1-4', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Maxi Blaster', tags: ['R'], atk: 3800, range: '2-5', hit: '+25', crit: '+15', cost: '30 EN', will: '115' },
          { name: 'Keito Shungokuken', tags: ['M', 'P', 'B'], atk: 4900, range: '1', hit: '+30', crit: '+30', cost: '50 EN', will: '130' }
        ],
        lore: 'Segunda evolución de la serie Grungust equipada con receptores telequinéticos. Pilotable por Kusuha Mizuha o Brooklyn Luckfield.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Stats de combate pendientes de volcado exacto de tabla GBA.'
      },
      {
        id: 'grungust-type0', name: 'Grungust Type-0', code: 'SRG-00', jp: 'グルンガスト零式', romaji: 'Gurungasuto Reishiki', aliases: ['Type-0', 'Reishiki'],
        type: 'Super Robot Prototipo', faction: 'ATX Team / EFG', pilotId: 'sanger', height: '50.3m', weight: '320.0t',
        stats: { hp: 7400, en: 180, move: 5, mob: 75, armor: 2100, size: 'LL', wSpace: 0, cost: 6500 },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Zero-Shiki Zankantou', 'Super Heavy Armor'],
        weapons: [
          { name: 'Hyper Boost Knuckle', tags: ['M', 'P'], atk: 3300, range: '1-3', hit: '+30', crit: '+25', cost: '15 EN', will: '-' },
          { name: 'Zero-Shiki Zankantou', tags: ['M', 'P', 'B'], atk: 5100, range: '1', hit: '+30', crit: '+35', cost: '55 EN', will: '125' }
        ],
        lore: 'Prototipo original de la línea Grungust construido sin transformación para maximizar la integridad estructural y portar la colosal Zankantou.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Precursor directo del Dygenguar en OG2 GBA.'
      },
      {
        id: 'schutzwald', name: 'Schutzwald', code: 'PTX-004-01', jp: 'シュッツバルト', romaji: 'Shuttsubaruto', aliases: ['PTX-004'],
        type: 'Personal Trooper (Artillería)', faction: 'Federación Terrestre', pilotId: 'rai', height: '21.8m', weight: '72.4t',
        stats: { hp: 4300, en: 150, move: 5, mob: 80, armor: 1500, size: 'M', wSpace: 160, cost: 3400 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Alto W-Space (160)', 'Artillería de Soporte'],
        weapons: [
          { name: '3-Barrel Autocannon', tags: ['R', 'P'], atk: 2100, range: '1-3', hit: '+40', crit: '+10', cost: '10 Bal', will: '-' },
          { name: 'Twin Beam Cannon', tags: ['R'], atk: 3200, range: '2-6', hit: '+25', crit: '+15', cost: '20 EN', will: '-' }
        ],
        lore: 'Personal Trooper de fuego pesado con una de las mayores capacidades W-Space (160) de todo OG1, ideal para portar armas intercambiables pesadas.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.50) confirma: HP 4300, EN 150, Move 5, Mob 80, Armor 1500, W-Space 160, Size M.'
      },
      {
        id: 'wildschwein', name: 'Wildschwein', code: 'PTX-005', jp: 'ビルトシュバイン', romaji: 'Birutoshubain', aliases: ['Huckebein Prototype'],
        type: 'Personal Trooper', faction: 'SRX Team', pilotId: 'ingram', height: '19.8m', weight: '58.4t',
        stats: { hp: 3900, en: 130, move: 6, mob: 110, armor: 1200, size: 'M', wSpace: 120, cost: 3800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Alta Movilidad', 'Equilibrado'],
        weapons: [
          { name: 'Circle Zanber', tags: ['M', 'P'], atk: 3100, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'M95 Machine Gun', tags: ['R', 'P'], atk: 2100, range: '1-3', hit: '+40', crit: '+10', cost: '10 Bal', will: '-' }
        ],
        lore: 'Personal Trooper de pruebas derivado de los datos del Huckebein, utilizado inicialmente por el Mayor Ingram Prisken en Ruta Ryusei.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Excelente unidad de relevo para pilotos evasivos tras la salida de Ingram.'
      },
      {
        id: 'gespenst-mk2-m', name: 'Gespenst Mk-II M', code: 'RPT-007', jp: '量産型ゲシュペンストMk-II', romaji: 'Ryousangata Geshupensuto Mk-II', aliases: ['Mass Prod Gespenst'],
        type: 'Personal Trooper (Producción)', faction: 'Federación Terrestre', pilotId: 'latooni', height: '21.2m', weight: '65.3t',
        stats: { hp: 3800, en: 100, move: 6, mob: 85, armor: 1100, size: 'M', wSpace: 140, cost: 2600 },
        terrain: { air: 'D', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Alto W-Space (140)', 'Personalizable'],
        weapons: [
          { name: 'Split Missile', tags: ['R'], atk: 1900, range: '1-5', hit: '+45', crit: '+10', cost: '6 Bal', will: '-' },
          { name: 'M95 Machine Gun', tags: ['R', 'P'], atk: 2100, range: '1-3', hit: '+40', crit: '+10', cost: '10 Bal', will: '-' },
          { name: 'Jet Magnum', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' }
        ],
        lore: 'Columna vertebral de las fuerzas PT federales. Su gran capacidad W-Space y bajo coste de mejora lo hacen sorprendentemente versátil en manos de pilotos con Genius o Support.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.18, p.20) confirma HP 3800, EN 100 y valores exactos de Split Missile, M95 MG y Jet Magnum.'
      },
      {
        id: 'gespenst-mk2-tt', name: 'Gespenst Mk-II TT', code: 'RPT-007TT', jp: 'ゲシュペンストMk-II タイプTT', romaji: 'Geshupensuto Mk-II Type-TT', aliases: ['T-Link Test'],
        type: 'Personal Trooper (T-Link Test)', faction: 'SRX Team', pilotId: 'aya', height: '21.2m', weight: '64.8t',
        stats: { hp: 3800, en: 100, move: 6, mob: 85, armor: 1000, size: 'M', wSpace: 120, cost: 2800 },
        terrain: { air: 'D', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['T-Link Ripper'],
        weapons: [
          { name: 'Plasma Cutter', tags: ['M', 'P'], atk: 2300, range: '1', hit: '+50', crit: '+30', cost: '0', will: '-' },
          { name: 'T-Link Ripper', tags: ['R', 'P'], atk: 2900, range: '3-5', hit: '+45', crit: '+25', cost: '6 Bal', will: '105' }
        ],
        lore: 'Variante de pruebas del Gespenst Mk-II equipada con el T-Link Ripper para evaluar la sincronía de pilotos telequinéticos antes del despliegue de la Serie R.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.40, 44, 46) confirma HP 3800, EN 100, Mob 85, Armor 1000, Plasma Cutter (2300) y T-Link Ripper (2900, 3-5, +45, 6 Bal, Will 105).'
      },
      {
        id: 'huckebein-008l', name: 'Huckebein 008L', code: 'RTX-008L', jp: 'ヒュッケバイン008L', romaji: 'Hyukkebain 008L', aliases: ['Vanishing Trooper', '008L'],
        type: 'Personal Trooper Secreto', faction: 'Federación Terrestre', pilotId: 'viletta', height: '19.8m', weight: '55.7t',
        stats: { hp: 4400, en: 180, move: 7, mob: 120, armor: 1350, size: 'M', wSpace: 120, cost: 6000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Black Hole Engine', 'Unidad Secreta (Ep. 37)'],
        weapons: [
          { name: 'Roche Saber', tags: ['M', 'P'], atk: 2900, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Leap Slasher', tags: ['R', 'P'], atk: 3400, range: '1-5', hit: '+40', crit: '+25', cost: '20 EN', will: '105' },
          { name: 'Black Hole Cannon', tags: ['R', 'B'], atk: 4900, range: '2-8', hit: '+25', crit: '+30', cost: '60 EN', will: '125' }
        ],
        lore: 'Unidad gemela reconstruida del legendario Vanishing Trooper. Su Black Hole Cannon ofrece uno de los mayores alcances y potencia de fuego de todo el juego.',
        status: 'Verified', sources: ['og1_akurasu', 'og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Requisitos GBA verificados: Ingram Nv.32 + 20 kills (Ep. 29, Ruta Ryusei) o Viletta Nv.23+ (Ep. 19, Ruta Kyosuke).'
      },
      {
        id: 'hagane', name: 'Hagane', code: 'SN-02', jp: 'ハガネ', romaji: 'Hagane', aliases: ['Space Noah Class #2'],
        type: 'Acorazado Espacial', faction: 'Federación Terrestre', pilotId: 'daitetsu', height: '320.0m', weight: '68000t',
        stats: { hp: 16000, en: 240, move: 5, mob: 45, armor: 1900, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'A' },
        specials: ['Nave Nodriza (Resupply/Hangar)', 'Command Aura'],
        weapons: [
          { name: 'Homing Missile', tags: ['R', 'P'], atk: 2800, range: '1-5', hit: '+35', crit: '+10', cost: '10 Bal', will: '-' },
          { name: 'Impact Cannon', tags: ['R'], atk: 3600, range: '2-6', hit: '+20', crit: '+15', cost: '30 EN', will: '110' },
          { name: 'Tronium Buster Cannon', tags: ['R', 'B'], atk: 4800, range: '3-8', hit: '+15', crit: '+20', cost: '65 EN', will: '130' }
        ],
        lore: 'Segundo acorazado clase Space Noah comandado por el veterano Capitán Daitetsu Minase. Base móvil del equipo SRX y pilar artillero de la flota.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_walk'],
        auditNote: "Subir el nivel de Daitetsu rematando jefes con el Tronium Buster Cannon es clave para Hero's Mark / Steel Soul."
      },
      {
        id: 'hiryu-custom', name: 'Hiryu Custom', code: 'HRY-03C', jp: 'ヒリュウ改', romaji: 'Hiryuu Kai', aliases: ['Hiryu Kai'],
        type: 'Crucero Portamechas', faction: 'Federación Terrestre', pilotId: 'lefina', height: '310.0m', weight: '62000t',
        stats: { hp: 14500, en: 230, move: 6, mob: 55, armor: 1700, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' },
        specials: ['Nave Nodriza (Resupply/Hangar)', 'S en Espacio'],
        weapons: [
          { name: 'Homing Missile', tags: ['R', 'P'], atk: 2700, range: '1-5', hit: '+35', crit: '+10', cost: '10 Bal', will: '-' },
          { name: 'Gravity Impact Cannon', tags: ['R', 'B'], atk: 4600, range: '2-7', hit: '+20', crit: '+20', cost: '55 EN', will: '125' }
        ],
        lore: 'Crucero espacial modificado al mando de la Capitana Lefina Enfield. Más ágil que el Hagane y vital en la Ruta Kyosuke y el asalto a White Star.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_walk'],
        auditNote: "Subir el nivel de Lefina con Cheer/Gain es requisito directo para Hero's Mark (Ruta Kyosuke) o Steel Soul (Ruta Ryusei)."
      },
      {
        id: 'huckebein-mk2', name: 'Huckebein Mk-II', code: 'RTX-010-01', jp: 'ヒュッケバインMk-II', romaji: 'Hyukkebain Maaku Tsuu', aliases: ['Hucky Mk-II', 'Mk-II'],
        type: 'Personal Trooper (EOT)', faction: 'SRX Team / Mao Industries', pilotId: 'bullet', height: '20.8m', weight: '62.4t',
        stats: { hp: 4100, en: 160, move: 7, mob: 110, armor: 1200, size: 'M', wSpace: 100, cost: 4800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['G-Wall (Barrera)', 'Flight'],
        weapons: [
          { name: 'Photon Rifle', tags: ['R', 'P'], atk: 2700, range: '1-5', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Chakram Shooter', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+25', cost: '20 EN', will: '105' },
          { name: 'G-Impact Cannon', tags: ['R', 'B'], atk: 4300, range: '2-7', hit: '+25', crit: '+20', cost: '45 EN', will: '120' }
        ],
        lore: 'Sucesor estabilizado del Huckebein original que sustituye el Motor de Agujero Negro por un Motor Tronium compacto y añade la barrera G-Wall.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Excelente unidad todo-terreno en OG1 GBA; el G-Impact Cannon brilla con Hit & Away.'
      },
      {
        id: 'huckebein-mk2-trombe', name: 'Huckebein Mk-II Trombe', code: 'RTX-010-02T', jp: 'ヒュッケバインMk-IIトロンベ', romaji: 'Hyukkebain Maaku Tsuu Toronbe', aliases: ['Trombe Mk-II'],
        type: 'Personal Trooper Personalizado', faction: 'Colonias → Coalición', pilotId: 'elzam', height: '20.8m', weight: '62.4t',
        stats: { hp: 4300, en: 170, move: 8, mob: 120, armor: 1250, size: 'M', wSpace: 100, cost: 5200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['G-Wall (Barrera)', 'Flight', 'Alta Movilidad'],
        weapons: [
          { name: 'Photon Rifle', tags: ['R', 'P'], atk: 2800, range: '1-5', hit: '+40', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Chakram Shooter', tags: ['R', 'P'], atk: 3500, range: '1-5', hit: '+45', crit: '+30', cost: '20 EN', will: '105' },
          { name: 'G-Impact Cannon', tags: ['R', 'B'], atk: 4500, range: '2-7', hit: '+30', crit: '+25', cost: '45 EN', will: '120' }
        ],
        lore: 'Segunda unidad Huckebein Mk-II repintada en negro, rojo y oro por Elzam V. Branstein. Supera al modelo estándar en movilidad y rendimiento espacial.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_akurasu'],
        auditNote: 'Se une automáticamente con Elzam por historia en OG1 GBA (NO es unidad secreta); sobresale en White Star.'
      },
      {
        id: 'huckebein-mk2-m', name: 'Huckebein Mk-II M', code: 'RTX-010M', jp: '量産型ヒュッケバインMk-II', romaji: 'Ryousangata Hyukkebain Mk-II', aliases: ['Mass-Production Huckebein Mk-II'],
        type: 'Personal Trooper (Producción)', faction: 'Federación Terrestre', pilotId: 'ryoto', height: '20.8m', weight: '58.9t',
        stats: { hp: 3700, en: 140, move: 7, mob: 105, armor: 1100, size: 'M', wSpace: 110, cost: 3400 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Amplio W-Gauge (110)'],
        weapons: [
          { name: 'Beam Sword', tags: ['M', 'P'], atk: 2400, range: '1', hit: '+45', crit: '+25', cost: '5 EN', will: '-' },
          { name: 'Photon Rifle', tags: ['R', 'P'], atk: 2600, range: '1-5', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Chakram Shooter', tags: ['R', 'P'], atk: 3100, range: '1-5', hit: '+35', crit: '+20', cost: '20 EN', will: '105' }
        ],
        lore: 'Versión simplificada sin G-Impact Cannon ni G-Wall, pero con excelente relación coste-rendimiento y amplio espacio W-Gauge para equipar armamento.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Muy útil para pilotos de apoyo (Ryoto, Rio, Latooni) equipados con Graviton Launcher o M950.'
      },
      {
        id: 'wildraubtier', name: 'Wildraubtier', code: 'PTX-014-03C', jp: 'ビルトラプター', romaji: 'Birutoraputaa', aliases: ['Wildraptor', 'Raubtier'],
        type: 'Personal Trooper Transformable', faction: 'Federación Terrestre', pilotId: 'latooni', height: '18.7m', weight: '44.5t',
        stats: { hp: 3400, en: 130, move: 8, mob: 120, armor: 980, size: 'S', wSpace: 90, cost: 3600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Flyer Mode)', 'Tamaño S (Bono Evasión)'],
        weapons: [
          { name: 'Beam Cutter', tags: ['M', 'P'], atk: 2300, range: '1', hit: '+45', crit: '+25', cost: '5 EN', will: '-' },
          { name: 'Railgun', tags: ['R', 'P'], atk: 2800, range: '1-5', hit: '+35', crit: '+20', cost: '10 Bal', will: '-' },
          { name: 'Twin Beam Cannon (Flyer)', tags: ['R'], atk: 3200, range: '2-6', hit: '+30', crit: '+15', cost: '20 EN', will: '105' }
        ],
        lore: 'Personal Trooper ligero de alta velocidad capaz de transformarse en caza Flyer Mode. Su tamaño S y movilidad lo hacen ideal para Latooni o Ryoto.',
        status: 'Secondary Source', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'En OG1 GBA su tamaño S le otorga un bonificador de evasión sobresaliente en manos de Latooni.'
      },
      {
        id: 'gespenst-mk2-s', name: 'Gespenst Mk-II S', code: 'PTX-007-02', jp: 'ゲシュペンストMk-II・タイプS', romaji: 'Geshupensuto Mk-II Taipu S', aliases: ['Mk-II S', 'Super Gespenst'],
        type: 'Personal Trooper Especial (Asalto)', faction: 'Federación Terrestre', pilotId: 'kai', height: '21.4m', weight: '84.5t',
        stats: { hp: 5200, en: 150, move: 6, mob: 98, armor: 1650, size: 'M', wSpace: 100, cost: 4800 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Heavy Frame', 'Secreto GBA (Ruta Ryusei)'],
        weapons: [
          { name: 'Plasma Stake', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Mega Blaster Cannon', tags: ['R', 'B'], atk: 3900, range: '2-6', hit: '+20', crit: '+15', cost: '40 EN', will: '115' },
          { name: 'Ultimate Gespenst Kick', tags: ['M', 'P', 'B'], atk: 4700, range: '1', hit: '+30', crit: '+40', cost: '40 EN', will: '125' }
        ],
        lore: 'Variante pesada de combate cercano del Gespenst Mk-II equipada con Mega Blaster Cannon en el torso y la devastadora Ultimate Gespenst Kick.',
        status: 'Verified', sources: ['og1_akurasu', 'og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'SECRETO GBA (Ruta Ryusei): Se obtiene destruyendo al R-GUN de Ingram en el Ep. 30 (junto al R-GUN Powered).'
      },
      {
        id: 'gespenst-mk2-r', name: 'Gespenst Mk-II R', code: 'PTX-007-01', jp: 'ゲシュペンストMk-II・タイプR', romaji: 'Geshupensuto Mk-II Taipu R', aliases: ['Mk-II R', 'Gilliam Gespenst'],
        type: 'Personal Trooper (Alta Movilidad)', faction: 'Inteligencia Federal', pilotId: 'gilliam', height: '21.4m', weight: '66.4t',
        stats: { hp: 4100, en: 150, move: 7, mob: 118, armor: 1200, size: 'M', wSpace: 100, cost: 4200 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Alta Movilidad', 'Optimizado para Evasión'],
        weapons: [
          { name: 'Plasma Cutter', tags: ['M', 'P'], atk: 2500, range: '1', hit: '+45', crit: '+25', cost: '5 EN', will: '-' },
          { name: 'Split Missile', tags: ['R', 'P'], atk: 2700, range: '1-5', hit: '+35', crit: '+15', cost: '6 Bal', will: '-' },
          { name: 'Neutron Beam', tags: ['R', 'B'], atk: 3900, range: '2-7', hit: '+25', crit: '+20', cost: '35 EN', will: '115' }
        ],
        lore: 'Prototipo de alta movilidad del Gespenst Mk-II pilotado por Gilliam Yeager. Sacrifica blindaje pesado para maximizar respuesta y precisión a distancia.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'En manos de Gilliam (Genius), evade casi cualquier ataque no-jefe en OG1 GBA.'
      },
      {
        id: 'gespenst-type-r', name: 'Gespenst Type-R', code: 'PTX-001', jp: 'ゲシュペンスト・タイプR', romaji: 'Geshupensuto Taipu R', aliases: ['Gespenst R'],
        type: 'Personal Trooper (Prototipo)', faction: 'Federación Terrestre', pilotId: 'gilliam', height: '21.2m', weight: '65.0t',
        stats: { hp: 3600, en: 130, move: 7, mob: 108, armor: 1050, size: 'M', wSpace: 90, cost: 3200 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Prototipo Serie PTX'],
        weapons: [
          { name: 'Plasma Cutter', tags: ['M', 'P'], atk: 2300, range: '1', hit: '+45', crit: '+20', cost: '5 EN', will: '-' },
          { name: 'Neutron Beam', tags: ['R'], atk: 3400, range: '2-6', hit: '+25', crit: '+15', cost: '30 EN', will: '110' }
        ],
        lore: 'Primer Personal Trooper operativo de Mao Industries en configuración orientada a velocidad y disparo.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'SECRETO GBA (Ruta Kyosuke): Gilliam debe alcanzar Nv. 23+ antes de terminar el Ep. 19 para llegar con el Gespenst R en el Ep. 31.'
      },
      {
        id: 'gespenst-type-s', name: 'Gespenst Type-S', code: 'PTX-002', jp: 'ゲシュペンスト・タイプS', romaji: 'Geshupensuto Taipu S', aliases: ['Gespenst S'],
        type: 'Personal Trooper (Cuerpo a Cuerpo)', faction: 'Federación Terrestre', pilotId: 'kai', height: '21.2m', weight: '72.0t',
        stats: { hp: 4200, en: 130, move: 6, mob: 95, armor: 1350, size: 'M', wSpace: 90, cost: 3400 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Gespenst Kick Clásica'],
        weapons: [
          { name: 'Plasma Stake', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Ultimate Gespenst Kick', tags: ['M', 'P'], atk: 4100, range: '1', hit: '+25', crit: '+35', cost: '35 EN', will: '120' }
        ],
        lore: 'Unidad hermana del PTX-001 enfocada en blindaje reforzado y combate cuerpo a cuerpo. Base conceptual del futuro Alteisen.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Disponible en OG1 GBA especialmente en Ruta Kyosuke / fases tempranas.'
      },
      {
        id: 'guarlion-custom', name: 'Guarlion Custom', code: 'DCAM-006C', jp: 'ガーリオン・カスタム', romaji: 'Gaarion Kasutamu', aliases: ['Leona Guarlion'],
        type: 'Armored Module (Élite)', faction: 'Colonias → Coalición', pilotId: 'leona', height: '19.8m', weight: '46.8t',
        stats: { hp: 4000, en: 150, move: 8, mob: 118, armor: 1150, size: 'M', wSpace: 90, cost: 4400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Tesla Drive (Vuelo)', 'S en Espacio'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 2700, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Burst Railgun', tags: ['R', 'P'], atk: 3200, range: '1-5', hit: '+35', crit: '+20', cost: '12 Bal', will: '105' },
          { name: 'Sonic Breaker', tags: ['M', 'P', 'B'], atk: 4200, range: '1', hit: '+35', crit: '+35', cost: '35 EN', will: '120' }
        ],
        lore: 'Armored Module de alto rendimiento personalizado para Leona Garstein. Combina vuelo atmosférico nativo, precisión quirúrgica y un letal Sonic Breaker.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Una de las mejores unidades espaciales (rango S) de la segunda mitad de OG1 GBA.'
      },
      {
        id: 'guarlion-trombe', name: 'Guarlion Trombe', code: 'DCAM-006T', jp: 'ガーリオン・トロンベ', romaji: 'Gaarion Toronbe', aliases: ['Elzam Guarlion'],
        type: 'Armored Module Personalizado', faction: 'Colonias → Coalición', pilotId: 'elzam', height: '19.8m', weight: '47.2t',
        stats: { hp: 4200, en: 155, move: 8, mob: 122, armor: 1200, size: 'M', wSpace: 90, cost: 4600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Tesla Drive (Vuelo)', 'S en Espacio'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 2800, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Burst Railgun', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+25', cost: '12 Bal', will: '105' },
          { name: 'Sonic Breaker', tags: ['M', 'P', 'B'], atk: 4300, range: '1', hit: '+35', crit: '+35', cost: '35 EN', will: '120' }
        ],
        lore: 'Guarlion negro y carmesí ajustado a los reflejos de Elzam V. Branstein. Destaca por su velocidad extrema y su tema musical que anula cualquier BGM.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Alternativa natural de Elzam si no se usa el Huckebein Mk-II Trombe.'
      },
      {
        id: 'giganscudo', name: 'Giganscudo', code: 'EG-X', jp: 'ジガンスクード', romaji: 'Jigansukuudo', aliases: ['Gigan'],
        type: 'Super Robot Acorazado', faction: 'Federación Terrestre', pilotId: 'tasuku', height: '38.4m', weight: '185.0t',
        stats: { hp: 6800, en: 170, move: 5, mob: 62, armor: 2100, size: 'LL', wSpace: 0, cost: 5500 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['G-Territory (Barrera Gravitatoria)', 'Blindaje Pesado'],
        weapons: [
          { name: 'Gigan Knuckle', tags: ['M', 'P'], atk: 3100, range: '1-2', hit: '+30', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Shearing Claw', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+35', crit: '+25', cost: '20 EN', will: '110' },
          { name: 'Giga Wide Blaster', tags: ['R', 'B'], atk: 4700, range: '2-6', hit: '+20', crit: '+20', cost: '50 EN', will: '125' }
        ],
        lore: 'Fortaleza móvil con brazos-escudo colosales y barrera G-Territory. Pilotado por Tasuku Shinguji, es el tanque defensivo por excelencia de OG1.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Con Guard de Tasuku y G-Territory absorbe ataques de jefes en White Star casi sin daño.'
      },
      {
        id: 'calion', name: 'Calion', code: 'DCAM-005', jp: 'カリオン', romaji: 'Karion', aliases: ['Calion Custom'],
        type: 'Armored Module (Alta Velocidad)', faction: 'Divine Crusaders / Colonias', pilotId: 'elzam', height: '19.2m', weight: '41.0t',
        stats: { hp: 3500, en: 135, move: 8, mob: 115, armor: 1020, size: 'M', wSpace: 80, cost: 3600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Tesla Drive (Vuelo)'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 2400, range: '1', hit: '+45', crit: '+25', cost: '0', will: '-' },
          { name: 'Railgun', tags: ['R', 'P'], atk: 2800, range: '1-5', hit: '+35', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Sonic Breaker', tags: ['M', 'P'], atk: 3700, range: '1', hit: '+30', crit: '+30', cost: '30 EN', will: '115' }
        ],
        lore: 'Armored Module aerodinámico predecesor directo del Guarlion, diseñado para combate aéreo de alta velocidad.',
        status: 'Secondary Source', sources: ['ogs_perfect_file', 'og1_gamefaqs_walk'],
        auditNote: 'Aparece como unidad clave de los oficiales de la serie Lion en la Guerra DC.'
      },
      {
        id: 'f-28-messer', name: 'F-28 Messer', code: 'F-28', jp: 'F-28メッサー', romaji: 'F-28 Messaa', aliases: ['Messer'],
        type: 'Caza Táctico Espacial/Aéreo', faction: 'Federación Terrestre', pilotId: 'garnet', height: '16.5m', weight: '22.4t',
        stats: { hp: 2500, en: 100, move: 8, mob: 105, armor: 720, size: 'S', wSpace: 60, cost: 1600 },
        terrain: { air: 'A', gnd: '-', wtr: 'C', spc: 'A' },
        specials: ['Flight', 'Tamaño S'],
        weapons: [
          { name: 'Vulcan', tags: ['R', 'P'], atk: 1600, range: '1-3', hit: '+45', crit: '+10', cost: '12 Bal', will: '-' },
          { name: 'Homing Missile', tags: ['R', 'P'], atk: 2100, range: '1-5', hit: '+35', crit: '+10', cost: '6 Bal', will: '-' }
        ],
        lore: 'Caza de apoyo convencional de la Federación usado para reconocimiento, cobertura temprana y despliegue de pilotos con Spirit Commands de soporte.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_walk'],
        auditNote: 'Frágil en combate directo; útil en mapas iniciales para capturar objetivos o lanzar Cheer/Trust.'
      },
      {
        id: 'lion-type-f', name: 'Lion Type-F', code: 'DCAM-004F', jp: 'リオン・タイプF', romaji: 'Rion Taipu F', aliases: ['Lion F'],
        type: 'Armored Module Ligero', faction: 'Divine Crusaders', pilotId: 'latooni', height: '18.4m', weight: '36.2t',
        stats: { hp: 3100, en: 120, move: 7, mob: 108, armor: 900, size: 'S', wSpace: 70, cost: 2600 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['Tesla Drive (Vuelo)', 'Tamaño S'],
        weapons: [
          { name: 'Railgun', tags: ['R', 'P'], atk: 2400, range: '1-5', hit: '+35', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Homing Missile', tags: ['R', 'P'], atk: 2200, range: '1-5', hit: '+40', crit: '+10', cost: '8 Bal', will: '-' }
        ],
        lore: 'Armored Module de producción en masa de DC optimizado para combate aéreo. Su alta maniobrabilidad lo convirtió en la espina dorsal aérea de Bian Zoldark.',
        status: 'Secondary Source', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Unidad estándar de la serie Lion; Latooni domina su esquema de vuelo antes de pasar a PTs federales.'
      },
      {
        id: 'r-gun-rivale', name: 'R-GUN Rivale', code: 'RW-1R', jp: 'R-GUNリヴァーレ', romaji: 'R-GUN Rivaare', aliases: ['Rivale'],
        type: 'Jefe Clave — Personal Trooper EOT', faction: 'Aerogaters (Ingram)', pilotId: 'ingram', height: '24.6m', weight: '96.0t',
        stats: { hp: 95000, en: 300, move: 7, mob: 130, armor: 2400, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['HP Regen (S)', 'EN Regen (M)', 'Distortion Field', 'Jefe de Campaña L5'],
        weapons: [
          { name: 'Roche Saber', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+45', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Gun Slave', tags: ['R', 'P', 'B'], atk: 4400, range: '1-6', hit: '+40', crit: '+25', cost: '30 EN', will: '110' },
          { name: 'Axion Buster', tags: ['R', 'B'], atk: 5800, range: '2-8', hit: '+30', crit: '+30', cost: '60 EN', will: '130' }
        ],
        lore: 'Evolución alienígena del R-GUN corrompida con tecnología Balmar por Ingram Prisken en White Star. Su Axion Buster y Gun Slaves son una de las pruebas definitivas de OG1 GBA.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Jefe canónico de Ingram en OG1 GBA (NO confundir con Astranagant de SRW Alpha). HP varía según dificultad/BM.'
      },
      {
        id: 'valsion', name: 'Valsion', code: 'DCAM-001', jp: 'ヴァルシオン', romaji: 'Varushion', aliases: ['Valsion Type-1'],
        type: 'Jefe Clave — Super Robot DC', faction: 'Divine Crusaders (Bian)', pilotId: 'bian', height: '66.3m', weight: '264.5t',
        stats: { hp: 75000, en: 280, move: 6, mob: 100, armor: 2500, size: 'LL', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['HP Regen (S)', 'Cross Smasher', 'Jefe de Operación SRW'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 4200, range: '1', hit: '+35', crit: '+25', cost: '0', will: '-' },
          { name: 'Mega Graviton Wave', tags: ['R', 'MAP'], atk: 4600, range: '1-5', hit: '+25', crit: '+15', cost: '60 EN', will: '120' },
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 5400, range: '2-8', hit: '+30', crit: '+25', cost: '50 EN', will: '120' }
        ],
        lore: 'Coloso personal del Dr. Bian Zoldark y cúspide de la tecnología terrestre previa a L5. Enfrentarlo en Isla Aidoneus marca el cierre de la Guerra DC.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Jefe del clímax del Acto II (Operación SRW). Su Mega Graviton Wave castiga agrupaciones mal posicionadas.'
      },
      {
        id: 'granzon', name: 'Granzon', code: 'AGX-01', jp: 'グランゾン', romaji: 'Guranzon', aliases: ['Black Hole Machine'],
        type: 'Jefe Secreto Ep. 42 — Máquina Singularidad', faction: 'Independiente (Shu Shirakawa)', pilotId: 'shu', height: '27.8m', weight: '132.5t',
        stats: { hp: 140000, en: 350, move: 6, mob: 125, armor: 2900, size: 'L', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field', 'HP Regen (S)', 'EN Regen (M)', 'Exclusivo Ep. 42 (32+ BM)'],
        weapons: [
          { name: 'Granworm Sword', tags: ['M', 'P'], atk: 4500, range: '1', hit: '+40', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Worm Smasher', tags: ['R', 'B'], atk: 5200, range: '2-8', hit: '+35', crit: '+25', cost: '35 EN', will: '110' },
          { name: 'Gravitron Cannon', tags: ['R', 'MAP'], atk: 5500, range: '1-6', hit: '+30', crit: '+20', cost: '70 EN', will: '125' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 6800, range: '2-9', hit: '+35', crit: '+35', cost: '80 EN', will: '130' }
        ],
        lore: 'Obra suprema de Shu Shirakawa impulsada por antimateria y gravedad artificial. Solo se enfrenta en el Ep. 42 secreto (Star of Hope) en OG1 GBA.',
        status: 'Verified', sources: ['og1_akurasu', 'og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Jefe secreto exclusivo de OG1 GBA al acumular 32+ Battle Masteries (ruta Difícil). Requiere armas con Barrier Piercing (B).'
      }
    ],

    // Pilotos de OG1 GBA
    pilots: [
      {
        id: 'ryusei', name: 'Ryusei Date', jp: 'リュウセイ・ダテ (伊達隆聖)', romaji: 'Ryuusei Date', aliases: ['Ryu'],
        rank: 'Sargento Mayor (Master Sergeant)', age: 18, faction: 'SRX Team', mainUnitId: 'r-1',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse en el mapa).',
        stats: { mel: 140, rng: 138, hit: 179, evd: 181, def: 111, man: 134, refNote: 'Nv. 3 (Manual GBA p.38)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Telekinesis', 'Prevail', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 4 }, { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Luck', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Spirit', sp: 30, lv: 32 }
        ],
        bio: 'Joven entusiasta de los mechas y campeón del simulador Burning PT. Reclutado por Ingram tras demostrar un potencial telequinético extraordinario.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.38, 39, 49, 58) confirma edad 18, stats Nv.3 y costes SP de Focus/Alert/Strike/Luck/Valor.'
      },
      {
        id: 'rai', name: 'Raidiese F. Branstein', jp: 'ライディース・F・ブランシュタイン', romaji: 'Raidiisu F. Buranshutain', aliases: ['Rai'],
        rank: 'Subteniente (Second Lieutenant)', age: 19, faction: 'SRX Team', mainUnitId: 'r-2-powered',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 132, rng: 155, hit: 192, evd: 175, def: 118, man: 145, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Genius', 'Gunfight', 'Support'],
        spirits: [
          { name: 'Focus', sp: 10, lv: 1 }, { name: 'Accel', sp: 5, lv: 5 }, { name: 'Strike', sp: 20, lv: 12 },
          { name: 'Valor', sp: 40, lv: 26 }, { name: 'Snipe', sp: 20, lv: 30 }
        ],
        bio: 'Hijo menor de la prestigiosa familia Branstein y prodigio del tiro de precisión. Pese a su carácter frío, es el pilar racional del SRX Team.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.38, 59) confirma edad 19, rango y Spirit Commands iniciales (Focus 10, Accel 5, Strike 20, Valor 40).'
      },
      {
        id: 'aya', name: 'Aya Kobayashi', jp: 'アヤ・コバヤシ (古林彩)', romaji: 'Aya Kobayashi', aliases: ['Captain Aya'],
        rank: 'Capitana (Captain)', age: 21, faction: 'SRX Team', mainUnitId: 'r-3-powered',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 120, rng: 142, hit: 185, evd: 178, def: 105, man: 140, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Telekinesis', 'Support', 'Command'],
        spirits: [
          { name: 'Gain', sp: 16, lv: 1 }, { name: 'Trust', sp: 24, lv: 6 }, { name: 'Focus', sp: 12, lv: 12 },
          { name: 'Attune', sp: 25, lv: 20 }, { name: 'Faith', sp: 50, lv: 32 }
        ],
        bio: 'Oficial responsable del bienestar del equipo SRX y piloto del R-3. Oculta el trauma del experimento T-Link que afectó a su hermana Mai.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.22, 60) confirma edad 21, rango Captain y costes iniciales Gain (16), Trust (24), Focus (12).'
      },
      {
        id: 'kyosuke', name: 'Kyosuke Nanbu', jp: 'キョウスケ・ナンブ (南部響介)', romaji: 'Kyousuke Nanbu', aliases: ['Kyo'],
        rank: 'Subteniente (Second Lieutenant)', age: 22, faction: 'ATX Team', mainUnitId: 'alteisen',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 162, rng: 135, hit: 184, evd: 170, def: 130, man: 148, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Counter', 'In-Fight', 'Command', 'Prevail'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 6 }, { name: 'Assail', sp: 25, lv: 14 },
          { name: 'Sense', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Fury', sp: 30, lv: 34 }
        ],
        bio: 'Táctico sereno y apostador nato capaz de domar el desequilibrado Alteisen. Su prioridad absoluta en el campo de batalla es proteger a Excellen.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.34, 61) confirma edad 22, habilidades Counter/In-Fight/Command/Prevail y su lista completa de 6 Spirit Commands.'
      },
      {
        id: 'excellen', name: 'Excellen Browning', jp: 'エクセレン・ブロウニング', romaji: 'Ekuseren Burouningu', aliases: ['Exce'],
        rank: 'Subteniente (Second Lieutenant)', age: 23, faction: 'ATX Team', mainUnitId: 'weissritter',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 122, rng: 160, hit: 190, evd: 195, def: 102, man: 150, refNote: 'Referencia Media GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support', 'Gunfight', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Snipe', sp: 20, lv: 8 }, { name: 'Daunt', sp: 30, lv: 16 },
          { name: 'Assail', sp: 25, lv: 22 }, { name: 'Valor', sp: 40, lv: 28 }
        ],
        bio: 'As del disparo del ATX Team con humor inagotable. Sobrevivió junto a Kyosuke a un accidente espacial cuya verdad se revelará en OG2.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.39, 62) confirma edad 23, rango y sus Spirit Commands principales.'
      },
      {
        id: 'masaki', name: 'Masaki Andoh', jp: 'マサキ・アンドー (安藤正樹)', romaji: 'Masaki Andou', aliases: ['Masaki Ando'],
        rank: 'Piloto Independiente (La Gias)', age: 17, faction: 'La Gias', mainUnitId: 'cybuster',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 158, rng: 145, hit: 186, evd: 198, def: 115, man: 152, refNote: 'Referencia Media GBA' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Luck', sp: 40, lv: 14 },
          { name: 'Valor', sp: 35, lv: 24 }, { name: 'Zeal', sp: 55, lv: 36 }
        ],
        bio: 'Elegido por el Cybuster pese a su pésimo sentido de la orientación. Viaja acompañado por sus gatos familiares Shiro y Kuro persiguiendo a Shu Shirakawa.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Manual GBA (p.28, 63) confirma edad 17 y costes SP de Focus (10), Alert (10), Luck (40), Valor (35).'
      },
      {
        id: 'lune', name: 'Lune Zoldark', jp: 'リューネ・ゾルダーク', romaji: 'Ryuune Zorudaaku', aliases: ['Ryune Zoldark'],
        rank: 'Piloto Independiente', age: 16, faction: 'Independiente / EFG', mainUnitId: 'valsione',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 146, rng: 150, hit: 185, evd: 192, def: 110, man: 145, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Accel', sp: 10, lv: 12 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Spirit', sp: 25, lv: 32 }
        ],
        bio: 'Hija del Dr. Bian Zoldark y piloto del Valsione. Tras Isla Aidoneus se une a los aliados para cumplir el verdadero testamento de su padre.',
        status: 'Disputed', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Variante de nombre: "Lune Zoldark" (GBA) vs "Ryune Zoldark" (Perfect File JP).'
      },
      {
        id: 'irm', name: 'Irmgard Kazahara', jp: 'イルムガルト・カザハラ', romaji: 'Irumugaruto Kazahara', aliases: ['Irm'],
        rank: 'Teniente (First Lieutenant)', age: 23, faction: 'Federación Terrestre', mainUnitId: 'grungust',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 156, rng: 140, hit: 180, evd: 168, def: 132, man: 140, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Support'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 10 }, { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 }, { name: 'Love', sp: 65, lv: 38 }
        ],
        bio: 'Piloto veterano de pruebas de la Serie Grungust. Bajo su fachada relajada y galante es uno de los combatientes más fiables de la Federación.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Aprende Love en nivel alto, clave contra los jefes de White Star.'
      },
      {
        id: 'sanger', name: 'Sanger Zonvolt', jp: 'ゼンガー・ゾンボルト', romaji: 'Zengaa Zonboruto', aliases: ['Zengar Zonvolt', 'Sword That Cleaves Evil'],
        rank: 'Mayor (Major)', age: 29, faction: 'ATX Team / EFG', mainUnitId: 'grungust-type0',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 180, rng: 135, hit: 188, evd: 170, def: 145, man: 155, refNote: 'Referencia Alta GBA' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'In-Fight', 'Command'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 10 }, { name: 'Spirit', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Drive', sp: 45, lv: 35 }
        ],
        bio: 'Comandante original del ATX Team y maestro indiscutible de la espada Zankantou. Su lealtad al honor lo convierte en leyenda viva.',
        status: 'Disputed', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Localización oficial GBA: "Sanger Zonvolt" vs romanización JP "Zengar Zonvolt".'
      },
      {
        id: 'latooni', name: 'Latooni Subbota', jp: 'ラトゥーニ・スゥボータ', romaji: 'Ratuuni Suuboota', aliases: ['Lat'],
        rank: 'Subteniente', age: 14, faction: 'Federación Terrestre', mainUnitId: 'gespenst-mk2-m',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 128, rng: 152, hit: 196, evd: 204, def: 98, man: 154, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Genius', 'Support', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 8 }, { name: 'Cheer', sp: 25, lv: 15 },
          { name: 'Strike', sp: 15, lv: 22 }, { name: 'Valor', sp: 40, lv: 32 }
        ],
        bio: 'Joven prodigio rescatada de The School. Gracias a Genius y su altísima evasión, convierte cualquier Personal Trooper en un soporte intocable.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Su comando Cheer (25 SP) es vital para cumplir requisitos de nivel en secretos de OG1.'
      },
      {
        id: 'kusuha', name: 'Kusuha Mizuha', jp: 'クスハ・ミズハ', romaji: 'Kusuha Mizuha', aliases: ['Kusuha'],
        rank: 'Piloto de Pruebas', age: 17, faction: 'Federación Terrestre', mainUnitId: 'grungust-type2',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 138, rng: 132, hit: 176, evd: 172, def: 118, man: 136, refNote: 'Referencia Media GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Telekinesis', 'Support', 'Prevail'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 8 }, { name: 'Vigor', sp: 20, lv: 16 },
          { name: 'Valor', sp: 35, lv: 26 }, { name: 'Faith', sp: 45, lv: 34 }
        ],
        bio: 'Amiga de la infancia de Ryusei con fuerte sensibilidad telequinética. Famosa por su amabilidad y por sus temidas bebidas energéticas caseras.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Excelente piloto de soporte curativo con Trust/Faith.'
      },
      {
        id: 'ingram', name: 'Ingram Prisken', jp: 'イングラム・プリスケン', romaji: 'Inguramu Purisuken', aliases: ['Major Ingram'],
        rank: 'Mayor (Major)', age: 24, faction: 'SRX Team → Aerogaters', mainUnitId: 'wildschwein',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial).',
        stats: { mel: 155, rng: 160, hit: 194, evd: 190, def: 125, man: 155, refNote: 'Referencia Alta GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis', 'Command', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Alert', sp: 10, lv: 14 },
          { name: 'Valor', sp: 35, lv: 24 }
        ],
        bio: 'Enigmático instructor del SRX Team. Abandona el grupo tras el Ep. 29, pero su nivel y derribos en Ruta Ryusei determinan el desbloqueo del Huckebein 008L.',
        status: 'Verified', sources: ['og1_akurasu', 'ogs_perfect_file'],
        auditNote: 'CRÍTICO RUTA RYUSEI: Nv. 32+ y 20+ kills antes de concluir el Ep. 29 para desbloquear el Huckebein 008L.'
      },
      {
        id: 'viletta', name: 'Viletta Vadim', jp: 'ヴィレッタ・バディム', romaji: 'Viretta Badimu', aliases: ['Captain Viletta'],
        rank: 'Capitana', age: 24, faction: 'SRX Team', mainUnitId: 'r-gun-powered',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 145, rng: 162, hit: 194, evd: 192, def: 120, man: 152, refNote: 'Referencia Alta GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis', 'Command', 'Genius'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 8 }, { name: 'Strike', sp: 15, lv: 14 },
          { name: 'Valor', sp: 35, lv: 24 }, { name: 'Zeal', sp: 60, lv: 36 }
        ],
        bio: 'Oficial de élite vinculada al pasado de Ingram que decide proteger a la humanidad. Pilota el R-GUN Powered y puede heredar el Huckebein 008L.',
        status: 'Verified', sources: ['og1_akurasu', 'ogs_perfect_file'],
        auditNote: 'CRÍTICO RUTA KYOSUKE: Nv. 23+ al fin del Ep. 19 → Huckebein 008L; debajo de Nv. 23 → ruta hacia Grungust secreto.'
      },
      {
        id: 'daitetsu', name: 'Daitetsu Minase', jp: 'ダイテツ・ミナセ', romaji: 'Daitetsu Minase', aliases: ['Captain Daitetsu'],
        rank: 'Capitán (Hagane)', age: 52, faction: 'Federación Terrestre', mainUnitId: 'hagane',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 115, rng: 155, hit: 178, evd: 125, def: 150, man: 145, refNote: 'Capitán de Acorazado' },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' },
        skills: ['Command', 'Prevail', 'Gunfight'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 10 }, { name: 'Vigor', sp: 25, lv: 18 },
          { name: 'Valor', sp: 40, lv: 28 }, { name: 'Drive', sp: 45, lv: 36 }
        ],
        bio: 'Veterano capitán del acorazado Hagane. Su calma bajo fuego enemigo y su aura de mando sostienen la moral de toda la flota.',
        status: 'Verified', sources: ['og1_akurasu', 'og1_gamefaqs_walk'],
        auditNote: "CRÍTICO SECRETOS: Nv. 35+ (Ep. 34, Ruta Ryusei) para Hero's Mark o Nv. 38+ (Ep. 37, Ruta Kyosuke) para Steel Soul."
      },
      {
        id: 'lefina', name: 'Lefina Enfield', jp: 'レフィーナ・エンフィールド', romaji: 'Refiina Enfiirudo', aliases: ['Captain Lefina'],
        rank: 'Capitana (Hiryu Custom)', age: 23, faction: 'Federación Terrestre', mainUnitId: 'hiryu-custom',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 105, rng: 145, hit: 175, evd: 138, def: 130, man: 142, refNote: 'Capitana de Crucero' },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' },
        skills: ['Command', 'Support'],
        spirits: [
          { name: 'Cheer', sp: 25, lv: 1 }, { name: 'Bless', sp: 35, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 },
          { name: 'Attune', sp: 25, lv: 24 }, { name: 'Trust', sp: 25, lv: 30 }
        ],
        bio: 'Joven pero brillante capitana del Hiryu Custom. Su combinación de Cheer y Bless la convierte en el mayor multiplicador de recursos de tu campaña.',
        status: 'Verified', sources: ['og1_akurasu', 'og1_gamefaqs_walk'],
        auditNote: "CRÍTICO SECRETOS: Nv. 35+ (Ep. 34, Ruta Kyosuke) para Hero's Mark o Nv. 38+ (Ep. 37, Ruta Ryusei) para Steel Soul."
      },
      {
        id: 'elzam', name: 'Elzam V. Branstein', jp: 'エルザム・V・ブランシュタイン', romaji: 'Eruzamu V Buranshutain', aliases: ['Trombe', 'Rätsel (OG2)'],
        rank: 'Comandante de Élite', age: 29, faction: 'Colonias → Coalición', mainUnitId: 'huckebein-mk2-trombe',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 158, rng: 168, hit: 196, evd: 195, def: 132, man: 160, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Genius', 'Gunfight', 'Hit & Away', 'Command'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 12 },
          { name: 'Strike', sp: 15, lv: 18 }, { name: 'Valor', sp: 35, lv: 28 }, { name: 'Assail', sp: 25, lv: 36 }
        ],
        bio: 'Hermano mayor de Raidiese y maestro indiscutible de los Real Robots. Tras el incidente Elpis se distancia de la Federación, pero une fuerzas en la Campaña L5.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Con Genius + Hit & Away + Valor/Assail es uno de los pilotos más completos de OG1 GBA (Soul recién se incorporó en el remake OGs de PS2).'
      },
      {
        id: 'leona', name: 'Leona Garstein', jp: 'レオナ・ガーシュタイン', romaji: 'Reona Gaashutain', aliases: ['Leona'],
        rank: 'Teniente (Colonias)', age: 19, faction: 'Colonias → Coalición', mainUnitId: 'guarlion-custom',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 146, rng: 156, hit: 189, evd: 190, def: 120, man: 148, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Support', 'Prevail', 'Gunfight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 8 }, { name: 'Alert', sp: 10, lv: 14 },
          { name: 'Valor', sp: 35, lv: 26 }, { name: 'Accel', sp: 10, lv: 32 }
        ],
        bio: 'Prima de Elzam y Rai y piloto prodigio de la serie Guarlion. Aporta precisión quirúrgica y gran desempeño espacial (S) en la ofensiva sobre White Star.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Excelente pareja táctica junto a Tasuku o Elzam mediante Support Attack.'
      },
      {
        id: 'bullet', name: 'Brooklyn "Bullet" Luckfield', jp: 'ブルックリン・ラックフィールド', romaji: 'Burukkurin Rakkufiirudo', aliases: ['Bullet'],
        rank: 'Alférez (ATX Team)', age: 18, faction: 'ATX Team', mainUnitId: 'huckebein-mk2',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 154, rng: 144, hit: 178, evd: 176, def: 136, man: 138, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Telekinesis', 'Prevail', 'Support'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 30, lv: 8 }, { name: 'Focus', sp: 15, lv: 14 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Vigor', sp: 30, lv: 33 }
        ],
        bio: 'Joven idealista del ATX Team con potencial telequinético latente. Versátil tanto en Huckebein Mk-II como al mando del Grungust Type-2.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_pilots'],
        auditNote: 'Muchos jugadores de OG1 GBA lo cambian al Grungust Type-2 para aprovechar su Telekinesis y Melee.'
      },
      {
        id: 'tasuku', name: 'Tasuku Shinguji', jp: 'タスク・シングウジ', romaji: 'Tasuku Shinguuji', aliases: ['Tasuku'],
        rank: 'Sargento', age: 18, faction: 'Federación Terrestre', mainUnitId: 'giganscudo',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 148, rng: 136, hit: 172, evd: 165, def: 150, man: 142, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Support', 'Lucky'],
        spirits: [
          { name: 'Guard', sp: 25, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Luck', sp: 30, lv: 12 },
          { name: 'Guts', sp: 30, lv: 20 }, { name: 'Valor', sp: 35, lv: 29 }
        ],
        bio: 'Piloto despreocupado pero con una suerte legendaria. Al mando del Giganscudo protege a aliados vulnerables y multiplica ingresos con Luck.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Guard + Support (ataque/defensa de apoyo unificada en OG1 GBA) en Giganscudo lo hacen uno de los mejores escudos humanos.'
      },
      {
        id: 'ryoto', name: 'Ryoto Hikawa', jp: 'リョウト・ヒカワ', romaji: 'Ryouto Hikawa', aliases: ['Ryoto'],
        rank: 'Piloto de Pruebas', age: 17, faction: 'Mao Industries → Federación', mainUnitId: 'huckebein-mk2-m',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 142, rng: 150, hit: 184, evd: 188, def: 118, man: 145, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Expert', 'Support', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 7 }, { name: 'Strike', sp: 15, lv: 13 },
          { name: 'Gain', sp: 20, lv: 19 }, { name: 'Valor', sp: 35, lv: 28 }
        ],
        bio: 'Joven piloto de pruebas de Mao Industries con extraordinaria destreza técnica (Expert). Brilla en Real Robots ágiles como el Huckebein Mk-II o Wildraubtier.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Excelente candidato para Huckebein Mk-II o 008L si Viletta pilotea el R-GUN Powered.'
      },
      {
        id: 'rio', name: 'Rio Mei Long', jp: 'リオ・メイロン', romaji: 'Rio Meiron', aliases: ['Rio'],
        rank: 'Piloto de Pruebas', age: 17, faction: 'Mao Industries → Federación', mainUnitId: 'huckebein-mk2-m',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 138, rng: 146, hit: 180, evd: 182, def: 116, man: 138, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Trust', sp: 25, lv: 8 }, { name: 'Strike', sp: 15, lv: 14 },
          { name: 'Luck', sp: 30, lv: 20 }, { name: 'Valor', sp: 35, lv: 29 }
        ],
        bio: 'Hija de la familia propietaria de Mao Industries y compañera inseparable de Ryoto. Aporta soporte ofensivo, Trust y Luck al escuadrón.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Gran piloto de apoyo con Luck y Trust en unidades de producción en masa.'
      },
      {
        id: 'mai', name: 'Mai Kobayashi', jp: 'マイ・コバヤシ', romaji: 'Mai Kobayashi', aliases: ['Levi Tolar'],
        rank: 'Piloto SRX (Rescatada)', age: 15, faction: 'Aerogaters → SRX Team', mainUnitId: 'r-gun-powered',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 144, rng: 158, hit: 190, evd: 192, def: 115, man: 154, refNote: 'Referencia OG1 GBA (Recta Final)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis', 'SP Regenerate', 'Support'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Attune', sp: 25, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 },
          { name: 'Rouse', sp: 40, lv: 26 }, { name: 'Valor', sp: 35, lv: 32 }
        ],
        bio: 'Hermana menor de Aya Kobayashi, manipulada por los Aerogaters bajo la identidad de Levi Tolar hasta ser rescatada por el equipo SRX en White Star.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Posee uno de los niveles de Telekinesis más altos del juego; se une en la recta final de White Star.'
      },
      {
        id: 'kai', name: 'Kai Kitamura', jp: 'カイ・キタムラ', romaji: 'Kai Kitamura', aliases: ['Major Kai'],
        rank: 'Mayor (Aggressors)', age: 38, faction: 'Federación Terrestre', mainUnitId: 'gespenst-mk2-s',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 160, rng: 152, hit: 188, evd: 186, def: 142, man: 155, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Command', 'In-Fight', 'Prevail', 'Support'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 }, { name: 'Focus', sp: 15, lv: 8 }, { name: 'Guard', sp: 25, lv: 15 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Spirit', sp: 30, lv: 30 }
        ],
        bio: 'Veterano instructor de pilotos de Personal Trooper y mentor de Kyosuke y Sanger. Su aura de mando y maestría en Gespenst lo hacen letal en tierra.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Piloto ideal para el Gespenst Mk-II S secreto; su rango S en Tierra potencia la Ultimate Gespenst Kick.'
      },
      {
        id: 'katina', name: 'Katina Tarask', jp: 'カチーナ・タラスク', romaji: 'Kachiina Tarasuku', aliases: ['Octopus Leader'],
        rank: 'Teniente (Octopus Squad)', age: 23, faction: 'Federación Terrestre', mainUnitId: 'gespenst-mk2-m',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 152, rng: 146, hit: 176, evd: 174, def: 134, man: 130, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail', 'Counter', 'In-Fight'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Spirit', sp: 30, lv: 14 },
          { name: 'Valor', sp: 35, lv: 24 }, { name: 'Fury', sp: 20, lv: 31 }
        ],
        bio: 'Impulsiva y feroz comandante del Octopus Squad. Prefiere la ofensiva directa sin contemplaciones y rinde muy bien en PTs de asalto.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'En Ruta Kyosuke gana mucho protagonismo; Fury le permite atravesar barreras enemigas.'
      },
      {
        id: 'russell', name: 'Russell Bergman', jp: 'ラッセル・バーグマン', romaji: 'Rasseru Baaguman', aliases: ['Russell'],
        rank: 'Alférez (Octopus Squad)', age: 21, faction: 'Federación Terrestre', mainUnitId: 'gespenst-mk2-m',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 134, rng: 140, hit: 174, evd: 168, def: 146, man: 134, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support', 'Prevail'],
        spirits: [
          { name: 'Guard', sp: 25, lv: 1 }, { name: 'Trust', sp: 25, lv: 8 }, { name: 'Strike', sp: 15, lv: 14 },
          { name: 'Cheer', sp: 25, lv: 22 }, { name: 'Guts', sp: 30, lv: 29 }
        ],
        bio: 'Subordinado sereno y leal de Katina en el Octopus Squad. Su especialidad es proteger a sus compañeros con Guard, Trust y Support.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Excelente piloto de apoyo defensivo y portador de Cheer en la campaña.'
      },
      {
        id: 'giada', name: 'Giada Venerdi', jp: 'ジャーダ・ベネルディ', romaji: 'Jaada Benerudi', aliases: ['Giada'],
        rank: 'Teniente', age: 25, faction: 'Federación Terrestre', mainUnitId: 'gespenst-mk2-m',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 136, rng: 145, hit: 180, evd: 182, def: 122, man: 136, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support', 'Prevail'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Strike', sp: 15, lv: 7 }, { name: 'Accel', sp: 10, lv: 14 },
          { name: 'Valor', sp: 35, lv: 26 }
        ],
        bio: 'Piloto veterano de pruebas de la Federación y esposo de Garnet Sandi. Destaca por su consistencia en PTs de combate a media distancia.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Útil en mapas tempranos de la Ruta Ryusei y como piloto secundario en PTs de producción.'
      },
      {
        id: 'garnet', name: 'Garnet Sandi', jp: 'ガーネット・サンディ', romaji: 'Gaanetto Sandi', aliases: ['Garnet'],
        rank: 'Sargento', age: 23, faction: 'Federación Terrestre', mainUnitId: 'f-28-messer',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 120, rng: 134, hit: 174, evd: 178, def: 112, man: 132, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support'],
        spirits: [
          { name: 'Trust', sp: 25, lv: 1 }, { name: 'Cheer', sp: 25, lv: 8 }, { name: 'Bless', sp: 35, lv: 18 },
          { name: 'Faith', sp: 50, lv: 28 }, { name: 'Hope', sp: 45, lv: 34 }
        ],
        bio: 'Alegre piloto de soporte del equipo de pruebas y pareja de Giada. Aunque sus estadísticas ofensivas son modestas, su set de Spirits de soporte es oro puro.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Cheer + Bless + Faith la convierten en una de las mejores baterías de soporte para farmear EXP y fondos.'
      },
      {
        id: 'gilliam', name: 'Gilliam Yeager', jp: 'ギリアム・イェーガー', romaji: 'Giriamu Ieegaa', aliases: ['Helios Olympus'],
        rank: 'Mayor (Inteligencia)', age: 31, faction: 'Inteligencia Federal', mainUnitId: 'gespenst-mk2-r',
        aceBonus: 'Manual GBA (50 Derribos): Estado ACE (+5 Moral inicial al desplegarse).',
        stats: { mel: 152, rng: 162, hit: 194, evd: 198, def: 130, man: 162, refNote: 'Referencia OG1 GBA' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Genius', 'Support', 'Hit & Away'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Valor', sp: 35, lv: 25 }, { name: 'Zeal', sp: 55, lv: 37 }
        ],
        bio: 'Enigmático agente de inteligencia y creador original del sistema Gespenst. Su habilidad Genius y precisión lo colocan en la élite absoluta de Real Robots.',
        status: 'Secondary Source', sources: ['og1_gamefaqs_pilots', 'ogs_perfect_file'],
        auditNote: 'Con Genius + Focus + Gespenst Mk-II R alcanza tasas de evasión cercanas al 100%.'
      },
      {
        id: 'tetsuya', name: 'Tetsuya Onodera', jp: 'テツヤ・オノデラ', romaji: 'Tetsuya Onodera', aliases: ['First Officer Tetsuya'],
        rank: 'Teniente Comandante (Hagane)', age: 27, faction: 'Federación Terrestre', mainUnitId: 'hagane',
        aceBonus: 'Subcapitán del Hagane (aporte de Spirit Commands en puente).',
        stats: { mel: 110, rng: 146, hit: 176, evd: 130, def: 140, man: 140, refNote: 'Oficial de Puente (Hagane)' },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'A' },
        skills: ['Command'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 },
          { name: 'Valor', sp: 35, lv: 28 }
        ],
        bio: 'Primer oficial del Hagane y mano derecha del Capitán Daitetsu Minase. Aporta movilidad (Accelerate) y respaldo táctico al acorazado.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_pilots'],
        auditNote: 'Su Accelerate es fundamental para mantener al Hagane en la línea frontal.'
      },
      {
        id: 'sean', name: 'Sean Webley', jp: 'ショーン・ウェブリー', romaji: 'Shoon Weburii', aliases: ['First Officer Sean'],
        rank: 'Teniente Comandante (Hiryu Custom)', age: 34, faction: 'Federación Terrestre', mainUnitId: 'hiryu-custom',
        aceBonus: 'Subcapitán del Hiryu Custom (aporte de Spirit Commands en puente).',
        stats: { mel: 105, rng: 142, hit: 175, evd: 135, def: 136, man: 146, refNote: 'Oficial de Puente (Hiryu Custom)' },
        terrain: { air: 'A', gnd: '-', wtr: 'B', spc: 'S' },
        skills: ['Command'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 8 }, { name: 'Guard', sp: 25, lv: 18 },
          { name: 'Valor', sp: 40, lv: 30 }
        ],
        bio: 'Experimentado y sereno primer oficial del Hiryu Custom que guía a la joven Capitana Lefina Enfield en los momentos más críticos de la guerra.',
        status: 'Secondary Source', sources: ['og1_manual', 'og1_gamefaqs_pilots'],
        auditNote: 'Permite a Lefina reservar todo su SP para Cheer y Bless mientras Sean cubre Accelerate/Guard.'
      },
      {
        id: 'bian', name: 'Bian Zoldark', jp: 'ビアン・ゾルダーク', romaji: 'Bian Zorudaaku', aliases: ['Dr. Bian Zoldark'],
        roleType: 'enemy',
        rank: 'Comandante Supremo (DC)', age: 58, faction: 'Divine Crusaders (Jefe)', mainUnitId: 'valsion',
        aceBonus: 'Jefe de Campaña (Operación SRW — Isla Aidoneus).',
        stats: { mel: 172, rng: 175, hit: 205, evd: 185, def: 168, man: 180, refNote: 'Perfil de Jefe (Acto II)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Command', 'Prevail', 'Genius'],
        spirits: [
          { name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Fundador del Instituto EOTI y líder de Divine Crusaders. Inició la guerra contra la Federación para forjar pilotos capaces de resistir la invasión Aerogater.',
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Padre de Lune Zoldark y arquitecto secreto de los proyectos Valsion y DGG.'
      },
      {
        id: 'levi', name: 'Levi Tolar', jp: 'レビ・トーラー', romaji: 'Rebi Tooraa', aliases: ['Priestess of Judecca', 'Mai Kobayashi (Persona Aerogater)'],
        roleType: 'enemy',
        rank: 'Comandante Aerogater (Jefe de Arco L5)', age: 16, faction: 'Aerogaters / Imperio Ze Balmary', mainUnitId: null,
        aceBonus: 'Jefa Principal de la Campaña L5 (Piloto del Judecca).',
        stats: { mel: 158, rng: 186, hit: 212, evd: 198, def: 155, man: 188, refNote: 'Perfil de Jefe (Arco L5 / White Star)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Telekinesis', 'Prevail', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 0, lv: 1 }, { name: 'Strike', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Enigmática comandante de la flota Aerogater y piloto de la unidad móvil Judecca. Posee ojos heterocromáticos (rojo y dorado) y una marca balmaria en la frente; su verdadera identidad es Mai Kobayashi, la hermana menor de Aya, secuestrada y acondicionada mentalmente por los Aerogaters.',
        history: {
          debut: 'Super Robot Wars Alpha (PS1, 2000) / SRW OG1 (GBA, 2002)',
          background: 'Creada como personalidad artificial sobre Mai Kobayashi tras el incidente del laboratorio del Proyecto SRX. A diferencia de Ingram, cree genuinamente ser la Sacerdotisa de Judecca al servicio de Ze Balmary.',
          campaignRole: 'Antagonista central de la segunda mitad de OG1 durante la Guerra L5. Su duelo final en el Judecca frente a Ryusei, Aya y el equipo SRX es el punto emocional culminante antes del asalto final a la White Star.',
          sagaLegacy: 'Tras ser derrotada y rescatada de los restos del Judecca, el Dr. Kenzo Kobayashi restaura sus recuerdos como Mai Kobayashi, convirtiéndose en piloto clave del R-GUN Powered y el SRX Team en OG2.'
        },
        status: 'Verified', sources: ['og1_manual', 'ogs_perfect_file', 'og1_akurasu'],
        auditNote: 'Personaje clave de la trama de OG1 (piloto del Judecca). Su rescate enlaza directamente con la incorporación de Mai Kobayashi.'
      },
      {
        id: 'shu', name: 'Shu Shirakawa', jp: 'シュウ・シラカワ', romaji: 'Shuu Shirakawa', aliases: ['Christoph Gran'],
        roleType: 'enemy',
        rank: 'Científico / Piloto Singular', age: 25, faction: 'Independiente (Jefe Secreto)', mainUnitId: 'granzon',
        aceBonus: 'Jefe Secreto Exclusivo de OG1 GBA (Ep. 42 — 32+ Battle Masteries).',
        stats: { mel: 180, rng: 192, hit: 220, evd: 215, def: 175, man: 195, refNote: 'Perfil de Jefe Secreto (Ep. 42)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        skills: ['Genius', 'Prevail', 'SP Regenerate'],
        spirits: [
          { name: 'Focus', sp: 0, lv: 1 }, { name: 'Guard', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }
        ],
        bio: 'Genio indescifrable responsable de la construcción del Granzon y eterno rival de Masaki Andoh. Emerge al final de OG1 GBA solo si el jugador domina la ruta Difícil.',
        status: 'Verified', sources: ['og1_akurasu', 'og1_gamefaqs_walk', 'ogs_perfect_file'],
        auditNote: 'Derrotarlo en el Ep. 42 requiere ataques con perforación de barrera (B) y Spirit Commands combinados.'
      }
    ],

    // 62 Escenarios y Battle Masteries de OG1 GBA (20 Ryusei + 20 Kyosuke + 22 Convergencia)
    arcs: [
      {
        id: 'ryusei', label: 'Ruta Ryusei (Caps. 01–20)',
        scenarios: [
          { id: 'r01', num: 'Ep. 01', name: 'Prelude to Battle', bm: 'Derrotar a todos los enemigos en 4 turnos.', boss: 'Bugs (Aerogater)' },
          { id: 'r02', num: 'Ep. 02', name: 'The Shadow of DC', bm: 'Derribar al Lion enemigo antes de que huya.', boss: 'Lion Comandante' },
          { id: 'r03', num: 'Ep. 03', name: 'Into the Sky', bm: 'Completar el mapa en 5 turnos o menos.', boss: 'Fuerzas DC' },
          { id: 'r04', num: 'Ep. 04', name: 'The Personal Trooper', bm: 'Reducir el HP del jefe enemigo o limpiar la oleada en 5 turnos.', boss: 'Tempest Hawker' },
          { id: 'r05', num: 'Ep. 05', name: 'Winds of La Gias', bm: 'Derrotar a todos los enemigos sin perder aliados en 5 turnos.', boss: 'DC Vanguard' },
          { id: 'r06', num: 'Ep. 06', name: 'The Elemental Lord', bm: 'Derribar al comandante DC antes de su retirada.', boss: 'Tenzan Nakajima' },
          { id: 'r07', num: 'Ep. 07', name: 'Izu Base Under Siege', bm: 'Defender la base y derrotar al jefe en 6 turnos.', boss: 'DC Assault Squad' },
          { id: 'r08', num: 'Ep. 08', name: 'The Variable Formation', bm: 'Derribar al comandante enemigo antes del turno 6.', boss: 'Elzam (Encuentro)' },
          { id: 'r09', num: 'Ep. 09', name: 'Steel Fortress', bm: 'Completar la evacuación y destruir al líder DC.', boss: 'Adler Koch' },
          { id: 'r10', num: 'Ep. 10', name: 'The Colony Cry', bm: 'Derrotar a la vanguardia colonial en 5 turnos.', boss: 'Colony Forces' },
          { id: 'r11', num: 'Ep. 11', name: 'Crossing Paths', bm: 'Derribar al jefe antes de que alcance el punto de escape.', boss: 'Tempest Hawker' },
          { id: 'r12', num: 'Ep. 12', name: 'Tronium Awakening', bm: 'Destruir a los refuerzos en 6 turnos.', boss: 'Tenzan (Guarlion)' },
          { id: 'r13', num: 'Ep. 13', name: 'Aya and the T-Link', bm: 'Limpiar el mapa sin que el Hagane reciba daño crítico.', boss: 'DC Air Wing' },
          { id: 'r14', num: 'Ep. 14', name: 'The Black Knight', bm: 'Derrotar al Granzon/Jefe o resistir y destruir escolta.', boss: 'Shu Shirakawa' },
          { id: 'r15', num: 'Ep. 15', name: 'Defense of the Far East', bm: 'Destruir todos los transportes enemigos antes de que escapen.', boss: 'DC Heavy Division' },
          { id: 'r16', num: 'Ep. 16', name: 'The Traitor Shadow', bm: 'Derribar al jefe en 5 turnos o menos.', boss: 'Adler Koch' },
          { id: 'r17', num: 'Ep. 17', name: 'Skyward Bound', bm: 'Completar el lanzamiento espacial en 6 turnos.', boss: 'DC Orbital Guard' },
          { id: 'r18', num: 'Ep. 18', name: 'Orbital Skirmish', bm: 'Derrotar al comandante de las colonias antes de su huida.', boss: 'Elzam V. Branstein' },
          { id: 'r19', num: 'Ep. 19', name: 'Gathering Storm', bm: 'Destruir al acorazado enemigo en 6 turnos.', boss: 'DC Space Fleet' },
          { id: 'r20', num: 'Ep. 20', name: 'Eve of Operation SRW', bm: 'Limpiar todos los enemigos antes del turno 7.', boss: 'Tempest / DC Elite' }
        ]
      },
      {
        id: 'kyosuke', label: 'Ruta Kyosuke (Caps. 01–20)',
        scenarios: [
          { id: 'k01', num: 'Ep. 01', name: 'The Old Iron', bm: 'Derrotar a todos los enemigos en 4 turnos.', boss: 'DC Recon' },
          { id: 'k02', num: 'Ep. 02', name: 'White Knight', bm: 'Derribar al líder enemigo antes del turno 5.', boss: 'Lion Squad' },
          { id: 'k03', num: 'Ep. 03', name: 'Langley Defense', bm: 'Defender la base y destruir refuerzos en 5 turnos.', boss: 'DC Strike Team' },
          { id: 'k04', num: 'Ep. 04', name: 'The Sword of ATX', bm: 'Derrotar al comandante enemigo antes de su retirada.', boss: 'DC Commander' },
          { id: 'k05', num: 'Ep. 05', name: 'Hiryu Takes Flight', bm: 'Completar el despegue eliminando la vanguardia en 5 turnos.', boss: 'DC Air Force' },
          { id: 'k06', num: 'Ep. 06', name: 'Steel Resolve', bm: 'Derribar al jefe enemigo antes de que huya.', boss: 'Tempest Hawker' },
          { id: 'k07', num: 'Ep. 07', name: 'Crossing Fire', bm: 'Destruir todos los enemigos en 6 turnos.', boss: 'DC Armored Unit' },
          { id: 'k08', num: 'Ep. 08', name: 'Shadows over America', bm: 'Derrotar al jefe en 5 turnos o menos.', boss: 'Adler Koch' },
          { id: 'k09', num: 'Ep. 09', name: 'The Wind from Below', bm: 'Cooperar con Masaki y limpiar el mapa en 6 turnos.', boss: 'DC Vanguard' },
          { id: 'k10', num: 'Ep. 10', name: 'Rampage Ghost', bm: 'Derribar al jefe usando el asalto del ATX Team antes del turno 6.', boss: 'Tenzan Nakajima' },
          { id: 'k11', num: 'Ep. 11', name: 'Rescue Mission', bm: 'Rescatar aliados y derrotar al comandante en 6 turnos.', boss: 'DC Garrison' },
          { id: 'k12', num: 'Ep. 12', name: 'Crimson Horizon', bm: 'Destruir los transportes enemigos antes de que escapen.', boss: 'DC Supply Fleet' },
          { id: 'k13', num: 'Ep. 13', name: 'The Lone Wolf', bm: 'Derrotar al comandante enemigo en 5 turnos.', boss: 'Colony Ace' },
          { id: 'k14', num: 'Ep. 14', name: 'Sanger Departure', bm: 'Superar la emboscada y derribar al líder antes de su huida.', boss: 'DC Elite' },
          { id: 'k15', num: 'Ep. 15', name: 'Viletta Mission', bm: 'Asegurar el perímetro en 6 turnos (entrenar a Viletta/Gilliam).', boss: 'DC Interceptors' },
          { id: 'k16', num: 'Ep. 16', name: 'Pacific Crossing', bm: 'Destruir la flota naval DC en 6 turnos.', boss: 'DC Carrier' },
          { id: 'k17', num: 'Ep. 17', name: 'Storm at Sea', bm: 'Derribar al jefe enemigo antes del turno 6.', boss: 'Tempest Hawker' },
          { id: 'k18', num: 'Ep. 18', name: 'Approaching Aidoneus', bm: 'Limpiar las defensas exteriores en 5 turnos.', boss: 'DC Defense Line' },
          { id: 'k19', num: 'Ep. 19', name: 'Final Preparations', bm: 'Derrotar a todos los enemigos (Límite: Viletta/Gilliam Nv. 23).', boss: 'DC Vanguard' },
          { id: 'k20', num: 'Ep. 20', name: 'Rendezvous with Hagane', bm: 'Completar la unión de flotas en 6 turnos.', boss: 'DC Intercept Fleet' }
        ]
      },
      {
        id: 'conv', label: 'Convergencia y Campaña L5 (Caps. 21–42)',
        scenarios: [
          { id: 'c21', num: 'Ep. 21', name: 'Operation SRW (Part 1)', bm: 'Destruir las baterías costeras de Aidoneus en 6 turnos.', boss: 'DC Fortress Line' },
          { id: 'c22', num: 'Ep. 22', name: 'Bian Zoldark (Aidoneus)', bm: 'Derrotar al Valsion de Bian Zoldark antes del turno 8.', boss: 'Bian Zoldark (Valsion)' },
          { id: 'c23', num: 'Ep. 23', name: 'The True Enemy', bm: 'Destruir la vanguardia Aerogater en 5 turnos.', boss: 'Aerogater Recon' },
          { id: 'c24', num: 'Ep. 24', name: 'Trombe and Guarlion', bm: 'Derrotar a Leona (con Rai o Tasuku para secreto Guarlion).', boss: 'Leona / Elzam' },
          { id: 'c25', num: 'Ep. 25', name: 'Ascent to L5', bm: 'Proteger el lanzamiento y limpiar oleada en 6 turnos.', boss: 'Aerogater Wing' },
          { id: 'c26', num: 'Ep. 26', name: 'Crossfire in Orbit', bm: 'Derribar al jefe en 6 turnos (Límite: Shishioh Blade 23 BM).', boss: 'Garoin Mehabel' },
          { id: 'c27', num: 'Ep. 27', name: 'The Automated Planetoid', bm: 'Destruir la primera línea defensiva de White Star en 6 turnos.', boss: 'Aerogater Guard' },
          { id: 'c28', num: 'Ep. 28', name: 'The Royal Captive', bm: 'Bajar el Valsion Custom de Shine a <10% HP en 5 turnos.', boss: 'Shine (Valsion Custom)' },
          { id: 'c29', num: 'Ep. 29', name: 'Ingram Resolve', bm: 'Superar la crisis (Límite Ruta Ryusei: Ingram Nv.32 + 20 kills).', boss: 'Aerogater Elite' },
          { id: 'c30', num: 'Ep. 30', name: 'The Betrayal', bm: 'Destruir al R-GUN antes de que huya (clave para conservarlo/Mk-II S).', boss: 'Ingram (R-GUN)' },
          { id: 'c31', num: 'Ep. 31', name: 'Birth of the SRX', bm: 'Derrotar al jefe (Límite: Graviton Cannon 55 kills + 29 BM).', boss: 'Attad Shamran' },
          { id: 'c32', num: 'Ep. 32', name: 'Shadow of Judecca', bm: 'Derribar a Levi Tolar o completar el objetivo en 6 turnos.', boss: 'Levi Tolar (Judecca)' },
          { id: 'c33', num: 'Ep. 33', name: 'The Colony Alliance', bm: 'Destruir la flota enemiga en 6 turnos.', boss: 'Aerogater Fleet' },
          { id: 'c34', num: 'Ep. 34', name: 'Breaking the Perimeter', bm: "Destruir las puertas en 6 turnos (Límite Hero's Mark: Cap. Nv.35 + 27 BM).", boss: 'Geza Haganer' },
          { id: 'c35', num: 'Ep. 35', name: 'Into White Star', bm: 'Avanzar al interior derrotando a los guardianes en 7 turnos.', boss: 'Aerogater Core Guard' },
          { id: 'c36', num: 'Ep. 36', name: 'Awakening of Mai', bm: 'Derrotar a Judecca sin perder unidades clave.', boss: 'Levi Tolar (Judecca)' },
          { id: 'c37', num: 'Ep. 37', name: 'Black Hole Resurrection', bm: 'Limpiar el sector (Se entrega 008L / Grungust; Límite Steel Soul 30 BM).', boss: 'Aerogater Heavy Wing' },
          { id: 'c38', num: 'Ep. 38', name: 'The Fallen Mentor', bm: 'Derrotar a Ingram en el R-GUN Rivale en 7 turnos.', boss: 'Ingram (R-GUN Rivale)' },
          { id: 'c39', num: 'Ep. 39', name: 'Core Defense Line', bm: 'Destruir a todos los comandantes en 7 turnos.', boss: 'Aerogater Command' },
          { id: 'c40', num: 'Ep. 40', name: 'Threshold of Fate', bm: 'Abrir paso al núcleo central en 7 turnos (Se entrega Mk-II S).', boss: 'Neviim Guardians' },
          { id: 'c41', num: 'Ep. 41', name: 'Septuagint (White Star)', bm: 'Derrotar a Septuagint (32+ BM acumulados desbloquean Ep. 42).', boss: 'Septuagint' },
          { id: 'c42', num: 'Ep. 42 (Secreto)', name: 'Star of Hope', bm: 'Combate secreto exclusivo GBA (32+ BM): Derrotar a Shu Shirakawa.', boss: 'Shu Shirakawa (Granzon)' }
        ]
      }
    ],

    // New Game+ en OG1 GBA
    ngPlus: {
      title: 'Sistema de New Game+ en OG1 (GBA, 2002)',
      intro: 'Al terminar la Ruta Ryusei o la Ruta Kyosuke y guardar Clear Data, puedes iniciar una nueva partida (idealmente en la ruta opuesta) conservando parte de tu progreso.',
      carryOver: [
        'Fondos ($): Se transfiere el 50% del dinero total acumulado en la primera vuelta (y 75%/100% en vueltas sucesivas según partida).',
        'Pilot Points (PP): Se transfiere el 50% de los PP acumulados por cada piloto.',
        'Derribos (Kills): Se conserva el 50% del contador de derribos para acelerar el estado ACE y secretos.',
        'Nota GBA: OG1 GBA NO tiene EX-Hard ni Special Mode (esos modos debutaron en OG2 GBA).'
      ],
      checklist: [
        { id: 'ng1-route', label: 'Completar Ruta Ryusei y Ruta Kyosuke sobre el mismo archivo Clear Data.' },
        { id: 'ng1-ep42', label: 'Superar 32+ Battle Masteries para desbloquear y vencer el Ep. 42 (Shu / Granzon).' },
        { id: 'ng1-008l', label: 'Desbloquear el Huckebein 008L en al menos una ruta.' },
        { id: 'ng1-parts', label: "Obtener Hero's Mark (Ep. 34) y Steel Soul (Ep. 37) en la misma partida." }
      ]
    },

    // Logros SRW WoD (OG1)
    achievements: [
      { id: 'og1-a1', title: 'Bautismo en Aidoneus', desc: 'Derrota a Bian Zoldark y completa el Episodio 22.', pts: 15, tier: 'Bronce' },
      { id: 'og1-a2', title: 'Variable Formation', desc: 'Forma por primera vez al SRX en combate.', pts: 20, tier: 'Plata' },
      { id: 'og1-a3', title: 'El Retorno del Vanishing Trooper', desc: 'Desbloquea el Huckebein 008L en el Ep. 37.', pts: 30, tier: 'Oro' },
      { id: 'og1-a4', title: 'Hoja del León', desc: 'Consigue la Shishioh Blade al terminar el Ep. 26 (23+ BM).', pts: 25, tier: 'Plata' },
      { id: 'og1-a5', title: 'Cañón Gravitatorio', desc: 'Consigue el Graviton Cannon en el Ep. 31 (55 kills opuesto + 29 BM).', pts: 25, tier: 'Plata' },
      { id: 'og1-a6', title: 'Almirantes de Élite', desc: "Desbloquea Hero's Mark (Ep. 34) y Steel Soul (Ep. 37).", pts: 35, tier: 'Oro' },
      { id: 'og1-a7', title: 'Estrella de Esperanza (Ep. 42)', desc: 'Alcanza 32+ Battle Masteries y vence a Shu Shirakawa en el Ep. 42.', pts: 50, tier: 'Platino' },
      { id: 'og1-a8', title: 'Maestro de Ambas Rutas', desc: 'Completa la Ruta Ryusei y la Ruta Kyosuke en OG1 GBA.', pts: 40, tier: 'Oro' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. LOS 12 SECRETOS VERIFICADOS DE OG1 GBA (AKURASU / GAMEFAQS #52617)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.SECRETS_DB.og1 = [
    {
      id: 'og1-sec-008l', name: 'Huckebein 008L (RTX-008L)', category: 'Unidad', route: 'Ambas Rutas (Requisitos distintos)',
      triggerStage: 'Ruta Ryusei: fin Ep. 29 | Ruta Kyosuke: fin Ep. 19', obtainStage: 'Ep. 37',
      prereqs: 'En Ruta Kyosuke es EXCLUYENTE con el Grungust secreto.',
      conditions: 'RUTA RYUSEI: Ingram debe llegar a Nivel 32+ Y tener 20+ derribos antes de terminar el Ep. 29. RUTA KYOSUKE: Viletta debe llegar a Nivel 23+ antes de terminar el Ep. 19.',
      tacticalTips: 'En Ruta Ryusei dale a Ingram golpes finales sobre jefes/sub-jefes (cuando ya tenga 20 kills no desperdicies enemigos débiles) usando Cheer/Gain. En Ruta Kyosuke dale a Viletta una unidad de buen alcance y usa Cheer de Lefina para rematar jefes entre los Caps. 14 y 19.',
      missConsequence: 'No desbloqueas el Huckebein 008L ni su Black Hole Cannon en esa vuelta.',
      gbaVsPs2Note: 'EXACTO DE GBA (Akurasu OG1). En PS2 OGs los capítulos y requisitos de nivel cambian; no usar guías de PS2.',
      unitId: 'huckebein-008l', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617'
    },
    {
      id: 'og1-sec-mk2s', name: 'Gespenst Mk-II S (Tipo-S)', category: 'Unidad', route: 'Exclusivo Ruta Ryusei',
      triggerStage: 'Ep. 30', obtainStage: 'Ep. 40',
      prereqs: 'Estar jugando Ruta Ryusei.',
      conditions: 'Destruir al R-GUN enemigo durante el Episodio 30 antes de que escape. Se entrega en el Ep. 40.',
      tacticalTips: 'El R-GUN intenta huir al bajar de cierto HP. Debilítalo con Armor Breaker justo antes de su umbral de fuga y remátalo en un solo golpe con Valor + Support Attack (SRX / Alteisen / Grungust).',
      missConsequence: 'No obtienes el Gespenst Mk-II S en el tramo final de Ruta Ryusei.',
      gbaVsPs2Note: 'EXACTO DE GBA. A diferencia de PS2 OGs, en OG1 GBA no depende del nivel de Kai sino de destruir el R-GUN en el Ep. 30.',
      unitId: 'gespenst-mk2-s', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-gespenst-r', name: 'Gespenst R (PTX-001)', category: 'Unidad', route: 'Exclusivo Ruta Kyosuke',
      triggerStage: 'Antes de terminar el Ep. 19', obtainStage: 'Ep. 31 (llega con Gilliam)',
      prereqs: 'Estar jugando Ruta Kyosuke.',
      conditions: 'Gilliam Yeager debe alcanzar Nivel 23 o superior antes de terminar el Episodio 19.',
      tacticalTips: 'Gilliam tiene Hit & Away innato. Dale remates de comandantes entre los Caps. 15 y 19 usando Cheer de Lefina para asegurar el Nv. 23 antes de la convergencia.',
      missConsequence: 'Gilliam permanece en el Gespenst Mk-II R estándar (inferior) en el Ep. 31.',
      gbaVsPs2Note: 'EXACTO DE GBA. No confundir Gespenst R (secreto) con Gespenst Mk-II R.',
      unitId: 'gespenst-type-r', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-grungust-kyo', name: 'Grungust (Type-1 Extra)', category: 'Unidad', route: 'Exclusivo Ruta Kyosuke',
      triggerStage: 'Ep. 19 (Parte 1) y Ep. 30 (Parte 2)', obtainStage: 'Ep. 37',
      prereqs: 'EXCLUYENTE con Huckebein 008L en Ruta Kyosuke.',
      conditions: '1) Viletta debe terminar el Ep. 19 por DEBAJO de Nivel 23. 2) Destruir al R-GUN en el Ep. 30.',
      tacticalTips: 'Si prefieres un Super Robot tanque extra en Ruta Kyosuke, deja a Viletta en el banquillo hasta pasar el Ep. 19 y concentra Valor + Support en el R-GUN durante el Ep. 30.',
      missConsequence: 'Si Viletta llega a Nv. 23 obtienes el Huckebein 008L en su lugar; si no destruyes el R-GUN pierdes el Grungust.',
      gbaVsPs2Note: 'EXACTO DE GBA. En Ruta Ryusei el Grungust llega automáticamente con Irm.',
      unitId: 'grungust', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-rgun-keep', name: 'Conservar R-GUN (para R-GUN Powered / HTB Cannon)', category: 'Unidad', route: 'Ambas Rutas',
      triggerStage: 'Ep. 30', obtainStage: 'Inmediato tras Ep. 30',
      prereqs: 'Ninguno.',
      conditions: 'Destruir al R-GUN enemigo en el Episodio 30 antes de que escape.',
      tacticalTips: 'Prepara a Kyosuke + Excellen (Rampage Ghost) o a Irm (Grungust) con Valor y Armor Breaker. Conservarlo te da acceso temprano al combo HTB Cannon con el SRX.',
      missConsequence: 'En Ruta Ryusei lo pierdes hasta el Ep. 40; en Ruta Kyosuke lo pierdes PERMANENTEMENTE.',
      gbaVsPs2Note: 'EXACTO DE GBA. Crítico en Ruta Kyosuke para no perder la unidad definitivamente.',
      unitId: 'r-gun-powered', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-guarlion', name: 'Guarlion (DCAM-006)', category: 'Unidad', route: 'Ambas Rutas',
      triggerStage: 'Ep. 24', obtainStage: 'Ep. 24 (al terminar)',
      prereqs: 'Desplegar a Tasuku o a Rai en el Ep. 24.',
      conditions: 'Derrotar a Leona Garstein usando específicamente a Tasuku Shinguji o a Raidiese F. Branstein (Rai) durante el Episodio 24.',
      tacticalTips: 'Debilita el Guarlion de Leona con unidades precisas (Excellen o Cybuster con Focus/Strike) y remátala con Rai (Strike) o Tasuku. Usa Quick Save antes del golpe final.',
      missConsequence: 'No recibes el Guarlion capturado como unidad extra en tu hangar.',
      gbaVsPs2Note: 'EXACTO DE GBA. Válido en ambas rutas tras la convergencia.',
      unitId: 'guarlion-custom', status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-valsion-c', name: 'Valsion Custom', category: 'Unidad', route: 'Ambas Rutas',
      triggerStage: 'Ep. 28', obtainStage: 'Ep. 28 (evento de captura)',
      prereqs: 'Avanzar rápido desde el Turno 1.',
      conditions: 'Reducir el HP del Valsion Custom de la Princesa Shine por debajo del 10% en 5 turnos o menos durante el Episodio 28 (sin destruirla).',
      tacticalTips: 'Usa Accel en Alteisen, Cybuster y R-1 para llegar en Turno 2-3. Aplica Armor Breaker y usa el Spirit Command MERCY para dejarla en 10 HP sin riesgo de matarla.',
      missConsequence: 'Si pasan más de 5 turnos o la destruyes por accidente, pierdes el Valsion Custom.',
      gbaVsPs2Note: 'EXACTO DE GBA. La ventana de 5 turnos es estricta.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-shishioh', name: 'Shishioh Blade (Arma W-Gauge Secreta)', category: 'Arma', route: 'Ambas Rutas (Kills según protagonista)',
      triggerStage: 'Fin del Ep. 26', obtainStage: 'Intermission tras Ep. 26',
      prereqs: 'Acumular al menos 23 Battle Masteries al terminar el Ep. 26.',
      conditions: 'RUTA RYUSEI: Ryusei con 50+ derribos Y 23+ BM al fin del Ep. 26. RUTA KYOSUKE: Kyosuke con 70+ derribos Y 23+ BM al fin del Ep. 26.',
      tacticalTips: 'En Ruta Kyosuke 70 kills exige poner a Alteisen en primera línea desde el Ep. 1 aprovechando Counter en fase enemiga. En Ruta Ryusei 50 kills es cómodo con R-1/SRX.',
      missConsequence: 'Pierdes la mejor espada intercambiable W-Gauge (ATK 4000, W-Size 45, Crítico +40, perfora barreras).',
      gbaVsPs2Note: 'EXACTO DE GBA (50 kills Ryusei / 70 kills Kyosuke + 23 BM). En PS2 OGs la distribución cambia.',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617'
    },
    {
      id: 'og1-sec-graviton', name: 'Graviton Cannon / Launcher (Arma MAP W-Gauge)', category: 'Arma', route: 'Ambas Rutas (Protagonista opuesto)',
      triggerStage: 'Fin del Ep. 31', obtainStage: 'Intermission tras Ep. 31',
      prereqs: 'Acumular al menos 29 Battle Masteries al terminar el Ep. 31.',
      conditions: 'RUTA RYUSEI: Kyosuke con 55+ derribos Y 29+ BM al fin del Ep. 31. RUTA KYOSUKE: Ryusei con 55+ derribos Y 29+ BM al fin del Ep. 31.',
      tacticalTips: 'Entre los Caps. 22 y 31, prioriza dar casi todos los remates de enemigos genéricos al protagonista de la ruta opuesta para alcanzar sus 55 kills a tiempo.',
      missConsequence: 'No obtienes el lanzador MAP equipable W-Gauge (W-Size 60).',
      gbaVsPs2Note: 'EXACTO DE GBA (55 kills del protagonista opuesto + 29 BM en Ep. 31).',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets'
    },
    {
      id: 'og1-sec-heromark', name: "Hero's Mark (Parte Secreta de Élite)", category: 'Parte', route: 'Ambas Rutas (Capitán principal)',
      triggerStage: 'Fin del Ep. 34', obtainStage: 'Intermission tras Ep. 34',
      prereqs: 'Acumular al menos 27 Battle Masteries al terminar el Ep. 34.',
      conditions: 'RUTA RYUSEI: Daitetsu (Hagane) en Nivel 35+ Y 27+ BM al fin del Ep. 34. RUTA KYOSUKE: Lefina (Hiryu Custom) en Nivel 35+ Y 27+ BM al fin del Ep. 34.',
      tacticalTips: 'Usa Cheer/Gain sobre Daitetsu o Lefina y dales golpes finales contra jefes/acorazados enemigos desde el Ep. 20. Un solo jefe con Gain puede subirles 2-3 niveles de golpe.',
      missConsequence: 'Pierdes uno de los mejores módulos de estadísticas del juego (Armadura +200, Movilidad +25, Precisión +25).',
      gbaVsPs2Note: 'EXACTO DE GBA (Nv. 35 capitán principal + 27 BM en Ep. 34).',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617'
    },
    {
      id: 'og1-sec-steelsoul', name: 'Steel Soul (Parte Secreta de Élite)', category: 'Parte', route: 'Ambas Rutas (Capitán secundario)',
      triggerStage: 'Fin del Ep. 37', obtainStage: 'Intermission tras Ep. 37',
      prereqs: 'Acumular al menos 30 Battle Masteries al terminar el Ep. 37.',
      conditions: 'RUTA RYUSEI: Lefina (Hiryu Custom) en Nivel 38+ Y 30+ BM al fin del Ep. 37. RUTA KYOSUKE: Daitetsu (Hagane) en Nivel 38+ Y 30+ BM al fin del Ep. 37.',
      tacticalTips: 'Sube 4 barras al cañón principal del capitán secundario, usa Valor/Strike + Cheer y deja que remate 3 o 4 jefes entre los Caps. 28 y 37.',
      missConsequence: 'Pierdes la parte suprema Steel Soul (Armadura +250, Movilidad +30, Precisión +30).',
      gbaVsPs2Note: 'EXACTO DE GBA (Nv. 38 capitán secundario + 30 BM en Ep. 37).',
      unitId: null, status: 'Verified', source: 'Akurasu OG1 (GBA) Secrets / GameFAQs #52617'
    },
    {
      id: 'og1-sec-ep42', name: 'Episodio Extra 42: Star of Hope (Jefe Shu / Granzon)', category: 'Escenario', route: 'Convergencia (Arco L5)',
      triggerStage: 'Caps. 01–41 (Acumulativo)', obtainStage: 'Tras completar Ep. 41 (White Star)',
      prereqs: 'Mantener el juego en dificultad Difícil (Hard Mode).',
      conditions: 'Acumular al menos 32 Battle Masteries a lo largo de la partida antes de terminar el Episodio 41 (Septuagint).',
      tacticalTips: 'Tienes margen de fallar hasta 9 Battle Masteries en toda la campaña. Asegura los BM tempranos (Caps. 1-20) donde los requisitos son más directos.',
      missConsequence: 'La campaña termina en el Ep. 41 sin el combate extra contra Shu Shirakawa y el Granzon.',
      gbaVsPs2Note: 'EXACTO DE GBA (32 Battle Masteries confirmados en GameFAQs #52617). Exclusivo de OG1 GBA.',
      unitId: null, status: 'Verified', source: 'GameFAQs OG1 #52617'
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES DE MEJORAS POR MECHA Y ENTRENAMIENTO PP POR PILOTO (OG1)
  // ---------------------------------------------------------------------------
  Object.assign(root.SRW_WOD.UNIT_RECOMMENDATIONS, {
    'og1:r-1': {
      priority: 'ALTA — EN + Movilidad + Armas (Núcleo SRX)',
      upgrades: [
        { stat: 'EN (5–7 barras)', why: 'T-Link Knuckle y Tenjou Tenge consumen mucha energía; además mejora tu rendimiento previo a formar el SRX.' },
        { stat: 'Movilidad (5–6 barras)', why: 'Es un Real Robot de vanguardia que esquiva mejor de lo que tanquea; evita depender de Focus cada turno.' },
        { stat: 'Armas (4–6 barras)', why: 'Facilita alcanzar las 50/55 kills de Ryusei para Shishioh Blade y Graviton Cannon.' }
      ],
      parts: 'Booster / Apogee Motor + Solar Panel. En W-Gauge: Chakram Shooter o Boost Hammer.',
      verdict: 'Inversión obligatoria en Ruta Ryusei. Excelente dualidad entre movilidad y daño explosivo.'
    },
    'og1:r-2-powered': {
      priority: 'MEDIA-ALTA — EN + Armadura + Hi-Zol Launcher',
      upgrades: [
        { stat: 'EN (5–6 barras)', why: 'Hi-Zol Launcher y el escudo AB Field drenan EN rápidamente en fases enemigas largas.' },
        { stat: 'Armadura (4–5 barras)', why: 'Su movilidad base (80) es baja; mejórale armadura para absorber golpes junto al AB Field.' },
        { stat: 'Armas (Hi-Zol Launcher)', why: 'Con Gunfight y Hit & Away de Rai se convierte en un cañón francotirador devastador.' }
      ],
      parts: 'Large Generator / Solar Panel + Radar Module o Booster.',
      verdict: 'Artillero pesado confiable y pieza vital del SRX. Nunca gastes dinero en su Movilidad.'
    },
    'og1:r-3-powered': {
      priority: 'MEDIA — EN + Strike Shield',
      upgrades: [
        { stat: 'EN (4–6 barras)', why: 'Sus armas telequinéticas y el Telekinesis Field consumen EN constante.' },
        { stat: 'Movilidad (4 barras)', why: 'Tiene poca armadura; un impulso en movilidad junto a Focus de Aya la mantiene a salvo.' },
        { stat: 'Armas (Strike Shield)', why: 'Gran precisión (+45) y perforación de barreras para rematar enemigos evasivos.' }
      ],
      parts: 'Solar Panel + SP Drink (para potenciar Trust/Faith/Attune de Aya).',
      verdict: 'Unidad de apoyo y largo alcance. No necesita HP/Armadura si juega en segunda línea.'
    },
    'og1:srx': {
      priority: 'MUY ALTA (LATE-GAME) — EN + Armas Definitivas',
      upgrades: [
        { stat: 'EN (7–10 barras)', why: 'HTB Cannon (100 EN) y Tenjou Tenge Nendou Hasaiken (60 EN) devoran la batería en dos turnos.' },
        { stat: 'HP y Armadura (4–6 barras)', why: 'Al ser Size LL recibe impactos frecuentes; debe aguantar contraataques de jefes en White Star.' },
        { stat: 'Armas (HTB Cannon / Hasaiken)', why: 'Tu mayor fuente de daño contra Septuagint y Shu (Ep. 42) combinando los 3 pools de SP.' }
      ],
      parts: 'Large Generator + Solar Panel (en componentes previos) o Z.O. Armor.',
      verdict: 'El mata-jefes definitivo de OG1. Lleva su EN al máximo antes de White Star.'
    },
    'og1:r-gun-powered': {
      priority: 'ALTA — EN + Hi-Twin Launcher',
      upgrades: [
        { stat: 'EN (5–7 barras)', why: 'Indispensable para disparar HTB Cannon (80 EN) junto al SRX sin quedarte seco.' },
        { stat: 'Movilidad (4–5 barras)', why: 'Con la evasión de Viletta puede acompañar al SRX en primera línea.' },
        { stat: 'Armas (Hi-Twin Launcher)', why: 'Alcance 2-7 y perforación de barreras para desgastar jefes.' }
      ],
      parts: 'Large Generator / Solar Panel + Megabooster (para mantenerse adyacente al SRX).',
      verdict: 'Imprescindible si destruiste al R-GUN en el Ep. 30.'
    },
    'og1:alteisen': {
      priority: 'MÁXIMA — HP + Armadura + Revolving Stake / Rampage Ghost',
      upgrades: [
        { stat: 'HP y Armadura (6–8 barras)', why: 'Tiene Movilidad mediocre (90) y está diseñado para recibir golpes en primera línea y responder con Counter.' },
        { stat: 'EN (3–5 barras)', why: 'Rampage Ghost cuesta 50 EN y querrás lanzarlo varias veces por mapa.' },
        { stat: 'Armas (Revolving Stake / Rampage Ghost)', why: 'Maximiza el crítico a rango 1 y asegura las 70/55 kills secretas de Kyosuke.' }
      ],
      parts: 'Booster/Megabooster + Chobham/Z.O. Armor + Cartridge. En W-Gauge: Shishioh Blade o Chakram Shooter.',
      verdict: 'Rey del contraataque y de los jefes en Ruta Kyosuke. NO inviertas en Movilidad.'
    },
    'og1:weissritter': {
      priority: 'ALTA — Movilidad + EN + Oxtongue Launcher',
      upgrades: [
        { stat: 'Movilidad (7–9 barras)', why: 'Su armadura (1050) es frágil; sobrevive al 100% esquivando junto a la altísima EVD de Excellen.' },
        { stat: 'EN (4–6 barras)', why: 'Oxtongue Launcher E y Rampage Ghost (50 EN) exigen buena reserva energética.' },
        { stat: 'Armas (Oxtongue Launcher B / E)', why: 'Ideal para Support Attack a distancia aprovechando Support de Excellen.' }
      ],
      parts: 'Thruster / Bio Sensor + Solar Panel o Radar Module.',
      verdict: 'Mejor francotirador de apoyo del juego y pareja obligatoria de Alteisen. Ignora HP y Armadura.'
    },
    'og1:cybuster': {
      priority: 'MÁXIMA — EN + Movilidad + Cyflash (MAP)',
      upgrades: [
        { stat: 'EN (6–8 barras)', why: 'Cyflash (40 EN) y Akashic Buster (45 EN) son sus herramientas principales.' },
        { stat: 'Movilidad (6–8 barras)', why: 'Base 120 + Move 8 + S en Aire lo vuelven casi intocable.' },
        { stat: 'Armas (Cyflash y Akashic Buster)', why: 'Cyflash no daña aliados: debilita oleadas enteras para que otros pilotos rematen.' }
      ],
      parts: "Solar Panel + Large Generator + Thruster / Hero's Mark.",
      verdict: 'Top 3 mejores unidades de todo OG1 GBA. Clave para Battle Masteries de límite de turnos.'
    },
    'og1:valsione': {
      priority: 'MEDIA-ALTA — Movilidad + EN + Psy-Blaster',
      upgrades: [
        { stat: 'Movilidad (6–7 barras)', why: 'Sobrevive esquivando gracias a su 118 base y la EVD de Lune.' },
        { stat: 'EN (5 barras)', why: 'Psy-Blaster (45 EN) y Cross Smasher (40 EN) requieren reserva constante.' },
        { stat: 'Armas (Psy-Blaster / Cross Smasher)', why: 'Segundo ataque MAP seguro ideal para limpiar mapas en el arco L5.' }
      ],
      parts: 'Solar Panel + Bio Sensor / Thruster.',
      verdict: 'Excelente acompañante de Cybuster para limpiar mapas grandes.'
    },
    'og1:grungust': {
      priority: 'ALTA — HP + Armadura + EN + Keito Raikoken',
      upgrades: [
        { stat: 'HP y Armadura (5–7 barras)', why: 'Muro de 7000+ HP diseñado para tanquear jefes.' },
        { stat: 'EN (5–6 barras)', why: 'Keito Raikoken (55 EN) y Final Beam (35 EN) consumen mucha energía.' },
        { stat: 'Armas (Keito Raikoken)', why: 'Con Valor/Love de Irm es uno de los mayores golpes individuales del juego.' }
      ],
      parts: 'Megabooster (compensa Move 5) + Z.O. Armor / Solar Panel.',
      verdict: 'Super Robot clásico y ultra confiable. Ignora su Movilidad.'
    },
    'og1:grungust-type2': {
      priority: 'MEDIA — HP + Armadura + EN',
      upgrades: [
        { stat: 'Armadura y HP (4–6 barras)', why: 'Compensa su baja movilidad (80) como tanque secundario.' },
        { stat: 'EN (4–5 barras)', why: 'Necesario para usar Keito Shungokuken (50 EN) de forma consistente.' }
      ],
      parts: 'Booster / Megabooster + Hybrid Armor o Generator.',
      verdict: 'Sólido Super Robot para Kusuha o Bullet.'
    },
    'og1:grungust-type0': {
      priority: 'MEDIA-ALTA — EN + Zero-Shiki Zankantou',
      upgrades: [
        { stat: 'EN (4–5 barras)', why: 'Zero-Shiki Zankantou cuesta 55 EN.' },
        { stat: 'Armas (Zero-Shiki Zankantou)', why: 'ATK 5100 con crítico +35 que destroza barreras.' },
        { stat: 'Armadura (3–4 barras)', why: 'Ya viene con 2100 base; con 3-4 barras es casi indestructible.' }
      ],
      parts: 'Megabooster + Solar Panel.',
      verdict: 'Potencia bruta pura con la mejor espada fija de OG1.'
    },
    'og1:schutzwald': {
      priority: 'MEDIA — Armadura + W-Gauge Pesado',
      upgrades: [
        { stat: 'Armadura (3–4 barras)', why: 'Soporta disparos de retorno mientras cubre al equipo.' },
        { stat: 'EN (3–4 barras)', why: 'Twin Beam Cannon cuesta 20 EN.' },
        { stat: 'W-Gauge (Armas transferibles)', why: 'Con W-Space 160 conviene mejorar armas intercambiables que luego heredarán otros PTs.' }
      ],
      parts: 'Radar Module + Booster.',
      verdict: 'Gran plataforma temprana para Rai o pilotos de tiro.'
    },
    'og1:wildschwein': {
      priority: 'MEDIA — Movilidad + Circle Zanber',
      upgrades: [
        { stat: 'Movilidad (5 barras)', why: 'Muy ágil (110 base) para pilotos de evasión cuando Ingram se marche.' },
        { stat: 'Armas (Circle Zanber)', why: 'Bajo coste (10 EN), post-movimiento y +40 Hit.' }
      ],
      parts: 'Thruster / Bio Sensor + arma W-Gauge ligera.',
      verdict: 'Muy buen PT intermedio que sigue siendo útil todo el juego.'
    },
    'og1:gespenst-mk2-m': {
      priority: 'BAJA-MEDIA — Solo 1 unidad para Latooni + Armas W-Gauge',
      upgrades: [
        { stat: 'Movilidad (4–5 barras en 1 unidad)', why: 'Barato de mejorar; en manos de Latooni se vuelve una máquina de apoyo intocable.' },
        { stat: 'Armas W-Gauge', why: 'Inversión segura porque puedes moverlas a mejores mechas después.' }
      ],
      parts: 'Tesla Drive (corrige su D en Aire) + Thruster.',
      verdict: 'Elige solo 1 o 2 unidades para pilotos de soporte y ahorra fondos.'
    },
    'og1:gespenst-mk2-tt': {
      priority: 'BAJA — Solo mejoras menores al inicio',
      upgrades: [
        { stat: 'EN o Movilidad (2–3 barras máximo)', why: 'Unidad puente hasta que Aya/Ryusei pasen a los Serie R.' },
        { stat: 'T-Link Ripper (opcional)', why: 'Buen rango 3-5 y post-movimiento para pilotos telequinéticos.' }
      ],
      parts: 'Cartridge + Booster.',
      verdict: 'Útil en los primeros 15 capítulos; reserva fondos para mechas finales.'
    },
    'og1:huckebein-008l': {
      priority: 'ALTA (SECRETO EP. 37) — EN + Movilidad + Black Hole Cannon',
      upgrades: [
        { stat: 'EN (6–8 barras)', why: 'Black Hole Cannon cuesta 60 EN por disparo.' },
        { stat: 'Movilidad (5–7 barras)', why: 'Con 120 base y S en Espacio es casi invulnerable en White Star.' },
        { stat: 'Armas (Black Hole Cannon)', why: 'Rango 2-8, ATK 4900 y perforación de barreras.' }
      ],
      parts: 'Solar Panel + Large Generator + Radar Module.',
      verdict: 'La recompensa secreta más poderosa de OG1.'
    },
    'og1:hagane': {
      priority: 'ALTA — HP + Armadura + Tronium Buster Cannon',
      upgrades: [
        { stat: 'Tronium Buster Cannon (4–6 barras)', why: "CLAVE PARA SECRETOS: Daitetsu necesita Nv. 35 (Ryusei) o Nv. 38 (Kyosuke) para Hero's Mark / Steel Soul." },
        { stat: 'EN (4–5 barras)', why: 'Tronium Buster Cannon consume 65 EN.' },
        { stat: 'HP y Armadura (3–5 barras)', why: 'Si cae la nave pierdes la misión; asegura su supervivencia en L5.' }
      ],
      parts: 'Booster/Megabooster + Large Generator + Chobham Armor.',
      verdict: "Fortaleza artillera vital para desbloquear Hero's Mark y Steel Soul."
    },
    'og1:hiryu-custom': {
      priority: 'ALTA — EN + Gravity Impact Cannon + Armadura',
      upgrades: [
        { stat: 'Gravity Impact Cannon (4–6 barras)', why: "CLAVE PARA SECRETOS: Lefina debe llegar a Nv. 35 (Kyosuke) o Nv. 38 (Ryusei) para Hero's Mark / Steel Soul." },
        { stat: 'EN (4–5 barras)', why: 'Gravity Impact Cannon consume 55 EN.' },
        { stat: 'HP / Armadura (3–5 barras)', why: 'Tiene menos blindaje que el Hagane; 4 barras evitan sustos en espacio.' }
      ],
      parts: 'Megabooster + Solar Panel + Hybrid Armor.',
      verdict: 'Nave ágil con S en Espacio; mejora su cañón principal para levelear a Lefina.'
    }
  });

  Object.assign(root.SRW_WOD.PILOT_RECOMMENDATIONS, {
    'og1:ryusei': {
      role: 'Vanguardia Melee / Piloto Principal SRX',
      skills: [
        { skill: 'In-Fight', why: 'Potencia T-Link Knuckle, Tenjou Tenge y los ataques Melee del SRX, además de sumar +Movimiento.' },
        { skill: 'Attacker', why: 'Multiplica el daño de los ataques definitivos al superar 130 de Moral.' },
        { skill: 'SP Regenerate', why: 'Recuperar 10 SP/turno sostiene Valor/Alert/Strike en mapas largos.' }
      ],
      stats: 'Prioriza habilidades PP antes que stats; luego Melee (MEL).',
      secretTip: 'SECRETO GBA: 50+ kills antes del fin de Ep. 26 (Ruta Ryusei → Shishioh Blade) o 55+ kills antes de Ep. 31 (Ruta Kyosuke → Graviton Cannon).'
    },
    'og1:rai': {
      role: 'Francotirador de Precisión / Co-Piloto SRX',
      skills: [
        { skill: 'Gunfight', why: 'Amplía el rango y daño del Hi-Zol Launcher.' },
        { skill: 'Hit & Away', why: 'Dispara el Hi-Zol Launcher sin moverte y luego recolócate con el grupo.' },
        { skill: 'SP Up / Mental', why: 'Sus comandos (Focus 10, Accel 5) son baratísimos y alimentan al SRX.' }
      ],
      stats: 'Invierte PP sobrantes en Ranged (RNG).',
      secretTip: 'SECRETO GBA: Puede dar el golpe final a Leona en el Ep. 24 para capturar el Guarlion.'
    },
    'og1:aya': {
      role: 'Soporte Táctico / Co-Piloto SRX',
      skills: [
        { skill: 'SP Regenerate', why: 'Mantiene activos Trust, Faith, Attune y Gain durante toda la batalla.' },
        { skill: 'Mental', why: 'Reduce el coste SP de Faith y Attune al 80%.' },
        { skill: 'SP Up', why: 'Aumenta su reserva total de SP para el SRX.' }
      ],
      stats: 'Todo su PP debe ir a economía de SP.',
      secretTip: "Ideal para apoyar con Attune/Trust a Daitetsu y Lefina mientras los leveleas para Hero's Mark / Steel Soul."
    },
    'og1:kyosuke': {
      role: 'Destructor de Jefes / Rey del Contraataque',
      skills: [
        { skill: 'In-Fight (Prioridad #1)', why: 'Potencia Revolving Stake, Trump Card y Rampage Ghost, y mejora el movimiento del Alteisen.' },
        { skill: 'Attacker', why: 'Sumado a Valor + Fury logra los mayores daños de un solo golpe.' },
        { skill: 'Revenge / Counter', why: '+20% en contraataques en sinergia brutal con su Counter innato.' }
      ],
      stats: 'Después de In-Fight y Attacker, sube Melee (MEL) y Defense (DEF).',
      secretTip: 'SECRETO GBA: 70+ kills antes del fin de Ep. 26 (Ruta Kyosuke → Shishioh Blade) o 55+ kills antes de Ep. 31 (Ruta Ryusei → Graviton Cannon).'
    },
    'og1:excellen': {
      role: 'Francotiradora de Apoyo / Evasión Extrema',
      skills: [
        { skill: 'Gunfight', why: 'Potencia y alarga el alcance del Oxtongue Launcher.' },
        { skill: 'Hit & Away', why: 'Dispara Oxtongue y colócate adyacente a Alteisen para Rampage Ghost.' },
        { skill: 'Support / Attacker', why: 'Asiste hasta 4 veces por turno con daño altísimo.' }
      ],
      stats: 'Evade (EVD) y Ranged (RNG).',
      secretTip: 'Usa Daunt (30 SP) contra jefes con barreras de Moral alta para neutralizar sus defensas.'
    },
    'og1:masaki': {
      role: 'Limpiador MAP / Vanguardia Rápida',
      skills: [
        { skill: 'Attacker', why: 'Eleva enormemente el daño de Cyflash (MAP) y Akashic Buster.' },
        { skill: 'In-Fight', why: 'Potencia Discutter y Akashic Buster y suma movimiento.' },
        { skill: 'Expert / SP Regenerate', why: 'Expert reduce 30% el consumo EN de Cyflash.' }
      ],
      stats: 'Melee (MEL) o Evade (EVD).',
      secretTip: 'Luck (40 SP) + Cyflash sobre grupos debilitados es la mejor fuente de dinero ($) de OG1.'
    },
    'og1:lune': {
      role: 'Limpiadora MAP Secundaria',
      skills: [
        { skill: 'Gunfight', why: 'Potencia Psy-Blaster y Cross Smasher.' },
        { skill: 'Attacker', why: 'Maximiza el daño de área de Psy-Blaster.' },
        { skill: 'Expert / SP Regenerate', why: 'Alivia el consumo EN de Valsione.' }
      ],
      stats: 'Ranged (RNG) y Evade (EVD).',
      secretTip: 'Con Focus/Alert baratos puede atraer oleadas y debilitarlas con Psy-Blaster.'
    },
    'og1:irm': {
      role: 'Tanque Super Robot / Rematador de Jefes',
      skills: [
        { skill: 'In-Fight', why: 'Mejora el movimiento del Grungust y dispara Keito Raikoken.' },
        { skill: 'SP Regenerate / Mental', why: 'Permite lanzar Love (65 SP) más de una vez por mapa.' },
        { skill: 'Prevail', why: 'Lo vuelve casi inmortal a bajo HP.' }
      ],
      stats: 'Melee (MEL) y Defense (DEF).',
      secretTip: 'Su Spirit Command Love lo convierte en uno de los mejores rematadores en White Star.'
    },
    'og1:sanger': {
      role: 'Espadachín Definitivo (Parcial en OG1)',
      skills: [
        { skill: 'In-Fight', why: 'Complementa su Melee 180 y Zero-Shiki Zankantou.' },
        { skill: 'Attacker', why: 'Convierte su Zankantou en un destructor absoluto.' }
      ],
      stats: 'Invierte moderadamente en OG1 ya que se ausenta buena parte de la campaña.',
      secretTip: 'Aprovecha Guard + Valor en los mapas donde participa.'
    },
    'og1:latooni': {
      role: 'Reina del Support Attack / Evasión Máxima',
      skills: [
        { skill: 'Gunfight / Hit & Away', why: 'Brilla en PTs rápidos con armas a distancia.' },
        { skill: 'SP Regenerate', why: 'Potencia su Cheer (25 SP) para levelear pilotos de secretos.' },
        { skill: 'Attacker', why: 'Hace letales sus Support Attacks.' }
      ],
      stats: 'Genius ya le da evasión suprema; enfócate en habilidades.',
      secretTip: 'Su Cheer (25 SP) es vital para subir de nivel a Daitetsu, Lefina, Viletta e Ingram.'
    },
    'og1:kusuha': {
      role: 'Soporte Curativo / Super Robot',
      skills: [
        { skill: 'SP Regenerate', why: 'Excelente para lanzar Trust/Faith constantemente.' },
        { skill: 'In-Fight', why: 'Mejora movimiento y Keito Shungokuken.' }
      ],
      stats: 'Defense (DEF) o Melee (MEL).',
      secretTip: 'Muchos veteranos pasan a Bullet al Grungust Type-2 y usan a Kusuha como soporte curativo.'
    },
    'og1:ingram': {
      role: 'Comandante Temporal (Hasta Ep. 29)',
      skills: [
        { skill: 'No gastar PP excesivo', why: 'Abandona permanentemente el equipo tras el Ep. 29.' }
      ],
      stats: 'No inviertas PP; solo dale EXP y 20 derribos.',
      secretTip: 'SECRETO CRÍTICO (RUTA RYUSEI): Nv. 32+ y 20+ kills antes de acabar Ep. 29 → Huckebein 008L.'
    },
    'og1:viletta': {
      role: 'Élite R-GUN Powered / Huckebein 008L',
      skills: [
        { skill: 'Gunfight', why: 'Potencia Hi-Twin Launcher, HTB Cannon y Black Hole Cannon.' },
        { skill: 'Hit & Away', why: 'Dispara cañones pesados y acompasa al SRX.' },
        { skill: 'SP Regenerate / Attacker', why: 'Multiplica el combo HTB Cannon con Valor.' }
      ],
      stats: 'Ranged (RNG) y Evade (EVD).',
      secretTip: 'SECRETO CRÍTICO (RUTA KYOSUKE): Nv. 23+ al fin Ep. 19 → Huckebein 008L; debajo de Nv. 23 → Grungust secreto.'
    },
    'og1:daitetsu': {
      role: 'Capitán del Hagane / Aura de Mando',
      skills: [
        { skill: 'Gunfight', why: 'Potencia el Tronium Buster Cannon para rematar jefes.' },
        { skill: 'Hit & Away', why: 'Fundamental en nave nodriza: dispara y avanza con la flota.' },
        { skill: 'SP Regenerate', why: 'Mantiene activos Strike, Guard y Valor.' }
      ],
      stats: 'Ranged (RNG) y Defense (DEF).',
      secretTip: "SECRETO CRÍTICO: Nv. 35+ (Ep. 34, Ruta Ryusei) para Hero's Mark o Nv. 38+ (Ep. 37, Ruta Kyosuke) para Steel Soul."
    },
    'og1:lefina': {
      role: 'Capitana del Hiryu Custom / Cheer & Bless',
      skills: [
        { skill: 'SP Regenerate + Mental', why: 'Fábrica de Cheer (EXP x2) y Bless ($ x2) que financia todo tu ejército.' },
        { skill: 'Hit & Away', why: 'Dispara el Gravity Impact Cannon sin perder posición.' }
      ],
      stats: 'Todo a economía de SP y Hit & Away.',
      secretTip: "SECRETO CRÍTICO: Nv. 35+ (Ep. 34, Ruta Kyosuke) para Hero's Mark o Nv. 38+ (Ep. 37, Ruta Ryusei) para Steel Soul."
    },
    'og1:elzam': {
      role: 'Élite Real Robot / Francotirador Espacial',
      skills: [
        { skill: 'Attacker', why: 'Dispara el daño de G-Impact Cannon y Sonic Breaker junto a Soul.' },
        { skill: 'SP Regenerate', why: 'Permite lanzar Soul (55 SP) varias veces en mapas largos de White Star.' }
      ],
      stats: 'Ranged (RNG) y Evade (EVD). Ya trae Genius y Hit & Away de serie.',
      secretTip: 'En Huckebein Mk-II Trombe o Guarlion Trombe limpia oleadas enteras en el turno enemigo.'
    },
    'og1:leona': {
      role: 'Soporte Ofensivo / Evasión Espacial',
      skills: [
        { skill: 'Hit & Away', why: 'Reposiciona el Guarlion Custom tras usar armas de largo alcance.' },
        { skill: 'Gunfight / Support Attack', why: 'Maximiza el daño en cadena junto a Elzam o Tasuku.' }
      ],
      stats: 'Ranged (RNG) y Evade (EVD).',
      secretTip: 'Aprovecha su rango S en Espacio durante toda la Campaña L5.'
    },
    'og1:bullet': {
      role: 'Piloto Híbrido (Huckebein Mk-II / Grungust Type-2)',
      skills: [
        { skill: 'In-Fight', why: 'Si lo pasas al Grungust Type-2, potencia su movimiento y Melee.' },
        { skill: 'Attacker', why: 'Aumenta su pegada en la recta final.' }
      ],
      stats: 'Melee (MEL) si usa Grungust Type-2; Ranged (RNG) si permanece en Huckebein Mk-II.',
      secretTip: 'Es la opción favorita de los veteranos para pilotar el Grungust Type-2 en OG1 GBA.'
    },
    'og1:kai': {
      role: 'Comandante de Asalto / Gespenst Mk-II S',
      skills: [
        { skill: 'In-Fight', why: 'Lleva al límite la Ultimate Gespenst Kick del Mk-II S.' },
        { skill: 'Attacker', why: 'Multiplica el daño crítico en combate cuerpo a cuerpo.' }
      ],
      stats: 'Melee (MEL) y Defense (DEF).',
      secretTip: 'Destruye el R-GUN en el Ep. 30 (Ruta Ryusei) para darle el Gespenst Mk-II S.'
    },
    'og1:gilliam': {
      role: 'Evasor Supremo / Apoyo de Precisión',
      skills: [
        { skill: 'Attacker', why: 'Complementa su Soul y Genius para castigar jefes.' },
        { skill: 'Gunfight', why: 'Extiende el rango del Neutron Beam y armas W-Gauge.' }
      ],
      stats: 'Ranged (RNG). Su Genius ya resuelve precisión y evasión.',
      secretTip: 'Ideal para atraer jefes con Focus y contraatacar sin recibir daño.'
    }
  });

  // ---------------------------------------------------------------------------
  // 4. ARCHIVO HISTÓRICO, DESARROLLO Y LEGADO EN LA SAGA (36 MECHAS OG1 GBA)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.UNIT_HISTORY = root.SRW_WOD.UNIT_HISTORY || {};
  Object.assign(root.SRW_WOD.UNIT_HISTORY, {
    'og1:r-1': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      development: 'Desarrollado en la Base Izu por Mao Industries bajo la supervisión del Dr. Robert H. Ohmiya y el Mayor Ingram Prisken. Integra tecnología EOT (T-Link System) en un chasis ligero capaz de transformarse en el caza R-Wing para interceptación atmosférica y espacial.',
      campaignRole: 'Unidad insignia de la Ruta Ryusei. Evoluciona junto a la confianza de Ryusei desde las escaramuzas contra DC hasta convertirse en el núcleo frontal y la cabeza del SRX durante la Campaña L5.',
      sagaLegacy: 'El R-1 es uno de los rostros históricos de la sub-saga Original Generation: su mezcla de estética Real Robot con artes marciales telequinéticas (T-Link Knuckle y Tenjou Tenge Nendou Bakusai Ken) encarna el sueño otaku de Ryusei.'
    },
    'og1:r-2-powered': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      development: 'Concebido como plataforma de artillería pesada y planta energética móvil del Proyecto SRX. Al acoplar sus Plus Parts pasa a R-2 Powered, albergando el Reactor Tronium que alimenta tanto su Hi-Zol Launcher como la barrera AB Field.',
      campaignRole: 'Pilar de fuego de largo alcance de Raidiese F. Branstein. Forma el torso y los hombros del SRX, siendo vital para abrir brechas contra fortalezas de DC y acorazados Aerogater.',
      sagaLegacy: 'Representa la fusión entre la precisión militar de los Real Robots y la potencia desmesurada de los Super Robots, consolidando a Rai como uno de los francotiradores tácticos más respetados de SRW.'
    },
    'og1:r-3-powered': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      development: 'Diseñado como unidad de soporte electrónico y amplificación psíquica mediante el sistema Telekinesis Plus. Sus enormes contenedores Plus Parts alojan los Strike Shields controlados a distancia y los propulsores principales del SRX.',
      campaignRole: 'Pilotado por la Capitana Aya Kobayashi, aporta apoyo táctico, precisión extrema y control de campo antes de acoplarse como las piernas y el cinturón propulsor del SRX.',
      sagaLegacy: 'Junto a R-1 y R-2 completa el trío fundacional del Proyecto SRX, inspirando el diseño de unidades de soporte telequinético en entregas posteriores de la franquicia.'
    },
    'og1:srx': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      development: 'Resultado de la combinación Variable Formation de R-1, R-2 Powered y R-3 Powered, estabilizada únicamente gracias a la sincronía telequinética de sus tres pilotos y al Reactor Tronium. Su armadura de aleación Z.O. (Zol Orichalconium) resiste impactos que destruirían cualquier PT convencional.',
      campaignRole: 'El as bajo la manga de la humanidad en la Campaña L5. Al reunir tres barras de Spirit Commands en una sola máquina y combinarse con el R-GUN Powered para disparar el HTB Cannon, define el clímax de White Star.',
      sagaLegacy: 'Considerado uno de los Super Robots originales más icónicos jamás creados por Banpresto; su combinación y el grito de "Variable Formation!" son patrimonio vivo de Super Robot Wars.'
    },
    'og1:r-gun-powered': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Cuarta máquina del Proyecto SRX (código ARGAN), creada para transformarse en el descomunal cañón Hyper Tronium Buster (Metal Genocider Mode) y canalizar la energía del SRX a escala estratégica.',
      campaignRole: 'Inicialmente pilotado por Ingram hasta su traición en el Ep. 30. Si el jugador logra destruirlo antes de que escape, Viletta Vadim lo recupera y desbloquea el potencial completo del HTB Cannon.',
      sagaLegacy: 'Su diseño elegante y su doble identidad (mecha ágil + arma definitiva combinada) lo convirtieron en un símbolo de los secretos bien recompensados en OG1 GBA.'
    },
    'og1:alteisen': {
      debut: 'SRW Compact 2 (WonderSwan, 2000)',
      development: 'Proyecto personal de la Dra. Marion Radom en la Base Langley bajo el Proyecto ATX. Construido modificando radicalmente el prototipo Gespenst Mk-III sin tecnología alienígena EOT: blindaje sobrecargado, Revolving Stake en el brazo derecho y Claymores en los hombros.',
      campaignRole: 'Emblema absoluto de la Ruta Kyosuke. Pese a que sus ingenieros lo consideraban inmanejable por su centro de gravedad extremo, en manos de Kyosuke Nanbu se transforma en la punta de lanza más temida contra DC y los Aerogaters.',
      sagaLegacy: 'Uno de los mechas más queridos de toda la historia de SRW. Su filosofía de "si el blindaje enemigo es grueso, solo hay que perforarlo de frente" y su dúo con el Weissritter (Rampage Ghost) son legendarios.'
    },
    'og1:weissritter': {
      debut: 'SRW Compact 2 (WonderSwan, 2000)',
      development: 'Evolución aerotransportada del Gespenst Mk-II desarrollada por Marion Radom como contraparte ágil del Alteisen. Equipa un Tesla Drive para vuelo sostenido y el versátil Oxtongue Launcher capaz de disparar munición sólida o haces de energía.',
      campaignRole: 'Pilotado por Excellen Browning, cubre los puntos ciegos del Alteisen a larga distancia y ejecuta junto a Kyosuke el ataque combinado Rampage Ghost.',
      sagaLegacy: 'Su estética de "Caballero Blanco" alado y su química táctica con el Alteisen establecieron el arquetipo de pareja ofensiva más famoso de Original Generation.'
    },
    'og1:cybuster': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      development: 'Forjado por los alquimistas del reino subterráneo de La Gias mediante magia elemental, energía Prana y el espíritu protector del viento Cyfis. Puede transformarse en el modo ave Cybird y desplegar Familiares guiados.',
      campaignRole: 'Llega a la superficie con Masaki Andoh persiguiendo a Shu Shirakawa y termina convirtiéndose en un aliado indispensable tanto en Isla Aidoneus como en el espacio de L5.',
      sagaLegacy: 'El primer mecha 100% original protagonista de la historia de Super Robot Wars (1991). Su tema "Neppu! Shippu! Cybuster" y el ataque MAP Cyflash (que nunca daña aliados) son historia pura del género SRPG.'
    },
    'og1:valsione': {
      debut: 'Super Robot Wars 3 (SNES, 1993)',
      development: 'Segunda unidad de la serie Valsion construida personalmente por el Dr. Bian Zoldark para su hija Lune. Su silueta femenina y rostro expresivo fueron diseñados para que Lune no sintiera miedo al subir a un arma de guerra.',
      campaignRole: 'Tras la caída de Bian en Isla Aidoneus, Lune lleva el Valsione al frente aliado, aportando movilidad sobresaliente y el segundo ataque MAP seguro del ejército (Psy-Blaster).',
      sagaLegacy: 'Un diseño valiente e inconfundible desde la era de SNES; en la continuidad OG, su relación con Bian y Masaki le da un peso emocional único.'
    },
    'og1:grungust': {
      debut: 'Super Robot Wars 4 (SNES, 1995)',
      development: 'Primera máquina del Proyecto Grungust creada por el Dr. Jonathan Kazahara en Mao Industries. Super Robot triple-transformable capaz de alternar entre forma humanoide, caza pesado Wing Gust y tanque Gust Lander.',
      campaignRole: 'En Ruta Ryusei llega como el gran muro defensivo de Irmgard Kazahara; en Ruta Kyosuke puede desbloquearse como recompensa secreta alternativa al Huckebein 008L.',
      sagaLegacy: 'El arquetipo clásico del Super Robot original de Banpresto en los años 90, famoso por su espada de energía Keito Raikoken y su estética retro-heroica.'
    },
    'og1:grungust-type2': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Segunda generación de la familia Grungust, diseñada para integrar sensores telequinéticos y simplificar la transformación a un único modo aéreo (G-Hawk) con mayor velocidad de respuesta.',
      campaignRole: 'Participa en la defensa de la Federación pilotado por Kusuha Mizuha o Brooklyn Luckfield, sirviendo como puente entre los Super Robots clásicos y la tecnología T-Link.',
      sagaLegacy: 'Clave en la continuidad de SRW Alpha y OG; su historia con Kusuha y Bullet prepara el terreno para la aparición del Ryukooh/Koryuoh en OG2.'
    },
    'og1:grungust-type0': {
      debut: 'SRW Alpha Gaiden (PS1, 2001)',
      development: 'Prototipo cero de la serie Grungust. Eliminó deliberadamente los mecanismos de transformación para concentrar toda su resistencia estructural en el combate cuerpo a cuerpo y empuñar la colosal espada Zero-Shiki Zankantou.',
      campaignRole: 'Empuñado por el Mayor Sanger Zonvolt en momentos decisivos de OG1, demostrando la letalidad del estilo marcial Jigen-ryu aplicado a un coloso de 50 metros.',
      sagaLegacy: 'Precursor espiritual y mecánico del legendario Dygenguar de OG2; consolidó a Sanger y a la Zankantou como íconos inmortales de la saga.'
    },
    'og1:schutzwald': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Personal Trooper de apoyo de fuego pesado (PTX-004) diseñado por Mao Industries. Priorizó la capacidad de carga de armamento modular (W-Space 160) y la estabilidad de tiro sobre la agilidad.',
      campaignRole: 'Acompaña las primeras fases del equipo SRX y los frentes federales como plataforma de artillería ideal para equipar armas intercambiables de alto calibre.',
      sagaLegacy: 'Uno de los diseños nacidos específicamente para enriquecer el realismo militar de la línea temporal Original Generation.'
    },
    'og1:wildschwein': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Prototipo experimental derivado directamente de los planos del Huckebein tras el incidente del Motor de Agujero Negro. Utiliza un reactor de plasma convencional manteniendo alta maniobrabilidad y el Circle Zanber.',
      campaignRole: 'Unidad inicial del Mayor Ingram Prisken en la Ruta Ryusei; tras su partida se convierte en un excelente Real Robot para pilotos evasivos.',
      sagaLegacy: 'Conecta el diseño clásico del Gespenst con la estética estilizada de la familia Huckebein.'
    },
    'og1:gespenst-mk2-m': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Modelo de producción en masa (RPT-007) basado en el Gespenst Mk-II. Sacrifica parte del coste de los prototipos para ofrecer mantenimiento sencillo, gran capacidad W-Space (140) y adaptabilidad total.',
      campaignRole: 'Espina dorsal del ejército federal y del Octopus Squad. En OG1 GBA sorprende por lo lejos que llega si se combina con pilotos de alta evasión o apoyo como Latooni, Katina o Russell.',
      sagaLegacy: 'Demuestra el amor de Original Generation por los "grunts" (mechas de producción en masa) con identidad propia y utilidad real hasta el final del juego.'
    },
    'og1:gespenst-mk2-tt': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Variante de pruebas (Type-TT) equipada con el T-Link Ripper, un arma teledirigida por telequinesis que permitió calibrar la interfaz psíquica antes de finalizar el R-1 y el R-3.',
      campaignRole: 'Unidad de transición de Aya Kobayashi y el equipo SRX durante los compases iniciales de la Guerra DC.',
      sagaLegacy: 'Pieza clave del trasfondo técnico del Proyecto SRX, mostrando la evolución gradual de la ingeniería humana frente a la tecnología EOT.'
    },
    'og1:huckebein-008l': {
      debut: 'Super Robot Wars 4 (SNES, 1995)',
      development: 'Segunda unidad gemela del infame "Vanishing Trooper" (008R), estabilizada en secreto con un Motor de Agujero Negro capaz de alimentar el devastador Black Hole Cannon.',
      campaignRole: 'El secreto más codiciado de OG1 GBA: exige cumplir hitos exigentes con Ingram (Ruta Ryusei) o Viletta (Ruta Kyosuke) para recibirlo justo antes del asalto final a White Star.',
      sagaLegacy: 'Junto al Grungust, fue la cara Real Robot original de SRW 4 y uno de los diseños más influyentes de Hajime Katoki para Banpresto.'
    },
    'og1:hagane': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Segundo acorazado espacial de la clase Space Noah construido por la Federación Terrestre utilizando tecnología EOT en su cañón de proa Tronium Buster Cannon.',
      campaignRole: 'Hogar flotante del equipo SRX y cuartel general móvil bajo el mando del Capitán Daitetsu Minase. Su presencia en combate inspira a toda la flota en Isla Aidoneus y White Star.',
      sagaLegacy: 'El acorazado insignia más emblemático de Original Generation, cuya silueta pesada y noble refleja el liderazgo inquebrantable de Daitetsu.'
    },
    'og1:hiryu-custom': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Crucero espacial reconstruido tras graves daños previos, dotado de propulsión mejorada, rango S en el espacio y el Gravity Impact Cannon.',
      campaignRole: 'Nave nodriza de la Ruta Kyosuke comandada por la joven Capitana Lefina Enfield. Esencial en el cruce del Pacífico y el asalto orbital sobre L5.',
      sagaLegacy: 'Junto al Hagane forma la icónica dupla de naves nodriza que vertebra toda la saga OG.'
    },
    'og1:huckebein-mk2': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Sucesor oficial del Huckebein que reemplaza el volátil Motor de Agujero Negro por un Motor Tronium compacto, incorporando la barrera gravitatoria G-Wall y el G-Impact Cannon.',
      campaignRole: 'Llega como refuerzo estelar de Mao Industries para equilibrar la balanza tecnológica frente a las máquinas avanzadas de DC y los Aerogaters.',
      sagaLegacy: 'Uno de los Real Robots más elegantes de la historia de SRW, protagonizando la línea principal de SRW Alpha antes de brillar en OG.'
    },
    'og1:huckebein-mk2-trombe': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Segunda unidad Huckebein Mk-II personalizada por Elzam V. Branstein con esquema negro, rojo y oro, sensores recalibrados y mayor potencia de empuje espacial.',
      campaignRole: 'Se une automáticamente con Elzam durante la Campaña L5, aportando una capacidad de evasión y contraataque sobresaliente en White Star.',
      sagaLegacy: 'Célebre entre todos los fans por su tema musical "Trombe!", que por tradición de la saga sobrescribe incluso la música de los jefes finales.'
    },
    'og1:huckebein-mk2-m': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Versión de producción en serie del Huckebein Mk-II: prescinde del G-Impact Cannon y del G-Wall para abaratar costes, pero mantiene alta movilidad y excelente capacidad W-Gauge.',
      campaignRole: 'Refuerza las filas aliadas en la segunda mitad de OG1, permitiendo que pilotos como Ryoto, Rio o Latooni rindan al máximo nivel.',
      sagaLegacy: 'Ejemplifica la progresión tecnológica realista de la Federación Terrestre a lo largo de la guerra.'
    },
    'og1:wildraubtier': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Personal Trooper ligero de alta velocidad (PTX-014-03C) diseñado para transformarse en modo caza Flyer, maximizando alcance operativo y agilidad aérea.',
      campaignRole: 'Gracias a su tamaño S y gran movilidad, brilla en mapas de interceptación rápida y como montura ideal para pilotos evasivos.',
      sagaLegacy: 'Su diseño estilizado inspiró el desarrollo posterior de los prototipos de alta velocidad de la serie Wild (Wildfalken/Wildwurger) en OG2.'
    },
    'og1:gespenst-mk2-s': {
      debut: 'SRW F / OG1 (GBA, 2002)',
      development: 'Unidad especial Tipo-S del Gespenst Mk-II (PTX-007-02) reforzada para asalto cercano, armada con Mega Blaster Cannon pectoral y la legendaria Ultimate Gespenst Kick.',
      campaignRole: 'Unidad secreta exclusiva de la Ruta Ryusei en OG1 GBA (obtenida al destruir el R-GUN en el Ep. 30). En manos del Mayor Kai Kitamura es un espectáculo de daño cuerpo a cuerpo.',
      sagaLegacy: 'Homenaje directo a la herencia de combate cercano de la línea Gespenst y uno de los favoritos de los veteranos de OG1.'
    },
    'og1:gespenst-mk2-r': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Prototipo de alta movilidad (PTX-007-01) optimizado para operaciones de reconocimiento táctico y combate de precisión con el Neutron Beam.',
      campaignRole: 'Montura estándar de Gilliam Yeager en gran parte de OG1 GBA, capaz de esquivar oleadas enteras gracias a la sinergia con su habilidad Genius.',
      sagaLegacy: 'Símbolo del papel silencioso pero crucial de Gilliam dentro de la trama multiversal de Super Robot Wars.'
    },
    'og1:gespenst-type-r': {
      debut: 'Hero Senki: Project Olympus (SNES, 1992)',
      development: 'El primer Personal Trooper operativo de la historia (PTX-001), diseñado en torno a la velocidad y la precisión a distancia con su clásico Neutron Beam.',
      campaignRole: 'En OG1 GBA es un secreto exclusivo de la Ruta Kyosuke si Gilliam alcanza el Nivel 23+ antes de terminar el Ep. 19.',
      sagaLegacy: 'Abuelo fundador de todos los Personal Troopers de la saga; su debut en Hero Senki (1992) lo convierte en una reliquia sagrada para los historiadores de SRW.'
    },
    'og1:gespenst-type-s': {
      debut: 'Super Robot Wars 4 (SNES, 1995)',
      development: 'Unidad hermana del PTX-001 enfocada en blindaje grueso y potencia cuerpo a cuerpo, sirviendo como base conceptual directa del futuro Alteisen.',
      campaignRole: 'Disponible en fases tempranas y en Ruta Kyosuke, ofreciendo gran pegada cercana en los primeros enfrentamientos contra Divine Crusaders.',
      sagaLegacy: 'Puente histórico entre el Gespenst original y la escuela de asalto frontal del ATX Team.'
    },
    'og1:guarlion-custom': {
      debut: 'SRW Alpha / OG1 (GBA, 2002)',
      development: 'Armored Module avanzado de la serie Lion equipado con Tesla Drive de alto empuje, Burst Railgun y capacidad de embestida supersónica Sonic Breaker.',
      campaignRole: 'Montura personal de Leona Garstein; su rango S en el espacio y su agilidad la hacen brillar en la defensa contra los Aerogaters.',
      sagaLegacy: 'Estableció el estilo elegante y veloz de los Armored Modules creados por el Instituto EOTI / DC.'
    },
    'og1:guarlion-trombe': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Variante personalizada del Guarlion con acabados negro y rojo y ajustes de propulsión calibrados específicamente para Elzam V. Branstein.',
      campaignRole: 'Protagoniza intensos duelos contra la flota federal antes de que Elzam se sume definitivamente a la defensa de la Tierra.',
      sagaLegacy: 'Consolidó la marca personal "Trombe" de Elzam antes de su salto al mítico Aussenseiter en OG2.'
    },
    'og1:giganscudo': {
      debut: 'SRW Alpha (PS1, 2000)',
      development: 'Super Robot experimental de defensa pesada dotado de dos escudos-brazo gigantescos y la barrera gravitatoria G-Territory alimentada por tecnología EOT.',
      campaignRole: 'Pilotado por Tasuku Shinguji, actúa como la fortaleza inamovible que protege a las unidades frágiles mediante Support Defend y Guard.',
      sagaLegacy: 'Demuestra la enorme variedad de siluetas de OG, evolucionando en OG2 hacia el aún más colosal Giganscudo Duro.'
    },
    'og1:calion': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Armored Module aerodinámico de alta velocidad (DCAM-005) diseñado como paso intermedio entre el Lion de producción en masa y el Guarlion de élite.',
      campaignRole: 'Desplegado por ases de Divine Crusaders y las Colonias durante los combates aéreos de la primera mitad de OG1.',
      sagaLegacy: 'Clave en el árbol genealógico de la serie Lion, que se expandiría enormemente en OG2 con el Astelion y Altairion.'
    },
    'og1:f-28-messer': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Caza aeroespacial convencional de la Federación Terrestre, diseñado antes de la adopción masiva de Personal Troopers.',
      campaignRole: 'Utilizado en misiones tempranas y de apoyo táctico por pilotos de soporte como Garnet para brindar cobertura y comandos Spirit.',
      sagaLegacy: 'Aporta escala y verosimilitud militar al universo OG, recordando cómo luchaba la humanidad antes de los PTs.'
    },
    'og1:lion-type-f': {
      debut: 'SRW Alpha / OG1 (GBA, 2002)',
      development: 'Primer Armored Module de producción en masa de Divine Crusaders (DCAM-004F), dotado de Tesla Drive para dominar los cielos terrestres frente a los PTs federales sin vuelo nativo.',
      campaignRole: 'Espina dorsal aérea de DC durante toda la primera mitad de OG1; su superioridad aérea obliga al jugador a adaptar tácticas y partes de vuelo.',
      sagaLegacy: 'El "Zaku" icónico del universo Original Generation: reconocible al instante por cualquier veterano de SRW.'
    },
    'og1:r-gun-rivale': {
      debut: 'SRW OG1 (GBA, 2002)',
      development: 'Transformación siniestra del R-GUN realizada por Ingram Prisken utilizando tecnología Balmar avanzada dentro de White Star, incorporando los drones Gun Slave y el cañón dimensional Axion Buster.',
      campaignRole: 'Uno de los combates más emotivos y exigentes del cierre de OG1 GBA, donde el SRX Team debe superar a su antiguo mentor para abrir paso hacia Septuagint.',
      sagaLegacy: 'Jefe canónico exclusivo de Ingram en la línea Original Generation, recordado por su música y la intensidad dramática de su enfrentamiento final.'
    },
    'og1:valsion': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      development: 'Obra cumbre del Dr. Bian Zoldark (DCAM-001): un coloso de 66 metros con tecnología gravitatoria (Mega Graviton Wave y Cross Smasher) creado como prueba de fuego para la humanidad.',
      campaignRole: 'Jefe final del Acto II (Operación SRW en Isla Aidoneus). Derrotarlo cierra la Guerra DC y revela el verdadero propósito noble de Bian ante la amenaza extraterrestre.',
      sagaLegacy: 'Uno de los jefes finales más legendarios de toda la historia de Super Robot Wars desde 1991.'
    },
    'og1:granzon': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      development: 'Máquina singular construida por el genio Shu Shirakawa con tecnología de antimateria, Distortion Field y armas gravitatorias capaces de generar agujeros negros artificiales (Black Hole Cluster).',
      campaignRole: 'Jefe secreto supremo del Episodio 42 (Star of Hope) en OG1 GBA, reservado únicamente a los comandantes que acumulan 32+ Battle Masteries.',
      sagaLegacy: 'Considerado universalmente uno de los mechas más poderosos, misteriosos y temidos de toda la franquicia Super Robot Wars.'
    }
  });

  // ---------------------------------------------------------------------------
  // 5. ARCHIVO BIOGRÁFICO Y LEGADO EN LA SAGA (32 PILOTOS OG1 GBA)
  // ---------------------------------------------------------------------------
  root.SRW_WOD.PILOT_HISTORY = root.SRW_WOD.PILOT_HISTORY || {};
  Object.assign(root.SRW_WOD.PILOT_HISTORY, {
    'og1:ryusei': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      background: 'Estudiante de secundaria apasionado por los anime de super robots y campeón del juego arcade Burning PT, creado en secreto por el ejército federal para detectar jóvenes con aptitudes psíquicas. Vive con su madre hospitalizada, motivo por el cual acepta inicialmente el reclutamiento.',
      campaignRole: 'Protagonista de la Ruta Ryusei y piloto del R-1. Su crecimiento desde novato impulsivo hasta líder del SRX —superando la traición de su mentor Ingram— constituye el arco de madurez clásico de OG1.',
      sagaLegacy: 'Símbolo del propio jugador de Super Robot Wars dentro del universo: un fan de los mechas que grita el nombre de sus ataques y logra pilotar un verdadero Super Robot.'
    },
    'og1:rai': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      background: 'Hijo menor de la aristocrática familia Branstein y hermano de Elzam. Sobrevivió a la tragedia de la colonia Elpis, donde perdió su mano izquierda (reemplazada por una prótesis cibernética) y la confianza en su hermano mayor.',
      campaignRole: 'Piloto del R-2 Powered y contrapeso racional del entusiasmo de Ryusei. Durante la Guerra DC y L5 logra reconciliarse con Elzam y dominar el Reactor Tronium del SRX.',
      sagaLegacy: 'El arquetipo del rival frío que se convierte en compañero incondicional; su historia familiar con Elzam y Leona vertebra gran parte del drama político de OG.'
    },
    'og1:aya': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      background: 'Capitana del SRX Team e hija del científico Kenzo Kobayashi. Carga con el trauma de los experimentos T-Link de su infancia que separaron a su hermana menor Mai, lo que la vuelve sumamente protectora con Ryusei y Rai.',
      campaignRole: 'Pilota el R-3 Powered y sostiene emocionalmente al escuadrón durante la crisis de Ingram. Su determinación en White Star permite liberar a Mai del control Aerogater.',
      sagaLegacy: 'Corazón emocional del Proyecto SRX y una de las oficiales más respetadas de la continuidad Original Generation.'
    },
    'og1:kyosuke': {
      debut: 'SRW Compact 2 (WonderSwan, 2000)',
      background: 'Oficial sereno, taciturno y aficionado a las apuestas arriesgadas. Años antes de OG1 sobrevivió junto a Excellen a un misterioso accidente de transbordador que dejó secuelas inexplicables y forjó un vínculo irrompible entre ambos.',
      campaignRole: 'Protagonista de la Ruta Kyosuke y comandante táctico del ATX Team tras la partida de Sanger. Al mando del Alteisen lidera la defensa de Norteamérica y el asalto a Isla Aidoneus y White Star.',
      sagaLegacy: 'Uno de los protagonistas más populares de toda la franquicia SRW: su calma absoluta bajo presión, su lealtad hacia Excellen y sus frases icónicas lo elevaron al estatus de leyenda.'
    },
    'og1:excellen': {
      debut: 'SRW Compact 2 (WonderSwan, 2000)',
      background: 'Piloto brillante y chispeante cuya actitud burlona esconde una intuición aguda y un profundo trauma latente por el accidente espacial que compartió con Kyosuke.',
      campaignRole: 'Pilar del ATX Team en el Weissritter. Aporta el equilibrio de humor al grupo y forma junto a Kyosuke la dupla ofensiva más temida de OG1 GBA.',
      sagaLegacy: 'Junto a Kyosuke representa la pareja más querida de Original Generation; su misteriosa supervivencia es el detonante central de la trama Einst en OG2.'
    },
    'og1:masaki': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      background: 'Joven terrestre transportado al mundo subterráneo de La Gias, donde fue elegido por el espíritu del viento para pilotar el Cybuster. Pese a su valentía y talento natural, tiene el peor sentido de la orientación de la saga.',
      campaignRole: 'Aparece en ambas rutas persiguiendo a Shu Shirakawa y acaba integrándose en la coalición terrestre, volviéndose indispensable tanto en Isla Aidoneus como en White Star.',
      sagaLegacy: 'El primer protagonista original de toda la historia de Super Robot Wars (1991) y héroe de la sub-saga Masou Kishin: The Lord of Elemental.'
    },
    'og1:lune': {
      debut: 'Super Robot Wars 3 (SNES, 1993)',
      background: 'Hija única del Dr. Bian Zoldark. Creció admirando la genialidad de su padre y perfeccionó reflejos sobrehumanos capaces de pilotar el ágil Valsione.',
      campaignRole: 'Inicialmente enfrentada a los héroes para defender el honor de su padre en DC, se une tras la caída de Isla Aidoneus para cumplir el verdadero deseo de Bian: proteger la Tierra de los invasores espaciales.',
      sagaLegacy: 'Clásica heroína de la era SNES y compañera inseparable de Masaki en la saga Masou Kishin y OG.'
    },
    'og1:irm': {
      debut: 'Super Robot Wars 4 (SNES, 1995)',
      background: 'Hijo del Dr. Jonathan Kazahara, creador de la Serie Grungust. Bajo su fachada de galán relajado y amante de la cocina se esconde un veterano de pruebas con nervios de acero.',
      campaignRole: 'Llega con el Grungust Type-1 en la Ruta Ryusei (y es clave en la convergencia), aportando experiencia, tanqueo de élite y el valioso Spirit Command Love.',
      sagaLegacy: 'Representante oficial del protagonista masculino original de SRW 4 (1995) dentro de la continuidad canónica de OG.'
    },
    'og1:sanger': {
      debut: 'SRW Alpha Gaiden (PS1, 2001)',
      background: 'Maestro del estilo marcial Jigen-ryu y antiguo comandante del ATX Team. Su código de honor inquebrantable y su sentido del deber lo llevan a tomar decisiones difíciles durante la Guerra DC.',
      campaignRole: 'Mentorea a Kyosuke y Bullet en el ATX Team antes de seguir su propio camino frente a la corrupción federal, regresando en momentos clave con el Grungust Type-0.',
      sagaLegacy: 'Posiblemente el personaje original más icónico y aclamado de Super Robot Wars; su grito de "Soy Sanger, la Espada que Corta el Mal" resuena en toda la saga.'
    },
    'og1:latooni': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Niña prodigio sometida al inhumano programa de entrenamiento militar "The School", rescatada por la Federación y acogida con cariño por Garnet, Giado y Ryusei.',
      campaignRole: 'A pesar de su timidez y corta edad (14 años), su habilidad Genius la convierte en una de las pilotos más evasivas y precisas de todo OG1 GBA.',
      sagaLegacy: 'Pieza clave que conecta OG1 con la trama de The School (Arado, Seolla y Ouka) y la princesa Shine en OG2.'
    },
    'og1:kusuha': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Amiga de la infancia de Ryusei Date y joven de enorme empatía con sensibilidad telequinética natural. Es célebre por preparar bebidas energéticas "Kusuha Drink" de sabor letal.',
      campaignRole: 'Se integra como piloto de pruebas del Grungust Type-2 y soporte curativo del grupo, demostrando gran coraje pese a odiar la violencia.',
      sagaLegacy: 'Protagonista clásica de SRW Alpha; su arco culmina en OG2 al despertar el poder ancestral del Ryukooh.'
    },
    'og1:ingram': {
      debut: 'Shin Super Robot Wars (PS1, 1996)',
      background: 'Enigmático Mayor a cargo del Proyecto SRX. En realidad es un agente artificial creado por los Aerogaters (Imperio Balmar) para observar y estimular la evolución militar de la Tierra.',
      campaignRole: 'Guía a Ryusei, Rai y Aya hasta su deserción en el Ep. 30. Su aparente traición oculta el plan definitivo para forjar el SRX y liberarse del control de su creador en su duelo final con el R-GUN Rivale.',
      sagaLegacy: 'Uno de los antagonistas/mentores más complejos y trágicos de toda la historia de SRW.'
    },
    'og1:viletta': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Oficial de élite creada a partir de la misma matriz genética que Ingram Prisken, pero que elige libremente su lealtad hacia la humanidad y el Capitán Gilliam.',
      campaignRole: 'Actúa en las sombras en la Ruta Kyosuke y asume el liderazgo del SRX Team tras la deserción de Ingram, pilotando el R-GUN Powered o el secreto Huckebein 008L.',
      sagaLegacy: 'Símbolo de redención y profesionalismo táctico; su papel se consolida como comandante habitual del equipo SRX en entregas posteriores.'
    },
    'og1:daitetsu': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Veterano capitán de la flota espacial federal, respetado tanto por sus subordinados como por sus antiguos adversarios por su calma, rectitud y tacto paternal.',
      campaignRole: 'Comanda el acorazado Hagane a lo largo de toda la Guerra DC y la Campaña L5, manteniendo unida a la tripulación en los momentos más oscuros.',
      sagaLegacy: 'El estándar de oro de los capitanes de nave nodriza en Original Generation.'
    },
    'og1:lefina': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Joven oficial de 23 años ascendida al mando del Hiryu Custom en plena crisis. Pese a sus dudas iniciales por su juventud, demuestra una valentía y lucidez estratégica excepcionales.',
      campaignRole: 'Lidera el Hiryu Custom en la Ruta Kyosuke y en White Star. En gameplay, su acceso a Cheer y Bless la convierte en la columna económica del jugador.',
      sagaLegacy: 'Protagonista indispensable del puente de mando en toda la saga OG.'
    },
    'og1:elzam': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Primogénito de la casa Branstein y leyenda viva de los Real Robots. Tras el incidente Elpis abandonó la Federación y se unió a las Colonias para combatir la corrupción desde fuera.',
      campaignRole: 'Enemigo honorable durante la primera mitad de OG1 que se une con el Huckebein Mk-II Trombe en la Campaña L5 para luchar codo a codo con su hermano Rai.',
      sagaLegacy: 'Personaje de culto absoluto en SRW; en OG2 adoptará la célebre identidad "secreta" de Rätsel Feinschmecker.'
    },
    'og1:leona': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Prima de Elzam y Rai perteneciente a la rama Garstein. Orgullosa, disciplinada y excelente estratega espacial que inicialmente desconfía de los federales.',
      campaignRole: 'Se suma a la coalición tras la caída de DC pilotando el Guarlion Custom, formando además una entrañable dinámica con Tasuku Shinguji.',
      sagaLegacy: 'Una de las caras más queridas nacidas en OG1 GBA, pieza fija de la familia Branstein en toda la serie.'
    },
    'og1:bullet': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Alférez entusiasta, honesto y protector entrenado en el ATX Team junto a Kyosuke y Excellen. Posee un talento telequinético latente que despierta en combate.',
      campaignRole: 'Acompaña a Kyosuke desde el inicio en la Ruta Kyosuke y se convierte en uno de los pilotos más versátiles entre Real y Super Robots (Huckebein Mk-II / Grungust Type-2).',
      sagaLegacy: 'Contraparte masculina clásica de Kusuha desde SRW Alpha y co-protagonista del arco Ryukooh/Koryuoh en OG2.'
    },
    'og1:tasuku': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Sargento optimista, algo holgazán en la base pero bendecido con una suerte sobrenatural en combate y un valor inquebrantable cuando protege a sus compañeros.',
      campaignRole: 'Al mando del Giganscudo se convierte en el escudo defensivo del grupo y en el gran aliado (y enamorado) de Leona Garstein.',
      sagaLegacy: 'Uno de los personajes más carismáticos y simpáticos del elenco original de SRW.'
    },
    'og1:ryoto': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Joven aprendiz de ingeniería y piloto de pruebas de Mao Industries con gran potencial telequinético y una dedicación ejemplar hacia sus compañeros.',
      campaignRole: 'Aporta agilidad, precisión y soporte ofensivo en Real Robots como el Huckebein Mk-II o Wildraubtier durante la campaña.',
      sagaLegacy: 'Representante original de SRW Alpha; en OG2 será el piloto clave del Huckebein Mk-III y el sistema AM Boxer/Gunner.'
    },
    'og1:rio': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Hija de la familia fundadora de Mao Industries y compañera inseparable de Ryoto. Combina carácter decidido con habilidades de apoyo en el campo de batalla.',
      campaignRole: 'Se incorpora como piloto de apoyo federal aportando Luck, Trust y fuego de respaldo en PTs de producción.',
      sagaLegacy: 'Forma junto a Ryoto una de las parejas más constantes de la línea Real Robot de OG.'
    },
    'og1:mai': {
      debut: 'SRW Alpha (PS1, 2000)',
      background: 'Hermana menor de Aya Kobayashi, dada por desaparecida tras un experimento T-Link y sometida a lavado mental por los Aerogaters bajo la identidad de Levi Tolar.',
      campaignRole: 'Antagonista trágica a bordo del Judecca hasta que Ryusei y Aya logran romper el control mental en White Star, sumándose al equipo SRX en la batalla final.',
      sagaLegacy: 'Uno de los arcos dramáticos más recordados de OG1 y miembro clave de la evolución futura del SRX Team.'
    },
    'og1:kai': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Mayor veterano e instructor del mítico escuadrón Aggressors, maestro directo de Kyosuke, Excellen, Sanger y Elzam.',
      campaignRole: 'Aporta liderazgo de campo y potencia letal cuerpo a cuerpo, especialmente si el jugador desbloquea el Gespenst Mk-II S en la Ruta Ryusei.',
      sagaLegacy: 'El "padre espiritual" de la escuela de combate de Personal Troopers en todo Original Generation.'
    },
    'og1:katina': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Teniente de carácter explosivo y lealtad feroz hacia sus subordinados al mando del Octopus Squad.',
      campaignRole: 'Brilla en la Ruta Kyosuke demostrando que incluso con un Gespenst Mk-II M de producción en masa se puede plantar cara a jefes de élite.',
      sagaLegacy: 'Favorita de los jugadores que disfrutan llevar unidades "grunt" al límite por pura garra.'
    },
    'og1:russell': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Alférez sereno, amable y disciplinado que sirve como contrapeso perfecto al temperamento volcánico de Katina en el Octopus Squad.',
      campaignRole: 'Especialista en defensa con Guard, Trust y Support Defend, salvando a compañeros clave en mapas exigentes.',
      sagaLegacy: 'Demuestra la importancia táctica de los pilotos de apoyo defensivo en OG1 GBA.'
    },
    'og1:giada': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Piloto veterano de pruebas de la Federación Terrestre, esposo de Garnet Sandi y figura paternal para la pequeña Latooni.',
      campaignRole: 'Respalda al equipo desde los primeros capítulos de la Ruta Ryusei con consistencia y apoyo táctico.',
      sagaLegacy: 'Aporta calidez humana y vida cotidiana dentro del rigor militar de la base federal.'
    },
    'og1:garnet': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Sargento alegre y optimista, esposa de Giada y figura materna que ayuda a Latooni a recuperar su sonrisa tras escapar de The School.',
      campaignRole: 'Aunque su caza F-28 Messer es frágil, su arsenal de Spirits (Cheer, Bless, Trust, Faith) la vuelve una joya táctica para potenciar a todo tu ejército.',
      sagaLegacy: 'Ejemplo clásico de cómo SRW recompensa a los pilotos de soporte inteligente.'
    },
    'og1:gilliam': {
      debut: 'Hero Senki: Project Olympus (SNES, 1992)',
      background: 'Misterioso agente de Inteligencia Federal y creador original del concepto Gespenst. Su pasado esconde el secreto de los viajes entre dimensiones en el multiverso SRW.',
      campaignRole: 'Vigila las maniobras de Ingram y los Aerogaters desde las sombras; en Ruta Kyosuke su entrenamiento define el secreto del Gespenst R (PTX-001).',
      sagaLegacy: 'Uno de los pilares más antiguos del lore de Banpresto (1992) y figura central en el conflicto dimensional de OG2.'
    },
    'og1:tetsuya': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Primer oficial del acorazado Hagane, leal discípulo del Capitán Daitetsu Minase con una disciplina impecable.',
      campaignRole: 'Asiste el puente del Hagane aportando Accelerate y soporte táctico durante toda la campaña.',
      sagaLegacy: 'Su crecimiento junto a Daitetsu prepara el trascendental rol de liderazgo que asumirá en OG2.'
    },
    'og1:sean': {
      debut: 'SRW OG1 (GBA, 2002)',
      background: 'Oficial veterano de trato afable y gran astucia estratégica asignado como segundo al mando del Hiryu Custom.',
      campaignRole: 'Respalda a la Capitana Lefina Enfield cubriendo Accelerate y Guard para que ella pueda dedicar su SP a Cheer y Bless.',
      sagaLegacy: 'Ejemplo del excelente elenco secundario que da profundidad al universo Original Generation.'
    },
    'og1:bian': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      background: 'Científico brillante que descifró el contenido alienígena de Meteor 3 y fundó Divine Crusaders al comprobar que los gobiernos de la Tierra se negaban a prepararse para una invasión.',
      campaignRole: 'Antagonista principal de la primera mitad de OG1. Su derrota en Isla Aidoneus revela su sacrificio voluntario para templar a la nueva generación de defensores humanos.',
      sagaLegacy: 'Uno de los "villanos" más nobles y memorables de toda la historia de los videojuegos tácticos.'
    },
    'og1:shu': {
      debut: 'Super Robot Wars 2 (NES, 1991)',
      background: 'Genio indescifrable experto en física gravitatoria y antimateria, creador del Granzon y eterno rival de Masaki Andoh.',
      campaignRole: 'Observa el conflicto desde su propia agenda y espera únicamente a los jugadores más hábiles en el Episodio 42 secreto (32+ Battle Masteries) de OG1 GBA.',
      sagaLegacy: 'El anti-héroe y jefe secreto más legendario de la historia de Super Robot Wars desde 1991.'
    }
  });
})(window);