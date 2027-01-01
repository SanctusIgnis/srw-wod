/* =============================================================================
 * SRW WoD — BASE DE DATOS: SUPER ROBOT WARS OG: DARK PRISON (PS3, 2013)
 * Enciclopedia Táctica Completa (GBA/Akurasu-Grade): Granzon, Neo Granzon,
 * Shu Shirakawa, Saphine Grace, Monica Granbil, Selena Recital (3rd Alpha),
 * Yon Jevana (G-Bankaran), Alvana Lank, Terius, Luozorl y Volkruss.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_RECOMMENDATIONS = NS.UNIT_RECOMMENDATIONS || {};
  NS.PILOT_RECOMMENDATIONS = NS.PILOT_RECOMMENDATIONS || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {} };
  NS.LORE_DB.storyActs = NS.LORE_DB.storyActs || {};
  NS.LORE_DB.keyCharacters = NS.LORE_DB.keyCharacters || {};
  NS.LORE_DB.factions = NS.LORE_DB.factions || {};
  NS.LORE_DB.chronology = NS.LORE_DB.chronology || {};
  NS.GUIDES_DB = NS.GUIDES_DB || {};
  NS.COMBAT_DB = NS.COMBAT_DB || { combinedAttacks: {} };
  NS.COMBAT_DB.combinedAttacks = NS.COMBAT_DB.combinedAttacks || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE SUPER ROBOT WARS OG: DARK PRISON (PS3, 2013)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.ogdp = {
    id: 'ogdp',
    shortCode: 'Dark Prison',
    title: 'Super Robot Wars OG: Dark Prison',
    jpTitle: 'スーパーロボット大戦OG ダークプリズン',
    platform: 'PlayStation 3 (PS3)',
    year: 2013,
    developer: 'B.B. Studio',
    publisher: 'Bandai Namco Games',
    era: 'Saga OG · Era HD',
    accent: 'violet',
    maxUpgradeBars: 10,
    raGameId: 0,
    features: {
      wGauge: true,
      parts: true,
      pp: true,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'LA RESURRECCIÓN DE SHU SHIRAKAWA · GRANZON, SELENA RECITAL Y EL PUENTE HACIA MASOU KISHIN F',
    heroDesc: 'Spin-off táctico compacto de 27 escenarios protagonizado en solitario por Shu Shirakawa y el Granzon en paralelo a los eventos de 2nd SRW OG. Sin Twin Battle System, recupera la pureza estratégica de escuadrón reducido, introduce a Selena Recital (3rd Alpha) y Yon Jevana (G-Bankaran) en la continuidad OG y desemboca en el despertar del Neo Granzon contra Volkruss.',
    featuredUnitIds: ['granzon-ogdp', 'neogranzon-ogdp', 'soleares-ogdp', 'gbankaran-ogdp'],
    featuredPilotIds: ['shu-ogdp', 'saphine-ogdp', 'selena-ogdp', 'yon-ogdp'],

    // Unidades / Mechas de OG: Dark Prison (13 unidades icónicas)
    units: [
      {
        id: 'granzon-ogdp', name: 'Granzon', code: 'AGX-05G / GRANZON', jp: 'グランゾン', romaji: 'Guranzon', aliases: ['Gran-Zon', 'Máquina de Antimateria'],
        type: 'Super Robot de Antimateria (Protagonista)', faction: 'Escuadrón de Shu Shirakawa', pilotId: 'shu-ogdp',
        height: '28.5m', weight: '132.0t', status: 'Verified',
        stats: { hp: 8200, en: 280, move: 6, mob: 98, armor: 2250, size: 'L', wSpace: 0, cost: 12000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Distortion Field (Reduce daño Beam/Físico)', 'Gravity Territory', 'Gravitron Cannon (MAP Omnidireccional)', 'Transformación a Neo Granzon (Clímax)'],
        weapons: [
          { name: 'Granworm Sword', tags: ['M', 'P'], atk: 3700, range: '1-2', hit: '+30', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Worm Smasher', tags: ['R', 'P'], atk: 4300, range: '1-6', hit: '+25', crit: '+15', cost: '25 EN', will: '105' },
          { name: 'Gravitron Cannon (MAP)', tags: ['R', 'MAP', 'B'], atk: 4600, range: '1-4 (Radio)', hit: '+20', crit: '+10', cost: '55 EN', will: '120' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 6200, range: '2-8', hit: '+25', crit: '+30', cost: '75 EN', will: '130' }
        ],
        lore: 'Obra maestra de física gravitatoria y antimateria diseñada por Shu Shirakawa. Restaurado tras su resurrección por Luozorl, actúa como el eje inamovible de Dark Prison con su Distortion Field y el temible Black Hole Cluster.',
        sources: ['ogdp_akurasu', 'ogs_perfect_file', 'srw_wiki_ogdp'],
        auditNote: 'El Gravitron Cannon MAP daña tanto a enemigos como a aliados dentro del radio; requiere posicionamiento milimétrico.'
      },
      {
        id: 'neogranzon-ogdp', name: 'Neo Granzon', code: 'NEO-GRANZON', jp: 'ネオ・グランゾン', romaji: 'Neo Guranzon', aliases: ['Dios de la Destrucción Gravitatoria'],
        type: 'Super Robot Definitivo (Antimateria / Astral)', faction: 'Escuadrón de Shu Shirakawa', pilotId: 'shu-ogdp',
        height: '32.4m', weight: '185.0t', status: 'Verified',
        stats: { hp: 11800, en: 360, move: 7, mob: 118, armor: 2750, size: 'L', wSpace: 0, cost: 20000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field Mejorado (1800+ reducción)', 'HP Regen (S) / EN Regen (M)', 'Shukutaihou (Degeneracy Cannon)', 'Desbloqueable permanente en NG+'],
        weapons: [
          { name: 'Granworm Sword (Neo)', tags: ['M', 'P'], atk: 4400, range: '1-2', hit: '+35', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Worm Smasher (Neo)', tags: ['R', 'P'], atk: 5000, range: '1-7', hit: '+30', crit: '+20', cost: '25 EN', will: '105' },
          { name: 'Gravitron Cannon (MAP)', tags: ['R', 'MAP', 'B'], atk: 5200, range: '1-5 (Radio)', hit: '+25', crit: '+15', cost: '55 EN', will: '120' },
          { name: 'Black Hole Cluster (Neo)', tags: ['R', 'B'], atk: 6700, range: '2-8', hit: '+30', crit: '+35', cost: '70 EN', will: '130' },
          { name: 'Shukutaihou (Degeneracy Cannon)', tags: ['R', 'B'], atk: 8200, range: '2-9', hit: '+35', crit: '+45', cost: '110 EN', will: '140' }
        ],
        lore: 'Forma definitiva del Granzon alcanzada al purgar el contrato astral con Volkruss en el clímax de La Gias. Su Degeneracy Cannon (Shukutaihou) colapsa la materia a escala estelar y destruye cualquier barrera enemiga.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'En la primera partida solo aparece en los compases finales; al completar el juego puede habilitarse desde etapas tempranas en NG+.'
      },
      {
        id: 'wizol-kai-ogdp', name: 'Wizol Kai', code: 'MASOUKI-WK', jp: 'ウィーゾル改', romaji: 'Wiizoru Kai', aliases: ['Wizol Custom'],
        type: 'Masouki Personalizado (Alta Movilidad)', faction: 'Escuadrón de Shu Shirakawa', pilotId: 'saphine-ogdp',
        height: '20.6m', weight: '42.4t', status: 'Verified',
        stats: { hp: 5600, en: 210, move: 7, mob: 132, armor: 1480, size: 'M', wSpace: 0, cost: 6800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Flight (Masouki)', 'Prana Converter', 'Alta Evasión y Crítico'],
        weapons: [
          { name: 'Killer Bite', tags: ['M', 'P'], atk: 3300, range: '1-2', hit: '+35', crit: '+30', cost: '10 EN', will: '-' },
          { name: 'Gravity Wave', tags: ['R', 'P'], atk: 3800, range: '1-5', hit: '+25', crit: '+15', cost: '20 EN', will: '105' },
          { name: 'Crimson Slash', tags: ['M', 'P', 'B'], atk: 4700, range: '1-2', hit: '+35', crit: '+35', cost: '40 EN', will: '115' },
          { name: 'Hellfire Burst', tags: ['R', 'B'], atk: 5200, range: '2-6', hit: '+30', crit: '+25', cost: '55 EN', will: '125' }
        ],
        lore: 'Evolución personalizada del Masouki Wizol pilotada por Saphine Grace. Conserva la agilidad felina y la estética demoníaca que la acompañan desde su devoción incondicional a Shu Shirakawa.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Excelente pareja de Support Attack junto al Granzon gracias a su rango post-movimiento.'
      },
      {
        id: 'nols-rei-ogdp', name: 'Nols Rei', code: 'MASOUKI-NR', jp: 'ノルス・レイ', romaji: 'Norusu Rei', aliases: ['Nols Rey'],
        type: 'Masouki de Soporte / Reparación', faction: 'Reino de Langran / Escuadrón de Shu', pilotId: 'monica-ogdp',
        height: '19.8m', weight: '38.2t', status: 'Verified',
        stats: { hp: 5100, en: 230, move: 6, mob: 122, armor: 1380, size: 'M', wSpace: 0, cost: 5800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Repair Device (Curación HP)', 'Resupply Device (Recarga EN/Balas)', 'Astral Barrier'],
        weapons: [
          { name: 'Magic Shot', tags: ['R', 'P'], atk: 3000, range: '1-5', hit: '+40', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Sacred Light', tags: ['R'], atk: 3600, range: '2-6', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Astral Ray', tags: ['R', 'B'], atk: 4400, range: '2-7', hit: '+30', crit: '+25', cost: '45 EN', will: '120' }
        ],
        lore: 'Masouki ceremonial y de soporte táctico de la familia real de Langran pilotado por la princesa Monica Granbil. Indispensable en Dark Prison por ser el motor de Repair y Resupply del grupo.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Su habilidad de Resupply es vital para mantener alimentados el Black Hole Cluster y el Gravitron Cannon de Shu.'
      },
      {
        id: 'soleares-ogdp', name: 'AS Soleares', code: 'AS-04 / SOLEARES', jp: 'ASソレアレス', romaji: 'AS Sorearesu', aliases: ['Soleares', 'Gespenst Mk-II M Custom (Inicial)'],
        type: 'Armored Soldier / Personal Trooper Especial', faction: 'Team Jelba / Escuadrón de Shu', pilotId: 'selena-ogdp',
        height: '20.2m', weight: '54.6t', status: 'Verified',
        stats: { hp: 6200, en: 245, move: 8, mob: 146, armor: 1560, size: 'M', wSpace: 120, cost: 8500 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut OG (Procedente de 3rd SRW Alpha)', 'IA Co-Piloto Elma (2 Pools de SP)', 'Active Camouflage / Alta Evasión', 'W-Gauge Compatible'],
        weapons: [
          { name: 'Plasma Gun-Knife', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+30', cost: '5 EN', will: '-' },
          { name: 'Hyper Beam Rifle', tags: ['R', 'P'], atk: 3900, range: '1-6', hit: '+35', crit: '+20', cost: '15 EN', will: '105' },
          { name: 'Phantom Slash', tags: ['M', 'P', 'B'], atk: 5100, range: '1-3', hit: '+40', crit: '+35', cost: '35 EN', will: '120' },
          { name: 'Soleares Combo (Elma Sync)', tags: ['M', 'P', 'B'], atk: 6100, range: '1-4', hit: '+40', crit: '+40', cost: '60 EN', will: '130' }
        ],
        lore: 'Estreno triunfal de Selena Recital y su IA Elma en la continuidad Original Generation (provenientes de 3rd SRW Alpha). Tras operar brevemente un Gespenst Mk-II M Custom de Team Jelba, recibe el ágil AS Soleares para combatir a los restos de Guest y Baral.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp', 'ogs_perfect_file'],
        auditNote: 'Al contar con 2 bancos de SP (Selena + Elma), se convierte en el mejor Real Robot evasivo y asesino de jefes de la superficie.'
      },
      {
        id: 'gbankaran-ogdp', name: 'G-Bankaran', code: 'G-BANKARAN', jp: 'Gバンカラン', romaji: 'Jii Bankaran', aliases: ['Bankaran', 'Faryon / Línea de Combate de Yon'],
        type: 'Super Robot Marcial (Debut OG)', faction: 'Independiente / Enlace Masou Kishin F', pilotId: 'yon-ogdp',
        height: '36.8m', weight: '168.0t', status: 'Verified',
        stats: { hp: 7800, en: 230, move: 6, mob: 102, armor: 2050, size: 'L', wSpace: 0, cost: 8200 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en OG (Enlace a Masou Kishin F)', 'Heavy Super Armor', 'Estilo Marcial Dracónico'],
        weapons: [
          { name: 'Shoulder Vulcan', tags: ['R', 'P'], atk: 3200, range: '1-4', hit: '+35', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Bankaran Fist', tags: ['M', 'P'], atk: 4300, range: '1-2', hit: '+35', crit: '+30', cost: '20 EN', will: '105' },
          { name: 'Dragon Fang Rush', tags: ['M', 'P', 'B'], atk: 5200, range: '1-2', hit: '+30', crit: '+35', cost: '40 EN', will: '120' },
          { name: 'Dragon Break', tags: ['M', 'P', 'B'], atk: 6300, range: '1', hit: '+35', crit: '+40', cost: '65 EN', will: '130' }
        ],
        lore: 'Robusto Super Robot de combate cuerpo a cuerpo pilotado por Yon Jevana. Su debut en Dark Prison establece directamente el trasfondo y el arco personal que Yon protagonizará en Masou Kishin F: Coffin of the End.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Funciona como el segundo tanque frontal del escuadrón junto al Granzon; su Dragon Break perfora barreras con enorme consistencia.'
      },
      {
        id: 'galeo-ogdp', name: 'Galeo', code: 'MASOUKI-GL', jp: 'ガレオ (アルヴァーナ機)', romaji: 'Gareo', aliases: ['Alvana Unit', 'Galeo Custom'],
        type: 'Masouki de Élite (Asalto Aéreo)', faction: 'Caballeros de Langran / Escuadrón de Shu', pilotId: 'alvana-ogdp',
        height: '21.4m', weight: '44.0t', status: 'Verified',
        stats: { hp: 5800, en: 205, move: 7, mob: 136, armor: 1460, size: 'M', wSpace: 0, cost: 6600 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Flight (Masouki)', 'Prana Converter', 'Especialista en Contraataque Aéreo'],
        weapons: [
          { name: 'Wind Cutter', tags: ['R', 'P'], atk: 3200, range: '1-5', hit: '+35', crit: '+20', cost: '10 EN', will: '-' },
          { name: 'Galeo Blade', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+40', crit: '+30', cost: '15 EN', will: '105' },
          { name: 'Sonic Thrust', tags: ['M', 'P', 'B'], atk: 4800, range: '1-3', hit: '+35', crit: '+35', cost: '35 EN', will: '115' },
          { name: 'Tempest Slash', tags: ['M', 'P', 'B'], atk: 5500, range: '1-2', hit: '+35', crit: '+40', cost: '55 EN', will: '125' }
        ],
        lore: 'Masouki de alto rendimiento confiado a Alvana Lank. Equilibra velocidad aérea de rango S con una esgrima de viento precisa que cubre los flancos del grupo tanto en la Superficie como al regresar a La Gias.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Excelente opción para explorar zonas peligrosas y rematar enemigos rápidos gracias a su movilidad natural.'
      },
      {
        id: 'valsion-custom-ogdp', name: 'Valsion Custom CF', code: 'DCAM-001CF', jp: 'ヴァルシオン改・タイプCF', romaji: 'Varushion Kai Taipu CF', aliases: ['Valcion Custom', 'Valsion de Terius'],
        type: 'Armored Module Pesado (Personalizado)', faction: 'Reino de Langran / Escuadrón de Shu', pilotId: 'terius-ogdp',
        height: '42.0m', weight: '192.0t', status: 'Verified',
        stats: { hp: 7600, en: 240, move: 6, mob: 96, armor: 2020, size: 'L', wSpace: 0, cost: 7800 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Flight (Tesla/Masou Drive)', 'Heavy Armor Frame', 'Cross Smasher'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 3600, range: '1', hit: '+35', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Mega Graviton Wave', tags: ['R', 'P'], atk: 4300, range: '1-5', hit: '+25', crit: '+15', cost: '30 EN', will: '110' },
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 5400, range: '2-7', hit: '+30', crit: '+25', cost: '50 EN', will: '125' }
        ],
        lore: 'Variante personalizada Tipo-CF del legendario Valsion adaptada para el príncipe Terius Gran Bilseia. Combina la silueta imponente del coloso de Bian Zoldark con sistemas estabilizados para combatir junto al grupo de Shu.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Aporta gran alcance con Cross Smasher y aguante sólido en la vanguardia.'
      },
      {
        id: 'valsione-r-ogdp', name: 'Valsione R', code: 'VAL-02R', jp: 'ヴァルシオーネR', romaji: 'Varushioone Aaru', aliases: ['Valsione Remodeled'],
        type: 'Armored Module / Masouki Remodelado', faction: 'La Gias (Aliada / Cameo)', pilotId: 'lune-ogdp',
        height: '24.8m', weight: '41.2t', status: 'Verified',
        stats: { hp: 6100, en: 225, move: 7, mob: 142, armor: 1520, size: 'M', wSpace: 0, cost: 7400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Flight', 'Psy-Blaster (MAP Seguro)', 'Cameo / Cruce con 2nd OG'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 4900, range: '2-6', hit: '+30', crit: '+25', cost: '35 EN', will: '120' },
          { name: 'Psy-Blaster (MAP)', tags: ['R', 'MAP'], atk: 4200, range: '1-5 (Solo Enemigos)', hit: '+35', crit: '+15', cost: '50 EN', will: '125' },
          { name: 'Engetsu Sappou', tags: ['M', 'P', 'B'], atk: 5600, range: '1-2', hit: '+40', crit: '+35', cost: '55 EN', will: '130' }
        ],
        lore: 'Versión remodelada en La Gias del Valsione de Lune Zoldark. Aparece en los cruces narrativos que enlazan el recorrido de Shu con la campaña principal de Masaki y el Hagane en 2nd OG.',
        sources: ['ogdp_akurasu', 'ogs_perfect_file'],
        auditNote: 'Su presencia confirma la sincronización cronológica exacta entre Dark Prison y 2nd SRW OG.'
      },
      {
        id: 'cybuster-ogdp', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Elemental Lord of Wind'],
        type: 'Masou Kishin (Señor Elemental del Viento)', faction: 'La Gias (Rival / Cruce)', pilotId: 'masaki-ogdp',
        height: '28.48m', weight: '38.4t', status: 'Verified',
        stats: { hp: 7200, en: 250, move: 8, mob: 148, armor: 1680, size: 'M', wSpace: 0, cost: 9000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transform (Cybird)', 'Prana Converter', 'Cyflash (MAP)', 'Encuentro Rival en La Gias'],
        weapons: [
          { name: 'Discutter', tags: ['M', 'P'], atk: 3800, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'High Familiar', tags: ['R'], atk: 4300, range: '2-6', hit: '+40', crit: '+20', cost: '20 EN', will: '110' },
          { name: 'Cyflash (MAP)', tags: ['R', 'MAP'], atk: 4100, range: '1-5', hit: '+35', crit: '+15', cost: '45 EN', will: '120' },
          { name: 'Akashic Buster', tags: ['M', 'P', 'B'], atk: 5800, range: '1-3', hit: '+35', crit: '+30', cost: '55 EN', will: '130' },
          { name: 'Cosmo Nova', tags: ['R', 'B'], atk: 6800, range: '2-7', hit: '+30', crit: '+35', cost: '85 EN', will: '140' }
        ],
        lore: 'El Señor Elemental del Viento comandado por Masaki Andoh. Su encuentro con el resucitado Shu Shirakawa en La Gias reaviva la rivalidad más icónica de Super Robot Wars antes de que ambos unan fuerzas frente a la crisis de Volkruss.',
        sources: ['ogdp_akurasu', 'ogs_perfect_file'],
        auditNote: 'En Dark Prison actúa como encuentro clave y referente narrativo del frente de La Gias.'
      },
      {
        id: 'nagtzat-ogdp', name: 'Nagtzat', code: 'VOLK-NG', jp: 'ナグツァート', romaji: 'Nagutsaato', aliases: ['Nageilo', 'Masouki de Luozorl'],
        type: 'Masouki Oscuro (Jefe del Culto)', faction: 'Culto de Volkruss', pilotId: 'luozorl-ogdp',
        height: '24.2m', weight: '61.5t', status: 'Verified',
        stats: { hp: 58000, en: 320, move: 6, mob: 112, armor: 2150, size: 'L', wSpace: 0, cost: 16000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Astral Barrier', 'HP Regen (S)', 'EN Regen (M)', 'Control de Rituales de Sangre'],
        weapons: [
          { name: 'Dark Tendril', tags: ['M', 'P'], atk: 4200, range: '1-3', hit: '+30', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Cursed Beam', tags: ['R'], atk: 4900, range: '2-7', hit: '+25', crit: '+20', cost: '35 EN', will: '110' },
          { name: 'Abyssal Judgment', tags: ['R', 'B'], atk: 6100, range: '2-8', hit: '+30', crit: '+30', cost: '65 EN', will: '125' }
        ],
        lore: 'Masouki impío pilotado por Luozorl Zoran Royel, sumo sacerdote del Culto de Volkruss. Tras resucitar a Shu mediante un pacto de sangre para servirse del Granzon, intenta someterlo cuando Shu rompe sus cadenas.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Jefe recurrente y antagonista humano principal de Dark Prison.'
      },
      {
        id: 'volkruss-ogdp', name: 'Volkruss (Avatar de la Destrucción)', code: 'GOD-VOLKRUSS', jp: 'ヴォルクルス', romaji: 'Vorukurusu', aliases: ['Dios de la Destrucción', 'Avatar de Volkruss'],
        type: 'Deidad Astral / Jefe Final', faction: 'Culto de Volkruss (La Gias)', pilotId: 'volkruss-pilot-ogdp',
        height: '68.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 145000, en: 500, move: 6, mob: 105, armor: 2650, size: '2L', wSpace: 0, cost: 35000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Astral Distortion Field (2000 daño)', 'HP Regen (M)', 'EN Regen (L)', 'Doble Acción (2 Actions/Turn)', 'Inmunidad a Estados'],
        weapons: [
          { name: 'Abyssal Claw', tags: ['M', 'P'], atk: 5100, range: '1-3', hit: '+30', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Dark Matter Wave', tags: ['R', 'MAP', 'B'], atk: 5600, range: '1-5 (Radio)', hit: '+25', crit: '+20', cost: '60 EN', will: '120' },
          { name: 'Astral Annihilation', tags: ['R', 'B'], atk: 7400, range: '2-9', hit: '+35', crit: '+35', cost: '90 EN', will: '130' }
        ],
        lore: 'Manifestación física del Dios de la Destrucción adorado por Luozorl. Su derrota definitiva a manos del Neo Granzon libera el alma de Shu del pacto de sangre y altera el equilibrio espiritual de La Gias.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Exige perforar su barrera con Shukutaihou, Dragon Break y Soleares Combo en un turno concentrado con Armor Breaker.'
      },
      {
        id: 'baral-guest-boss-ogdp', name: 'Comandante Baral / Guest / Shutedonias', code: 'BOSS-BGS', jp: 'バラル / ゲスト / シュテドニアス指揮機', romaji: 'Bararu / Gesuto / Shutedoniasu', aliases: ['Jefes de Superficie y La Gias', 'Gaiou-Guard / Geios-Groud'],
        type: 'Unidades de Mando Hostiles (Superficie & La Gias)', faction: 'Baral / Guest / Shutedonias', pilotId: 'shutedonias-baral-cmd-ogdp',
        height: '34.0m', weight: '148.0t', status: 'Verified',
        stats: { hp: 64000, en: 300, move: 6, mob: 114, armor: 2200, size: 'L', wSpace: 0, cost: 15000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Beam Coat / Spirit Barrier', 'HP Regen (S)', 'Comandante de Sector'],
        weapons: [
          { name: 'Heavy Plasma Saber', tags: ['M', 'P'], atk: 4100, range: '1-2', hit: '+30', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Mega Beam Cannon', tags: ['R'], atk: 4800, range: '2-7', hit: '+25', crit: '+20', cost: '35 EN', will: '110' },
          { name: 'Overload Buster', tags: ['R', 'B'], atk: 5900, range: '2-8', hit: '+25', crit: '+25', cost: '60 EN', will: '125' }
        ],
        lore: 'Representa a los altos mandos enemigos que obstaculizan el viaje de Shu: las máquinas espirituales de Baral y los restos de Guest en la Superficie (Arco 2) junto a las fuerzas imperiales de Shutedonias en La Gias.',
        sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Muchos de estos jefes intentan retirarse al bajar del 30% de HP; rematarlos garantiza fondos y partes de élite.'
      }
    ],

    // Pilotos y Personajes de OG: Dark Prison (14 personajes: 8 Jugables, 3 Enemigos, 3 NPC)
    pilots: [
      {
        id: 'shu-ogdp', name: 'Shu Shirakawa', jp: 'シュウ・シラカワ', romaji: 'Shuu Shirakawa', aliases: ['Christoph Gran Bilseia'],
        role: 'playable', roleType: 'playable', rank: 'Protagonista / Genio de la Gravedad', age: 25, faction: 'Escuadrón de Shu Shirakawa', mainUnitId: 'granzon-ogdp',
        aceBonus: 'ACE (50 Derribos): +10% precisión, evasión y crítico; -10% consumo de EN en armas del Granzon/Neo Granzon.',
        stats: { mel: 182, rng: 204, hit: 222, evd: 210, def: 178, man: 208, sp: 168, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Genius (天才)', 'Command (指揮官 Nv.4)', 'Prevail (底力 Nv.8)', 'SP Regenerate', 'Attacker'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 1 },
          { name: 'Strike', sp: 15, lv: 8 },
          { name: 'Valor', sp: 40, lv: 18 },
          { name: 'Soul', sp: 55, lv: 28 },
          { name: 'Zeal', sp: 60, lv: 36 }
        ],
        bio: 'Protagonista absoluto de Dark Prison. Resucitado por Luozorl mediante un ritual de sangre, viaja por la Superficie y La Gias tejiendo su propio plan maestro para recuperar sus recuerdos, romper el yugo de Volkruss y despertar al Neo Granzon.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Uno de los pilotos con mejores stats base de toda la saga OG; Genius + Soul + Zeal lo vuelven imparable.'
      },
      {
        id: 'saphine-ogdp', name: 'Saphine Grace', jp: 'サフィーネ・グレイス', romaji: 'Safiine Gureisu', aliases: ['Saphine'],
        role: 'playable', roleType: 'playable', rank: 'Escolta Devota de Shu', age: 23, faction: 'Escuadrón de Shu Shirakawa', mainUnitId: 'wizol-kai-ogdp',
        aceBonus: 'ACE (50 Derribos): +15% daño al apoyar a Shu Shirakawa y +15% evasión en terreno Aéreo.',
        stats: { mel: 176, rng: 168, hit: 204, evd: 212, def: 142, man: 176, sp: 148, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support Attack (援護攻撃 Nv.3)', 'Prevail (底力 Nv.6)', 'Counter', 'In-Fight'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Alert', sp: 10, lv: 7 },
          { name: 'Strike', sp: 15, lv: 15 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Love', sp: 60, lv: 35 }
        ],
        bio: 'Fiel compañera de Shu desde los días de La Gias y piloto del Wizol Kai. Bajo su personalidad provocadora y mordaz esconde una lealtad férrea y una enorme eficacia táctica en combate cercano.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Sus comandos Support Attack y Love son pilares del daño sostenido del escuadrón.'
      },
      {
        id: 'monica-ogdp', name: 'Monica Granbil', jp: 'モニカ・グラニア・ビルセイア', romaji: 'Monika Gurania Biruseia', aliases: ['Princesa Monica'],
        role: 'playable', roleType: 'playable', rank: 'Princesa de Langran / Soporte', age: 18, faction: 'Reino de Langran / Escuadrón de Shu', mainUnitId: 'nols-rei-ogdp',
        aceBonus: 'ACE (50 Derribos): +50% alcance y efecto de Repair/Resupply; +10 SP inicial.',
        stats: { mel: 132, rng: 156, hit: 192, evd: 194, def: 136, man: 162, sp: 164, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Support Defend (援護防御)', 'SP Regenerate', 'Predict', 'Resupply Mastery'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 5 },
          { name: 'Bless', sp: 35, lv: 12 },
          { name: 'Attune', sp: 20, lv: 18 },
          { name: 'Faith', sp: 45, lv: 26 },
          { name: 'Hope', sp: 55, lv: 34 }
        ],
        bio: 'Princesa de Langran y media hermana de Shu Shirakawa. Pilota el Nols Rei y proporciona el soporte espiritual y logístico esencial (Trust, Bless, Cheer, Hope) que mantiene vivo al reducido grupo de Dark Prison.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Imprescindible en todos los mapas: su combinación de Bless + Cheer + Hope multiplica los recursos de la campaña.'
      },
      {
        id: 'selena-ogdp', name: 'Selena Recital', jp: 'セレーナ・レシタール', romaji: 'Sereena Reshitaaru', aliases: ['Selena (Team Jelba)'],
        role: 'playable', roleType: 'playable', rank: 'Superviviente de Team Jelba', age: 21, faction: 'Team Jelba / Escuadrón de Shu', mainUnitId: 'soleares-ogdp',
        aceBonus: 'ACE (50 Derribos): +15% daño en ataques críticos y +10% evasión en combate con el AS Soleares.',
        stats: { mel: 186, rng: 178, hit: 212, evd: 218, def: 146, man: 184, sp: 144, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['Prevail (底力 Nv.7)', 'In-Fight', 'Counter', 'Hit & Away', 'Attacker'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 8 },
          { name: 'Strike', sp: 15, lv: 15 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Soul', sp: 55, lv: 34 }
        ],
        bio: 'Protagonista femenina Real Robot de 3rd SRW Alpha que debuta oficialmente en la saga OG. Única superviviente del escuadrón de inteligencia Team Jelba, colabora con Shu en la Superficie mientras busca vengar a sus compañeros caídos.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Con el banco de SP extra de Elma y su acceso a Soul, rivaliza con Shu como la mayor fuente de daño individual.'
      },
      {
        id: 'elma-ogdp', name: 'Elma (IA Co-Piloto)', jp: 'エルマ', romaji: 'Eruma', aliases: ['Elma AI', 'Asistente de Selena'],
        role: 'playable', roleType: 'playable', rank: 'Inteligencia Artificial Táctica', age: null, faction: 'Team Jelba / AS Soleares', mainUnitId: 'soleares-ogdp',
        aceBonus: 'Co-Piloto del AS Soleares: duplica la versatilidad táctica de Selena con Spirit Commands de apoyo y análisis.',
        stats: { mel: 140, rng: 148, hit: 196, evd: 192, def: 130, man: 170, sp: 152, refNote: 'Co-Piloto IA (AS Soleares)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        skills: ['SP Up', 'SP Regenerate', 'Tactical Analysis'],
        spirits: [
          { name: 'Scan', sp: 5, lv: 1 },
          { name: 'Sense', sp: 20, lv: 6 },
          { name: 'Trust', sp: 20, lv: 12 },
          { name: 'Luck', sp: 30, lv: 18 },
          { name: 'Gain', sp: 20, lv: 24 },
          { name: 'Rouse', sp: 35, lv: 32 }
        ],
        bio: 'Sistema de inteligencia artificial con personalidad propia que acompaña a Selena Recital desde los días de Team Jelba. En combate actúa como sub-piloto del AS Soleares aportando Luck, Gain, Sense y Rouse.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Permite que Selena gaste su SP solo en Soul/Valor mientras Elma cubre Sense, Luck y Gain.'
      },
      {
        id: 'yon-ogdp', name: 'Yon Jevana', jp: 'ヨン・ジェバナ', romaji: 'Yon Jebana', aliases: ['Piloto del G-Bankaran'],
        role: 'playable', roleType: 'playable', rank: 'Piloto Independiente (Enlace MK-F)', age: 19, faction: 'Independiente / Escuadrón de Shu', mainUnitId: 'gbankaran-ogdp',
        aceBonus: 'ACE (50 Derribos): +15% daño en ataques Melee (M) y +10 Moral al desplegarse.',
        stats: { mel: 192, rng: 146, hit: 196, evd: 182, def: 176, man: 168, sp: 140, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Guard', 'Support Defend'],
        spirits: [
          { name: 'Guts', sp: 25, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 10 },
          { name: 'Spirit', sp: 25, lv: 16 },
          { name: 'Valor', sp: 35, lv: 24 },
          { name: 'Courage', sp: 55, lv: 34 }
        ],
        bio: 'Joven piloto de carácter recto y gran sentido del honor que debuta al mando del G-Bankaran. Su encuentro con Shu Shirakawa en Dark Prison sienta las bases directas de su papel como co-protagonista en Masou Kishin F: Coffin of the End.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'El mejor tanquedor físico del grupo tras Shu; Courage + Dragon Break derriba jefes con facilidad.'
      },
      {
        id: 'alvana-ogdp', name: 'Alvana Lank', jp: 'アルヴァーナ・ランク', romaji: 'Aruvaana Ranku', aliases: ['Alvana'],
        role: 'playable', roleType: 'playable', rank: 'Piloto Masouki de Élite', age: 24, faction: 'Caballeros de Langran / Escuadrón de Shu', mainUnitId: 'galeo-ogdp',
        aceBonus: 'ACE (50 Derribos): +15% probabilidad de crítico y +1 Movimiento al pilotar Masouki.',
        stats: { mel: 180, rng: 164, hit: 204, evd: 208, def: 150, man: 174, sp: 138, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.7)', 'Counter', 'Sword Cut (切り払い)', 'Support Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Alert', sp: 10, lv: 9 },
          { name: 'Strike', sp: 15, lv: 16 },
          { name: 'Spirit', sp: 25, lv: 22 },
          { name: 'Valor', sp: 35, lv: 28 }
        ],
        bio: 'Veterano piloto de Masouki que acompaña la expedición de Shu a bordo del Galeo. Su disciplina marcial y alta evasión aérea lo convierten en un flanqueador fiable durante toda la campaña.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Muy eficaz para completar condiciones de SR Points basadas en límite de turnos.'
      },
      {
        id: 'terius-ogdp', name: 'Terius Gran Bilseia', jp: 'テリウス・グラン・ビルセイア', romaji: 'Teriusu Guran Biruseia', aliases: ['Príncipe Terius'],
        role: 'playable', roleType: 'playable', rank: 'Príncipe de Langran', age: 17, faction: 'Reino de Langran / Escuadrón de Shu', mainUnitId: 'valsion-custom-ogdp',
        aceBonus: 'ACE (50 Derribos): +15% daño en ataques a distancia (R) y -15% daño recibido.',
        stats: { mel: 158, rng: 182, hit: 200, evd: 186, def: 168, man: 172, sp: 142, refNote: 'Referencia OG Dark Prison (PS3)' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.7)', 'Gunfight', 'Command (指揮官 Nv.2)', 'Support Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 5 },
          { name: 'Guard', sp: 25, lv: 12 },
          { name: 'Spirit', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Assail', sp: 25, lv: 32 }
        ],
        bio: 'Joven príncipe del Reino de Langran y hermano menor de Monica y Shu. Al mando del Valsion Custom CF busca estar a la altura de su linaje y demostrar su valía junto al genio de la gravedad.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Su combinación de Assail + Cross Smasher aporta fuego pesado post-movimiento vital en mapas grandes.'
      },
      {
        id: 'luozorl-ogdp', name: 'Luozorl Zoran Royel', jp: 'ルオゾール・ゾラン・ロイエル', romaji: 'Ruozooru Zoran Roieru', aliases: ['Sumo Sacerdote Luozorl'],
        role: 'enemy', roleType: 'enemy', rank: 'Sumo Sacerdote del Culto de Volkruss', age: null, faction: 'Culto de Volkruss', mainUnitId: 'nagtzat-ogdp',
        aceBonus: 'Antagonista principal: experto en magia negra astral, rituales de resurrección y ataques a larga distancia.',
        stats: { mel: 164, rng: 194, hit: 210, evd: 192, def: 176, man: 188, sp: 150, refNote: 'Perfil de Jefe (Dark Prison)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.8)', 'Command (指揮官 Nv.3)', 'SP Regenerate', 'Guard'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 40, lv: 1 },
          { name: 'Daunt', sp: 30, lv: 1 }
        ],
        bio: 'Siniestro sumo sacerdote que resucita a Shu Shirakawa al inicio de Dark Prison con el objetivo de usarlo como recipiente y catalizador para el renacimiento absoluto de Volkruss.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Subestimó la capacidad estratégica de Shu, quien usó el propio viaje para desmantelar el ritual.'
      },
      {
        id: 'volkruss-pilot-ogdp', name: 'Volkruss', jp: 'ヴォルクルス', romaji: 'Vorukurusu', aliases: ['Dios de la Destrucción'],
        role: 'enemy', roleType: 'enemy', rank: 'Deidad Maligna de La Gias', age: null, faction: 'Culto de Volkruss', mainUnitId: 'volkruss-ogdp',
        aceBonus: 'Jefe Final: doble acción por turno, barrera astral masiva y regeneración constante de HP/EN.',
        stats: { mel: 202, rng: 206, hit: 216, evd: 174, def: 210, man: 190, sp: 180, refNote: 'Jefe Final (Dark Prison)' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        skills: ['Prevail (底力 Nv.9)', '2 Actions/Turn', 'Guard', 'Inmunidad a Estados'],
        spirits: [
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Fury', sp: 30, lv: 1 },
          { name: 'Valor', sp: 40, lv: 1 },
          { name: 'Guts', sp: 30, lv: 1 }
        ],
        bio: 'Entidad primordial de destrucción nacida de las emociones negativas y el caos astral de La Gias. Su avatar constituye la prueba definitiva para el Neo Granzon en el clímax del Capítulo 27.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Su derrota libera a Shu de toda atadura y abre el camino hacia los acontecimientos de Masou Kishin F.'
      },
      {
        id: 'shutedonias-baral-cmd-ogdp', name: 'Comandantes Baral / Guest / Shutedonias', jp: 'バラル・ゲスト・シュテドニアス将校団', romaji: 'Bararu / Gesuto / Shutedoniasu', aliases: ['Jefes de Sector (Superficie y La Gias)'],
        role: 'enemy', roleType: 'enemy', rank: 'Altos Mandos Hostiles', age: null, faction: 'Baral / Guest / Shutedonias', mainUnitId: 'baral-guest-boss-ogdp',
        aceBonus: 'Jefes de arco: lideran emboscadas coordinadas en la Superficie (Baral/Guest) y La Gias (Shutedonias).',
        stats: { mel: 174, rng: 184, hit: 200, evd: 188, def: 172, man: 176, sp: 135, refNote: 'Perfil de Jefes de Arco' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.7)', 'Command (指揮官 Nv.2)', 'Support Attack', 'Guard'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Guard', sp: 25, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Snipe', sp: 20, lv: 1 }
        ],
        bio: 'Representa la coalición involuntaria de amenazas que persiguen al grupo de Shu: los restos alienígenas de Guest y los guardianes de Baral en la Superficie, junto a los generales expansionistas de Shutedonias en La Gias.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Sus mapas en el Arco 2 son el gran filtro de dificultad donde brillan Selena y Yon.'
      },
      {
        id: 'chika-ogdp', name: 'Chika', jp: 'チカ', romaji: 'Chika', aliases: ['Familiar Pájaro de Shu'],
        role: 'npc', roleType: 'npc', rank: 'Familiar de Shu Shirakawa (NPC)', age: null, faction: 'Escuadrón de Shu Shirakawa', mainUnitId: 'granzon-ogdp',
        aceBonus: 'Personaje clave narrativo: familiar mágico de Shu que aporta humor, lucidez y comentarios sobre La Gias.',
        stats: { mel: 0, rng: 0, hit: 0, evd: 0, def: 0, man: 0, sp: 0, refNote: 'NPC de Trama (Familiar)' },
        terrain: { air: 'S', gnd: 'A', wtr: '-', spc: '-' },
        skills: ['Familiar Mágico', 'Consejero de Shu (Trama)'],
        spirits: [
          { name: 'Soporte Narrativo (NPC)', sp: '-', lv: '-' }
        ],
        bio: 'El inolvidable familiar pájaro de Shu Shirakawa. Pese a su tamaño diminuto y tono sarcástico, es quien mejor conoce las verdaderas intenciones de Shu y aligera la tensión en los momentos más oscuros de Dark Prison.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Símbolo clásico de la sub-saga Masou Kishin junto a Shiro y Kuro de Masaki.'
      },
      {
        id: 'masaki-ogdp', name: 'Masaki Andoh', jp: 'マサキ・アンドー', romaji: 'Masaki Andou', aliases: ['Piloto del Cybuster'],
        role: 'npc', roleType: 'npc', rank: 'Señor Elemental del Viento (Rival / Cameo)', age: 18, faction: 'La Gias', mainUnitId: 'cybuster-ogdp',
        aceBonus: 'Rival eterno de Shu Shirakawa; aparece en el cruce narrativo de La Gias durante 2nd OG.',
        stats: { mel: 188, rng: 170, hit: 208, evd: 218, def: 152, man: 180, sp: 146, refNote: 'Encuentro Rival (La Gias)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.8)', 'Counter', 'In-Fight', 'Sword Cut'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 1 },
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 },
          { name: 'Zeal', sp: 55, lv: 1 }
        ],
        bio: 'El piloto del Cybuster y némesis histórica de Shu. En Dark Prison protagoniza un tenso reencuentro en La Gias que explica cómo ambos terminan cooperando temporalmente en el clímax paralelo de 2nd SRW OG.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Su cameo sella la continuidad exacta entre Dark Prison y el arco de La Gias en 2nd OG.'
      },
      {
        id: 'lune-ogdp', name: 'Lune Zoldark', jp: 'リューネ・ゾルダーク', romaji: 'Ryuune Zorudaaku', aliases: ['Ryune Zoldark'],
        role: 'npc', roleType: 'npc', rank: 'Piloto del Valsione R (Cameo / Aliada)', age: 17, faction: 'La Gias / Coalición', mainUnitId: 'valsione-r-ogdp',
        aceBonus: 'Cameo aliado clave en el arco de La Gias; refuerza el puente narrativo con 2nd OG.',
        stats: { mel: 176, rng: 178, hit: 204, evd: 214, def: 146, man: 174, sp: 140, refNote: 'Cameo / Aliada (La Gias)' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Prevail (底力 Nv.7)', 'Counter', 'Support Attack'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Alert', sp: 10, lv: 1 },
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Strike', sp: 15, lv: 1 },
          { name: 'Spirit', sp: 25, lv: 1 },
          { name: 'Valor', sp: 35, lv: 1 }
        ],
        bio: 'Hija del Dr. Bian Zoldark y compañera de Masaki en La Gias. Su intervención junto al Valsione R ayuda a clarificar la verdadera posición de Shu frente a las intrigas de Luozorl y el Culto de Volkruss.',
        status: 'Verified', sources: ['ogdp_akurasu', 'srw_wiki_ogdp'],
        auditNote: 'Aporta el contrapunto humano y desconfiado ante las maniobras calculadas de Shu.'
      }
    ],

    // 3 Arcos completos cubriendo los 27 escenarios paralelos a 2nd SRW OG (14 escenarios clave + SR Points)
    arcs: [
      {
        id: 'ogdp-arc1',
        label: 'Arco I · La Resurrección de Shu Shirakawa (Escenarios 01–09)',
        scenarios: [
          { id: 'ogdp-01', num: 'Cap. 01', name: 'El Despertar en la Prisión Oscura', boss: 'Vanguardia Shutedonias', bm: 'SR Point: Derriba a todos los enemigos en 4 turnos usando solo el Granzon sin bajar del 70% de HP.' },
          { id: 'ogdp-03', num: 'Cap. 03', name: 'El Pacto de Luozorl y el Regreso de Saphine', boss: 'Escuadrón de Intercepción de Langran', bm: 'SR Point: Alcanza la zona de extracción con Shu y Saphine derrotando al comandante en 5 turnos.' },
          { id: 'ogdp-05', num: 'Cap. 05', name: 'La Princesa de Langran (Nols Rei)', boss: 'Fuerzas Especiales Shutedonias', bm: 'SR Point: Protege a Monica Granbil (Nols Rei) sin que reciba daño y destruye al jefe del sector.' },
          { id: 'ogdp-07', num: 'Cap. 07', name: 'Espadas de Viento: Alvana y Terius', boss: 'Comandante Shutedonias de Élite', bm: 'SR Point: Derrota al jefe enemigo antes de que huya al bajar del 35% de HP.' },
          { id: 'ogdp-09', num: 'Cap. 09', name: 'Hacia la Superficie: La Grieta del Sello', boss: 'Luozorl Zoran Royel (Observación) / Guardianes', bm: 'SR Point: Limpia el mapa en 6 turnos y derriba al menos 3 enemigos en un solo turno con Gravitron Cannon MAP.' }
        ]
      },
      {
        id: 'ogdp-arc2',
        label: 'Arco II · El Viaje por la Superficie y Selena Recital (Escenarios 10–19)',
        scenarios: [
          { id: 'ogdp-10', num: 'Cap. 10', name: 'Superficie bajo el Sello: Superviviente de Team Jelba', boss: 'Patrulla Guest / Remanentes', bm: 'SR Point: Rescata a Selena Recital (Gespenst Mk-II M Custom) y elimina a 8 enemigos antes del turno 4.' },
          { id: 'ogdp-12', num: 'Cap. 12', name: 'El Rugido del Dragón: Yon Jevana y G-Bankaran', boss: 'Destacamento Pesado Guest', bm: 'SR Point: Haz que Yon Jevana logre al menos 4 derribos y remate al jefe del sector.' },
          { id: 'ogdp-14', num: 'Cap. 14', name: 'Despliegue del AS Soleares (Sincronía Elma)', boss: 'Comandante Guest de Asalto', bm: 'SR Point: Derriba al comandante Guest usando el ataque definitivo del AS Soleares dentro del turno 6.' },
          { id: 'ogdp-17', num: 'Cap. 17', name: 'Sombra de Baral en la Tierra', boss: 'Comandante Baral (Gaiou-Guard)', bm: 'SR Point: Destruye la unidad de mando de Baral sin permitir que ningún aliado caiga por debajo del 50% de HP.' },
          { id: 'ogdp-19', num: 'Cap. 19', name: 'Convergencia en la Superficie: Rumbo a La Gias', boss: 'Fuerza Conjunta Baral / Guest', bm: 'SR Point: Elimina a ambos comandantes enemigos en el mismo turno (Turno 6 o anterior).' }
        ]
      },
      {
        id: 'ogdp-arc3',
        label: 'Arco III · Retorno a La Gias: Neo Granzon vs Volkruss (Escenarios 20–27)',
        scenarios: [
          { id: 'ogdp-21', num: 'Cap. 21', name: 'Reencuentro en La Gias: Viento contra Gravedad', boss: 'Encuentro con Masaki (Cybuster) / Emboscada Culto', bm: 'SR Point: Supera la emboscada del Culto de Volkruss en 5 turnos sin perder ningún aliado ni unidad invitada.' },
          { id: 'ogdp-23', num: 'Cap. 23', name: 'Traición en el Santuario: El Verdadero Plan de Shu', boss: 'Luozorl Zoran Royel (Nagtzat)', bm: 'SR Point: Derrota al Nagtzat de Luozorl antes del turno 7 tras reducir todos los escuadrones de apoyo.' },
          { id: 'ogdp-25', num: 'Cap. 25', name: 'Ruptura del Pacto de Sangre: Despertar del Neo Granzon', boss: 'Luozorl (Forma Potenciada) y Guardia Astral', bm: 'SR Point: Ejecuta el despertar del Neo Granzon y derriba al jefe principal con Shukutaihou.' },
          { id: 'ogdp-27', num: 'Cap. 27 (Final)', name: 'Prisión Oscura: Neo Granzon contra Volkruss', boss: 'Volkruss (Avatar de la Destrucción)', bm: 'SR Point Final: Destruye a los sub-avatares antes de rematar a Volkruss con Neo Granzon para el cierre perfecto.' }
        ]
      }
    ],

    ngPlus: {
      title: 'New Game+, Neo Granzon Permanente y Modo Ex-Hard',
      intro: 'Completar la campaña de 27 escenarios de Dark Prison desbloquea la verdadera fantasía de poder del título: llevar al Neo Granzon de forma anticipada/permanente en New Game+, afrontar el desafío Ex-Hard y conservar recursos acumulados.',
      carryOver: [
        'Conserva el 100% de los fondos acumulados, Pilot Points (PP), contador de derribos y partes de equipamiento desbloqueadas.',
        'Habilita el acceso anticipado / permanente al Neo Granzon en partidas posteriores (NG+) para dominar los 27 mapas con Shukutaihou.',
        'Desbloquea el modo Ex-Hard (sin mejoras de armas/unidades y enemigos con nivel superior) para veteranos tácticos.'
      ],
      checklist: [
        { id: 'ogdp-ng1', label: 'Completar la campaña de 27 escenarios y desbloquear Neo Granzon permanente en NG+.' },
        { id: 'ogdp-ng2', label: 'Obtener 20+ SR Points para desbloquear la ruta de dificultad Hard y recompensas extra.' },
        { id: 'ogdp-ng3', label: 'Maximizar las armas ocultas / mejoras de Selena Recital (AS Soleares) y Yon Jevana (G-Bankaran).' },
        { id: 'ogdp-ng4', label: 'Superar el Cap. 27 rematando a Volkruss con el Degeneracy Cannon (Shukutaihou).' }
      ]
    },

    achievements: [
      { id: 'ogdp-ach1', title: 'El Retorno del Genio', desc: 'Completa el Arco I (Caps. 01–09) y lidera el escape hacia la Superficie con Shu Shirakawa.', pts: 20, tier: 'Bronce' },
      { id: 'ogdp-ach2', title: 'Superviviente de Team Jelba', desc: 'Recluta a Selena Recital con el AS Soleares y activa la sincronía completa con la IA Elma.', pts: 25, tier: 'Plata' },
      { id: 'ogdp-ach3', title: 'Puño del Dragón (Enlace MK-F)', desc: 'Lleva a Yon Jevana (G-Bankaran) a rango ACE (50 derribos) y ejecuta Dragon Break contra un jefe.', pts: 25, tier: 'Plata' },
      { id: 'ogdp-ach4', title: 'Maestro del Gravitron', desc: 'Derriba 4 o más enemigos en un solo disparo de Gravitron Cannon MAP sin dañar a ningún aliado.', pts: 30, tier: 'Oro' },
      { id: 'ogdp-ach5', title: 'Estratega de la Prisión Oscura', desc: 'Consigue 20 o más SR Points a lo largo de la campaña de 27 escenarios.', pts: 35, tier: 'Oro' },
      { id: 'ogdp-ach6', title: 'Degeneracy Cannon (Shukutaihou)', desc: 'Despierta al Neo Granzon, derrota a Volkruss en el Cap. 27 y desbloquea el Neo Granzon en NG+.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y BASE DE DATOS AKURASU-GRADE (OG: DARK PRISON)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.ogdp = [
    { id: 'all', label: 'Todos los Secretos' },
    { id: 'surface', label: 'Arco Superficie (Selena / Yon)' },
    { id: 'lagias', label: 'Arco La Gias (Masouki)' },
    { id: 'endgame', label: 'Endgame & NG+ (Neo Granzon)' }
  ];

  NS.SECRETS_DB.ogdp = [
    {
      id: 'ogdp-sec-neogranzon',
      name: 'Neo Granzon Permanente (Desbloqueo NG+)',
      category: 'Unidad',
      routeId: 'endgame',
      route: 'Endgame & NG+',
      chapterNum: 27,
      chapterLabel: 'Cap. 25–27 / NG+',
      triggerStage: 'Cap. 25 y Cap. 27',
      obtainStage: 'Inicio de New Game+ (Clear Data)',
      prereqs: 'Completar los 27 escenarios de la campaña principal y guardar el archivo Clear Data tras derrotar a Volkruss.',
      conditions: 'Despertar al Neo Granzon en el clímax de La Gias (Cap. 25), derrotar a Volkruss en el Cap. 27 y cargar el Clear Data en una nueva partida para activar la opción de Neo Granzon disponible desde el inicio.',
      tacticalTips: 'Todas las mejoras invertidas en el Granzon se transfieren directamente al Neo Granzon; lleva EN y Armas del Granzon al máximo antes del Cap. 25.',
      missConsequence: 'Si no guardas el Clear Data tras los créditos finales, no podrás activar el Neo Granzon permanente en NG+.',
      unitId: 'neogranzon-ogdp',
      status: 'Verified',
      source: 'Akurasu Wiki — OG Dark Prison Secrets',
      steps: [
        { cap: 25, capLabel: 'Cap. 25', routeId: 'endgame', kind: 'trigger', action: 'Completar el evento de ruptura del pacto de sangre y despertar al Neo Granzon.' },
        { cap: 27, capLabel: 'Cap. 27', routeId: 'endgame', kind: 'trigger', action: 'Derrotar a Volkruss (Avatar de la Destrucción) y guardar el archivo Clear Data.' },
        { cap: 1, capLabel: 'NG+ Cap. 01', routeId: 'endgame', kind: 'obtain', action: 'Cargar el Clear Data para desplegar al Neo Granzon de forma permanente en New Game+.' }
      ]
    },
    {
      id: 'ogdp-sec-selena-weapon',
      name: 'Mejora Oculta del AS Soleares & Sincronía Elma (Selena Recital)',
      category: 'Arma / Habilidad',
      routeId: 'surface',
      route: 'Arco Superficie',
      chapterNum: 14,
      chapterLabel: 'Cap. 10–17',
      triggerStage: 'Caps. 10–14',
      obtainStage: 'Intermission tras Cap. 14 / Cap. 17',
      prereqs: 'Entrenar a Selena Recital desde su ingreso en el Cap. 10 y mantener su contador de derribos alto.',
      conditions: 'Alcanzar rango ACE (50 derribos) o 35+ derribos tempranos con Selena antes del cierre del Arco Superficie y rematar al Comandante Guest del Cap. 14 con el AS Soleares.',
      tacticalTips: 'Usa Gain y Luck de Elma junto a Accel/Focus de Selena para acumular derribos rápidos en los mapas de la Superficie.',
      missConsequence: 'Retrasas el acceso a la máxima potencia del Soleares Combo y pierdes la bonificación de parte táctica del sector.',
      unitId: 'soleares-ogdp',
      status: 'Verified',
      source: 'Akurasu Wiki — OG Dark Prison',
      steps: [
        { cap: 10, capLabel: 'Cap. 10', routeId: 'surface', kind: 'trigger', action: 'Reclutar a Selena Recital y darle prioridad de remates desde su debut.' },
        { cap: 14, capLabel: 'Cap. 14', routeId: 'surface', kind: 'trigger', action: 'Rematar al comandante Guest con el AS Soleares aprovechando el doble banco de SP de Selena y Elma.' },
        { cap: 17, capLabel: 'Fin Cap. 17', routeId: 'surface', kind: 'obtain', action: 'Consolidar la mejora táctica / Ace Bonus del AS Soleares para el asalto final a La Gias.' }
      ]
    },
    {
      id: 'ogdp-sec-yon-bankaran',
      name: 'Maestría Marcial de Yon Jevana (G-Bankaran Dragon Break)',
      category: 'Arma / Habilidad',
      routeId: 'surface',
      route: 'Arco Superficie',
      chapterNum: 12,
      chapterLabel: 'Cap. 12–19',
      triggerStage: 'Cap. 12 y Cap. 19',
      obtainStage: 'Tras Cap. 19 (Intermission)',
      prereqs: 'Mantener a Yon Jevana en primera línea durante el Arco de la Superficie.',
      conditions: 'Lograr al menos 4 derribos con Yon en su mapa de debut (Cap. 12), llevarlo a 40+ derribos antes del Cap. 19 y enfrentarlo directamente contra el comandante enemigo de Baral/Guest.',
      tacticalTips: 'Equipa un Booster en el G-Bankaran para compensar su Move 6 y permite que Yon contraataque oleadas con Guard activo.',
      missConsequence: 'Yon llega al Arco de La Gias sin su máximo potencial ofensivo ni las recompensas de combate del sector.',
      unitId: 'gbankaran-ogdp',
      status: 'Verified',
      source: 'Akurasu Wiki — OG Dark Prison',
      steps: [
        { cap: 12, capLabel: 'Cap. 12', routeId: 'surface', kind: 'trigger', action: 'Conseguir 4+ derribos con Yon Jevana y rematar al jefe del mapa con Bankaran Fist.' },
        { cap: 19, capLabel: 'Cap. 19', routeId: 'surface', kind: 'trigger', action: 'Enfrentar a Yon contra la fuerza conjunta Baral/Guest antes del retorno a La Gias.' },
        { cap: 19, capLabel: 'Intermission Cap. 19', routeId: 'surface', kind: 'obtain', action: 'Yon desbloquea su pleno rendimiento de Dragon Break + bonificación de parte marcial.' }
      ]
    },
    {
      id: 'ogdp-sec-saphine-monica',
      name: 'Sinergia Masouki: Partes Especiales de Saphine y Monica',
      category: 'Parte / Habilidad',
      routeId: 'lagias',
      route: 'Arco La Gias',
      chapterNum: 21,
      chapterLabel: 'Cap. 05–21',
      triggerStage: 'Cap. 05 y Cap. 21',
      obtainStage: 'Fin Cap. 21',
      prereqs: 'Evitar que Monica Granbil (Nols Rei) sea derribada y acumular Support Attacks con Saphine.',
      conditions: 'Cumplir el SR Point de protección de Monica en el Cap. 05 y lograr que Saphine realice ataques de apoyo junto a Shu contra los jefes de Shutedonias y el Culto en el Cap. 21.',
      tacticalTips: 'Coloca siempre al Nols Rei detrás del Granzon y al Wizol Kai en diagonal para encadenar Support Attacks gratis.',
      missConsequence: 'Pierdes partes de regeneración de SP/EN de alto nivel muy valiosas para el combate contra Volkruss.',
      unitId: 'wizol-kai-ogdp',
      status: 'Verified',
      source: 'Akurasu Wiki — OG Dark Prison',
      steps: [
        { cap: 5, capLabel: 'Cap. 05', routeId: 'lagias', kind: 'trigger', action: 'Proteger a Monica Granbil (Nols Rei) sin recibir daños durante el escenario.' },
        { cap: 21, capLabel: 'Cap. 21', routeId: 'lagias', kind: 'trigger', action: 'Encadenar ataques de apoyo entre Shu y Saphine durante la emboscada en La Gias.' },
        { cap: 21, capLabel: 'Fin Cap. 21', routeId: 'lagias', kind: 'obtain', action: 'Obtienes partes de soporte avanzadas (SP/EN Regen) en el inventario.' }
      ]
    },
    {
      id: 'ogdp-sec-srpoints',
      name: 'Maestría SR Points de Dark Prison (Modo Hard & Recompensas)',
      category: 'Ruta / Recompensa',
      routeId: 'endgame',
      route: 'Endgame & NG+',
      chapterNum: 23,
      chapterLabel: 'Caps. 01–27',
      triggerStage: 'Acumulación continua (20+ SR Points)',
      obtainStage: 'Caps. 23–27',
      prereqs: 'Mantener un ritmo constante de obtención de SR Points desde el Cap. 01.',
      conditions: 'Acumular 20 o más SR Points (de los 27 totales) para sostener la dificultad Hard en el tramo final, aumentando la calidad de las partes soltadas por jefes y los fondos bonus (10,000 créditos por cada SR Point).',
      tacticalTips: 'Al no existir Twin System, prioriza habilidades PP de Continuous Action (Acción Continua) en Shu y Selena para cumplir límites de turnos estrictos.',
      missConsequence: 'Permaneces en dificultad Normal con menores bonificaciones económicas y menos partes de gama alta para el Cap. 27.',
      unitId: null,
      status: 'Verified',
      source: 'Akurasu Wiki — OG Dark Prison SR Points',
      steps: [
        { cap: 9, capLabel: 'Caps. 01–09', routeId: 'lagias', kind: 'trigger', action: 'Obtener al menos 7 de los primeros 9 SR Points del Arco de Resurrección.' },
        { cap: 19, capLabel: 'Caps. 10–19', routeId: 'surface', kind: 'trigger', action: 'Mantener 15+ SR Points acumulados al completar el viaje por la Superficie.' },
        { cap: 25, capLabel: 'Caps. 20–27', routeId: 'endgame', kind: 'obtain', action: 'Superar los 20 SR Points para asegurar el rango Hard y todas las partes de recompensa.' }
      ]
    },
    {
      id: 'ogdp-sec-savedata',
      name: 'Bonificación de Datos Guardados (2nd SRW OG / Infinite Battle)',
      category: 'Parte / Fondos',
      routeId: 'all',
      route: 'Todas las Rutas (Inicio)',
      chapterNum: 1,
      chapterLabel: 'Cap. 01',
      triggerStage: 'Inicio de Nueva Partida',
      obtainStage: 'Intermission Cap. 01',
      prereqs: 'Disponer de archivo de guardado en PS3 de 2nd Super Robot Wars OG o Super Robot Wars OG Infinite Battle.',
      conditions: 'El juego detecta automáticamente los datos de guardado compatibles en la consola PS3 al iniciar campaña.',
      tacticalTips: 'Invierte inmediatamente los fondos extra en EN del Granzon y Movilidad del Wizol Kai para facilitar los SR Points iniciales.',
      missConsequence: 'Comienzas con los recursos estándar sin la inyección inicial de fondos y partes.',
      unitId: null,
      status: 'Verified',
      source: 'Manual Oficial PS3 / Akurasu Wiki',
      steps: [
        { cap: 1, capLabel: 'Menú Principal', routeId: 'all', kind: 'trigger', action: 'Detección automática de save data de 2nd SRW OG / Infinite Battle en PS3.' },
        { cap: 1, capLabel: 'Intermission Cap. 01', routeId: 'all', kind: 'obtain', action: 'Recibes fondos iniciales extra, PP de bonificación y partes de equipamiento.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES TÁCTICAS DE MECHAS Y PILOTOS (OG: DARK PRISON)
  // ---------------------------------------------------------------------------
  Object.assign(NS.UNIT_RECOMMENDATIONS, {
    'ogdp:granzon-ogdp': {
      priority: 'MÁXIMA — EN + Armas + Armadura (Se hereda a Neo Granzon)',
      upgrades: [
        { stat: 'EN (8–10 barras)', why: 'Black Hole Cluster (75 EN), Gravitron Cannon MAP (55 EN) y Distortion Field drenan EN rápidamente.' },
        { stat: 'Armas (8–10 barras)', why: 'Toda inversión se transfiere al Neo Granzon en el Cap. 25, multiplicando el daño del Shukutaihou.' },
        { stat: 'HP y Armadura (5–7 barras)', why: 'Combinado con Distortion Field vuelve a Shu prácticamente inmortal en fase enemiga.' }
      ],
      parts: 'Solar Panel / EN Mega Generator + Booster/Megabooster (compensa Move 6) + High-Perf Radar.',
      verdict: 'El pilar absoluto de Dark Prison. Nunca dudes en invertir primero en el Granzon.'
    },
    'ogdp:neogranzon-ogdp': {
      priority: 'MÁXIMA (CLÍMAX / NG+) — EN + Shukutaihou',
      upgrades: [
        { stat: 'EN (10 barras)', why: 'Shukutaihou consume 110 EN; maximizar el reactor permite dispararlo varios turnos seguidos.' },
        { stat: 'Armas (10 barras)', why: 'Convierte al Degeneracy Cannon en el golpe más devastador de toda la era PS3 de OG.' }
      ],
      parts: 'Haro + Solar Panel / EN Mega Generator + SP Drink.',
      verdict: 'La recompensa suprema del juego y el rey indiscutible del New Game+.'
    },
    'ogdp:soleares-ogdp': {
      priority: 'MUY ALTA — Movilidad + EN + Armas',
      upgrades: [
        { stat: 'Movilidad (7–9 barras)', why: 'Selena sobrevive esquivando al 100%; su tamaño M y alta EVD la vuelven intocable.' },
        { stat: 'EN (5–7 barras)', why: 'Phantom Slash y Soleares Combo requieren reserva constante para brillar en turnos largos.' },
        { stat: 'Armas (7–9 barras)', why: 'Con Soul de Selena y Sense/Luck de Elma es tu segunda mayor mata-jefes.' }
      ],
      parts: 'Apogee Motor / Bio Sensor + Solar Panel + Arma W-Gauge de largo alcance.',
      verdict: 'Mejor Real Robot del juego; el doble banco de SP con Elma rompe el equilibrio a tu favor.'
    },
    'ogdp:gbankaran-ogdp': {
      priority: 'ALTA — HP + Armadura + Armas (Dragon Break)',
      upgrades: [
        { stat: 'HP y Armadura (6–8 barras)', why: 'Diseñado para recibir golpes en primera línea junto al Granzon sin retroceder.' },
        { stat: 'EN (5–6 barras)', why: 'Dragon Fang Rush y Dragon Break dependen de una batería saludable.' },
        { stat: 'Armas (6–8 barras)', why: 'Dragon Break perfora barreras de jefes Baral y Volkruss con gran crítico.' }
      ],
      parts: 'Megabooster (vital para su Move 6) + Chobham/Z.O. Armor.',
      verdict: 'El tanque marcial indispensable del escuadrón y puente directo hacia Masou Kishin F.'
    },
    'ogdp:wizol-kai-ogdp': {
      priority: 'ALTA — Movilidad + Armas + EN',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'Compensa su armadura moderada y potencia su rango S en Aire.' },
        { stat: 'EN (4–6 barras)', why: 'Sostiene Crimson Slash y Hellfire Burst en cadenas de Support Attack.' }
      ],
      parts: 'Thruster / Apogee Motor + High-Perf Radar.',
      verdict: 'Escolta perfecta para rodear jefes junto a Shu y activar Support Attacks gratuitos.'
    },
    'ogdp:nols-rei-ogdp': {
      priority: 'MEDIA — EN + Movilidad (Soporte Vital)',
      upgrades: [
        { stat: 'Movilidad (4–6 barras)', why: 'Evita que Monica caiga por fuego perdido mientras se acerca a recargar al Granzon.' },
        { stat: 'EN (4–5 barras)', why: 'Mantiene su Astral Barrier activa en emergencias.' }
      ],
      parts: 'Booster + SP Regenerate / SP Drink (prioriza siempre el SP de Monica).',
      verdict: 'No inviertas en sus armas; su valor real es mantener a todo el equipo con 100% de HP y EN.'
    },
    'ogdp:galeo-ogdp': {
      priority: 'MEDIA-ALTA — Movilidad + Armas',
      upgrades: [
        { stat: 'Movilidad (6–7 barras)', why: 'Aprovecha el rango S en Aire y la evasión de Alvana.' },
        { stat: 'Armas (5–6 barras)', why: 'Tempest Slash es económico y fiable para rematar objetivos rápidos.' }
      ],
      parts: 'Thruster + Booster.',
      verdict: 'Excelente unidad de flanqueo para alcanzar SR Points con límite de turnos.'
    },
    'ogdp:valsion-custom-ogdp': {
      priority: 'MEDIA — Armadura + EN + Cross Smasher',
      upgrades: [
        { stat: 'EN (5–6 barras)', why: 'Cross Smasher (50 EN) es su principal herramienta contra jefes.' },
        { stat: 'Armadura (4–5 barras)', why: 'Refuerza su papel de artillero pesado capaz de absorber contraataques.' }
      ],
      parts: 'Solar Panel + Radar Module.',
      verdict: 'Aporta fuego sólido a larga distancia; mejora su EN antes que su Movilidad.'
    }
  });

  Object.assign(NS.PILOT_RECOMMENDATIONS, {
    'ogdp:shu-ogdp': {
      role: 'Comandante Supremo / Limpieza MAP & Mata-Jefes',
      skills: [
        { skill: 'Continuous Action (連続行動)', why: 'Permite moverse dos veces tras derribar un enemigo: esencial para posicionar Gravitron Cannon MAP sin dañar aliados.' },
        { skill: 'Hit & Away', why: 'Dispara Black Hole Cluster o Shukutaihou y luego recolócate en terreno ventajoso.' },
        { skill: 'E-Save (Eセーブ)', why: 'Reduce en un 20% el altísimo coste de EN de las armas del Granzon y Neo Granzon.' }
      ],
      stats: 'Prioriza habilidades PP (Continuous Action + E-Save + Hit & Away); luego invierte en Ranged (RNG).',
      secretTip: 'Toda mejora de PP de Shu brilla al doble cuando despierta el Neo Granzon en el Cap. 25 y en NG+.'
    },
    'ogdp:selena-ogdp': {
      role: 'As Real Robot / Asesina de Jefes (Doble SP con Elma)',
      skills: [
        { skill: 'Continuous Action (連続行動)', why: 'Multiplica su capacidad de limpiar mapas y asegurar SR Points rápidos.' },
        { skill: 'Attacker', why: 'Aumenta +20% el daño de Soleares Combo a partir de 130 de Moral.' },
        { skill: 'SP Up / Concentrate', why: 'Te permite encadenar varios turnos de Soul mientras Elma cubre Sense y Luck.' }
      ],
      stats: 'Invierte PP sobrantes en Melee (MEL) y Evade (EVD).',
      secretTip: 'Aprovecha a Elma para lanzar Gain/Luck en cada jefe de la Superficie y acelerar el ACE de Selena.'
    },
    'ogdp:yon-ogdp': {
      role: 'Tanque Frontal / Destructor Melee (Enlace MK-F)',
      skills: [
        { skill: 'In-Fight (インファイト)', why: 'Sube el daño de Dragon Break y añade +1 Movimiento al G-Bankaran.' },
        { skill: 'Guard', why: 'Reduce un 20% el daño recibido a 130+ Moral, volviéndolo un muro.' },
        { skill: 'Attacker', why: 'Maximiza el pico de daño contra Volkruss y los comandantes Baral.' }
      ],
      stats: 'Invierte en Melee (MEL) y Defense (DEF).',
      secretTip: 'Asegura los 4+ derribos en el Cap. 12 para acelerar su desarrollo y desbloquear su potencial completo.'
    },
    'ogdp:saphine-ogdp': {
      role: 'Escolta de Apoyo / Flanqueadora Aérea',
      skills: [
        { skill: 'Support Attack Nv. 4', why: 'Maximiza los ataques combinados adyacentes al Granzon.' },
        { skill: 'SP Regenerate', why: 'Sostiene Alert, Valor y Love en los mapas finales.' }
      ],
      stats: 'Prioriza Melee (MEL) y Evade (EVD).',
      secretTip: 'Mantén a Saphine pegada a Shu para activar su Ace Bonus (+15% daño apoyando a Shu).'
    },
    'ogdp:monica-ogdp': {
      role: 'Soporte Logístico / Economía y Curación',
      skills: [
        { skill: 'SP Up + Concentrate (集中力)', why: 'Reduce el coste SP de Bless, Cheer, Faith y Hope para lanzarlos cada turno.' },
        { skill: 'Hit & Away', why: 'Permite reparar/recargar y retirarse fuera del alcance enemigo.' }
      ],
      stats: 'Invierte el 100% de sus PP en economía de SP.',
      secretTip: 'No la dejes recibir daño en el Cap. 05 para cumplir el SR Point y la cadena de recompensas de soporte.'
    }
  });

  // ---------------------------------------------------------------------------
  // 4. LORE, ACTOS NARRATIVOS, PERSONAJES CLAVE, FACCIONES Y CRONOLOGÍA
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.ogdp = [
    {
      act: 'ACTO I — LA RESURRECCIÓN EN LA PRISIÓN OSCURA',
      title: 'El Pacto de Luozorl y el Regreso del Granzon',
      chapters: 'Escenarios 01–09',
      summary: 'Mientras los héroes de la Federación y el Hagane quedan atrapados tras el Sello de La Gias durante 2nd SRW OG, el sumo sacerdote Luozorl Zoran Royel ejecuta un ritual prohibido para resucitar a Shu Shirakawa. Privado parcialmente de su memoria y ligado por un pacto de sangre a Volkruss, Shu reúne a Saphine Grace, Monica Granbil, Alvana Lank y Terius para abrirse paso fuera de las garras de Shutedonias y cruzar hacia la Superficie.'
    },
    {
      act: 'ACTO II — EL VIAJE POR LA SUPERFICIE Y TEAM JELBA',
      title: 'Selena Recital, Yon Jevana y las Sombras de Baral',
      chapters: 'Escenarios 10–19',
      summary: 'En una Tierra aislada del mundo subterráneo, Shu investiga las anomalías dimensionales mientras se cruza con Selena Recital (única superviviente de Team Jelba junto a su IA Elma, en su debut oficial en OG) y el joven piloto Yon Jevana al mando del G-Bankaran. Juntos enfrentan emboscadas de los remanentes Guest y las fuerzas espirituales de Baral, forjando una alianza insólita bajo el liderazgo calculador de Shu.'
    },
    {
      act: 'ACTO III — RETORNO A LA GIAS: NEO GRANZON VS VOLKRUSS',
      title: 'Ruptura del Contrato y Puente hacia Masou Kishin F',
      chapters: 'Escenarios 20–27',
      summary: 'Al regresar a La Gias, Shu se reencuentra brevemente con su eterno rival Masaki Andoh (Cybuster) y Lune Zoldark (Valsione R), revelando que todo su viaje fue una trampa calculada para desmantelar el ritual de Luozorl. Al purgar el pacto de sangre, el Granzon evoluciona en el temible Neo Granzon y destruye al Avatar de Volkruss con el Shukutaihou, enlazando directamente con el clímax de 2nd SRW OG y el prólogo de Masou Kishin F: Coffin of the End.'
    }
  ];

  NS.LORE_DB.keyCharacters.ogdp = [
    { name: 'Shu Shirakawa', role: 'Protagonista Absoluto', faction: 'Escuadrón de Shu', pilotId: 'shu-ogdp', importance: 'Genio de la gravedad y piloto del Granzon / Neo Granzon; artífice del plan que libera a La Gias del yugo de Volkruss.' },
    { name: 'Selena Recital & Elma', role: 'Co-Protagonista (Debut OG)', faction: 'Team Jelba', pilotId: 'selena-ogdp', importance: 'Procedente de 3rd SRW Alpha; aporta el AS Soleares y conecta el arco de la Superficie con el futuro de la saga OG.' },
    { name: 'Yon Jevana', role: 'Aliado Clave (Puente MK-F)', faction: 'Independiente', pilotId: 'yon-ogdp', importance: 'Piloto del G-Bankaran cuyo debut en Dark Prison enlaza directamente con Masou Kishin F: Coffin of the End.' },
    { name: 'Saphine Grace & Monica Granbil', role: 'Núcleo Masouki', faction: 'Escuadrón de Shu / Langran', pilotId: 'saphine-ogdp', importance: 'La escolta leal en Wizol Kai y la princesa de soporte en Nols Rei que sostienen la campaña de principio a fin.' },
    { name: 'Luozorl Zoran Royel & Volkruss', role: 'Antagonistas Principales', faction: 'Culto de Volkruss', pilotId: 'luozorl-ogdp', importance: 'Responsables de la resurrección de Shu y jefes definitivos del santuario oscuro de La Gias.' }
  ];

  NS.LORE_DB.factions.ogdp = [
    { name: 'Escuadrón de Shu Shirakawa', type: 'Fuerza Protagonista', summary: 'Pequeño grupo de élite compuesto por Masouki (Granzon, Wizol Kai, Nols Rei, Galeo), Valsion Custom CF y aliados de la Superficie (AS Soleares y G-Bankaran).' },
    { name: 'Culto de Volkruss', type: 'Antagonista Principal', summary: 'Secta fanática de La Gias liderada por Luozorl Zoran Royel que busca resucitar al Dios de la Destrucción Volkruss usando a Shu como catalizador.' },
    { name: 'Reino de Shutedonias / Baral / Guest', type: 'Fuerzas Hostiles de Sector', summary: 'Potencias militares y espirituales que acosan al grupo de Shu tanto en el mundo subterráneo de La Gias como durante su paso por la Superficie.' },
    { name: 'La Gias (Masaki & Lune)', type: 'Frente Paralelo (2nd OG)', summary: 'Los Señores Elementales que combaten en paralelo durante los eventos de 2nd SRW OG y cruzan caminos con Shu antes del enfrentamiento final.' }
  ];

  NS.LORE_DB.chronology.ogdp = [
    { era: '28 Nov 2013', title: 'Estreno en PS3 junto a SRW OG Infinite Battle', desc: 'Lanzado originalmente como código de descarga incluido en la primera edición de Super Robot Wars OG Infinite Battle.' },
    { era: '17 Abr 2014', title: 'Lanzamiento Independiente en PlayStation Network', desc: 'Debido a la altísima demanda de los fans, Bandai Namco publicó Dark Prison como título digital independiente en PS Store.' },
    { era: 'Cronología OG', title: 'Paralelo a 2nd SRW OG → Puente a Masou Kishin F', desc: 'Ocurre simultáneamente al arco del Sello de La Gias en 2nd OG, explica la resurrección de Shu y presenta a Yon Jevana antes de Masou Kishin F: Coffin of the End (2014).' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA TÁCTICA MAESTRA ESTILO GAMEFAQS (NS.GUIDES_DB.ogdp)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.ogdp = {
    meta: {
      difficulty: 'Alta (Compacto, sin Twin System y SR Points exigentes)',
      playtime: '20–30 h (27 escenarios + NG+ Neo Granzon)',
      coreMechanic: 'Escuadrón Reducido (Sin Twin) + Gravitron Cannon MAP + Doble SP (Selena/Elma)',
      overview: 'Super Robot Wars OG: Dark Prison es una joya táctica compacta de 27 escenarios diseñada para brillar sin el Twin Battle System de 2nd OG. Al controlar un escuadrón reducido liderado por Shu Shirakawa, cada turno, cada posicionamiento y cada recarga de EN importan el doble. Además, cumple una función narrativa clave como puente cronológico exacto entre 2nd SRW OG (explicando qué hizo Shu tras su resurrección mientras el Hagane luchaba en La Gias) y Masou Kishin F: Coffin of the End (presentando a Yon Jevana y el destino de Volkruss).',
      goldenRules: [
        'DOMINA EL GRAVITRON CANNON MAP CON SEGURIDAD: el ataque MAP del Granzon tiene radio omnidireccional y DAÑA A TUS PROPIOS ALIADOS. Adelanta siempre a Shu en solitario (usando Accel/Continuous Action o Booster), dispara el Gravitron Cannon rodeado de enemigos y solo después avanza con el resto del escuadrón.',
        'INVIERTE SIN MIEDO EN EL GRANZON: todas las barras de EN, Armadura y Armas que subas en el Granzon se transfieren íntegramente al Neo Granzon en el Cap. 25.',
        'PROTEGE Y MAXIMIZA A MONICA (NOLS REI): en un juego sin acorazado nodriza tradicional en muchos mapas, Monica es tu fuente vital de Repair, Resupply, Bless, Cheer y Hope.',
        'EXPLOTA EL DOBLE BANCO DE SP DE SELENA Y ELMA: deja que Elma lance Sense, Luck y Gain mientras Selena reserva todo su SP para Focus, Valor y Soul.'
      ]
    },
    routeGuide: [
      {
        phase: 'ARCO I · RESURRECCIÓN (CAPS. 01–09)',
        recommended: 'Prioridad: EN del Granzon + Continuous Action',
        title: 'Supervivencia en La Gias con Escuadrón Mínimo',
        strategy: 'En los primeros mapas cuentas con muy pocas unidades (Shu, Saphine, Monica, Alvana y Terius). Usa al Granzon como señuelo frontal con Distortion Field activo para debilitar oleadas en fase enemiga y remata con Saphine y Terius para repartir experiencia y PP.',
        warning: 'Nunca encierres a tus aliados a 1–4 casillas de Shu si planeas disparar el Gravitron Cannon MAP en el turno siguiente.'
      },
      {
        phase: 'ARCO II · LA SUPERFICIE (CAPS. 10–19)',
        recommended: 'Prioridad: Entrenar a Selena Recital y Yon Jevana',
        title: 'Debut de Selena (AS Soleares) y Yon (G-Bankaran)',
        strategy: 'El Arco de la Superficie es el verdadero punto de inflexión táctico. Al incorporarse Selena Recital (con Elma) y Yon Jevana, tu escuadrón gana un Real Robot evasivo con doble SP y un tanque marcial capaz de igualar el aguante del Granzon. Usa Bless/Cheer de Monica y Luck de Elma sobre cada comandante Guest y Baral.',
        warning: 'Varios comandantes de Baral y Guest huyen al bajar del 30%–35% de HP: prepara cadenas de Support Attack + Valor/Soul para rematarlos en un solo golpe.'
      },
      {
        phase: 'ARCO III · RETORNO A LA GIAS (CAPS. 20–27)',
        recommended: 'Meta: 20+ SR Points + Shukutaihou contra Volkruss',
        title: 'Cruce con 2nd OG, Neo Granzon y Batalla Final',
        strategy: 'Tras el reencuentro con Masaki (Cybuster) y Lune (Valsione R), el Cap. 25 desata al Neo Granzon. Contra Luozorl y Volkruss (Cap. 27, 145,000 HP con doble acción y regeneración), limpia primero los sub-avatares, aplica Daunt/análisis, coloca a Saphine y Selena en posición de Support Attack y encadena Shukutaihou (Soul) + Soleares Combo (Soul) + Dragon Break (Courage) en un único turno explosivo.',
        warning: 'Volkruss tiene doble acción por turno y un ataque MAP devastador: mantén Alert/Guard activos en todos los atacantes cercanos y guarda Hope de Monica para restaurar SP.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Granzon → Neo Granzon: EN (10 barras) y Armas (10 barras) como prioridad absoluta; Armadura a 6–7 barras.',
        '2.º AS Soleares (Selena): Movilidad (8 barras), Armas (8 barras) y EN (6 barras) para liderar la ofensiva en la Superficie.',
        '3.º G-Bankaran (Yon): HP/Armadura (6–7 barras) y Armas (7 barras) para perforar barreras de jefes.',
        '4.º Wizol Kai (Saphine) y Galeo (Alvana): Movilidad (6–7 barras) para flanqueo y Support Attacks seguros.'
      ],
      pilotOrder: [
        'Continuous Action + E-Save + Hit & Away en Shu Shirakawa para dominar el Gravitron Cannon MAP y el Shukutaihou.',
        'Continuous Action + Attacker en Selena Recital; SP Up + Concentrate en Elma y Monica.',
        'In-Fight + Guard + Attacker en Yon Jevana; Support Attack Nv. 4 en Saphine Grace.'
      ],
      economyTip: 'Cada SR Point otorga 10,000 créditos extra y los jefes del Arco 2 sueltan grandes recompensas: combina siempre Bless (Monica) o Luck (Elma) antes del golpe de gracia.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista / MAP & Mata-Jefes', unit: 'Granzon / Neo Granzon (Shu Shirakawa)', unitId: 'granzon-ogdp', why: 'Distortion Field, Genius, Soul, Zeal y el Shukutaihou lo colocan en una liga propia.', build: 'Parts: Solar Panel + Megabooster | PP: Continuous Action, E-Save, Hit & Away.' },
      { tier: 'TIER S+', role: 'As Real Robot / Doble SP', unit: 'AS Soleares (Selena Recital & Elma)', unitId: 'soleares-ogdp', why: 'Evasión casi perfecta + doble reserva de SP (Soul de Selena + Sense/Luck/Gain de Elma).', build: 'Parts: Apogee Motor + Solar Panel | PP: Continuous Action, Attacker.' },
      { tier: 'TIER S', role: 'Tanque Marcial / Perforador', unit: 'G-Bankaran (Yon Jevana)', unitId: 'gbankaran-ogdp', why: 'Enorme blindaje + Guard + Courage + Dragon Break perfora las barreras de Baral y Volkruss.', build: 'Parts: Megabooster + Chobham Armor | PP: In-Fight, Guard, Attacker.' },
      { tier: 'TIER S', role: 'Soporte Vital / Economía', unit: 'Nols Rei (Monica Granbil)', unitId: 'nols-rei-ogdp', why: 'Sin Monica (Repair, Resupply, Bless, Cheer, Hope), mantener el ritmo de EN y SP en Hard es casi imposible.', build: 'Parts: Booster + SP Drink | PP: SP Up, Concentrate, Hit & Away.' }
    ],
    missables: [
      { title: 'Neo Granzon Permanente en NG+', when: 'Fin del Cap. 27 (Clear Data)', detail: 'Guarda obligatoriamente el archivo Clear Data tras derrotar a Volkruss para habilitar al Neo Granzon desde el inicio en New Game+.' },
      { title: 'Jefes que Huyen en la Superficie (Baral / Guest)', when: 'Caps. 14, 17 y 19', detail: 'Varios comandantes se retiran al bajar del 30%–35% de HP. Si huyen pierdes sus partes de alto nivel y SR Points.' },
      { title: 'Umbral de 20+ SR Points (Modo Hard)', when: 'Acumulado Caps. 01–27', detail: 'Al ser una campaña corta de 27 mapas, perder más de 7 SR Points te saca de la ruta Hard y reduce las recompensas finales.' }
    ],
    sources: ['Akurasu Wiki — Super Robot Wars OG: Dark Prison', 'GameFAQs OG Dark Prison Walkthrough & Translation Guide', 'SRW OG Official Perfect File & Masou Kishin F Chronology']
  };

  // ---------------------------------------------------------------------------
  // 6. ATAQUES COMBINADOS, HISTORIAL DE UNIDADES/PILOTOS Y COBERTURA ESPERADA
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.ogdp = [
    {
      name: 'Soleares Combo (Sincronía Elma)',
      participants: 'AS Soleares (Selena Recital + IA Elma)',
      atk: 6100,
      range: '1-4',
      cost: '60 EN',
      req: 'Moral 130 · Sincronía completa de Selena y Elma',
      effect: 'Asalto relámpago de alta movilidad con perforación de barrera (B) y altísimo índice de crítico (+40).',
      status: 'Verified'
    },
    {
      name: 'Graviton Support Barrage (Táctica Shu + Saphine)',
      participants: 'Granzon / Neo Granzon (Shu) + Wizol Kai (Saphine)',
      atk: 7400,
      range: '2-6',
      cost: '75 EN + Support Attack',
      req: 'Saphine adyacente a Shu · Ace Bonus de Saphine (+15% daño en apoyo)',
      effect: 'Cadena táctica clásica de Dark Prison: Black Hole Cluster seguido de Hellfire Burst / Crimson Slash potenciado.',
      status: 'Verified'
    }
  ];

  NS.GAMES_DB.ogdp.units.forEach(function (u) {
    NS.UNIT_HISTORY['ogdp:' + u.id] = {
      debut: u.id === 'soleares-ogdp'
        ? '3rd SRW Alpha (PS2, 2005) / Debut OG en Dark Prison (PS3, 2013)'
        : (u.id === 'gbankaran-ogdp'
          ? 'SRW OG: Dark Prison (PS3, 2013) → Masou Kishin F (PS3, 2014)'
          : 'SRW OG: Dark Prison (PS3, 2013)'),
      development: 'Diseñado e integrado en el motor HD de 2nd SRW OG sin Twin System para enfatizar la precisión táctica de escuadrón reducido.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza esencial del puente narrativo entre 2nd SRW OG, el arco de La Gias y Masou Kishin F: Coffin of the End.'
    };
  });

  NS.GAMES_DB.ogdp.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['ogdp:' + p.id] = {
      debut: p.id === 'selena-ogdp' || p.id === 'elma-ogdp'
        ? '3rd SRW Alpha (PS2, 2005) / Debut OG en Dark Prison (2013)'
        : (p.id === 'yon-ogdp'
          ? 'SRW OG: Dark Prison (PS3, 2013) → Masou Kishin F (2014)'
          : 'Saga Masou Kishin / SRW OG: Dark Prison (2013)'),
      background: 'Figura clave del elenco compacto de Dark Prison que conecta los sucesos de la Superficie y La Gias.',
      campaignRole: p.bio,
      sagaLegacy: 'Consolidó a Shu Shirakawa como protagonista táctico absoluto y preparó el terreno para el cierre de la saga Masou Kishin.'
    };
  });

  NS.EXPECTED_COVERAGE.ogdp = {
    units: 13,
    pilots: 14,
    scenarios: 14,
    weapons: 49,
    parts: 20,
    secrets: 6,
    achievements: 6
  };
})(window);
