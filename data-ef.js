/* =============================================================================
 * SRW WoD — BASE DE DATOS: SUPER ROBOT WARS OG SAGA: ENDLESS FRONTIER (+ EXCEED)
 * Nintendo DS (2008) + Cobertura Integrada de Endless Frontier EXCEED (2010)
 * Desarrollado por Monolith Soft · Publicado por Banpresto / Namco Bandai / Atlus
 * Incluye: 14 Unidades/Equipos y Jefes, 16 Personajes (Playable/Enemy/NPC),
 * 3 Arcos / 13 Escenarios, 6 Secretos Akurasu por Ruta, Recomendaciones Tácticas,
 * Lore Completo, Guía GameFAQs del Sistema Combo/Frontier Gauge y Ataques Combinados.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_RECOMMENDATIONS = NS.UNIT_RECOMMENDATIONS || {};
  NS.PILOT_RECOMMENDATIONS = NS.PILOT_RECOMMENDATIONS || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {} };
  NS.GUIDES_DB = NS.GUIDES_DB || {};
  NS.COMBAT_DB = NS.COMBAT_DB || { combinedAttacks: {} };
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE ENDLESS FRONTIER (+ EXCEED)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.ef = {
    id: 'ef',
    shortCode: 'Endless Frontier',
    title: 'SRW OG Saga: Endless Frontier (+ EXCEED)',
    jpTitle: '無限のフロンティア スーパーロボット大戦OGサーガ',
    platform: 'Nintendo DS (NDS)',
    year: 2008,
    developer: 'Monolith Soft',
    publisher: 'Banpresto / Namco Bandai Games (JP) · Atlus USA (NA)',
    era: 'Saga OG · Spin-off RPG',
    accent: 'rose',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    raGameId: 0,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: false,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'MUGEN NO FRONTIER · COMBOS AÉREOS, PERSONAL TROOPERS, NAMCO X CAPCOM, XENOSAGA Y EXCEED (2008–2010)',
    heroDesc: 'RPG táctico de combos por turnos desarrollado por Monolith Soft dentro del multiverso Original Generation. Explora el mundo fragmentado de Endless Frontier con Haken Browning, Kaguya Nanbu, Aschen Brödel (W07), Suzuka-hime, Reiji & Xiaomu (Namco x Capcom) y KOS-MOS (Xenosaga), integrando la secuela Endless Frontier EXCEED (2010) con Aledy Naash, Neige Hausen y Fighter Roar, y su conexión directa con SRW OG: The Moon Dwellers.',

    featuredUnitIds: ['night-fowl-ef', 'abend-ef', 'alteisen-nacht-ef', 'arkgain-ef'],
    featuredPilotIds: ['haken-ef', 'kaguya-ef', 'aschen-ef', 'suzuka-ef'],

    // -------------------------------------------------------------------------
    // 14 UNIDADES / EQUIPOS DE COMBATE, MECHAS INVOCABLES Y JEFES
    // -------------------------------------------------------------------------
    units: [
      {
        id: 'night-fowl-ef',
        name: 'Night Fowl (Equipo Haken + Gespenst)',
        jp: 'ナイトファウル (ハーケン装備)',
        romaji: 'Naito Fauru',
        code: 'NF-01 / PTX-S',
        aliases: ['Night Fowl', 'Long Tomb Special', 'Haken Combat Rig'],
        type: 'Revólver-Espada & Asistencia Personal Trooper',
        faction: 'Lost Herencia / Endless Frontier',
        pilotId: 'haken-ef',
        height: '1.82m (Operador)',
        weight: '72kg (Equipo táctico)',
        status: 'Verified',
        stats: { hp: 4650, en: 180, move: 7, mob: 148, armor: 1320, size: 'S', wSpace: 0, cost: 4800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Night Fowl (Revólver-Espada)', 'Frontier Gauge Rampage', 'Invocación Gespenst Phantom', 'Cancel Bonus +15%'],
        weapons: [
          { name: 'Texas Hold\'em', tags: ['R', 'P'], atk: 2450, range: '1-3', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Jackpot', tags: ['M', 'P'], atk: 2850, range: '1', hit: '+35', crit: '+30', cost: '10 SP', will: '-' },
          { name: 'Five Stud', tags: ['M', 'R', 'P'], atk: 3350, range: '1-2', hit: '+30', crit: '+35', cost: '15 SP', will: '105' },
          { name: 'Best Flush', tags: ['M', 'P'], atk: 3700, range: '1', hit: '+35', crit: '+40', cost: '20 SP', will: '115' },
          { name: 'Rampage Specter (Overdrive)', tags: ['M', 'R', 'P', 'B'], atk: 5400, range: '1-3', hit: '+45', crit: '+50', cost: '100% FG', will: '130' }
        ],
        lore: 'El arma firma de Haken Browning: un rifle-revólver con bayoneta de gran calibre bautizado Night Fowl, complementado por cartas explosivas y el respaldo orbital/terrestre del Gespenst Phantom en su Overdrive Rampage Specter.',
        sources: ['ef_manual', 'ef_akurasu', 'ogs_perfect_file'],
        auditNote: 'El ataque definitivo Rampage Specter homenajea directamente al Rampage Ghost de Kyosuke y Excellen.'
      },
      {
        id: 'alteisen-nacht-ef',
        name: 'Alteisen Nacht',
        jp: 'アルトアイゼン・ナハト',
        romaji: 'Arutoaizen Nahato',
        code: 'PTX-003C-N',
        aliases: ['Old Iron Night', 'Nacht'],
        type: 'Personal Trooper de Asalto (Endless Frontier)',
        faction: 'Schlafen Celeste / Endless Frontier',
        pilotId: 'haken-ef',
        height: '22.2m',
        weight: '85.4t',
        status: 'Verified',
        stats: { hp: 7800, en: 200, move: 6, mob: 112, armor: 2150, size: 'M', wSpace: 0, cost: 6200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Heavy Armor Frame', 'Revolving Stake (Nacht)', 'Shishioh Blade Integrada', 'Combo Rampage Specter'],
        weapons: [
          { name: '3-Barrel Machine Cannon', tags: ['R', 'P'], atk: 2700, range: '1-3', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Shishioh Blade (Nacht)', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+40', crit: '+35', cost: '20 EN', will: '110' },
          { name: 'Revolving Stake', tags: ['M', 'P', 'B'], atk: 4700, range: '1', hit: '+30', crit: '+45', cost: '30 EN', will: '120' },
          { name: 'Square Claymore', tags: ['M', 'R', 'P'], atk: 4300, range: '1-2', hit: '+35', crit: '+30', cost: '25 EN', will: '115' },
          { name: 'Trump Card (Nacht)', tags: ['M', 'P', 'B'], atk: 5800, range: '1', hit: '+30', crit: '+45', cost: '60 EN', will: '135' }
        ],
        lore: 'Contraparte en azul marino y dorado del legendario Alteisen hallada dentro de los restos de la nave dimensional Neverland / Schlafen Celeste. A diferencia del original de Kyosuke, empuña la espada Shishioh Blade en lugar del Heat Horn.',
        sources: ['ef_akurasu', 'ogs_perfect_file', 'ogmd_archive'],
        auditNote: 'Haken y Aschen pilotan brevemente su legado en Endless Frontier y su estética nocturna reaparece como guiño oficial en la línea OG.'
      },
      {
        id: 'abend-ef',
        name: 'Weissritter Abend',
        jp: 'ヴァイスリッター・アーベント',
        romaji: 'Vaisurittaa Aabento',
        code: 'PTX-007-03C-A',
        aliases: ['Weißritter Abend', 'Abend'],
        type: 'Personal Trooper de Alta Movilidad (Endless Frontier)',
        faction: 'Schlafen Celeste / Endless Frontier',
        pilotId: 'aschen-ef',
        height: '21.7m',
        weight: '60.3t',
        status: 'Verified',
        stats: { hp: 6400, en: 220, move: 8, mob: 158, armor: 1540, size: 'M', wSpace: 0, cost: 6000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Flight (Tesla Drive)', 'Partisan Launcher', 'Beam Splitters', 'Soporte Aéreo de Combo'],
        weapons: [
          { name: '3-Barrel Beam Cannon', tags: ['R', 'P'], atk: 2800, range: '1-4', hit: '+45', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Plasma Cutter', tags: ['M', 'P'], atk: 2950, range: '1', hit: '+45', crit: '+30', cost: '5 EN', will: '-' },
          { name: 'Partisan Launcher (Solid)', tags: ['R', 'P'], atk: 4100, range: '1-5', hit: '+40', crit: '+25', cost: '20 EN', will: '110' },
          { name: 'Partisan Launcher (Beam)', tags: ['R', 'B'], atk: 4950, range: '2-7', hit: '+35', crit: '+30', cost: '40 EN', will: '125' },
          { name: 'Abend Rampage', tags: ['M', 'R', 'P', 'B'], atk: 5650, range: '1-4', hit: '+40', crit: '+40', cost: '65 EN', will: '135' }
        ],
        lore: 'Contraparte carmesí-dorada del Weissritter construida para el entorno de Endless Frontier. Equipada con el Partisan Launcher en vez del Oxtongue Launcher y alas optimizadas para maniobras de apoyo a alta velocidad.',
        sources: ['ef_akurasu', 'ogs_perfect_file'],
        auditNote: 'Su esquema rojo/negro/oro refleja el "atardecer" (Abend en alemán), haciendo pareja temática con la "noche" (Nacht) del Alteisen.'
      },
      {
        id: 'arkgain-ef',
        name: 'ArkGain',
        jp: 'アークゲイン',
        romaji: 'Aakugein',
        code: 'ASK-AD02-EF',
        aliases: ['Ark Gain', 'Soulgain EF'],
        type: 'Special Assault Machine (Evolución Soulgain)',
        faction: 'Orchestral Army / Shadow-Mirror Legacy',
        pilotId: 'kyon-ef',
        height: '26.4m',
        weight: '89.2t',
        status: 'Verified',
        stats: { hp: 9400, en: 250, move: 6, mob: 126, armor: 2400, size: 'M', wSpace: 0, cost: 7200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Direct Motion Link', 'HP Regen (S)', 'Espada Genbu / Kirin', 'Armadura Pesada W-Series'],
        weapons: [
          { name: 'Soulgain Knuckle (Ark)', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Byakko Kou', tags: ['M', 'P'], atk: 4300, range: '1-2', hit: '+35', crit: '+30', cost: '25 EN', will: '110' },
          { name: 'Maihime / Genbu Kongoudan', tags: ['R', 'P'], atk: 4650, range: '1-4', hit: '+35', crit: '+25', cost: '35 EN', will: '120' },
          { name: 'Kirin (ArkGain Overdrive)', tags: ['M', 'P', 'B'], atk: 6200, range: '1', hit: '+35', crit: '+45', cost: '75 EN', will: '140' }
        ],
        lore: 'Unidad de combate derivada del legendario Soulgain de Axel Almer, modificada para el universo de Endless Frontier con una gran espada integrada y técnicas marciales devastadoras. En EXCEED, su vínculo con la Serie W y el estilo Shura cobra aún más peso.',
        sources: ['ef_akurasu', 'ef_exceed_guide', 'ogs_perfect_file'],
        auditNote: 'Representa la herencia directa de Shadow-Mirror dentro de la dimensión Endless Frontier.'
      },
      {
        id: 'gespenst-phantom-ef',
        name: 'Gespenst Phantom',
        jp: 'ゲシュペンスト・ファントム',
        romaji: 'Geshupensuto Fantomu',
        code: 'PTX-001-PH',
        aliases: ['Phantom', 'Haken Gespenst'],
        type: 'Personal Trooper de Invocación / Soporte',
        faction: 'Lost Herencia / Familia Browning',
        pilotId: 'john-moses-ef',
        height: '21.2m',
        weight: '78.6t',
        status: 'Verified',
        stats: { hp: 6900, en: 195, move: 7, mob: 132, armor: 1850, size: 'M', wSpace: 0, cost: 5400 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Invocación de Apoyo (Rampage Specter)', 'Plasma Stake', 'Split Missile', 'Herencia de John Moses'],
        weapons: [
          { name: 'Split Missile', tags: ['R', 'P'], atk: 2900, range: '1-5', hit: '+35', crit: '+15', cost: '15 EN', will: '-' },
          { name: 'Plasma Stake', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+40', crit: '+35', cost: '20 EN', will: '110' },
          { name: 'Jet Magnum (Phantom)', tags: ['M', 'P', 'B'], atk: 4950, range: '1', hit: '+35', crit: '+40', cost: '45 EN', will: '125' }
        ],
        lore: 'Personal Trooper restaurado por John Moses en las ruinas del Zeit Krokodil (Lost Herencia). Aunque yace dañado en el desierto, Haken puede invocar sus descargas de apoyo y su remate Jet Magnum durante sus combos definitivos y en SRW OG: The Moon Dwellers (donde evoluciona al Gespenst Haken).',
        sources: ['ef_manual', 'ef_akurasu', 'ogmd_archive'],
        auditNote: 'En SRW OG: The Moon Dwellers, Haken pilota su evolución oficial: el Gespenst Haken (con Aschen como sub-piloto).'
      },
      {
        id: 'aschen-unit-ef',
        name: 'Aschen Brödel (W07 Rig)',
        jp: 'アシェン・ブレイデル (W07)',
        romaji: 'Ashen Bureideru',
        code: 'W07',
        aliases: ['Code W07', 'Aschen Combat Frame'],
        type: 'Androide de Combate Serie-W (Tipo Lamia)',
        faction: 'Schlafen Celeste / Grupo de Haken',
        pilotId: 'aschen-ef',
        height: '1.68m (Androide)',
        weight: 'Confidencial (Armazón Metálico)',
        status: 'Verified',
        stats: { hp: 4550, en: 205, move: 7, mob: 152, armor: 1460, size: 'S', wSpace: 0, cost: 4900 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Code Lamia (Modo Personalidad)', 'Code ATA / Demon Blade', 'Aegis Shield', 'Alta Precisión de Juggle'],
        weapons: [
          { name: 'Demon Blade', tags: ['M', 'P'], atk: 2600, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Tiger Blade', tags: ['M', 'P'], atk: 3150, range: '1', hit: '+40', crit: '+30', cost: '10 SP', will: '-' },
          { name: 'Genbu Spike', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+35', crit: '+35', cost: '15 SP', will: '110' },
          { name: 'Divine Lancer', tags: ['R', 'P'], atk: 3850, range: '1-4', hit: '+40', crit: '+30', cost: '20 SP', will: '115' },
          { name: 'Phantom Buster (Overdrive)', tags: ['M', 'R', 'P', 'B'], atk: 5450, range: '1-3', hit: '+45', crit: '+45', cost: '100% FG', will: '130' }
        ],
        lore: 'Unidad androide W07 construida por el Dr. Lemon Browning en la dimensión Shadow-Mirror usando la misma plantilla física que Lamia Loveless (W17). Combina artes marciales de alto impacto con cuchillas ocultas y cañones de energía.',
        sources: ['ef_manual', 'ef_akurasu', 'ogs_perfect_file'],
        auditNote: 'Sus ataques Demon Blade, Genbu Spike y Phantom Buster referencian directamente al Angelg y al Soulgain de OG2.'
      },
      {
        id: 'kaguya-unit-ef',
        name: 'Zankantou de Bolsillo (Equipo Kaguya)',
        jp: '斬艦刀・小太刀 (神夜装備)',
        romaji: 'Zankantou Kodachi',
        code: 'KGR-ZKT',
        aliases: ['Kaguya Zankantou', 'Nanbu Style Sword'],
        type: 'Espada Colosal Zankantou / Estilo Kagura',
        faction: 'Kagura Amahara / Casa Nanbu',
        pilotId: 'kaguya-ef',
        height: '1.64m (Espada 2.1m)',
        weight: '54kg + Hoja Zankantou',
        status: 'Verified',
        stats: { hp: 4300, en: 225, move: 6, mob: 136, armor: 1240, size: 'S', wSpace: 0, cost: 4700 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Hoja Zankantou Portátil', 'Especialista en Juggle Alto', 'Talismanes Curativos', 'Homenaje a Sanger Zonvolt'],
        weapons: [
          { name: 'Swallow\'s Nest (Tsubamegaeshi)', tags: ['M', 'P'], atk: 2500, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Peony\'s Bloom', tags: ['M', 'P'], atk: 3000, range: '1', hit: '+35', crit: '+30', cost: '10 SP', will: '-' },
          { name: 'Lotus Petal', tags: ['M', 'P'], atk: 3450, range: '1', hit: '+35', crit: '+35', cost: '15 SP', will: '110' },
          { name: 'Dragonfly\'s Flight', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+40', crit: '+35', cost: '20 SP', will: '115' },
          { name: 'Unryuu no Mai (Overdrive)', tags: ['M', 'P', 'B'], atk: 5500, range: '1-2', hit: '+45', crit: '+45', cost: '100% FG', will: '130' }
        ],
        lore: 'Kaguya Nanbu, princesa de la Casa Nanbu en Kagura Amahara, blande una versión a escala humana de la mítica Zankantou (¡inspirada directamente en el estilo Jigen-ryu de Sanger Zonvolt!), capaz de elevar enemigos pesados en combos aéreos interminables.',
        sources: ['ef_manual', 'ef_akurasu'],
        auditNote: 'El apellido Nanbu y su espada Zankantou unen los homenajes a Kyosuke Nanbu y Sanger Zonvolt en un solo personaje.'
      },
      {
        id: 'suzuka-unit-ef',
        name: 'Jyaki-GUN-Oh & Abanico Suzuka',
        jp: '邪鬼銃王 & 鈴鹿装備',
        romaji: 'Jyakigan-ou',
        code: 'KGR-JYAKI',
        aliases: ['Jyaki-GUN-Oh', 'Suzuka Fan Rig'],
        type: 'Abanico de Combate & Autómata Guardián',
        faction: 'Kagura Amahara / Corte de Suzuka',
        pilotId: 'suzuka-ef',
        height: '1.58m / Autómata 2.8m',
        weight: '48kg / Autómata 420kg',
        status: 'Verified',
        stats: { hp: 4100, en: 240, move: 8, mob: 164, armor: 1180, size: 'S', wSpace: 0, cost: 4850 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Velocidad Máxima del Equipo', 'Invocación Jyaki-GUN-Oh', 'Combo Multi-Hit (40+ golpes)', 'Abanico de Acero'],
        weapons: [
          { name: 'Dancing Fan', tags: ['M', 'P'], atk: 2400, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Suzuka\'s Blossom', tags: ['M', 'R', 'P'], atk: 2950, range: '1-2', hit: '+40', crit: '+30', cost: '10 SP', will: '-' },
          { name: 'Jyaki-GUN-Oh Barrage', tags: ['R', 'P'], atk: 3600, range: '1-4', hit: '+40', crit: '+35', cost: '15 SP', will: '110' },
          { name: 'Dance of the Seven Fans', tags: ['M', 'P'], atk: 3950, range: '1', hit: '+45', crit: '+40', cost: '20 SP', will: '115' },
          { name: 'Jyaki-GUN-Oh: Full Burst (Overdrive)', tags: ['M', 'R', 'P', 'B'], atk: 5350, range: '1-4', hit: '+50', crit: '+45', cost: '100% FG', will: '130' }
        ],
        lore: 'Princesa demonio de Kagura Amahara acompañada por su colosal marioneta mecánica Jyaki-GUN-Oh (cuyo nombre parodia al "Jaki-Oh" / Daizengar). Su enorme velocidad la convierte en la abridora perfecta para llenar el Frontier Gauge.',
        sources: ['ef_manual', 'ef_akurasu'],
        auditNote: 'El mayor recuento de golpes (Hit Count) de todo Endless Frontier para disparar el daño del Frontier Gauge.'
      },
      {
        id: 'reiji-xiaomu-unit-ef',
        name: 'Equipo Shinra (Reiji & Xiaomu)',
        jp: '森羅エージェント装備 (零児＆小牟)',
        romaji: 'Shinra Eejento Soubi',
        code: 'SHINRA-NXC',
        aliases: ['Reiji Arisu Rig', 'Xiaomu Rig', 'Namco x Capcom Team'],
        type: 'Arsenal Shinra (Gold/Silver + Karinka + Shakujo)',
        faction: 'Organización Shinra (Namco x Capcom)',
        pilotId: 'reiji-ef',
        height: '1.78m / 1.65m',
        weight: 'Equipo Shinra Estándar',
        status: 'Verified',
        stats: { hp: 4600, en: 230, move: 7, mob: 156, armor: 1380, size: 'S', wSpace: 0, cost: 5200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Crossover Oficial Namco x Capcom', 'Espadas Fuego/Hielo (Karinka/Chirai)', 'Báculo Shakujo & Pistolas Gold/Silver', 'Combo Shinra Dual'],
        weapons: [
          { name: 'Gold & Silver / Karinka', tags: ['M', 'R', 'P'], atk: 2700, range: '1-3', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Fire & Ice Slash (Reiji)', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+40', crit: '+35', cost: '15 SP', will: '105' },
          { name: 'Mystic Fox Barrage (Xiaomu)', tags: ['R', 'P'], atk: 3450, range: '1-4', hit: '+45', crit: '+30', cost: '15 SP', will: '105' },
          { name: 'Shinra Banshou (Overdrive)', tags: ['M', 'R', 'P', 'B'], atk: 5600, range: '1-3', hit: '+50', crit: '+50', cost: '100% FG', will: '130' }
        ],
        lore: 'Invitados oficiales de Namco x Capcom (PS2, 2005) que cruzan una brecha dimensional hacia Endless Frontier. Reiji combina las pistolas Gold/Silver con las katanas elementales Karinka y Chirai, mientras Xiaomu despliega magia espiritual, artes marciales y su bastón Shakujo.',
        sources: ['ef_manual', 'ef_akurasu', 'nxc_archive'],
        auditNote: 'Su debut en Endless Frontier cimentó la trilogía espiritual de Monolith Soft junto a Project X Zone.'
      },
      {
        id: 'kosmos-unit-ef',
        name: 'KOS-MOS (Ver. 4)',
        jp: 'KOS-MOS Ver.4',
        romaji: 'Kosumosu Baajon Foo',
        code: 'KP-X / VER.4',
        aliases: ['KOS-MOS', 'Vector Industries Android'],
        type: 'Androide Táctico Anti-Gnosis (Xenosaga)',
        faction: 'Vector Industries / Invitada Xenosaga',
        pilotId: 'kosmos-ef',
        height: '1.67m',
        weight: '92kg',
        status: 'Verified',
        stats: { hp: 5100, en: 245, move: 6, mob: 142, armor: 1720, size: 'S', wSpace: 0, cost: 5500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Crossover Oficial Xenosaga', 'X-BUSTER (Láser de Fase)', 'D-TENERITAS', 'Barrera Hilbert Effect'],
        weapons: [
          { name: 'R-BLADE / Dragon Tooth', tags: ['M', 'P'], atk: 2850, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'F-GSHOT (Gatling)', tags: ['R', 'P'], atk: 3400, range: '1-4', hit: '+40', crit: '+25', cost: '10 SP', will: '-' },
          { name: 'R-CANNON / Phase Transfer', tags: ['R', 'B'], atk: 4100, range: '1-5', hit: '+40', crit: '+35', cost: '20 SP', will: '115' },
          { name: 'X-BUSTER (Overdrive)', tags: ['R', 'P', 'B'], atk: 5850, range: '1-6', hit: '+50', crit: '+45', cost: '100% FG', will: '130' }
        ],
        lore: 'La legendaria androide de combate de Vector Industries procedente de Xenosaga Episode III llega a Endless Frontier tras una distorsión del Cross Gate. Posee la mayor defensa física y el Overdrive de largo alcance más destructivo del juego base.',
        sources: ['ef_manual', 'ef_akurasu', 'xenosaga_archive'],
        auditNote: 'Su rivalidad en el juego contra T-elos (modelo W00 / Doppelgänger en Schlafen Celeste) es uno de los mayores homenajes a Xenosaga.'
      },
      {
        id: 'aledy-unit-ef',
        name: 'Estilo Marcial Shura (Equipo Aledy)',
        jp: '修羅覇王流 (アレディ装備)',
        romaji: 'Shura Haou-ryuu',
        code: 'EX-SHURA-01',
        aliases: ['Aledy Naash Rig', 'Shura Gauntlets'],
        type: 'Guanteletes Shura / Artes Marciales (EXCEED)',
        faction: 'Reino Shura / Protagonista EXCEED',
        pilotId: 'aledy-ef',
        height: '1.76m',
        weight: '68kg + Guanteletes Haoh',
        status: 'Verified',
        stats: { hp: 5050, en: 200, move: 7, mob: 146, armor: 1580, size: 'S', wSpace: 0, cost: 5100 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Endless Frontier EXCEED (2010)', 'Estilo Shura (Homenaje a Folka Albark)', 'Haoh-Ken / Ialdabaoth Spirit', 'Guard Break Superior'],
        weapons: [
          { name: 'Shura Reppa', tags: ['M', 'P'], atk: 2800, range: '1', hit: '+40', crit: '+30', cost: '0', will: '-' },
          { name: 'Gouha Kishin-Ken', tags: ['M', 'P'], atk: 3550, range: '1', hit: '+35', crit: '+35', cost: '15 SP', will: '110' },
          { name: 'Kishin Souha', tags: ['M', 'P'], atk: 4100, range: '1', hit: '+40', crit: '+40', cost: '20 SP', will: '120' },
          { name: 'Haoh-Ken: Kishin Ranbu (Overdrive)', tags: ['M', 'P', 'B'], atk: 5900, range: '1-2', hit: '+45', crit: '+50', cost: '100% FG', will: '135' }
        ],
        lore: 'Protagonista masculino de Endless Frontier EXCEED (2010). Guerrero del clan Shura que domina las técnicas de combate del Ialdabaoth (Folka Albark / SRW Compact 3 & OG Gaiden) a escala humana, especializándose en romper la guardia de jefes colosales.',
        sources: ['ef_exceed_guide', 'ef_akurasu'],
        auditNote: 'En EXCEED, Aledy aporta el mayor daño individual cuerpo a cuerpo y combos con Support Attack dobles.'
      },
      {
        id: 'neige-unit-ef',
        name: 'Lanza-Pistola & Equipo Fairy (Neige)',
        jp: 'フェアリー・ランス (ネージュ装備)',
        romaji: 'Fearii Ransu',
        code: 'EX-FAIRY-02',
        aliases: ['Neige Hausen Rig', 'Fairlion Lance'],
        type: 'Lanza-Pistola Noble / Homenaje Fairlion (EXCEED)',
        faction: 'Casa Hausen / Protagonista EXCEED',
        pilotId: 'neige-ef',
        height: '1.63m',
        weight: '50kg + Lanza-Pistola',
        status: 'Verified',
        stats: { hp: 4450, en: 235, move: 8, mob: 162, armor: 1300, size: 'S', wSpace: 0, cost: 5000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Endless Frontier EXCEED (2010)', 'Lanza-Pistola Casa Hausen', 'Fairlion / Royal Heartbreaker', 'Alta Evasión & Soporte SP'],
        weapons: [
          { name: 'Fairy Thrust', tags: ['M', 'P'], atk: 2650, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Hausen Shoot', tags: ['R', 'P'], atk: 3300, range: '1-4', hit: '+45', crit: '+30', cost: '15 SP', will: '105' },
          { name: 'Royal Heartbreaker', tags: ['M', 'R', 'P'], atk: 4000, range: '1-2', hit: '+40', crit: '+35', cost: '20 SP', will: '115' },
          { name: 'Fairy\'s Waltzing Finale (Overdrive)', tags: ['M', 'R', 'P', 'B'], atk: 5650, range: '1-3', hit: '+50', crit: '+45', cost: '100% FG', will: '130' }
        ],
        lore: 'Princesa de la Casa Hausen y co-protagonista de Endless Frontier EXCEED (2010), heredera del linaje de la Princesa Shine Hausen (OG). Combina ataques elegantes con lanza-pistola, gran agilidad y los mejores Spirits de apoyo táctico de EXCEED.',
        sources: ['ef_exceed_guide', 'ef_akurasu'],
        auditNote: 'Su estética y técnicas homenajean al Fairlion y a la familia real Hausen de Original Generation.'
      },
      {
        id: 'ezel-unit-ef',
        name: 'Marioneta Orchestral (Ezel Granada)',
        jp: 'エゼル・グラナダ (オーケストラル)',
        romaji: 'Ezeru Guranada',
        code: 'ORCH-01',
        aliases: ['Ezel Combat Frame', 'Orchestral Commander'],
        type: 'Comandante Orchestral Army / Invocador Mecha',
        faction: 'Orchestral Army',
        pilotId: 'ezel-ef',
        height: '1.80m (Con soporte ArkGain)',
        weight: '75kg',
        status: 'Verified',
        stats: { hp: 18500, en: 300, move: 6, mob: 138, armor: 1880, size: 'M', wSpace: 0, cost: 0 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Forced Evasion (Jefe)', 'Guardia Alta', 'Invocación de Unidades W-Series', 'Contraataque Rápido'],
        weapons: [
          { name: 'Orchestral Conductor Slash', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Phantom Waltz', tags: ['M', 'R', 'P'], atk: 4200, range: '1-3', hit: '+35', crit: '+30', cost: '25 EN', will: '115' },
          { name: 'Symphony of Ruin (Overdrive)', tags: ['M', 'R', 'P', 'B'], atk: 5700, range: '1-4', hit: '+45', crit: '+40', cost: '100% FG', will: '130' }
        ],
        lore: 'Líder táctico del Orchestral Army y principal antagonista recurrente de la primera mitad de Endless Frontier. Comanda los restos de la tecnología Shadow-Mirror y utiliza a la serie W para intentar manipular los Cross Gates.',
        sources: ['ef_akurasu', 'ef_manual'],
        auditNote: 'Sus combates enseñan al jugador a respetar la barra de Forced Evasion antes de lanzar cadenas largas.'
      },
      {
        id: 'einst-regisseur-ef',
        name: 'Einst Regisseur / W00 (Schlafen Celeste)',
        jp: 'アインストレジセイア / W00',
        romaji: 'Ainsuto Rejiseia',
        code: 'EINST-CORE / W00',
        aliases: ['Einst Regisseur', 'W00', 'T-elos'],
        type: 'Entidad Einst Suprema & Guardiana W00',
        faction: 'Einst / Schlafen Celeste',
        pilotId: 'regisseur-ef',
        height: '45.0m (Regisseur) / 1.67m (W00)',
        weight: 'Desconocido',
        status: 'Verified',
        stats: { hp: 48000, en: 450, move: 5, mob: 124, armor: 2750, size: '2L', wSpace: 0, cost: 0 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Regeneración Einst (HP Regen)', 'Peso Extremo (Difícil de Jugglear)', 'Forced Evasion Constante', 'Cross Gate Resonance'],
        weapons: [
          { name: 'Einst Tentacle / Phase Claw', tags: ['M', 'P'], atk: 4200, range: '1-2', hit: '+40', crit: '+25', cost: '0', will: '-' },
          { name: 'Einst Welt', tags: ['R', 'P'], atk: 5100, range: '1-5', hit: '+45', crit: '+30', cost: '40 EN', will: '120' },
          { name: 'Schlafen Judgment (Final Overdrive)', tags: ['R', 'P', 'B'], atk: 6800, range: '1-6', hit: '+50', crit: '+45', cost: '100% FG', will: '140' }
        ],
        lore: 'El núcleo definitivo de la amenaza Einst en Endless Frontier, custodiado en las entrañas de la fortaleza volante Schlafen Celeste junto a la enigmática unidad W00 (y T-elos). Conecta directamente la cosmología de Endless Frontier con la Crisis Einst de SRW OG2.',
        sources: ['ef_akurasu', 'ogs_perfect_file'],
        auditNote: 'Su peso colosal impide elevarlo con combos ligeros: exige ataques pesados de Haken, KOS-MOS o Aschen.'
      }
    ],

    // -------------------------------------------------------------------------
    // 16 PERSONAJES (10 PLAYABLE · 4 ENEMY · 2 NPC)
    // -------------------------------------------------------------------------
    pilots: [
      {
        id: 'haken-ef',
        name: 'Haken Browning',
        jp: 'ハーケン・ブロウニング',
        age: 23,
        rank: 'Cazarrecompensas / Protagonista',
        faction: 'Lost Herencia',
        mainUnitId: 'night-fowl-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 184, rng: 186, hit: 204, evd: 196, def: 162, man: 188, sp: 138, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['Cancel Bonus (コンボキャンセル)', 'Support Attack (援護攻撃)', 'Prevail (底力)', 'Lucky Gambler (強運)'],
        spirits: [
          { name: 'Valor (熱血)', sp: 35, lv: 1 },
          { name: 'Focus (集中)', sp: 15, lv: 4 },
          { name: 'Strike (必中)', sp: 15, lv: 9 },
          { name: 'Luck (幸運)', sp: 25, lv: 15 },
          { name: 'Spirit (気合)', sp: 25, lv: 22 },
          { name: 'Soul (魂)', sp: 50, lv: 35 }
        ],
        aceBonus: 'Crítico +20% en combos de 15+ golpes y +15% de llenado al Frontier Gauge por cada Support Attack.',
        bio: 'Cazarrecompensas astuto, seductor y amante del póker criado por John Moses en Lost Herencia. En realidad es la unidad W-Number (W-Series) nacida del ADN de Kyosuke Nanbu y Excellen Browning, lo que explica su vínculo con el Gespenst Phantom y su salto canónico a SRW OG: The Moon Dwellers.'
      },
      {
        id: 'kaguya-ef',
        name: 'Kaguya Nanbu',
        jp: '楠舞神夜',
        age: 17,
        rank: 'Princesa de la Casa Nanbu',
        faction: 'Kagura Amahara',
        mainUnitId: 'kaguya-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 188, rng: 142, hit: 192, evd: 178, def: 154, man: 174, sp: 152, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['Zankantou Mastery (斬艦刀の極意)', 'Support Attack (援護攻撃)', 'Spirit Regen (SP回復)', 'Air Juggle Master'],
        spirits: [
          { name: 'Trust (信頼)', sp: 20, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 5 },
          { name: 'Bless (祝福)', sp: 30, lv: 12 },
          { name: 'Faith (絆)', sp: 40, lv: 20 },
          { name: 'Valor (熱血)', sp: 35, lv: 26 },
          { name: 'Love (愛)', sp: 60, lv: 38 }
        ],
        aceBonus: 'Aumenta +20% la altura de lanzamiento en combos aéreos y reduce en 5 SP el coste de sus Spirits curativos.',
        bio: 'Princesa de Kagura Amahara de carácter alegre, valiente y algo ingenuo. Blande una Zankantou proporcional a su estatura con un talento sobrenatural y actúa como la sanadora principal y especialista en juggle aéreo del grupo.'
      },
      {
        id: 'aschen-ef',
        name: 'Aschen Brödel (W07)',
        jp: 'アシェン・ブレイデル',
        age: 0,
        rank: 'Androide W07 / Compañera de Haken',
        faction: 'Lost Herencia / Schlafen Celeste',
        mainUnitId: 'aschen-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 182, rng: 176, hit: 208, evd: 194, def: 170, man: 182, sp: 142, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['Code Lamia (コード・ラミア)', 'Guard Break (ガード崩し)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Alert (ひらめき)', sp: 10, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 6 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 13 },
          { name: 'Analyze (偵察)', sp: 10, lv: 18 },
          { name: 'Valor (熱血)', sp: 35, lv: 25 },
          { name: 'Courage (勇気)', sp: 55, lv: 36 }
        ],
        aceBonus: 'Ignora el 30% de la reducción de guardia enemiga y otorga +15% de daño crítico al activar Code Lamia.',
        bio: 'Androide de combate Serie-W (código W07) despertada por Haken en la nave estrellada Neverland. Aunque suele expresarse de forma lógica y seca, posee el protocolo secreto "Code Lamia" que la vuelve sarcástica y protectora hacia Haken.'
      },
      {
        id: 'suzuka-ef',
        name: 'Suzuka-hime',
        jp: '錫華姫',
        age: 18,
        rank: 'Princesa de Kagura Amahara',
        faction: 'Kagura Amahara',
        mainUnitId: 'suzuka-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 174, rng: 178, hit: 206, evd: 216, def: 144, man: 190, sp: 148, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['First Strike (先制行動)', 'Combo Rush (連撃)', 'Support Attack (援護攻撃)', 'Speed Star (疾風)'],
        spirits: [
          { name: 'Accel (加速)', sp: 10, lv: 1 },
          { name: 'Focus (集中)', sp: 15, lv: 5 },
          { name: 'Cheer (応援)', sp: 25, lv: 11 },
          { name: 'Snipe / Lock', sp: 15, lv: 17 },
          { name: 'Valor (熱血)', sp: 35, lv: 24 },
          { name: 'Zeal (覚醒)', sp: 50, lv: 37 }
        ],
        aceBonus: 'Siempre actúa primero al inicio del turno y duplica la ganancia de Frontier Gauge al superar 30 golpes en combo.',
        bio: 'Princesa demonio de Kagura Amahara y amiga-rival inseparable de Kaguya. Pese a su habla arcaica y poses nobles, es una luchadora velocísima que despliega a su marioneta mecánica Jyaki-GUN-Oh para desatar lluvias de golpes.'
      },
      {
        id: 'reiji-ef',
        name: 'Reiji Arisu',
        jp: '有栖零児',
        age: 20,
        rank: 'Agente Especial de Shinra',
        faction: 'Shinra (Namco x Capcom)',
        mainUnitId: 'reiji-xiaomu-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 190, rng: 184, hit: 210, evd: 202, def: 164, man: 186, sp: 140, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['Shinra Combat Arts (森羅格闘術)', 'Counter (カウンター)', 'Support Attack (援護攻撃)', 'Prevail (底力)'],
        spirits: [
          { name: 'Focus (集中)', sp: 15, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 6 },
          { name: 'Alert (ひらめき)', sp: 10, lv: 11 },
          { name: 'Spirit (気合)', sp: 25, lv: 19 },
          { name: 'Valor (熱血)', sp: 35, lv: 25 },
          { name: 'Soul (魂)', sp: 55, lv: 38 }
        ],
        aceBonus: '+15% daño en ataques con armas duales y +25% daño al ejecutar Support Attack junto a Xiaomu.',
        bio: 'Protagonista oficial de Namco x Capcom enviado a través de las distorsiones dimensionales. Serio, disciplinado y maestro de las katanas Karinka y Chirai junto a sus pistolas Gold y Silver, equilibra el humor constante de Xiaomu y Haken.'
      },
      {
        id: 'xiaomu-ef',
        name: 'Xiaomu',
        jp: '小牟',
        age: 765,
        rank: 'Agente Veterana de Shinra (Zorro Místico)',
        faction: 'Shinra (Namco x Capcom)',
        mainUnitId: 'reiji-xiaomu-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 172, rng: 186, hit: 204, evd: 208, def: 152, man: 192, sp: 158, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['765 Years of Wisdom (七六五の知恵)', 'Support Attack (援護攻撃)', 'SP Up', 'Spirit Barrier'],
        spirits: [
          { name: 'Trust (信頼)', sp: 20, lv: 1 },
          { name: 'Bless (祝福)', sp: 30, lv: 8 },
          { name: 'Cheer (応援)', sp: 25, lv: 14 },
          { name: 'Daunt (脱力)', sp: 30, lv: 21 },
          { name: 'Valor (熱血)', sp: 35, lv: 27 },
          { name: 'Love (愛)', sp: 60, lv: 39 }
        ],
        aceBonus: 'Regenera 10 SP por turno y otorga +10% EXP y dinero al grupo mientras permanece en la formación activa.',
        bio: 'Zorro místico de 765 años (guiño a Namco) y compañera inseparable de Reiji Arisu. Experta en romper la cuarta pared con referencias a juegos clásicos, aporta magia de apoyo, control de estados y combos versátiles.'
      },
      {
        id: 'kosmos-ef',
        name: 'KOS-MOS (Ver. 4)',
        jp: 'KOS-MOS Ver.4',
        age: 0,
        rank: 'Androide Anti-Gnosis (Vector)',
        faction: 'Vector Industries (Xenosaga)',
        mainUnitId: 'kosmos-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 188, rng: 196, hit: 216, evd: 182, def: 194, man: 188, sp: 144, refNote: 'Endless Frontier (NDS, 2008)' },
        skills: ['Hilbert Effect (ヒルベルト効果)', 'Heavy Guard Break', 'Prevail (底力 Nv.8)', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Strike (必中)', sp: 15, lv: 1 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 7 },
          { name: 'Mercy / Snipe', sp: 15, lv: 13 },
          { name: 'Spirit (気合)', sp: 25, lv: 20 },
          { name: 'Valor (熱血)', sp: 35, lv: 26 },
          { name: 'Soul (魂)', sp: 55, lv: 38 }
        ],
        aceBonus: 'Reduce un 25% todo daño recibido y su Overdrive X-BUSTER ignora las barreras y defensas de los jefes Einst.',
        bio: 'Androide de combate de Xenosaga Episode III despertada en Endless Frontier. Su precisión absoluta, enorme resistencia física y armamento de fase la convierten en la destructora de jefes más fiable del elenco original.'
      },
      {
        id: 'aledy-ef',
        name: 'Aledy Naash (EXCEED)',
        jp: 'アレディ・ナアシュ',
        age: 19,
        rank: 'Guerrero Shura / Protagonista EXCEED',
        faction: 'Reino Shura (Endless Frontier EXCEED)',
        mainUnitId: 'aledy-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 198, rng: 144, hit: 200, evd: 190, def: 178, man: 176, sp: 142, refNote: 'Endless Frontier EXCEED (NDS, 2010)' },
        skills: ['Shura Fighting Spirit (修羅の闘気)', 'Guard Crush (ガード破壊)', 'In-Fight (インファイト)', 'Double Support (EXCEED)'],
        spirits: [
          { name: 'Guts (根性)', sp: 20, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 5 },
          { name: 'Spirit (気合)', sp: 25, lv: 12 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 18 },
          { name: 'Valor (熱血)', sp: 35, lv: 25 },
          { name: 'Courage (勇気)', sp: 55, lv: 36 }
        ],
        aceBonus: 'Aumenta +25% el daño cuerpo a cuerpo contra enemigos con guardia rota y llena +20% extra el Frontier Gauge al rematar.',
        bio: 'Protagonista masculino de Endless Frontier EXCEED (2010). Discípulo del clan Shura encargado de escoltar a la princesa Neige Hausen; su estilo de combate rinde tributo directo a Folka Albark y el Ialdabaoth.'
      },
      {
        id: 'neige-ef',
        name: 'Neige Hausen (EXCEED)',
        jp: 'ネージュ・ハウゼン',
        age: 17,
        rank: 'Princesa de la Casa Hausen (EXCEED)',
        faction: 'Casa Hausen (Endless Frontier EXCEED)',
        mainUnitId: 'neige-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 176, rng: 184, hit: 206, evd: 212, def: 156, man: 188, sp: 156, refNote: 'Endless Frontier EXCEED (NDS, 2010)' },
        skills: ['Royal Grace (王家の気品)', 'Fairy Step (高回避)', 'Support Attack (援護攻撃)', 'SP Regenerate'],
        spirits: [
          { name: 'Focus (集中)', sp: 15, lv: 1 },
          { name: 'Trust (信頼)', sp: 20, lv: 6 },
          { name: 'Bless (祝福)', sp: 30, lv: 13 },
          { name: 'Cheer (応援)', sp: 25, lv: 19 },
          { name: 'Valor (熱血)', sp: 35, lv: 26 },
          { name: 'Love (愛)', sp: 60, lv: 38 }
        ],
        aceBonus: 'Aumenta en +15% la evasión de todo el grupo activo y otorga prioridad de turno tras usar un Spirit de apoyo.',
        bio: 'Co-protagonista de Endless Frontier EXCEED (2010). Princesa valiente e ingeniosa de la familia Hausen, vinculada a la realeza de Endless Frontier y equipada con una lanza-pistola de estilo Fairlion.'
      },
      {
        id: 'roar-ef',
        name: 'Fighter Roar / Kouta Azuma (EXCEED)',
        jp: 'ファイター・ロア (コウタ・アズマ)',
        age: 17,
        rank: 'Héroe Dimensional (Support EXCEED)',
        faction: 'Compatible Kaiser / EXCEED Support',
        mainUnitId: 'aledy-unit-ef',
        role: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 192, rng: 176, hit: 204, evd: 200, def: 172, man: 184, sp: 138, refNote: 'Endless Frontier EXCEED (NDS, 2010)' },
        skills: ['Heroic Support (援護特化)', 'Over Kaiser Impact', 'Armor Breaker', 'Prevail (底力)'],
        spirits: [
          { name: 'Guts (根性)', sp: 20, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 6 },
          { name: 'Accel (加速)', sp: 10, lv: 12 },
          { name: 'Spirit (気合)', sp: 25, lv: 19 },
          { name: 'Valor (熱血)', sp: 35, lv: 26 },
          { name: 'Courage (勇気)', sp: 55, lv: 37 }
        ],
        aceBonus: 'Como personaje Support en EXCEED, sus asistencias añaden efecto Armor Down automático y +30% de altura de juggle.',
        bio: 'El mítico Fighter Roar (Kouta Azuma de The Great Battle / SRW OG Gaiden) aparece en Endless Frontier EXCEED como personaje de apoyo especial (Support Character), reforzando el puente directo entre EXCEED y la cronología principal de OG.'
      },
      {
        id: 'kyon-ef',
        name: 'Kyon Feulion / Hennes',
        jp: 'キュオン・フーリオン (ヘネス)',
        age: 24,
        rank: 'Asesino del Orchestral Army / Serie W',
        faction: 'Orchestral Army',
        mainUnitId: 'arkgain-ef',
        role: 'enemy',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 192, rng: 174, hit: 202, evd: 196, def: 178, man: 180, sp: 140, refNote: 'Jefe Recurrente EF / EXCEED' },
        skills: ['Forced Evasion (強制回避)', 'Direct Motion Link', 'Prevail (底力 Nv.8)', 'Counter (カウンター)'],
        spirits: [
          { name: 'Focus (集中)', sp: 15, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 8 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 16 },
          { name: 'Spirit (気合)', sp: 25, lv: 22 },
          { name: 'Valor (熱血)', sp: 35, lv: 30 },
          { name: 'Soul (魂)', sp: 55, lv: 40 }
        ],
        aceBonus: 'Activa Forced Evasion con mayor frecuencia al recibir combos largos sin romper su barra de guardia.',
        bio: 'Rival y antagonista vinculado al Orchestral Army y al legado de Shadow-Mirror (junto a Hennes/Haken). Comanda la potencia del ArkGain y desafía al grupo en varios puntos críticos de la campaña.'
      },
      {
        id: 'w00-ef',
        name: 'W00 / T-elos',
        jp: 'W00 / T-elos',
        age: 0,
        rank: 'Prototipo Serie-W / Androide Rival',
        faction: 'Schlafen Celeste / Enemigos',
        mainUnitId: 'einst-regisseur-ef',
        role: 'enemy',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 194, rng: 190, hit: 214, evd: 198, def: 186, man: 190, sp: 150, refNote: 'Jefe Clímax EF' },
        skills: ['Phase Transfer', 'Forced Evasion (強制回避)', 'Prevail (底力 Nv.9)', 'Anti-Android Protocol'],
        spirits: [
          { name: 'Alert (ひらめき)', sp: 10, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 7 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 15 },
          { name: 'Spirit (気合)', sp: 25, lv: 23 },
          { name: 'Valor (熱血)', sp: 35, lv: 31 },
          { name: 'Soul (魂)', sp: 55, lv: 42 }
        ],
        aceBonus: 'Resiste estados alterados y contraataca con ráfagas de fase tras cada Forced Evasion.',
        bio: 'La enigmática unidad W00 (y la aparición oficial de T-elos de Xenosaga como contraparte oscura de KOS-MOS) aguarda en los niveles superiores de Schlafen Celeste como una de las batallas más exigentes de todo Endless Frontier.'
      },
      {
        id: 'ezel-ef',
        name: 'Ezel Granada',
        jp: 'エゼル・グラナダ',
        age: 28,
        rank: 'Comandante del Orchestral Army',
        faction: 'Orchestral Army',
        mainUnitId: 'ezel-unit-ef',
        role: 'enemy',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 182, rng: 186, hit: 204, evd: 192, def: 176, man: 194, sp: 146, refNote: 'Jefe Acto I–II EF' },
        skills: ['Commander (指揮官 Nv.3)', 'Forced Evasion (強制回避)', 'Prevail (底力 Nv.7)', 'Orchestral Tactics'],
        spirits: [
          { name: 'Focus (集中)', sp: 15, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 8 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 15 },
          { name: 'Daunt (脱力)', sp: 30, lv: 22 },
          { name: 'Valor (熱血)', sp: 35, lv: 30 },
          { name: 'Courage (勇気)', sp: 55, lv: 40 }
        ],
        aceBonus: 'Incrementa en +15% el ataque de sus unidades escolta mientras permanece en pie.',
        bio: 'Ambicioso estratega al frente del Orchestral Army que busca dominar Endless Frontier reactivando las armas de la nave Neverland y los portales Cross Gate.'
      },
      {
        id: 'regisseur-ef',
        name: 'Einst Regisseur (Núcleo)',
        jp: 'アインストレジセイア',
        age: 0,
        rank: 'Entidad Einst Suprema',
        faction: 'Einst / Schlafen Celeste',
        mainUnitId: 'einst-regisseur-ef',
        role: 'enemy',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        stats: { mel: 204, rng: 206, hit: 220, evd: 170, def: 215, man: 200, sp: 180, refNote: 'Jefe Final EF' },
        skills: ['Einst Regeneration (HP回復)', 'Heavy Mass (Peso Colosal)', 'Forced Evasion (強制回避)', 'Prevail (底力 Nv.9)'],
        spirits: [
          { name: 'Strike (必中)', sp: 15, lv: 1 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 10 },
          { name: 'Guts (根性)', sp: 20, lv: 18 },
          { name: 'Spirit (気合)', sp: 25, lv: 25 },
          { name: 'Valor (熱血)', sp: 35, lv: 35 },
          { name: 'Soul (魂)', sp: 55, lv: 45 }
        ],
        aceBonus: 'Recupera HP cada turno y reduce a la mitad la altura de los lanzamientos aéreos estándar.',
        bio: 'Manifestación suprema de la conciencia Einst dentro de Schlafen Celeste. Su derrota evita el colapso dimensional entre Endless Frontier y el universo Original Generation.'
      },
      {
        id: 'john-moses-ef',
        name: 'John Moses',
        jp: 'ジョン・モーゼス',
        age: 48,
        rank: 'Padre Adoptivo de Haken / Ex-Piloto',
        faction: 'Lost Herencia',
        mainUnitId: 'gespenst-phantom-ef',
        role: 'npc',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 168, rng: 172, hit: 190, evd: 166, def: 164, man: 182, sp: 120, refNote: 'NPC Clave — Lost Herencia' },
        skills: ['Mechanic Master (整備士)', 'Commander (指揮官 Nv.2)', 'Veteran Instinct', 'Prevail (底力)'],
        spirits: [
          { name: 'Focus (集中)', sp: 15, lv: 1 },
          { name: 'Strike (必中)', sp: 15, lv: 6 },
          { name: 'Trust (信頼)', sp: 20, lv: 12 },
          { name: 'Guard (鉄壁)', sp: 25, lv: 18 },
          { name: 'Cheer (応援)', sp: 25, lv: 25 },
          { name: 'Valor (熱血)', sp: 35, lv: 34 }
        ],
        aceBonus: 'Mantiene operativo el Gespenst Phantom y aporta soporte logístico en el asentamiento de Lost Herencia.',
        bio: 'Antiguo cazarrecompensas y mecánico de Lost Herencia que encontró al joven Haken entre los restos de la nave Zeit Krokodil y lo crió como su hijo, enseñándole a usar el revólver-espada y a sobrevivir en la frontera.'
      },
      {
        id: 'marion-ef',
        name: 'Dra. Marion Radom / Registro Cross Gate',
        jp: 'マリオン・ラドム (クロスゲート記録)',
        age: 42,
        rank: 'Ingeniera ATX / Vínculo Cross Gate',
        faction: 'Proyecto ATX / Legado OG',
        mainUnitId: 'alteisen-nacht-ef',
        role: 'npc',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 110, rng: 120, hit: 160, evd: 130, def: 140, man: 205, sp: 145, refNote: 'NPC / Lore Cross Gate' },
        skills: ['ATX Chief Engineer', 'Cross Gate Archive', 'Analyze (解析)', 'Mechanic Support'],
        spirits: [
          { name: 'Analyze (偵察)', sp: 10, lv: 1 },
          { name: 'Trust (信頼)', sp: 20, lv: 6 },
          { name: 'Cheer (応援)', sp: 25, lv: 12 },
          { name: 'Bless (祝福)', sp: 30, lv: 18 },
          { name: 'Faith (絆)', sp: 40, lv: 26 },
          { name: 'Resupply (補給)', sp: 45, lv: 35 }
        ],
        aceBonus: 'Sus planos originales del Alteisen y Weissritter son la base directa de las versiones Nacht y Abend en Endless Frontier.',
        bio: 'Figura clave en el trasfondo técnico del Proyecto ATX y de los registros dimensionales llegados a Endless Frontier a través del Cross Gate. Sus diseños explican el origen del Alteisen Nacht, el Weissritter Abend y la tecnología de los Personal Troopers.'
      }
    ],

    // -------------------------------------------------------------------------
    // 3 ARCOS COMPLETOS (13 ESCENARIOS)
    // -------------------------------------------------------------------------
    arcs: [
      {
        id: 'ef-arc-1',
        label: 'Arco I: Lost Herencia, El Despertar de Aschen y Kaguya',
        scenarios: [
          { id: 'ef-01', num: 'Cap. 01', name: 'Ruinas del Zeit Krokodil (Lost Herencia)', boss: 'Escuadrón de Exploración Orchestral', bm: 'Aprende el ritmo de los combos aéreos (Juggle) y activa el primer Cancel Bonus de Haken.' },
          { id: 'ef-02', num: 'Cap. 02', name: 'El Despertar de W07: Aschen Brödel', boss: 'Centinela de la Nave Neverland', bm: 'Despierta a Aschen en el interior de la nave estrellada y coordina el primer Support Attack.' },
          { id: 'ef-03', num: 'Cap. 03', name: 'La Princesa de la Zankantou (Kagura Amahara)', boss: 'Guardia Corrupta de Kagura', bm: 'Recluta a Kaguya Nanbu y domina el lanzamiento vertical con Swallow\'s Nest.' },
          { id: 'ef-04', num: 'Cap. 04', name: 'El Abanico de Suzuka-hime y Jyaki-GUN-Oh', boss: 'Ezel Granada (Primer Encuentro)', bm: 'Incorpora a Suzuka-hime y usa su velocidad para agotar la barra de Forced Evasion de Ezel.' },
          { id: 'ef-05', num: 'Cap. 05', name: 'Visitantes de Otro Mundo: Reiji, Xiaomu y KOS-MOS', boss: 'Kyon Feulion / ArkGain (Avanzada)', bm: 'Reúne a los agentes de Shinra (Namco x Capcom) y a KOS-MOS (Xenosaga) tras la anomalía del Cross Gate.' }
        ]
      },
      {
        id: 'ef-arc-2',
        label: 'Arco II: El Cross Gate, Einst y la Caída de Schlafen Celeste',
        scenarios: [
          { id: 'ef-06', num: 'Cap. 06', name: 'El Secreto de los Cross Gates y el Alteisen Nacht', boss: 'Alteisen Nacht / Weissritter Abend (Prueba)', bm: 'Descubre la conexión de Lost Herencia con el universo Original Generation y la Serie W.' },
          { id: 'ef-07', num: 'Cap. 07', name: 'Asalto al Orchestral Army', boss: 'Ezel Granada (Forma Completa) & ArkGain', bm: 'Rompe la guardia de Ezel con Aschen/KOS-MOS y encadena Overdrives al 100% del Frontier Gauge.' },
          { id: 'ef-08', num: 'Cap. 08', name: 'Infiltración en la Fortaleza Volante Schlafen Celeste', boss: 'W00 / T-elos (Duelo de Androides)', bm: 'Enfrenta a T-elos con KOS-MOS en primera línea y protege al grupo con Guard/Trust.' },
          { id: 'ef-09', num: 'Cap. 09', name: 'El Corazón del Einst Regisseur', boss: 'Einst Regisseur (Jefe Final EF)', bm: 'Supera la regeneración Einst y el peso extremo del jefe final usando combos pesados + Valor/Soul.' }
        ]
      },
      {
        id: 'ef-arc-3',
        label: 'Arco III: Epílogo EXCEED (2010) y Conexión con Moon Dwellers',
        scenarios: [
          { id: 'ef-10', num: 'EXCEED 01', name: 'El Camino del Shura: Aledy Naash y Neige Hausen', boss: 'Vanguardia de los Reinos Fragmentados', bm: 'Domina el sistema mejorado de EXCEED: doble Support Attack y cambios de formación en pleno combo.' },
          { id: 'ef-11', num: 'EXCEED 02', name: 'Reencuentro en Endless Frontier & Fighter Roar', boss: 'Kyon Feulion / Hennes (EXCEED)', bm: 'Reúne al reparto clásico de EF1 con Aledy, Neige y el Support Character Fighter Roar.' },
          { id: 'ef-12', num: 'EXCEED 03', name: 'La Verdad de los W-Numbers y la Dimensión Paralela', boss: 'Jefe Supremo de EXCEED (Núcleo Dimensional)', bm: 'Desbloquea los ataques combinados definitivos de EXCEED y estabiliza los mundos.' },
          { id: 'ef-13', num: 'Epílogo OG', name: 'Salto a SRW OG: The Moon Dwellers (Gespenst Haken)', boss: 'Fury / Cross Gate Crisis', bm: 'Haken y Aschen cruzan el Cross Gate hacia el universo principal de OG pilotando el Gespenst Haken.' }
        ]
      }
    ],

    // -------------------------------------------------------------------------
    // NEW GAME+ Y LOGROS
    // -------------------------------------------------------------------------
    ngPlus: {
      title: 'New Game+, Mazmorra Secreta Post-Game y Expansión EXCEED',
      intro: 'Al completar Endless Frontier se desbloquea el ciclo New Game+ y el acceso a los jefes opcionales de mayor nivel, permitiendo perfeccionar armas definitivas, accesorios de combate y el 100% de la enciclopedia de ataques.',
      carryOver: [
        'Conserva dinero acumulado, inventario de accesorios clave, niveles de dominio y registros de bestiario/combos.',
        'Desbloquea el desafío contra los jefes opcionales de nivel máximo y pruebas de daño de 100+ golpes en el Frontier Gauge.',
        'En Endless Frontier EXCEED (2010) añade modo Extra con combates de exhibición contra versiones potenciadas de los jefes de ambos juegos.'
      ],
      checklist: [
        { id: 'ef-ng1', label: 'Forjar el arma definitiva de Haken Browning (Long Tomb / Night Fowl Final) y la Zankantou definitiva de Kaguya.' },
        { id: 'ef-ng2', label: 'Derrotar a los jefes opcionales secretos y a T-elos sin que caiga ningún aliado.' },
        { id: 'ef-ng3', label: 'Superar un combo de 100+ hits encadenando Support Attacks y Overdrive al 100% del Frontier Gauge.' },
        { id: 'ef-ng4', label: 'Completar el Arco EXCEED con Aledy, Neige y Fighter Roar como Support.' }
      ]
    },

    achievements: [
      { id: 'ef-ach1', title: 'As de Lost Herencia', desc: 'Ejecuta un combo de 50+ golpes con Cancel Bonus y remata con Rampage Specter de Haken.', pts: 25, tier: 'Bronce' },
      { id: 'ef-ach2', title: 'Código Lamia Activado', desc: 'Desbloquea todas las habilidades de Aschen Brödel (W07) y rompe la guardia de un jefe en un solo turno.', pts: 30, tier: 'Plata' },
      { id: 'ef-ach3', title: 'Cruces del Multiverso', desc: 'Reúne en el mismo equipo activo a Haken, Reiji, Xiaomu y KOS-MOS.', pts: 30, tier: 'Plata' },
      { id: 'ef-ach4', title: 'Más Allá del X-BUSTER', desc: 'Derrota a T-elos / W00 en las profundidades de Schlafen Celeste.', pts: 40, tier: 'Oro' },
      { id: 'ef-ach5', title: 'Heredero del Shura (EXCEED)', desc: 'Ejecuta el Overdrive definitivo de Aledy Naash con doble Support Attack en Endless Frontier EXCEED.', pts: 40, tier: 'Oro' },
      { id: 'ef-ach6', title: 'Guardián del Cross Gate', desc: 'Completa Endless Frontier (Derrotando a Einst Regisseur) y todos los secretos post-game.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y BASE AKURASU-GRADE (6 SECRETOS VERIFICADOS)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.ef = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'ef1', label: 'Endless Frontier (2008)' },
    { id: 'exceed', label: 'Endless Frontier EXCEED (2010)' },
    { id: 'postgame', label: 'Post-Game & Conexión OG' }
  ];

  NS.SECRETS_DB.ef = [
    {
      id: 'ef-sec-ultimate-weapons',
      name: 'Armas Definitivas de Haken y Kaguya (Night Fowl Final / Zankantou Suprema)',
      category: 'Arma',
      routeId: 'ef1',
      route: 'Endless Frontier (2008)',
      chapterNum: 8,
      chapterLabel: 'Cap. 08 (Schlafen Celeste)',
      triggerStage: 'Exploración de cofres bloqueados en Lost Herencia y Kagura Amahara',
      obtainStage: 'Antes del asalto final en Schlafen Celeste (Cap. 08)',
      prereqs: 'Conseguir la llave de seguridad avanzada en la segunda mitad de la campaña y haber reclutado al grupo completo.',
      conditions: 'Regresar a las cámaras selladas del Zeit Krokodil (Lost Herencia) y del santuario de Kagura Amahara para derrotar a los guardianes de élite y abrir los cofres de armas definitivas.',
      tacticalTips: 'Equipa accesorios de resistencia a estados alterados antes de abrir los cofres trampa; el salto de ATK en Haken y Kaguya acelera enormemente el combate contra Einst Regisseur.',
      missConsequence: 'Si entras al combate final sin regresar a las cámaras selladas, pierdes el pico máximo de daño físico para el clímax.',
      unitId: 'night-fowl-ef',
      status: 'Verified',
      source: 'Akurasu Endless Frontier Wiki / GameFAQs Equipment FAQ',
      steps: [
        { cap: 6, capLabel: 'Cap. 06', routeId: 'ef1', kind: 'trigger', action: 'Obtener la tarjeta/llave de acceso de nivel alto tras estabilizar el Cross Gate.' },
        { cap: 8, capLabel: 'Cap. 08', routeId: 'ef1', kind: 'trigger', action: 'Regresar a las cámaras selladas de Lost Herencia y Kagura Amahara antes de cruzar el punto sin retorno.' },
        { cap: 8, capLabel: 'Cap. 08', routeId: 'ef1', kind: 'obtain', action: 'Derrotar a los guardianes de cofre y reclamar las armas definitivas de Haken y Kaguya.' }
      ]
    },
    {
      id: 'ef-sec-telos-boss',
      name: 'Duelo Opcional y Recompensa Secreta de T-elos / W00',
      category: 'Jefe Secreto / Accesorio',
      routeId: 'ef1',
      route: 'Endless Frontier (2008)',
      chapterNum: 8,
      chapterLabel: 'Cap. 08',
      triggerStage: 'Niveles superiores de Schlafen Celeste',
      obtainStage: 'Tras derrotar a T-elos / W00',
      prereqs: 'Tener a KOS-MOS en el grupo y explorar las salas opcionales de Schlafen Celeste.',
      conditions: 'Activar el enfrentamiento contra T-elos / W00 con KOS-MOS en el equipo activo y derrotarla para obtener el accesorio exclusivo de alta potencia y diálogos secretos de Xenosaga.',
      tacticalTips: 'T-elos tiene altísima velocidad y Forced Evasion: abre con Suzuka para gastar su evasión, rompe su guardia con Aschen/KOS-MOS y remata con X-BUSTER + Valor.',
      missConsequence: 'Te pierdes el mejor accesorio defensivo/ofensivo para androides y uno de los diálogos crossover más icónicos del juego.',
      unitId: 'kosmos-unit-ef',
      status: 'Verified',
      source: 'Akurasu Endless Frontier Wiki',
      steps: [
        { cap: 5, capLabel: 'Cap. 05', routeId: 'ef1', kind: 'trigger', action: 'Reclutar a KOS-MOS Ver. 4 tras el evento dimensional del Cross Gate.' },
        { cap: 8, capLabel: 'Cap. 08', routeId: 'ef1', kind: 'trigger', action: 'Desplegar a KOS-MOS en la formación principal dentro de Schlafen Celeste y activar la sala secreta.' },
        { cap: 8, capLabel: 'Cap. 08', routeId: 'ef1', kind: 'obtain', action: 'Derrotar a T-elos / W00 para obtener el accesorio exclusivo y desbloquear su entrada completa.' }
      ]
    },
    {
      id: 'ef-sec-hidden-supports',
      name: 'Support Attacks Ocultos y Sincronías Especiales (Haken + Aschen / Reiji + Xiaomu)',
      category: 'Habilidad / Combo',
      routeId: 'ef1',
      route: 'Endless Frontier (2008)',
      chapterNum: 7,
      chapterLabel: 'Cap. 06–07',
      triggerStage: 'Subir niveles de vínculo y completar cadenas de combate en equipo',
      obtainStage: 'Cap. 07 (Antes de Schlafen Celeste)',
      prereqs: 'Colocar en pares de Support a Haken/Aschen, Kaguya/Suzuka y Reiji/Xiaomu durante al menos 15 combates.',
      conditions: 'Alcanzar Nivel 30+ con las parejas canónicas y activar el Support Attack justo en el pico de altura de un Cancel Bonus para disparar líneas de voz y bonificaciones ocultas de daño.',
      tacticalTips: 'Reiji + Xiaomu y Haken + Aschen poseen animaciones y tiempos de caída sincronizados que facilitan encadenar 60+ golpes sin que el enemigo toque el suelo.',
      missConsequence: 'Tu daño por turno cae notablemente contra jefes con regeneración de HP.',
      unitId: 'reiji-xiaomu-unit-ef',
      status: 'Verified',
      source: 'GameFAQs Endless Frontier Combo Guide',
      steps: [
        { cap: 5, capLabel: 'Cap. 05', routeId: 'ef1', kind: 'trigger', action: 'Asignar a las parejas canónicas en la ranura de Support Attack en el menú de formación.' },
        { cap: 7, capLabel: 'Cap. 07', routeId: 'ef1', kind: 'obtain', action: 'Alcanzar Nv. 30+ y encadenar Cancel Bonus + Support Attack para maximizar el multiplicador del Frontier Gauge.' }
      ]
    },
    {
      id: 'ef-sec-exceed-roar',
      name: 'Desbloqueo de Fighter Roar & Support Characters Secretos (EXCEED)',
      category: 'Personaje Support',
      routeId: 'exceed',
      route: 'Endless Frontier EXCEED (2010)',
      chapterNum: 11,
      chapterLabel: 'EXCEED Cap. 02',
      triggerStage: 'Misiones secundarias dimensionales en EXCEED',
      obtainStage: 'Mitad de campaña de Endless Frontier EXCEED',
      prereqs: 'Avanzar en la campaña de Aledy Naash y Neige Hausen y visitar las grietas dimensionales opcionales.',
      conditions: 'Completar el evento de encuentro con Fighter Roar (Kouta Azuma) y otros aliados clásicos (como Momo o Saya) para desbloquear sus ranuras de Support Attack en EXCEED.',
      tacticalTips: 'Fighter Roar añade debilitamiento de armadura (Armor Down) y elevación instantánea, ideal para abrir los combos pesados de Aledy.',
      missConsequence: 'Pierdes uno de los mejores Support Attacks de ruptura de guardia de todo EXCEED.',
      unitId: 'aledy-unit-ef',
      status: 'Verified',
      source: 'Akurasu Endless Frontier EXCEED Wiki',
      steps: [
        { cap: 10, capLabel: 'EXCEED 01', routeId: 'exceed', kind: 'trigger', action: 'Superar el arco inicial de Aledy y Neige y habilitar el mapa completo de portales.' },
        { cap: 11, capLabel: 'EXCEED 02', routeId: 'exceed', kind: 'obtain', action: 'Completar el encuentro dimensional de Fighter Roar para añadirlo permanentemente al elenco Support.' }
      ]
    },
    {
      id: 'ef-sec-optional-superboss',
      name: 'Jefe Opcional Supremo Post-Game (Duelo de Maestros & ArkGain Dorado)',
      category: 'Jefe Opcional',
      routeId: 'postgame',
      route: 'Post-Game & Conexión OG',
      chapterNum: 9,
      chapterLabel: 'Post-Game / NG+',
      triggerStage: 'Cámara oculta tras completar el juego una vez',
      obtainStage: 'Victoria en la arena secreta Post-Game',
      prereqs: 'Guardar los datos Clear Data tras derrotar al Einst Regisseur (o completar EXCEED).',
      conditions: 'Acceder a la cámara secreta del post-game con el equipo a Nivel 55+ y vencer al jefe opcional supremo para obtener el Emblema de la Frontera Infinita (SP Regen + Ataque Máximo).',
      tacticalTips: 'Lleva al menos 20 objetos de recuperación de SP y usa Daunt de Xiaomu o Guard de KOS-MOS para sobrevivir a su Overdrive de turno completo.',
      missConsequence: 'No obtienes el emblema definitivo para las partidas de New Game+.',
      unitId: 'arkgain-ef',
      status: 'Verified',
      source: 'Akurasu Endless Frontier / EXCEED Post-Game Guide',
      steps: [
        { cap: 9, capLabel: 'Clear Data', routeId: 'postgame', kind: 'trigger', action: 'Derrotar al Einst Regisseur y cargar la partida marcada como Clear.' },
        { cap: 9, capLabel: 'Post-Game', routeId: 'postgame', kind: 'obtain', action: 'Vencer al jefe opcional supremo para reclamar el Emblema de la Frontera Infinita.' }
      ]
    },
    {
      id: 'ef-sec-moon-dwellers-link',
      name: 'Conexión Canónica de Haken y Aschen con SRW OG: The Moon Dwellers',
      category: 'Evento / Lore OG',
      routeId: 'postgame',
      route: 'Post-Game & Conexión OG',
      chapterNum: 13,
      chapterLabel: 'Epílogo OG (2016)',
      triggerStage: 'Cierre de Endless Frontier EXCEED → SRW OG: The Moon Dwellers',
      obtainStage: 'Escenario de llegada del Gespenst Haken en Moon Dwellers',
      prereqs: 'Conocer el origen de Haken (W-Series basado en Kyosuke/Excellen) y el despertar de Aschen (W07).',
      conditions: 'Tras los eventos de Endless Frontier y EXCEED, una fluctuación del Cross Gate transporta a Haken y Aschen al universo principal de Original Generation, donde pilotan el Gespenst Haken junto al ATX Team (Kyosuke y Excellen) y Lamia Loveless.',
      tacticalTips: 'En The Moon Dwellers, Haken mantiene su personalidad de Endless Frontier, sus diálogos únicos con Kyosuke/Excellen y su ataque definitivo Rampage Specter adaptado a escala Personal Trooper.',
      missConsequence: 'Indispensable para comprender cómo Endless Frontier pasa de spin-off a pieza 100% canónica del multiverso OG.',
      unitId: 'gespenst-phantom-ef',
      status: 'Verified',
      source: 'SRW OG: The Moon Dwellers Official Lore / Perfect File',
      steps: [
        { cap: 12, capLabel: 'EXCEED Fin', routeId: 'postgame', kind: 'trigger', action: 'Estabilizar el Cross Gate al final de Endless Frontier EXCEED.' },
        { cap: 13, capLabel: 'Moon Dwellers', routeId: 'postgame', kind: 'obtain', action: 'Haken y Aschen debutan en la línea principal OG a bordo del Gespenst Haken con Rampage Specter.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE UNIDADES Y PILOTOS (ES5)
  // ---------------------------------------------------------------------------
  NS.UNIT_RECOMMENDATIONS['ef:night-fowl-ef'] = {
    priority: 'MÁXIMA — Protagonista Equilibrado + Rematador Rampage Specter',
    upgrades: [
      { stat: 'Arma Principal (Night Fowl)', why: 'Haken es fijo en casi toda la campaña; cada mejora de ATK multiplica sus 5 slots de combo.' },
      { stat: 'Accesorios de Crítico / Frontier Gauge', why: 'Jackpot y Best Flush generan altísimos picos de crítico y llenan el medidor rápidamente.' },
      { stat: 'Orden de Combo (Cancel Bonus)', why: 'Encadena Texas Hold\'em → Five Stud → Best Flush con cancelación exacta para sumar +15% de daño.' }
    ],
    parts: 'Amuletos de Crítico +20%, Booster de Velocidad o Emblema de la Frontera Infinita.',
    verdict: 'Núcleo indiscutible del equipo: versatilidad total, excelente juggle medio y el mejor remate temático.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:alteisen-nacht-ef'] = {
    priority: 'ALTA — Potencia Bruta & Homenaje ATX',
    upgrades: [
      { stat: 'Blindaje / HP', why: 'Diseñado para resistir golpes frontales sin retroceder.' },
      { stat: 'Revolving Stake & Shishioh Blade', why: 'Sus mejores herramientas de perforación contra jefes pesados.' }
    ],
    parts: 'Chobham Armor / Refuerzos de Daño Cuerpo a Cuerpo.',
    verdict: 'Icono visual de Endless Frontier que fusiona la brutalidad del Alteisen con la espada Shishioh Blade.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:abend-ef'] = {
    priority: 'ALTA — Alta Movilidad & Fuego de Cobertura',
    upgrades: [
      { stat: 'Movilidad / Evasión', why: 'Su agilidad aérea y su Partisan Launcher dominan la distancia media.' },
      { stat: 'EN / Precisión', why: 'Garantiza impactos críticos consistentes contra enemigos rápidos.' }
    ],
    parts: 'Tesla Drive / Sensores de Precisión.',
    verdict: 'Contraparte elegante y veloz del Weissritter, pareja natural del Alteisen Nacht.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:arkgain-ef'] = {
    priority: 'MEDIA-ALTA — Coloso de Combate Cercano',
    upgrades: [
      { stat: 'HP y Armadura', why: 'Su regeneración pasiva escala brutalmente con defensa alta.' },
      { stat: 'Kirin (Overdrive)', why: 'Uno de los ataques cuerpo a cuerpo más temibles de la frontera.' }
    ],
    parts: 'Generadores de EN / Mejoras de Daño Melee.',
    verdict: 'Heredero temible del Soulgain; exige respetar su guardia y Forced Evasion cuando aparece como jefe.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:aschen-unit-ef'] = {
    priority: 'MÁXIMA — Destructora de Guardia (Guard Break)',
    upgrades: [
      { stat: 'Arma (Cuchillas W07)', why: 'Demon Blade y Genbu Spike destrozan la barra de guardia de jefes pesados.' },
      { stat: 'Defensa / SP', why: 'Permite mantener Guard y Valor activos contra los jefes de Schlafen Celeste.' }
    ],
    parts: 'Chips de Guard Break + Potenciadores de Crítico.',
    verdict: 'Imprescindible contra jefes con defensa alta; sin su Guard Break los combates largos se complican.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:kaguya-unit-ef'] = {
    priority: 'ALTA — Juggle Aéreo + Sanadora Principal',
    upgrades: [
      { stat: 'Espada Zankantou', why: 'Mantiene en el aire incluso a enemigos medianos-pesados con facilidad.' },
      { stat: 'SP Máximo', why: 'Sostiene Trust, Faith y Love para salvar al equipo tras Overdrives enemigos.' }
    ],
    parts: 'Amuletos de SP Regen + Talismán de Velocidad.',
    verdict: 'El seguro de vida del grupo y la mejor compañera de combo para mantener enemigos flotando.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:suzuka-unit-ef'] = {
    priority: 'ALTA — Abridora de Turno & Generadora de Frontier Gauge',
    upgrades: [
      { stat: 'Velocidad (SPD)', why: 'Actuar siempre primera te permite drenar la Forced Evasion del jefe antes de que peguen tus pesados.' },
      { stat: 'Abanico / Jyaki-GUN-Oh', why: 'Sus ataques multi-hit disparan el contador de golpes por encima de 40 en un solo turno.' }
    ],
    parts: 'Accesorios de Velocidad + Ganancia de Frontier Gauge.',
    verdict: 'La mejor iniciadora de combate de todo Endless Frontier.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:kosmos-unit-ef'] = {
    priority: 'MÁXIMA — Tanque Táctico & Daño Anti-Jefes',
    upgrades: [
      { stat: 'Armamento de Fase (X-BUSTER)', why: 'Mayor daño bruto sostenido contra Einst Regisseur y T-elos.' },
      { stat: 'Armadura / HP', why: 'Absorbe golpes que derribarían a personajes ligeros.' }
    ],
    parts: 'Blindaje Pesado + Accesorios de Ataque Ranged.',
    verdict: 'La unidad más sólida del endgame de Endless Frontier.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:aledy-unit-ef'] = {
    priority: 'MÁXIMA (EXCEED) — Rey del Daño Melee',
    upgrades: [
      { stat: 'Guanteletes Shura', why: 'Su daño cuerpo a cuerpo con Guard Crush lidera el DPS de EXCEED.' },
      { stat: 'Sincronía con Support Doble', why: 'Combina Fighter Roar + Neige para mantener a cualquier jefe en el aire.' }
    ],
    parts: 'Guantes de Ataque Melee + Emblemas de Crítico.',
    verdict: 'El motor ofensivo absoluto de Endless Frontier EXCEED.'
  };

  NS.UNIT_RECOMMENDATIONS['ef:neige-unit-ef'] = {
    priority: 'ALTA (EXCEED) — Evasión, Velocidad y Soporte Real',
    upgrades: [
      { stat: 'Lanza-Pistola Hausen', why: 'Cubre tanto rango medio como lanzamientos rápidos.' },
      { stat: 'SP y Velocidad', why: 'Mantiene activos Bless, Cheer y Trust sin sacrificar ritmo de combo.' }
    ],
    parts: 'Accesorios de Evasión + SP Regen.',
    verdict: 'Equilibra perfectamente la agresividad de Aledy con soporte y agilidad.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:haken-ef'] = {
    role: 'Líder Versátil / Rematador de Overdrive',
    skills: [
      { skill: 'Cancel Bonus', why: 'Domina el timing de cancelación antes del último impacto de cada técnica para sumar +15% de daño.' },
      { skill: 'Valor / Soul', why: 'Guarda su SP para activar Soul antes de lanzar Rampage Specter al 100% del Frontier Gauge.' }
    ],
    stats: 'Prioriza ATK y SPD para asegurar que Haken actúe justo después de Suzuka.',
    secretTip: 'Busca su arma definitiva en la cámara sellada de Lost Herencia antes de entrar al clímax de Schlafen Celeste.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:kaguya-ef'] = {
    role: 'Sanadora Principal / Elevadora de Juggle',
    skills: [
      { skill: 'Trust / Faith / Love', why: 'Única fuente constante de curación masiva de grupo durante batallas de desgaste.' },
      { skill: 'Swallow\'s Nest', why: 'Úsalo al inicio de su cadena para levantar incluso a enemigos semipesados.' }
    ],
    stats: 'SP y ATK; un poco de DEF ayuda a que nunca caiga antes de curar.',
    secretTip: 'Su Zankantou definitiva en Kagura Amahara dispara drásticamente su daño contra los Einst.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:aschen-ef'] = {
    role: 'Rompe-Guardias / Apoyo Crítico de Haken',
    skills: [
      { skill: 'Guard Break', why: 'Imprescindible para abrir la defensa de Ezel, ArkGain y Einst Regisseur.' },
      { skill: 'Guard / Alert', why: 'Garantiza su supervivencia en primera línea contra contraataques.' }
    ],
    stats: 'ATK y DEF equilibrados; aprovecha sus ataques rápidos en cadena.',
    secretTip: 'Emparejarla en Support Attack con Haken activa sinergias de caída limpias y diálogos exclusivos.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:suzuka-ef'] = {
    role: 'Iniciadora de Velocidad / Generadora de Medidor',
    skills: [
      { skill: 'First Strike', why: 'Gasta la barra de Forced Evasion de los jefes al comienzo de cada ronda.' },
      { skill: 'Combo Multi-Hit', why: 'Eleva el Frontier Gauge casi al máximo en un solo turno bien encadenado.' }
    ],
    stats: 'SPD al máximo y accesorios de generación de Frontier Gauge.',
    secretTip: 'Usa Cheer de Suzuka en los jefes opcionales para acelerar el leveleo hacia Nivel 55+.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:reiji-ef'] = {
    role: 'DPS Mixto / Especialista en Support con Xiaomu',
    skills: [
      { skill: 'Shinra Combat Arts', why: 'Cadenas muy estables que rara vez dejan caer al enemigo al suelo.' },
      { skill: 'Valor / Soul', why: 'Excelente candidato secundario para ejecutar el Overdrive del turno.' }
    ],
    stats: 'ATK y HIT para mantener combos constantes contra enemigos esquivos.',
    secretTip: 'Combina a Reiji y Xiaomu en la misma rotación para activar sus líneas y bonificaciones de Shinra.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:xiaomu-ef'] = {
    role: 'Soporte Táctico / Economía (Bless & Cheer)',
    skills: [
      { skill: 'Daunt (脱力)', why: 'Reduce la presión de los jefes más agresivos en Schlafen Celeste.' },
      { skill: 'Bless / Cheer', why: 'Duplica dinero y experiencia en jefes clave para financiar el equipo definitivo.' }
    ],
    stats: 'SP y SPD para lanzar Spirits de apoyo antes de que ataquen los demás.',
    secretTip: 'Su regeneración de SP la vuelve la mejor usuaria de Bless/Cheer en sesiones largas de farmeo.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:kosmos-ef'] = {
    role: 'Tanque Pesado / Destructora de Jefes Einst',
    skills: [
      { skill: 'X-BUSTER', why: 'Uno de los Overdrives más potentes y seguros de todo el cartucho.' },
      { skill: 'Guard + Prevail', why: 'Soporta los ataques definitivos de Einst Regisseur y T-elos sin pestañear.' }
    ],
    stats: 'ATK y DEF; compensa su menor velocidad con accesorios de SPD si deseas que actúe antes.',
    secretTip: 'Llévala obligatoriamente en el equipo activo al explorar Schlafen Celeste para el evento secreto de T-elos.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:aledy-ef'] = {
    role: 'Vanguardia Shura / Máximo DPS en EXCEED',
    skills: [
      { skill: 'Guard Crush', why: 'Destruye guardias en un par de golpes y abre ventanas para combos de 80+ hits.' },
      { skill: 'Courage / Valor', why: 'Convierte su Haoh-Ken en el mayor golpe individual de EXCEED.' }
    ],
    stats: 'ATK y HP; acompañado por Fighter Roar como Support se vuelve imparable.',
    secretTip: 'Aprovecha la mecánica de cambio de personaje en pleno combo (EXCEED) para pasar de Neige a Aledy sin perder altura.'
  };

  NS.PILOT_RECOMMENDATIONS['ef:neige-ef'] = {
    role: 'Soporte Rápido / Control Aéreo en EXCEED',
    skills: [
      { skill: 'Royal Heartbreaker', why: 'Mantiene al enemigo a altura media perfecta para enlazar el Support Attack de Aledy.' },
      { skill: 'Trust / Bless', why: 'Asegura la supervivencia y economía de toda la campaña EXCEED.' }
    ],
    stats: 'SPD, EVD y SP.',
    secretTip: 'Abre siempre con Neige o Suzuka antes de relevar a Aledy para maximizar el daño del turno.'
  };

  // ---------------------------------------------------------------------------
  // 4. LORE COMPLETO (STORY ACTS, KEY CHARACTERS, FACTIONS, CHRONOLOGY)
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.ef = [
    {
      act: 'ACTO I — LOST HERENCIA Y LA FRONTERA INFINITA',
      title: 'El Despertar de Aschen (W07) y la Reunión de Mundos',
      chapters: 'Caps. 01–05',
      summary: 'En Endless Frontier, un mundo compuesto por fragmentos de dimensiones unidas por los misteriosos Cross Gates, el cazarrecompensas Haken Browning explora la nave estrellada Neverland (Zeit Krokodil) y despierta a la androide W07 Aschen Brödel. Pronto se unen la princesa Kaguya Nanbu, Suzuka-hime y visitantes de otras dimensiones: Reiji Arisu, Xiaomu (Namco x Capcom) y KOS-MOS (Xenosaga).'
    },
    {
      act: 'ACTO II — SCHLAFEN CELESTE Y LA AMENAZA EINST',
      title: 'El Legado de Shadow-Mirror y el Einst Regisseur',
      chapters: 'Caps. 06–09',
      summary: 'El grupo descubre que el Orchestral Army de Ezel Granada manipula tecnología procedente de la dimensión Shadow-Mirror (incluyendo los prototipos Alteisen Nacht, Weissritter Abend y ArkGain) y que Haken es en realidad un ser creado con el legado genético de la Serie W. Tras vencer a T-elos/W00 en la fortaleza volante Schlafen Celeste, derrotan al núcleo del Einst Regisseur para salvar el mundo.'
    },
    {
      act: 'ACTO III — ENDLESS FRONTIER EXCEED (2010) Y MOON DWELLERS',
      title: 'Aledy, Neige y el Puente Definitivo hacia Original Generation',
      chapters: 'EXCEED 01–03 & Epílogo OG',
      summary: 'En la secuela Endless Frontier EXCEED (2010), el guerrero Shura Aledy Naash y la princesa Neige Hausen unen fuerzas con Haken, Aschen, Kaguya, Suzuka, Reiji, Xiaomu, KOS-MOS y Fighter Roar para resolver una nueva crisis dimensional. Años más tarde, Haken y Aschen cruzan oficialmente el Cross Gate hacia la cronología principal en SRW OG: The Moon Dwellers (2016) a bordo del Gespenst Haken.'
    }
  ];

  NS.LORE_DB.keyCharacters.ef = [
    { name: 'Haken Browning', role: 'Protagonista', faction: 'Lost Herencia', pilotId: 'haken-ef', importance: 'Cazarrecompensas nacido del proyecto W-Series con el legado de Kyosuke y Excellen; puente directo con SRW OG: The Moon Dwellers.' },
    { name: 'Kaguya Nanbu', role: 'Co-Protagonista', faction: 'Kagura Amahara', pilotId: 'kaguya-ef', importance: 'Princesa de la Casa Nanbu que blande la Zankantou portátil y sostiene al equipo con Spirits curativos.' },
    { name: 'Aschen Brödel (W07)', role: 'Heroína / Androide W07', faction: 'Lost Herencia / Schlafen Celeste', pilotId: 'aschen-ef', importance: 'Androide hermana de Lamia Loveless (W17) y compañera inseparable de Haken hasta Moon Dwellers.' },
    { name: 'Suzuka-hime', role: 'Aliada Clave', faction: 'Kagura Amahara', pilotId: 'suzuka-ef', importance: 'Princesa demonio de altísima velocidad respaldada por su marioneta mecánica Jyaki-GUN-Oh.' },
    { name: 'Reiji Arisu & Xiaomu', role: 'Invitados Oficiales', faction: 'Shinra (Namco x Capcom)', pilotId: 'reiji-ef', importance: 'Agentes dimensionales de Namco x Capcom que consolidan el crossover de Monolith Soft.' },
    { name: 'KOS-MOS (Ver. 4)', role: 'Invitada Oficial', faction: 'Vector Industries (Xenosaga)', pilotId: 'kosmos-ef', importance: 'Androide anti-Gnosis de Xenosaga cuya rivalidad con T-elos protagoniza uno de los clímax de Schlafen Celeste.' },
    { name: 'Aledy Naash & Neige Hausen', role: 'Protagonistas EXCEED', faction: 'Reino Shura / Casa Hausen', pilotId: 'aledy-ef', importance: 'Nuevos héroes de Endless Frontier EXCEED (2010), rindiendo tributo al clan Shura y a la familia Hausen de OG.' }
  ];

  NS.LORE_DB.factions.ef = [
    { name: 'Grupo de Haken (Lost Herencia / Kagura Amahara)', type: 'Coalición Aliada', summary: 'Alianza de cazarrecompensas, princesas de Kagura Amahara, androides Serie-W y viajeros dimensionales de Shinra y Vector.' },
    { name: 'Orchestral Army', type: 'Antagonistas', summary: 'Ejército comandado por Ezel Granada que explota los restos de naves dimensionales, unidades Serie-W y el poder del ArkGain.' },
    { name: 'Einst & Schlafen Celeste', type: 'Amenaza Dimensional', summary: 'Entidad colectiva Einst vinculada al Cross Gate y a la crisis de SRW OG2, liderada por el Einst Regisseur.' },
    { name: 'Reino Shura & Casa Hausen (EXCEED)', type: 'Facciones de Secuela', summary: 'Facciones protagonistas de Endless Frontier EXCEED (2010) que expanden la mitología de la frontera y conectan con OG Gaiden.' }
  ];

  NS.LORE_DB.chronology.ef = [
    { era: '29 May 2008 (JP)', title: 'Lanzamiento de SRW OG Saga: Endless Frontier (NDS)', desc: 'Desarrollado por Monolith Soft; debut del sistema de combate de combos aéreos y del elenco encabezado por Haken Browning.' },
    { era: '28 Abr 2009 (NA)', title: 'Lanzamiento Oficial en Occidente por Atlus USA', desc: 'Uno de los pocos títulos de la saga OG traducidos oficialmente al inglés en Nintendo DS, con gran acogida entre fans de RPGs.' },
    { era: '25 Feb 2010 (JP)', title: 'Lanzamiento de Endless Frontier EXCEED (NDS)', desc: 'Secuela directa protagonizada por Aledy Naash y Neige Hausen, con doble Support Attack, cambio en combo y Fighter Roar.' },
    { era: '30 Jun 2016 (PS4/PS3)', title: 'Integración Canónica en SRW OG: The Moon Dwellers', desc: 'Haken Browning y Aschen Brödel cruzan el Cross Gate y se unen permanentemente a la línea principal OG en el Gespenst Haken.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA TÁCTICA GAMEFAQS-GRADE (SISTEMA COMBO / FORCED EVASION / EXCEED)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.ef = {
    meta: {
      difficulty: 'Media–Alta (Curva exigente contra jefes con Forced Evasion)',
      playtime: '35–45 h (EF1) · +40 h (EXCEED y Post-Game)',
      coreMechanic: 'Juggle Combo System + Forced Evasion + Frontier Gauge + Support Attack Chaining',
      overview: 'A diferencia de los SRW tácticos de casillas, Endless Frontier es un RPG por turnos con combate de combos aéreos en tiempo real heredado de Namco x Capcom. Tu éxito no depende solo del nivel, sino de gestionar la altura de caída de cada enemigo (peso ligero/medio/pesado), vaciar su barra de Forced Evasion antes de comprometer tus golpes grandes, encadenar Support Attacks y disparar Overdrives al 100% del Frontier Gauge.',
      goldenRules: [
        'Nunca lances tu cadena principal ni un Support Attack mientras el jefe tenga la barra de Forced Evasion llena: esquivará a mitad del combo y cortará tu daño. Usa primero a Suzuka o un ataque rápido para vaciarla.',
        'Ajusta el orden de los 5 slots de ataque según el PESO del enemigo: contra jefes pesados (ArkGain / Einst Regisseur), empieza con ataques de gran elevación (Swallow\'s Nest, Demon Blade, Texas Hold\'em) y evita técnicas que los estampen rápido contra el suelo.',
        'Domina el Cancel Bonus: presiona el botón de ataque justo antes de que el enemigo toque el piso para activar el destello dorado, sumar daño extra y acelerar el llenado del Frontier Gauge.',
        'En Endless Frontier EXCEED (2010), utiliza el relevo de personaje (Switch) y los dos Support Attacks en el mismo turno para encadenar combos de 80–120+ golpes sin dejar caer al jefe.'
      ]
    },
    routeGuide: [
      {
        phase: 'INICIO (LOST HERENCIA → KAGURA AMAHARA)',
        recommended: 'Formación: Haken + Aschen + Kaguya + Suzuka',
        title: 'Domina el Juggle, el Cancel Bonus y la Forced Evasion',
        strategy: 'Aprovecha los primeros calabozos de Lost Herencia y la nave Neverland para practicar el ritmo de Haken y Aschen. En cuanto reclutes a Kaguya y Suzuka, convierte a Suzuka en tu abridora de turno para drenar Forced Evasion y cargar el Frontier Gauge, dejando a Kaguya como sanadora y elevadora.',
        warning: 'Si un enemigo cae al suelo en medio de tu cadena, su defensa aumenta drásticamente y pierdes el Cancel Bonus.'
      },
      {
        phase: 'MITAD DE CAMPAÑA (CROSS GATE → ORCHESTRAL ARMY)',
        recommended: 'Integración de Reiji, Xiaomu y KOS-MOS',
        title: 'Romper Guardias y Gestionar Spirit Commands en RPG',
        strategy: 'Con la llegada de Reiji, Xiaomu y KOS-MOS tu elenco alcanza su punto óptimo. Usa los Spirit Commands igual que en un SRW clásico: Focus/Strike para asegurar combos sin fallos, Guard/Trust antes del turno de un jefe y Valor/Soul justo antes de activar el Overdrive al 100% del Frontier Gauge.',
        warning: 'Ezel Granada y ArkGain castigan severamente a equipos sin Spirit Commands defensivos; mantén siempre SP reservado en Kaguya o Xiaomu.'
      },
      {
        phase: 'ENDGAME (SCHLAFEN CELESTE) & EXPANSIÓN EXCEED',
        recommended: 'Meta: Armas Definitivas + Combos Pesados',
        title: 'T-elos, Einst Regisseur y el Salto a EXCEED (2010)',
        strategy: 'Antes de afrontar al Einst Regisseur, vuelve a las cámaras selladas por las armas definitivas de Haken y Kaguya. Contra el jefe final, prioriza a KOS-MOS (X-BUSTER) y Aschen (Guard Break) para atravesar su peso extremo y su regeneración. En EXCEED, aprovecha la nueva mecánica de doble Support Attack con Aledy, Neige y Fighter Roar para multiplicar el daño por turno.',
        warning: 'El Einst Regisseur regenera HP cada turno y es casi imposible de elevar con ataques ligeros; concéntrate en Guard Break + Valor/Soul + Overdrive.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Armas de Haken (Night Fowl), KOS-MOS (Armamento de Fase) y Aschen (Cuchillas W07) para sostener el daño contra jefes.',
        '2.º Velocidad (SPD) en Suzuka-hime y Neige Hausen para garantizar el primer turno y controlar la Forced Evasion.',
        '3.º Accesorios de SP Regen y Defensa en Kaguya Nanbu y Xiaomu para asegurar Trust, Faith, Bless y Cheer constantes.'
      ],
      pilotOrder: [
        'Prioriza el orden de los 5 ataques de cada personaje en el menú de Combos antes de gastar oro en equipo menor.',
        'Asigna Support Attacks que mantengan al enemigo en el aire (ej. Haken + Aschen, Reiji + Xiaomu, Aledy + Fighter Roar).',
        'Reserva Spirit Commands ofensivos (Valor/Soul) exclusivamente para turnos con Frontier Gauge al 100% y guardia enemiga rota.'
      ],
      economyTip: 'Usa Bless de Kaguya/Xiaomu y Luck de Haken en los jefes del Orchestral Army y guardianes de cofres para financiar todas las mejoras de armadura sin grindeo excesivo.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Líder / Rematador Overdrive', unit: 'Haken Browning (Night Fowl)', unitId: 'night-fowl-ef', why: 'Excelente equilibrio entre daño, críticos, altura de juggle y el devastador Rampage Specter con el Gespenst Phantom.', build: 'Equipo: Night Fowl Final + Amuleto Crítico | Support: Aschen Brödel (W07).' },
      { tier: 'TIER S+', role: 'Tanque / Jefe-Killer', unit: 'KOS-MOS (Ver. 4)', unitId: 'kosmos-unit-ef', why: 'La mayor resistencia física del juego y el Overdrive X-BUSTER que perfora defensas de jefes Einst.', build: 'Equipo: Blindaje Pesado + Chip de Ataque | Spirit: Guard + Valor/Soul.' },
      { tier: 'TIER S', role: 'Rompe-Guardias', unit: 'Aschen Brödel (W07)', unitId: 'aschen-unit-ef', why: 'Rompe la guardia de jefes blindados en un turno y ofrece una sinergia impecable con Haken.', build: 'Equipo: Cuchillas W07 + Guard Break | Support: Haken Browning.' },
      { tier: 'TIER S', role: 'Abridora / Frontier Gauge', unit: 'Suzuka-hime (Jyaki-GUN-Oh)', unitId: 'suzuka-unit-ef', why: 'Actúa siempre primera, agota la Forced Evasion enemiga y genera 40+ golpes para disparar el Frontier Gauge.', build: 'Equipo: Abanico Supremo + Booster SPD | Support: Kaguya Nanbu.' },
      { tier: 'TIER S+', role: 'DPS Supremo (EXCEED)', unit: 'Aledy Naash (Estilo Shura)', unitId: 'aledy-unit-ef', why: 'Domina el sistema de doble Support Attack de EXCEED con el mayor daño cuerpo a cuerpo de ambos juegos.', build: 'Equipo: Guanteletes Haoh + Emblema Crítico | Support: Fighter Roar + Neige.' }
    ],
    missables: [
      { title: 'Armas Definitivas en Cámaras Selladas', when: 'Antes del Clímax en Schlafen Celeste (Cap. 08)', detail: 'Regresa a Lost Herencia y Kagura Amahara con la llave avanzada antes de cruzar el punto sin retorno.' },
      { title: 'Evento y Accesorio de T-elos / W00', when: 'Schlafen Celeste (Cap. 08)', detail: 'Lleva a KOS-MOS en la formación activa al explorar las salas opcionales de Schlafen Celeste.' },
      { title: 'Support Character Fighter Roar (EXCEED)', when: 'Campaña Media de EXCEED', detail: 'Explora las grietas dimensionales opcionales con Aledy y Neige para desbloquearlo permanentemente.' }
    ],
    sources: ['GameFAQs Endless Frontier Combo & Boss FAQ', 'Akurasu Wiki — Endless Frontier & EXCEED', 'SRW OG Official Perfect File (Enterbrain)']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIAL DE UNIDADES/PILOTOS Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.ef = [
    {
      name: 'Rampage Specter (Haken + Gespenst Phantom)',
      participants: 'Haken Browning (Night Fowl) + Gespenst Phantom',
      atk: 5400,
      range: '1-3',
      cost: '100% FG',
      req: 'Frontier Gauge 100% · Overdrive de Haken',
      effect: 'Haken dispara cartas y ráfagas de Night Fowl mientras el Gespenst Phantom remata con Jet Magnum, homenajeando al Rampage Ghost de Kyosuke y Excellen.',
      status: 'Verified'
    },
    {
      name: 'Shinra Banshou (Reiji & Xiaomu Dual Assault)',
      participants: 'Reiji Arisu + Xiaomu',
      atk: 5600,
      range: '1-3',
      cost: '100% FG',
      req: 'Reiji y Xiaomu en formación activa · Frontier Gauge 100%',
      effect: 'Asalto sincronizado con Gold/Silver, las katanas Karinka/Chirai y el bastón Shakujo heredado directamente de Namco x Capcom.',
      status: 'Verified'
    },
    {
      name: 'X-BUSTER: Phase Annihilation (KOS-MOS + Support)',
      participants: 'KOS-MOS Ver. 4 + Aschen Brödel (Support)',
      atk: 5850,
      range: '1-6',
      cost: '100% FG',
      req: 'Frontier Gauge 100% · Guardia enemiga rota',
      effect: 'Descarga de fase total capaz de perforar la resistencia de los jefes Einst y T-elos en Schlafen Celeste.',
      status: 'Verified'
    },
    {
      name: 'Haoh-Ken & Royal Finale (EXCEED Dual Support)',
      participants: 'Aledy Naash + Neige Hausen + Fighter Roar (Support)',
      atk: 6150,
      range: '1-2',
      cost: '100% FG',
      req: 'Endless Frontier EXCEED · Doble Support Attack activo',
      effect: 'Cadena definitiva de EXCEED que combina Armor Down de Fighter Roar, la elevación de Neige y el remate Shura de Aledy.',
      status: 'Verified'
    }
  ];

  // Poblar NS.UNIT_HISTORY y NS.PILOT_HISTORY en ES5 limpio
  var efUnits = NS.GAMES_DB.ef.units;
  for (var ui = 0; ui < efUnits.length; ui++) {
    var u = efUnits[ui];
    NS.UNIT_HISTORY['ef:' + u.id] = {
      debut: (u.id === 'aledy-unit-ef' || u.id === 'neige-unit-ef')
        ? 'SRW OG Saga: Endless Frontier EXCEED (NDS, 2010)'
        : 'SRW OG Saga: Endless Frontier (NDS, 2008)',
      development: 'Diseñado por Monolith Soft dentro del universo expandido de Original Generation, adaptando el ADN mecha de Banpresto al formato RPG de combos aéreos.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza clave del puente entre Original Generation, Namco x Capcom, Xenosaga y la posterior integración canónica de Haken y Aschen en SRW OG: The Moon Dwellers.'
    };
  }

  var efPilots = NS.GAMES_DB.ef.pilots;
  for (var pi = 0; pi < efPilots.length; pi++) {
    var p = efPilots[pi];
    NS.PILOT_HISTORY['ef:' + p.id] = {
      debut: (p.id === 'aledy-ef' || p.id === 'neige-ef' || p.id === 'roar-ef')
        ? 'SRW OG Saga: Endless Frontier EXCEED (NDS, 2010)'
        : 'SRW OG Saga: Endless Frontier (NDS, 2008)',
      background: p.bio,
      campaignRole: 'Rol táctico (' + p.role + '): ' + p.rank + ' dentro de ' + p.faction + '.',
      sagaLegacy: 'Elenco de culto de Monolith Soft cuya popularidad impulsó Endless Frontier EXCEED, Project X Zone y el salto de Haken y Aschen a SRW OG: The Moon Dwellers.'
    };
  }

  NS.EXPECTED_COVERAGE.ef = {
    units: 14,
    pilots: 16,
    scenarios: 13,
    weapons: 59,
    parts: 18,
    secrets: 6,
    achievements: 6
  };
})(window);
