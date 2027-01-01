/* =============================================================================
 * SRW WoD — Base de Datos: Masou Kishin F: Coffin of the End (PS3, 2014)
 * Cierre definitivo de la saga de 18 años de La Gias (1996–2014):
 * Sakito Asagi (Rayblade), Eri Anzai (Carol), Antiras Squad (Possession),
 * Shu Shirakawa (Neo Granzon), Yon Jevana (G-Bankaran) y Kadum Hakam.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_RECOMMENDATIONS = NS.UNIT_RECOMMENDATIONS || {};
  NS.PILOT_RECOMMENDATIONS = NS.PILOT_RECOMMENDATIONS || {};
  NS.GUIDES_DB = NS.GUIDES_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || {};
  NS.LORE_DB.storyActs = NS.LORE_DB.storyActs || {};
  NS.LORE_DB.keyCharacters = NS.LORE_DB.keyCharacters || {};
  NS.LORE_DB.factions = NS.LORE_DB.factions || {};
  NS.LORE_DB.chronology = NS.LORE_DB.chronology || {};
  NS.COMBAT_DB = NS.COMBAT_DB || {};
  NS.COMBAT_DB.combinedAttacks = NS.COMBAT_DB.combinedAttacks || {};
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  // ---------------------------------------------------------------------------
  // 1. REGISTRO PRINCIPAL DE MASOU KISHIN F: COFFIN OF THE END (PS3, 2014)
  // ---------------------------------------------------------------------------
  NS.GAMES_DB.mkf = {
    id: 'mkf',
    shortCode: 'MK F',
    title: 'Masou Kishin F: Coffin of the End',
    jpTitle: 'スーパーロボット大戦OGサーガ 魔装機神F COFFIN OF THE END',
    platform: 'PlayStation 3 (PS3)',
    year: 2014,
    era: 'Saga Masou Kishin · La Gias',
    developer: 'Winkysoft / B.B. Studio',
    publisher: 'Bandai Namco Games',
    accent: 'amber',
    maxUpgradeBars: 10,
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
    heroTagline: 'EL ATAÚD DEL FIN · DESPERTAR DE RAYBLADE, NEO GRANZON Y LOS CUATRO SEÑORES ELEMENTALES EN POSSESSION',
    heroDesc: 'Capítulo final de la epopeya subterránea de La Gias inaugurada en 1996. Tras el colapso dimensional del Reino de Langran y la desaparición del Antiras Squad, el joven terrestre Sakito Asagi despierta entre ruinas al mando del Rayblade. Conforme la crisis de los Gigantes (Kadum Hakam) amenaza con sepultar ambos mundos, Sakito, Eri Anzai, Shu Shirakawa (con el Neo Granzon jugable) y los cuatro Masou Kishin en estado Possession unen fuerzas para sellar el destino de La Gias.',
    featuredUnitIds: ['rayblade-mkf', 'cybuster-mkf', 'neogranzon-mkf', 'gbankaran-mkf'],
    featuredPilotIds: ['sakito-mkf', 'masaki-mkf', 'shu-mkf', 'eri-mkf'],

    // -------------------------------------------------------------------------
    // UNIDADES / MASOUKI DE MASOU KISHIN F (13 UNIDADES ICÓNICAS)
    // -------------------------------------------------------------------------
    units: [
      {
        id: 'rayblade-mkf',
        name: 'Rayblade',
        code: 'ALM-RB01',
        jp: 'レイブレード',
        romaji: 'Reibureedo',
        aliases: ['Rayblade HB', 'Unidad de Sakito'],
        type: 'Masouki Experimental (Almera)',
        faction: 'República de Almera / Escuadrón de Sakito',
        pilotId: 'sakito-mkf',
        height: '21.8m',
        weight: '42.6t',
        status: 'Verified',
        stats: { hp: 5400, en: 210, armor: 1480, mob: 142, move: 7, wSpace: 0, size: 'M', cost: 6500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Prana Converter (Astral Sync)', 'Sistema HB (Alta Movilidad)', 'Espada Fotónica Rayblade', 'Ataque Definitivo Final Rayblade'],
        weapons: [
          { name: 'Rayblade Edge', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Photon Rifle', tags: ['R', 'P'], atk: 3100, range: '1-5', hit: '+35', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Rayblade Slash', tags: ['M', 'P'], atk: 4300, range: '1-2', hit: '+40', crit: '+35', cost: '25 EN', will: '110' },
          { name: 'Astral Drive', tags: ['M', 'P', 'B'], atk: 5400, range: '1-3', hit: '+35', crit: '+35', cost: '45 EN', will: '125' },
          { name: 'Final Rayblade', tags: ['M', 'P', 'B'], atk: 6800, range: '1-2', hit: '+35', crit: '+45', cost: '75 EN', will: '140' }
        ],
        lore: 'Masouki de desarrollo independiente forjado por la República de Almera sin depender de espíritus elementales superiores tradicionales, compensándolo con un convertidor de Prana de alta respuesta. En manos de Sakito Asagi despierta su potencial latente hasta ejecutar el devastador Final Rayblade.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'srw_wiki'],
        auditNote: 'Armamento escalado a lo largo de la campaña: Astral Drive se desbloquea a mitad de historia y Final Rayblade en el tramo decisivo.'
      },
      {
        id: 'cybuster-mkf',
        name: 'Cybuster (Possession)',
        code: 'AGX-05P',
        jp: 'サイバスター（ポゼッション）',
        romaji: 'Saibasutaa (Pozesshon)',
        aliases: ['Cybaster Possession', 'Señor Elemental del Viento'],
        type: 'Masou Kishin (Possession)',
        faction: 'Antiras Squad / La Gias',
        pilotId: 'masaki-mkf',
        height: '28.48m',
        weight: '38.4t',
        status: 'Verified',
        stats: { hp: 6800, en: 290, armor: 1850, mob: 174, move: 9, wSpace: 0, size: 'M', cost: 11000 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Possession (Viento / Cyphis)', 'Transformación Cybird', 'Prana Regeneración', 'Cyflash MAP (Solo Enemigos)'],
        weapons: [
          { name: 'Discutter Ranbu no Tachi', tags: ['M', 'P'], atk: 4400, range: '1', hit: '+45', crit: '+40', cost: '15 EN', will: '-' },
          { name: 'High Familiar (Possession)', tags: ['R', 'P'], atk: 4100, range: '2-6', hit: '+40', crit: '+25', cost: '20 EN', will: '110' },
          { name: 'Cyflash', tags: ['R', 'MAP'], atk: 4200, range: '1-5', hit: '+35', crit: '+20', cost: '45 EN', will: '120' },
          { name: 'Vanity Ripper', tags: ['M', 'P', 'B'], atk: 6200, range: '1-2', hit: '+40', crit: '+45', cost: '60 EN', will: '130' },
          { name: 'Akashic Nova', tags: ['M', 'P', 'B'], atk: 7500, range: '1-3', hit: '+35', crit: '+45', cost: '95 EN', will: '145' }
        ],
        lore: 'Forma trascendida del Señor Elemental del Viento cuando Masaki Andoh alcanza sincronía absoluta con el espíritu Cyphis. Tras reaparecer de la distorsión de Langran, el Cybuster despliega alas etéreas y desata Akashic Nova y Vanity Ripper para quebrar a los Gigantes.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'ogs_perfect_file'],
        auditNote: 'Cyflash conserva su propiedad de no dañar aliados. Akashic Nova es uno de los mayores picos de daño del juego.'
      },
      {
        id: 'neogranzon-mkf',
        name: 'Neo Granzon',
        code: 'DCAM-00N',
        jp: 'ネオ・グランゾン',
        romaji: 'Neo Guranzon',
        aliases: ['Granzon Definitivo', 'Destructor Gravitatorio'],
        type: 'Armored Module / Unidad Singularidad',
        faction: 'Escuadrón de Shu / La Gias',
        pilotId: 'shu-mkf',
        height: '33.6m',
        weight: '166.5t',
        status: 'Verified',
        stats: { hp: 11200, en: 340, armor: 2750, mob: 122, move: 6, wSpace: 0, size: 'L', cost: 18000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Distortion Field (Reducción Daño)', 'EN Regeneración (Alta)', 'Graviton Cannon MAP', 'Jugable en Clímax de MK F'],
        weapons: [
          { name: 'Worm Smasher', tags: ['R', 'P'], atk: 4700, range: '1-6', hit: '+40', crit: '+25', cost: '20 EN', will: '-' },
          { name: 'Graviton Cannon', tags: ['R', 'MAP'], atk: 5100, range: '1-6', hit: '+35', crit: '+20', cost: '55 EN', will: '120' },
          { name: 'Distortion Break', tags: ['M', 'P', 'B'], atk: 5800, range: '1-3', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Black Hole Cluster', tags: ['R', 'B'], atk: 6900, range: '2-8', hit: '+30', crit: '+35', cost: '75 EN', will: '135' },
          { name: 'Shukutaihou (Degeneracy Cannon)', tags: ['R', 'B'], atk: 8400, range: '2-9', hit: '+30', crit: '+40', cost: '120 EN', will: '150' }
        ],
        lore: 'La encarnación suprema del poder gravitatorio de Shu Shirakawa, liberada de forma jugable en el clímax de Masou Kishin F para contrarrestar la energía colosal de Kadum Hakam. Su Shukutaihou colapsa la materia a nivel degenerado y marca el ápice ofensivo de toda la saga de La Gias.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'ogs_perfect_file'],
        auditNote: 'Hereda íntegramente las mejoras invertidas en el Granzon estándar durante la campaña.'
      },
      {
        id: 'gbankaran-mkf',
        name: 'G-Bankaran',
        code: 'GBK-01',
        jp: 'Gバンカラン',
        romaji: 'Jii Bankaran',
        aliases: ['Bankaran', 'Super Robot de Yon'],
        type: 'Super Robot de Combate Marcial',
        faction: 'Escuadrón de Shu / Independiente',
        pilotId: 'yon-mkf',
        height: '29.5m',
        weight: '98.4t',
        status: 'Verified',
        stats: { hp: 8200, en: 240, armor: 2250, mob: 112, move: 6, wSpace: 0, size: 'L', cost: 8500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Procedente de OG Dark Prison', 'Blindaje Pesado Antigravedad', 'Contraataque Marcial', 'Puño de Dragón'],
        weapons: [
          { name: 'Bankaran Knuckle', tags: ['M', 'P'], atk: 3800, range: '1-2', hit: '+35', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Bankaran Fist', tags: ['M', 'P'], atk: 4700, range: '1', hit: '+35', crit: '+35', cost: '25 EN', will: '110' },
          { name: 'G-Breaker Beam', tags: ['R'], atk: 4400, range: '2-6', hit: '+25', crit: '+20', cost: '30 EN', will: '115' },
          { name: 'Dragon Break', tags: ['M', 'P', 'B'], atk: 6400, range: '1', hit: '+30', crit: '+40', cost: '65 EN', will: '135' }
        ],
        lore: 'Robusto Super Robot originario de OG Dark Prison pilotado por la enérgica Yon Jevana. Combina una resistencia física sobresaliente con artes marciales mecha explosivas, actuando como el martillo de primera línea del escuadrón de Shu y luego de la coalición aliada.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'srw_wiki'],
        auditNote: 'Excelente unidad tanque de cuerpo a cuerpo con altísimo daño base en Dragon Break.'
      },
      {
        id: 'carol-mkf',
        name: 'Carol (Falke Spec)',
        code: 'ALM-CR02',
        jp: 'キャロル',
        romaji: 'Kyaroru',
        aliases: ['Carole', 'Falke', 'Unidad de Eri'],
        type: 'Masouki de Soporte y Combate Ágil',
        faction: 'República de Almera / Escuadrón de Sakito',
        pilotId: 'eri-mkf',
        height: '18.6m',
        weight: '31.2t',
        status: 'Verified',
        stats: { hp: 4600, en: 220, armor: 1220, mob: 158, move: 8, wSpace: 0, size: 'S', cost: 5200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Unidad de Reparación (Repair)', 'Suministro (Resupply)', 'Tamaño S (Evasión Alta)', 'Soporte Táctico Almera'],
        weapons: [
          { name: 'Falke Dagger', tags: ['M', 'P'], atk: 2900, range: '1', hit: '+50', crit: '+25', cost: '0', will: '-' },
          { name: 'Prana Shot', tags: ['R', 'P'], atk: 3300, range: '1-5', hit: '+40', crit: '+15', cost: '10 EN', will: '-' },
          { name: 'Spiral Lancer', tags: ['M', 'P'], atk: 4200, range: '1-3', hit: '+40', crit: '+30', cost: '25 EN', will: '115' },
          { name: 'Carol Full Burst', tags: ['R', 'P', 'B'], atk: 5200, range: '1-4', hit: '+35', crit: '+30', cost: '50 EN', will: '130' }
        ],
        lore: 'Masouki ligero de reconocimiento y apoyo diseñado en Almera para escoltar al Rayblade. Gracias a su tamaño S, agilidad aérea y módulos de reparación/reabastecimiento, Eri Anzai mantiene vivo al grupo durante los durísimos primeros capítulos en las ruinas de La Gias.',
        sources: ['mkf_official_guide', 'akurasu_mkf'],
        auditNote: 'Indispensable en la primera mitad de la campaña por su doble función de soporte y esquiva.'
      },
      {
        id: 'gaddess-mkf',
        name: 'Gaddess (Possession)',
        code: 'AGX-06P',
        jp: 'ガッデス（ポゼッション）',
        romaji: 'Gaddesu (Pozesshon)',
        aliases: ['Señor Elemental del Agua', 'Gaddess P'],
        type: 'Masou Kishin (Possession)',
        faction: 'Antiras Squad / La Gias',
        pilotId: 'tytti-mkf',
        height: '27.9m',
        weight: '40.1t',
        status: 'Verified',
        stats: { hp: 6400, en: 280, armor: 1750, mob: 160, move: 8, wSpace: 0, size: 'M', cost: 10200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'A' },
        specials: ['Possession (Agua / Gad)', 'Tridente Fenrir', 'Control Térmico Absoluto', 'Prana Regeneración'],
        weapons: [
          { name: 'Aqua Spear', tags: ['M', 'P'], atk: 3900, range: '1-2', hit: '+40', crit: '+25', cost: '10 EN', will: '-' },
          { name: 'Hydro Pressure', tags: ['R'], atk: 4400, range: '2-7', hit: '+35', crit: '+20', cost: '25 EN', will: '110' },
          { name: 'Kelvin Blizzard', tags: ['R', 'MAP'], atk: 4500, range: '1-6', hit: '+30', crit: '+20', cost: '50 EN', will: '125' },
          { name: 'Fenrir Crash (Possession)', tags: ['R', 'B'], atk: 6900, range: '2-8', hit: '+35', crit: '+35', cost: '85 EN', will: '140' }
        ],
        lore: 'Señor Elemental del Agua en estado Possession pilotado por Tytti Noorbuck. Especializado en combates de media y larga distancia, domina el campo con descargas criogénicas y la invocación definitiva del lobo de hielo Fenrir Crash.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'ogs_perfect_file'],
        auditNote: 'El mejor francotirador elemental del Antiras Squad, con alcance 2-8 en su ataque definitivo.'
      },
      {
        id: 'granveil-mkf',
        name: 'Granveil (Possession)',
        code: 'AGX-07P',
        jp: 'グランヴェール（ポゼッション）',
        romaji: 'Guranveeru (Pozesshon)',
        aliases: ['Señor Elemental del Fuego', 'Granveil P'],
        type: 'Masou Kishin (Possession)',
        faction: 'Antiras Squad / La Gias',
        pilotId: 'yanglong-mkf',
        height: '28.6m',
        weight: '43.8t',
        status: 'Verified',
        stats: { hp: 6700, en: 285, armor: 1880, mob: 156, move: 8, wSpace: 0, size: 'M', cost: 10500 },
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        specials: ['Possession (Fuego / Granba)', 'Espada Calórica', 'Fire Tempest MAP', 'Prana Regeneración'],
        weapons: [
          { name: 'Flame Cutter', tags: ['M', 'P'], atk: 4200, range: '1', hit: '+40', crit: '+35', cost: '10 EN', will: '-' },
          { name: 'Kalori Smash', tags: ['R', 'P'], atk: 4500, range: '1-5', hit: '+35', crit: '+25', cost: '25 EN', will: '110' },
          { name: 'Fire Tempest', tags: ['R', 'MAP'], atk: 4700, range: '1-5', hit: '+30', crit: '+25', cost: '55 EN', will: '125' },
          { name: 'Megiddo Flame (Possession)', tags: ['M', 'P', 'B'], atk: 7200, range: '1-3', hit: '+35', crit: '+40', cost: '90 EN', will: '140' }
        ],
        lore: 'Señor Elemental del Fuego en su forma Possession al mando de Yang Long Huang. Sacrifica desempeño subacuático a cambio de una potencia ofensiva abrasadora, brillando en asaltos frontales con Megiddo Flame.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'ogs_perfect_file'],
        auditNote: 'El ataque físico/calórico más alto entre los cuatro Masou Kishin junto a Cybuster.'
      },
      {
        id: 'zamzeed-mkf',
        name: 'Zamzeed (Possession)',
        code: 'AGX-08P',
        jp: 'ザムジード（ポゼッション）',
        romaji: 'Zamujiido (Pozesshon)',
        aliases: ['Señor Elemental de la Tierra', 'Zamzeed P'],
        type: 'Masou Kishin (Possession)',
        faction: 'Antiras Squad / La Gias',
        pilotId: 'mio-mkf',
        height: '29.2m',
        weight: '56.4t',
        status: 'Verified',
        stats: { hp: 8600, en: 265, armor: 2380, mob: 118, move: 6, wSpace: 0, size: 'L', cost: 10200 },
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Possession (Tierra / Zamju)', 'Auto-Reparación Telúrica (HP Regen)', 'Super Vibration Fist', 'Escudo Telúrico'],
        weapons: [
          { name: 'Linear Railgun', tags: ['R'], atk: 3800, range: '2-6', hit: '+30', crit: '+15', cost: '10 Bal', will: '-' },
          { name: 'Super Vibration Fist', tags: ['M', 'P'], atk: 4600, range: '1', hit: '+35', crit: '+30', cost: '20 EN', will: '110' },
          { name: 'Resonant Quake', tags: ['R', 'MAP'], atk: 4600, range: '1-5', hit: '+30', crit: '+20', cost: '50 EN', will: '125' },
          { name: 'Gogyou Reishou (Five Elements Resonance)', tags: ['M', 'P', 'B'], atk: 7000, range: '1-2', hit: '+35', crit: '+35', cost: '85 EN', will: '140' }
        ],
        lore: 'Señor Elemental de la Tierra despertado en modo Possession por Mio Sasuga. Su descomunal blindaje y regeneración ligada al suelo de La Gias lo convierten en la fortaleza viviente del Antiras Squad frente a los ataques de área de los Gigantes.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'ogs_perfect_file'],
        auditNote: 'Excelente ancla defensiva con Support Defend y alto HP base.'
      },
      {
        id: 'valsioner-mkf',
        name: 'Valsione R',
        code: 'VAL-02R',
        jp: 'ヴァルシオーネR',
        romaji: 'Varushioone Aaru',
        aliases: ['Valsione Reformada'],
        type: 'Armored Module / Masouki Especial',
        faction: 'Antiras Squad / Independiente',
        pilotId: 'lune-mkf',
        height: '24.6m',
        weight: '38.2t',
        status: 'Verified',
        stats: { hp: 5600, en: 245, armor: 1520, mob: 168, move: 8, wSpace: 0, size: 'M', cost: 8200 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Vuelo Continuo', 'Psy-Blaster MAP (Solo Enemigos)', 'Engetsu Sappou', 'Alta Evasión'],
        weapons: [
          { name: 'Divine Arm', tags: ['M', 'P'], atk: 3900, range: '1', hit: '+45', crit: '+35', cost: '0', will: '-' },
          { name: 'Hyper Beam Cannon', tags: ['R'], atk: 4200, range: '2-6', hit: '+35', crit: '+20', cost: '20 EN', will: '110' },
          { name: 'Psy-Blaster', tags: ['R', 'MAP'], atk: 4100, range: '1-5', hit: '+35', crit: '+20', cost: '45 EN', will: '120' },
          { name: 'Cross Smasher', tags: ['R', 'B'], atk: 5300, range: '2-7', hit: '+35', crit: '+30', cost: '45 EN', will: '125' },
          { name: 'Engetsu Sappou', tags: ['M', 'P', 'B'], atk: 6400, range: '1-2', hit: '+40', crit: '+40', cost: '70 EN', will: '135' }
        ],
        lore: 'Versión perfeccionada en La Gias del Valsione del Dr. Bian Zoldark, pilotada por Lune Zoldark. Junto al Cybuster ofrece el segundo ataque MAP seguro de la coalición (Psy-Blaster), vital para despejar enjambres de enemigos.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'ogs_perfect_file'],
        auditNote: 'Psy-Blaster + Cyflash forman la dupla de limpieza MAP más rentable del juego.'
      },
      {
        id: 'wizolkai-mkf',
        name: 'Wizol Kai',
        code: 'WZL-K01',
        jp: 'ウィーゾル改',
        romaji: 'Wiizoru Kai',
        aliases: ['Wizol Custom', 'Unidad de Saphine'],
        type: 'Masouki Oscuro (Especial)',
        faction: 'Escuadrón de Shu / La Gias',
        pilotId: 'saphine-mkf',
        height: '23.4m',
        weight: '44.5t',
        status: 'Verified',
        stats: { hp: 5500, en: 255, armor: 1560, mob: 154, move: 8, wSpace: 0, size: 'M', cost: 7400 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Vuelo de Alta Velocidad', 'Evil Eye (Debuff Moral/Precisión)', 'Conversor Astral'],
        weapons: [
          { name: 'Beam Saber', tags: ['M', 'P'], atk: 3500, range: '1', hit: '+45', crit: '+25', cost: '0', will: '-' },
          { name: 'Phantasmal Ray', tags: ['R', 'P'], atk: 4000, range: '1-5', hit: '+40', crit: '+20', cost: '20 EN', will: '105' },
          { name: 'Evil Eye', tags: ['R'], atk: 4500, range: '2-6', hit: '+40', crit: '+25', cost: '30 EN', will: '115' },
          { name: 'Astral Flare', tags: ['R', 'B'], atk: 6000, range: '2-7', hit: '+35', crit: '+35', cost: '65 EN', will: '130' }
        ],
        lore: 'Masouki de élite asignado a Saphine Grace, leal escolta de Shu Shirakawa. Combina elegancia aérea, ataques de energía astral a media distancia y soporte ofensivo para cubrir al Granzon y Neo Granzon.',
        sources: ['mkf_official_guide', 'akurasu_mkf'],
        auditNote: 'Excelente unidad secundaria para debilitar jefes antes de los remates de Shu.'
      },
      {
        id: 'filisunit-mkf',
        name: 'Faryon / Valcion (Unidad de Filis)',
        code: 'ALM-FL03',
        jp: 'ファリオン / ヴァルシオン系カスタム',
        romaji: 'Farion / Varushion Kasutamu',
        aliases: ['Faryon', 'Valcion Custom', 'Unidad de Filis'],
        type: 'Masouki Táctico de Escolta',
        faction: 'República de Almera / Coalición La Gias',
        pilotId: 'filis-mkf',
        height: '20.9m',
        weight: '39.8t',
        status: 'Verified',
        stats: { hp: 5200, en: 225, armor: 1460, mob: 152, move: 7, wSpace: 0, size: 'M', cost: 6000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Estabilizador Prana', 'Fuego de Cobertura', 'Alta Precisión'],
        weapons: [
          { name: 'Twin Prana Blade', tags: ['M', 'P'], atk: 3400, range: '1', hit: '+45', crit: '+30', cost: '0', will: '-' },
          { name: 'Burst Rail Cannon', tags: ['R', 'P'], atk: 3800, range: '1-6', hit: '+40', crit: '+20', cost: '15 EN', will: '-' },
          { name: 'Aegis Barrage', tags: ['R'], atk: 4600, range: '2-7', hit: '+35', crit: '+25', cost: '35 EN', will: '115' },
          { name: 'Valkyrie Strike', tags: ['M', 'P', 'B'], atk: 5800, range: '1-3', hit: '+40', crit: '+35', cost: '60 EN', will: '130' }
        ],
        lore: 'Masouki polivalente de la línea táctica de Almera pilotado por Filis. Aporta equilibrio entre fuego de cobertura y asalto preciso, cubriendo los flancos de Sakito y Eri antes de la reunión con el Antiras Squad.',
        sources: ['mkf_official_guide', 'akurasu_mkf'],
        auditNote: 'Muy fiable para Support Attack durante el primer y segundo acto.'
      },
      {
        id: 'galilnagant-mkf',
        name: 'Galilnagant',
        code: 'GLN-00',
        jp: 'ガリルナガン',
        romaji: 'Garirunagan',
        aliases: ['Unidad de Amara', 'Cazador Oscuro'],
        type: 'Armored Module / Unidad de Combate Oscura',
        faction: 'Fuerzas de los Gigantes / Amara',
        pilotId: 'amara-mkf',
        height: '24.8m',
        weight: '68.5t',
        status: 'Verified',
        stats: { hp: 28000, en: 320, armor: 2250, mob: 162, move: 8, wSpace: 0, size: 'M', cost: 15000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Jefe Recurrente', 'Barrera de Prana Oscuro', 'Buster Axion', 'Alta Evasión'],
        weapons: [
          { name: 'Darkness Slash', tags: ['M', 'P'], atk: 4800, range: '1-2', hit: '+45', crit: '+35', cost: '15 EN', will: '-' },
          { name: 'Axion Buster', tags: ['R', 'P'], atk: 5600, range: '1-6', hit: '+40', crit: '+30', cost: '40 EN', will: '115' },
          { name: 'Buster Axion (Full Output)', tags: ['R', 'B'], atk: 7100, range: '2-8', hit: '+35', crit: '+40', cost: '80 EN', will: '135' }
        ],
        lore: 'Formidable unidad oscura pilotada por Amara, vinculada a las conspiraciones de los Gigantes y al pasado de Shu Shirakawa. Su combinación de velocidad extrema y potencia de fuego de largo alcance convierte cada encuentro en una prueba táctica severa.',
        sources: ['mkf_official_guide', 'akurasu_mkf'],
        auditNote: 'Como jefe posee enorme evasión; imprescindible usar Strike/Focus al enfrentarla.'
      },
      {
        id: 'kadumhakam-mkf',
        name: 'Kadum Hakam (Gigante del Fin)',
        code: 'GIANT-00',
        jp: 'カドゥム・ハーカーム',
        romaji: 'Kadumu Haakaamu',
        aliases: ['Gigante del Fin', 'El Ataúd del Fin', 'Jefe Final MK F'],
        type: 'Gigante Ancestral / Entidad Colosal (Jefe Final)',
        faction: 'Los Gigantes (Kyojin) · Ruinas de La Gias',
        pilotId: 'kadumhakam-pilot-mkf',
        height: '180.0m+',
        weight: 'Desconocido',
        status: 'Verified',
        stats: { hp: 165000, en: 999, armor: 3100, mob: 105, move: 5, wSpace: 0, size: '2L', cost: 50000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Jefe Final de La Gias', 'Barrera Absoluta del Ataúd', 'HP Regeneración (Grande)', 'Doble Acción por Turno', 'Ataque MAP Dimensional'],
        weapons: [
          { name: 'Judgement Pillar', tags: ['R', 'P'], atk: 5900, range: '1-7', hit: '+40', crit: '+25', cost: '30 EN', will: '-' },
          { name: 'Coffin Collapse (MAP)', tags: ['R', 'MAP'], atk: 6400, range: '1-6', hit: '+35', crit: '+25', cost: '70 EN', will: '125' },
          { name: 'Eschaton Ray', tags: ['R', 'B'], atk: 7400, range: '2-9', hit: '+35', crit: '+35', cost: '85 EN', will: '135' },
          { name: 'Coffin of the End (Final Judgement)', tags: ['R', 'B'], atk: 8600, range: '1-8', hit: '+40', crit: '+40', cost: '120 EN', will: '145' }
        ],
        lore: 'El colosal Gigante Ancestral que da subtítulo a la obra ("Coffin of the End"). Despertado por la ruptura del equilibrio de Prana en el Reino de Langran, busca ejecutar el reinicio definitivo de La Gias y la superficie terrestre. Solo la unión de Rayblade, Neo Granzon y los cuatro Masou Kishin en Possession puede derribarlo.',
        sources: ['mkf_official_guide', 'akurasu_mkf', 'srw_wiki'],
        auditNote: 'Jefe final de la saga Masou Kishin. Requiere cadenas coordinadas de Valor/Soul, reducción de armadura y control de Moral.'
      }
    ],

    // -------------------------------------------------------------------------
    // PILOTOS Y PERSONAJES DE MASOU KISHIN F (16 PERSONAJES: 11 JUGABLES, 3 ENEMIGOS, 2 NPC)
    // -------------------------------------------------------------------------
    pilots: [
      {
        id: 'sakito-mkf',
        name: 'Sakito Asagi',
        jp: 'サキト・アサギ',
        age: 17,
        rank: 'Protagonista · Piloto del Rayblade',
        faction: 'República de Almera / Coalición La Gias',
        mainUnitId: 'rayblade-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        stats: { mel: 184, rng: 162, hit: 204, evd: 206, def: 158, man: 176, sp: 138, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Prana Sense (プラーナ感知)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Accel', sp: 10, lv: 4 },
          { name: 'Strike', sp: 15, lv: 10 },
          { name: 'Alert', sp: 10, lv: 16 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        aceBonus: 'Al alcanzar 130+ de Moral, +15% daño en ataques cuerpo a cuerpo y +15% crítico con Rayblade.',
        bio: 'Joven terrestre transportado involuntariamente a una La Gias devastada. Reservado, realista y algo apático al inicio, madura a golpes de supervivencia junto a Eri hasta convertirse en el sucesor espiritual que salva el mundo subterráneo al mando del Rayblade.'
      },
      {
        id: 'eri-mkf',
        name: 'Eri Anzai',
        jp: 'エリ・アンザイ',
        age: 18,
        rank: 'Piloto de Soporte · Escolta de Sakito',
        faction: 'República de Almera / Coalición La Gias',
        mainUnitId: 'carol-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 152, rng: 172, hit: 198, evd: 210, def: 144, man: 168, sp: 152, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Repair Master (修理技能)', 'Resupply (補給技能)', 'Support Defend (援護防御)', 'SP Up (SPアップ)', 'Prevail (底力 Nv.6)'],
        spirits: [
          { name: 'Trust', sp: 20, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Cheer', sp: 25, lv: 12 },
          { name: 'Bless', sp: 30, lv: 19 },
          { name: 'Faith', sp: 40, lv: 28 },
          { name: 'Love', sp: 60, lv: 40 }
        ],
        aceBonus: 'Aumenta +50% la curación de Repair y otorga +10 SP al inicio de cada escenario.',
        bio: 'Compañera incansable de Sakito en las ruinas de Almera. Su optimismo firme sostiene la moral del pequeño grupo inicial, y en combate su combinación de Repair, Resupply, Cheer y Bless la convierte en la columna vertebral económica y defensiva de la campaña.'
      },
      {
        id: 'masaki-mkf',
        name: 'Masaki Andoh',
        jp: 'マサキ・アンドー',
        age: 19,
        rank: 'Líder Antiras Squad · Señor del Viento',
        faction: 'Antiras Squad / La Gias',
        mainUnitId: 'cybuster-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 196, rng: 176, hit: 214, evd: 222, def: 164, man: 186, sp: 148, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Elemental Lord (魔装機神)', 'Possession Mastery', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Attacker (アタッカー)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Alert', sp: 10, lv: 11 },
          { name: 'Luck', sp: 30, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 39 }
        ],
        aceBonus: '+10% evasión y +15% daño en Cyflash y Akashic Nova cuando Possession está activo.',
        bio: 'El legendario protagonista original de Super Robot Wars (1991) y campeón del viento. Aunque inicialmente desaparece tras el colapso de Langran, su regreso triunfal con el Cybuster en Possession marca el punto de inflexión definitivo de Masou Kishin F.'
      },
      {
        id: 'shu-mkf',
        name: 'Shu Shirakawa',
        jp: 'シュウ・シラカワ',
        age: 26,
        rank: 'Comandante Independiente · Genio Gravitatorio',
        faction: 'Escuadrón de Shu / La Gias',
        mainUnitId: 'neogranzon-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 176, rng: 212, hit: 226, evd: 204, def: 198, man: 214, sp: 162, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Genius (天才)', 'Commander (指揮官 Nv.4)', 'Prevail (底力 Nv.9)', 'Gunfight (ガンファイト)', 'Hit & Away'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Guard', sp: 25, lv: 13 },
          { name: 'Spirit', sp: 25, lv: 20 },
          { name: 'Valor', sp: 35, lv: 28 },
          { name: 'Soul', sp: 55, lv: 40 }
        ],
        aceBonus: 'Reduce 20% el coste de EN de Black Hole Cluster y Shukutaihou; +10% precisión y crítico.',
        bio: 'El enigmático físico gravitatorio y eterno anti-héroe de SRW. En MK F asume un rol protagónico decisivo guiando a Sakito y a las fuerzas sobrevivientes de La Gias, llegando a desbloquear el legendario Neo Granzon para poner fin a la era de los Gigantes.'
      },
      {
        id: 'tytti-mkf',
        name: 'Tytti Noorbuck',
        jp: 'テュッティ・ノールバック',
        age: 21,
        rank: 'Piloto del Señor Elemental del Agua',
        faction: 'Antiras Squad / La Gias',
        mainUnitId: 'gaddess-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'A', wtr: 'S', spc: 'A' },
        stats: { mel: 164, rng: 194, hit: 214, evd: 208, def: 158, man: 184, sp: 148, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Elemental Lord (魔装機神)', 'Possession Mastery', 'Gunfight (ガンファイト)', 'Hit & Away', 'Support Attack (援護攻撃)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Trust', sp: 20, lv: 12 },
          { name: 'Alert', sp: 10, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Love', sp: 60, lv: 39 }
        ],
        aceBonus: '+1 al alcance de armas de agua/hielo (no MAP) y +15% daño en contraataques a distancia.',
        bio: 'Serena, compasiva y letal francotiradora del Antiras Squad (pese a su infame reputación culinaria). Al mando del Gaddess en Possession aporta precisión impecable, largo alcance y soporte curativo.'
      },
      {
        id: 'yanglong-mkf',
        name: 'Yang Long Huang',
        jp: 'ヤンロン・ホワン',
        age: 24,
        rank: 'Piloto del Señor Elemental del Fuego',
        faction: 'Antiras Squad / La Gias',
        mainUnitId: 'granveil-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'C', spc: 'A' },
        stats: { mel: 192, rng: 180, hit: 210, evd: 202, def: 166, man: 188, sp: 144, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Elemental Lord (魔装機神)', 'Possession Mastery', 'In-Fight (インファイト)', 'Commander (指揮官 Nv.2)', 'Attacker (アタッカー)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Spirit', sp: 25, lv: 13 },
          { name: 'Guard', sp: 25, lv: 19 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Soul', sp: 55, lv: 38 }
        ],
        aceBonus: '+15% daño contra enemigos con armadura superior a 1800 y +10 Moral al inicio del mapa.',
        bio: 'Antiguo profesor de educación física de disciplina marcial inquebrantable. Como piloto del Granveil en Possession lidera las cargas frontales del Antiras Squad con un poder destructivo implacable.'
      },
      {
        id: 'mio-mkf',
        name: 'Mio Sasuga',
        jp: 'ミオ・サスガ',
        age: 16,
        rank: 'Piloto del Señor Elemental de la Tierra',
        faction: 'Antiras Squad / La Gias',
        mainUnitId: 'zamzeed-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 184, rng: 158, hit: 194, evd: 186, def: 192, man: 174, sp: 146, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Elemental Lord (魔装機神)', 'Possession Mastery', 'Guard (ガード)', 'Support Defend (援護防御)', 'Prevail (底力 Nv.8)'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Guard', sp: 25, lv: 6 },
          { name: 'Strike', sp: 15, lv: 12 },
          { name: 'Luck', sp: 30, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Courage', sp: 55, lv: 38 }
        ],
        aceBonus: 'Reduce un 20% adicional el daño recibido al usar Support Defend y recupera +10% HP en terreno terrestre.',
        bio: 'Aikidoka ocurrente y la más joven de los Señores Elementales. Pese a su sentido del humor desenfadado, en el Zamzeed Possession demuestra nervios de acero protegiendo a todo el escuadrón contra los golpes más duros del juego.'
      },
      {
        id: 'lune-mkf',
        name: 'Lune Zoldark',
        jp: 'リューネ・ゾルダーク',
        age: 17,
        rank: 'Piloto del Valsione R · Antiras Squad',
        faction: 'Antiras Squad / La Gias',
        mainUnitId: 'valsioner-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 186, rng: 182, hit: 210, evd: 216, def: 152, man: 178, sp: 142, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Prevail (底力 Nv.7)', 'Counter (カウンター)', 'Support Attack (援護攻撃)', 'Attacker (アタッカー)', 'Sword Cut (切り払い)'],
        spirits: [
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Focus', sp: 15, lv: 5 },
          { name: 'Alert', sp: 10, lv: 11 },
          { name: 'Strike', sp: 15, lv: 17 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Soul', sp: 55, lv: 37 }
        ],
        aceBonus: '+15% daño en Psy-Blaster y Engetsu Sappou; +10% evasión al estar a 2 casillas de Masaki.',
        bio: 'Hija del Dr. Bian Zoldark y compañera inseparable de Masaki Andoh. Su Valsione R combina agilidad vertiginosa con Psy-Blaster (MAP seguro), siendo vital para controlar oleadas en el segundo y tercer acto.'
      },
      {
        id: 'yon-mkf',
        name: 'Yon Jevana',
        jp: 'ヨン・ジェバナ',
        age: 20,
        rank: 'Piloto del G-Bankaran · Escolta de Shu',
        faction: 'Escuadrón de Shu / Independiente',
        mainUnitId: 'gbankaran-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 194, rng: 156, hit: 198, evd: 182, def: 186, man: 172, sp: 138, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['In-Fight (インファイト)', 'Prevail (底力 Nv.8)', 'Guard (ガード)', 'Counter (カウンター)', 'Attacker (アタッカー)'],
        spirits: [
          { name: 'Guts', sp: 20, lv: 1 },
          { name: 'Accel', sp: 10, lv: 5 },
          { name: 'Strike', sp: 15, lv: 11 },
          { name: 'Guard', sp: 25, lv: 17 },
          { name: 'Valor', sp: 35, lv: 25 },
          { name: 'Courage', sp: 55, lv: 37 }
        ],
        aceBonus: '+20% daño crítico en ataques de rango 1 (Bankaran Fist / Dragon Break) y +1 Movimiento.',
        bio: 'Joven guerrera impetuosa debutada en OG Dark Prison que sigue colaborando con Shu Shirakawa en La Gias. Su estilo directo y el poder bruto del G-Bankaran la convierten en una de las mejores rompedoras de líneas enemigas de MK F.'
      },
      {
        id: 'saphine-mkf',
        name: 'Saphine Grace',
        jp: 'サフィーネ・グレイス',
        age: 22,
        rank: 'Lugarteniente de Shu · Piloto del Wizol Kai',
        faction: 'Escuadrón de Shu / La Gias',
        mainUnitId: 'wizolkai-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        stats: { mel: 162, rng: 188, hit: 208, evd: 206, def: 156, man: 182, sp: 148, refNote: 'Masou Kishin F (PS3, 2014)' },
        skills: ['Gunfight (ガンファイト)', 'Support Attack (援護攻撃)', 'Hit & Away', 'SP Up (SPアップ)', 'Prevail (底力 Nv.6)'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Daunt', sp: 30, lv: 13 },
          { name: 'Bless', sp: 30, lv: 20 },
          { name: 'Valor', sp: 35, lv: 27 },
          { name: 'Soul', sp: 55, lv: 39 }
        ],
        aceBonus: 'Aumenta +15% daño de Support Attack cuando asiste a Shu Shirakawa y otorga +15% dinero al derribar enemigos.',
        bio: 'Devota seguidora de Shu Shirakawa desde los orígenes de la saga. Bajo su personalidad provocadora esconde una táctico formidable cuya combinación de Daunt (reducción de Moral enemiga), Bless y soporte a distancia facilita enormemente los duelos contra jefes.'
      },
      {
        id: 'filis-mkf',
        name: 'Filis',
        jp: 'フィリス',
        age: 19,
        rank: 'Piloto Táctico de Almera',
        faction: 'República de Almera / Coalición La Gias',
        mainUnitId: 'filisunit-mkf',
        role: 'playable',
        roleType: 'playable',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        skills: ['Support Attack (援護攻撃)', 'Support Defend (援護防御)', 'Hit & Away', 'Prevail (底力 Nv.7)', 'Concentration'],
        spirits: [
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Strike', sp: 15, lv: 6 },
          { name: 'Alert', sp: 10, lv: 12 },
          { name: 'Cheer', sp: 25, lv: 18 },
          { name: 'Valor', sp: 35, lv: 26 },
          { name: 'Courage', sp: 55, lv: 38 }
        ],
        aceBonus: '+10% precisión y daño en Support Attack; reduce 20% el coste SP de Cheer.',
        bio: 'Combatiente disciplinada que escolta a Sakito y Eri durante la travesía por las ruinas de Almera. Su versatilidad en fuego de apoyo y defensa táctica ayuda a cerrar la brecha de poder antes de la incorporación del Antiras Squad.'
      },
      {
        id: 'amara-mkf',
        name: 'Amara',
        jp: 'アマラ',
        age: 22,
        rank: 'Guerrera Oscura · Piloto del Galilnagant',
        faction: 'Fuerzas de los Gigantes / Enemigo',
        mainUnitId: 'galilnagant-mkf',
        role: 'enemy',
        roleType: 'enemy',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        stats: { mel: 192, rng: 196, hit: 218, evd: 216, def: 174, man: 188, sp: 0, refNote: 'Jefe Recurrente (IA)' },
        skills: ['Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Attacker (アタッカー)', '2 Actions (2回行動)'],
        spirits: [
          { name: 'Focus', sp: 'IA', lv: 1 },
          { name: 'Strike', sp: 'IA', lv: 1 },
          { name: 'Alert', sp: 'IA', lv: 1 },
          { name: 'Spirit', sp: 'IA', lv: 1 },
          { name: 'Valor', sp: 'IA', lv: 1 },
          { name: 'Guts', sp: 'IA', lv: 1 }
        ],
        aceBonus: 'Jefe IA: +15% precisión y crítico contra unidades en solitario.',
        bio: 'Letal guerrera de cabello plateado al servicio de los planes oscuros en torno a los Gigantes. Su obsesión combativa y el rendimiento extremo del Galilnagant ponen contra las cuerdas tanto a Sakito como al escuadrón de Shu.'
      },
      {
        id: 'kadumhakam-pilot-mkf',
        name: 'Kadum Hakam (Voluntad de los Gigantes)',
        jp: 'カドゥム・ハーカーム',
        age: 0,
        rank: 'Jefe Final · Gigante del Fin',
        faction: 'Los Gigantes (Kyojin) · Enemigo',
        mainUnitId: 'kadumhakam-mkf',
        role: 'enemy',
        roleType: 'enemy',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        stats: { mel: 210, rng: 216, hit: 224, evd: 172, def: 220, man: 210, sp: 0, refNote: 'Jefe Final (IA)' },
        skills: ['Absolute Barrier (絶対障壁)', 'Prevail (底力 Nv.9)', '2 Actions (2回行動)', 'HP Regen (L)', 'EN Regen (L)'],
        spirits: [
          { name: 'Strike', sp: 'IA', lv: 1 },
          { name: 'Guard', sp: 'IA', lv: 1 },
          { name: 'Spirit', sp: 'IA', lv: 1 },
          { name: 'Guts', sp: 'IA', lv: 1 },
          { name: 'Valor', sp: 'IA', lv: 1 },
          { name: 'Soul', sp: 'IA', lv: 1 }
        ],
        aceBonus: 'Jefe Final: Inmune a estados alterados estándar y regenera barrera cada turno.',
        bio: 'Conciencia ancestral que habita en el interior del Gigante del Fin. Nacido para juzgar y sellar civilizaciones cuando el Prana entra en colapso, representa la amenaza definitiva que cierra los 18 años de historia de Masou Kishin.'
      },
      {
        id: 'luozorl-mkf',
        name: 'Luozorl Zoran Roiel',
        jp: 'ルオゾール・ゾラン・ロイエル',
        age: 34,
        rank: 'Sumo Sacerdote del Culto de Volkruss',
        faction: 'Culto de Volkruss · Enemigo',
        mainUnitId: 'kadumhakam-mkf',
        role: 'enemy',
        roleType: 'enemy',
        status: 'Verified',
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        stats: { mel: 168, rng: 202, hit: 212, evd: 194, def: 176, man: 204, sp: 0, refNote: 'Antagonista Clásico (IA)' },
        skills: ['Volkruss Blessing', 'Prevail (底力 Nv.8)', 'Commander (指揮官 Nv.3)', 'Attacker (アタッカー)'],
        spirits: [
          { name: 'Focus', sp: 'IA', lv: 1 },
          { name: 'Strike', sp: 'IA', lv: 1 },
          { name: 'Daunt', sp: 'IA', lv: 1 },
          { name: 'Guard', sp: 'IA', lv: 1 },
          { name: 'Valor', sp: 'IA', lv: 1 },
          { name: 'Guts', sp: 'IA', lv: 1 }
        ],
        aceBonus: 'Antagonista IA: Aumenta el daño de unidades oscuras adyacentes y reduce Moral de atacantes.',
        bio: 'Fanático sacerdote de Volkruss y enemigo recurrente de Shu y Masaki desde los inicios de Masou Kishin. Aprovecha el caos del colapso de Langran para avivar la resurrección del mal ancestral y precipitar el despertar de los Gigantes.'
      },
      {
        id: 'monica-mkf',
        name: 'Monica Granbil',
        jp: 'モニカ・グラニア・ビルセイア',
        age: 18,
        rank: 'Princesa de Langran · Guía Política (NPC)',
        faction: 'Reino Sagrado de Langran',
        mainUnitId: 'neogranzon-mkf',
        role: 'npc',
        roleType: 'npc',
        status: 'Verified',
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'B' },
        stats: { mel: 110, rng: 120, hit: 145, evd: 150, def: 135, man: 188, sp: 160, refNote: 'NPC Clave de Historia' },
        skills: ['Royal Resonance (王族の資質)', 'Prana Conduit', 'Diplomatic Aura'],
        spirits: [
          { name: 'Trust', sp: 15, lv: 1 },
          { name: 'Cheer', sp: 20, lv: 1 },
          { name: 'Bless', sp: 25, lv: 1 },
          { name: 'Faith', sp: 35, lv: 1 },
          { name: 'Hope', sp: 40, lv: 1 },
          { name: 'Love', sp: 55, lv: 1 }
        ],
        aceBonus: 'NPC de Trama: Vincula a la realeza de Langran con la resistencia de Shu y el Antiras Squad.',
        bio: 'Princesa del Reino Sagrado de Langran y hermana menor del difunto príncipe Feil-Lord. Tras la destrucción de la capital, su determinación y sensibilidad al Prana resultan cruciales para mantener viva la esperanza de La Gias y coordinar la alianza final.'
      },
      {
        id: 'kuroshiro-mkf',
        name: 'Kuro & Shiro',
        jp: 'クロ＆シロ',
        age: 0,
        rank: 'Familiares de Masaki · Copilotos (NPC)',
        faction: 'Antiras Squad / Cybuster',
        mainUnitId: 'cybuster-mkf',
        role: 'npc',
        roleType: 'npc',
        status: 'Verified',
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        skills: ['Familiar Link (ファミリア連携)', 'Navigation Assist', 'Prana Support'],
        stats: { mel: 120, rng: 140, hit: 185, evd: 195, def: 130, man: 165, sp: 120, refNote: 'Familiares / Copilotos de Cybuster' },
        spirits: [
          { name: 'Scan', sp: 5, lv: 1 },
          { name: 'Focus', sp: 15, lv: 1 },
          { name: 'Accel', sp: 10, lv: 1 },
          { name: 'Luck', sp: 25, lv: 1 },
          { name: 'Cheer', sp: 25, lv: 1 },
          { name: 'Trust', sp: 20, lv: 1 }
        ],
        aceBonus: 'Familiares de Cybuster: Apoyan el control de High Familiar y evitan que Masaki se pierda en combate.',
        bio: 'Los inseparables gatos familiares negro (Kuro) y blanco (Shiro) creados para asistir a Masaki Andoh. Fieles copilotos del Cybuster desde 1991, aportan humor, intuición y soporte espiritual hasta el mismísimo desenlace de la saga Masou Kishin.'
      }
    ],

    // -------------------------------------------------------------------------
    // ARCOS Y ESCENARIOS DE CAMPAÑA (3 ARCOS COMPLETOS · 15 ESCENARIOS CLAVE)
    // -------------------------------------------------------------------------
    arcs: [
      {
        id: 'mkf-arc1',
        label: 'Arco I: Despertar en las Ruinas de La Gias (Sakito · Caps. 01–14)',
        scenarios: [
          { id: 'mkf-01', num: 'Cap. 01', name: 'El Mundo Sepultado (Despertar de Sakito)', boss: 'Autómatas de las Ruinas', bm: 'Aprende el posicionamiento de flanco/espalda y protege al Carol de Eri mientras Sakito domina Rayblade Edge.' },
          { id: 'mkf-04', num: 'Cap. 04', name: 'Supervivencia en la Barrera de Almera', boss: 'Vanguardia de los Gigantes', bm: 'Gestiona Repair/Resupply de Eri y usa el terreno elevado para compensar la fragilidad inicial de Sakito.' },
          { id: 'mkf-07', num: 'Cap. 07', name: 'Ecos de Langran y la Sombra de Volkruss', boss: 'Cultistas de Volkruss', bm: 'Primer contacto con las distorsiones de Prana tras el colapso de la capital.' },
          { id: 'mkf-11', num: 'Cap. 11', name: 'El Filo del Rayblade (Astral Drive)', boss: 'Amara (Galilnagant · Encuentro)', bm: 'Sakito desbloquea Astral Drive al resistir la emboscada de Amara.' },
          { id: 'mkf-14', num: 'Cap. 14', name: 'Ruptura de la Zona Aislada', boss: 'Guardián Menor del Gigante', bm: 'Escapa de la región sellada de Almera y enlaza con los sobrevivientes de La Gias.' }
        ]
      },
      {
        id: 'mkf-arc2',
        label: 'Arco II: Reunión con Antiras Squad y el Escuadrón de Shu (Caps. 15–30)',
        scenarios: [
          { id: 'mkf-16', num: 'Cap. 16', name: 'El Regreso del Físico Oscuro (Shu y Yon)', boss: 'Fuerzas de Intercepción', bm: 'Shu Shirakawa (Granzon), Saphine (Wizol Kai) y Yon Jevana (G-Bankaran) refuerzan al grupo de Sakito.' },
          { id: 'mkf-20', num: 'Cap. 20', name: 'Vientos de Esperanza — Retorno del Antiras Squad', boss: 'Luozorl Zoran Roiel', bm: 'Reencuentro con Masaki (Cybuster), Lune (Valsione R) y los Señores Elementales tras la distorsión.' },
          { id: 'mkf-24', num: 'Cap. 24', name: 'Resonancia de los Cuatro Elementos (Possession)', boss: 'Amara & Élite de los Gigantes', bm: 'Cybuster, Gaddess, Granveil y Zamzeed consolidan el estado Possession para contrarrestar la energía del Ataúd.' },
          { id: 'mkf-27', num: 'Cap. 27', name: 'La Voluntad de Langran (Princesa Monica)', boss: 'Luozorl (Asalto al Santuario)', bm: 'Protege a Monica Granbil y neutraliza el ritual oscuro de Luozorl antes del despertar completo.' },
          { id: 'mkf-30', num: 'Cap. 30', name: 'Cicatrices del Pasado — Duelo contra Galilnagant', boss: 'Amara (Galilnagant Full Output)', bm: 'Derrota decisiva a Amara usando cadenas de Support Attack y Daunt de Saphine.' }
        ]
      },
      {
        id: 'mkf-arc3',
        label: 'Arco III: El Ataúd del Fin — Cierre Definitivo de Masou Kishin (Caps. 31–44)',
        scenarios: [
          { id: 'mkf-33', num: 'Cap. 33', name: 'Despertar del Final Rayblade', boss: 'Vanguardia de Kadum Hakam', bm: 'Sakito supera sus dudas y despierta el ataque definitivo Final Rayblade.' },
          { id: 'mkf-36', num: 'Cap. 36', name: 'Singularidad Liberada — Neo Granzon', boss: 'Núcleo Defensivo del Ataúd', bm: 'Shu Shirakawa libera el Neo Granzon de forma jugable con Black Hole Cluster y Shukutaihou.' },
          { id: 'mkf-39', num: 'Cap. 39', name: 'Asalto al Corazón del Colapso', boss: 'Luozorl (Última Batalla)', bm: 'Cierre definitivo de las intrigas del Culto de Volkruss en el umbral del Ataúd.' },
          { id: 'mkf-42', num: 'Cap. 42', name: 'Puertas del Ataúd del Fin', boss: 'Guardianes Colosales (Kyojin)', bm: 'Despeja el camino con Cyflash + Psy-Blaster y conserva SP para el jefe final.' },
          { id: 'mkf-44', num: 'Cap. 44 (Final)', name: 'Coffin of the End — Despedida de La Gias', boss: 'Kadum Hakam (Gigante del Fin)', bm: 'Batalla final de la saga de 18 años: une Final Rayblade, Shukutaihou y Akashic Nova para sellar a Kadum Hakam.' }
        ]
      }
    ],

    // -------------------------------------------------------------------------
    // NEW GAME+ Y POST-GAME
    // -------------------------------------------------------------------------
    ngPlus: {
      title: 'New Game+ y Archivo Definitivo de La Gias (PS3)',
      intro: 'Al completar Masou Kishin F: Coffin of the End y guardar los datos de campaña completada (Clear Data), se habilita New Game+ para experimentar con mejoras al 100%, rutas de eventos opcionales y la galería completa de la tetralogía.',
      carryOver: [
        'Fondos acumulados: Se transfiere el porcentaje creciente de dinero acumulado (50% en 2.ª vuelta, 75% en 3.ª y 100% en vueltas posteriores).',
        'Contador de derribos (Kills) y registros de estado Ace de cada piloto.',
        'Desbloqueo de la Galería de BGM, Eventos y Enciclopedia de Personajes/Masouki de toda la saga Masou Kishin.',
        'Permite llevar al máximo de 10 barras desde temprano al Rayblade, Cybuster Possession y Granzon (que hereda mejoras a Neo Granzon).'
      ],
      checklist: [
        { id: 'mkf-ng1', label: 'Desbloquear el ataque definitivo Final Rayblade de Sakito.' },
        { id: 'mkf-ng2', label: 'Activar el Neo Granzon jugable y disparar el Shukutaihou contra Kadum Hakam.' },
        { id: 'mkf-ng3', label: 'Desplegar simultáneamente a los 4 Masou Kishin en estado Possession.' },
        { id: 'mkf-ng4', label: 'Completar todos los eventos ocultos de final verdadero y derrotar a Kadum Hakam sin bajas.' }
      ]
    },

    // -------------------------------------------------------------------------
    // LOGROS / TROFEOS SRW WoD (6 ENTRADAS)
    // -------------------------------------------------------------------------
    achievements: [
      { id: 'mkf-ach1', title: 'Superviviente de Almera', desc: 'Completa el Arco I con Sakito y Eri sin sufrir ninguna unidad derribada.', pts: 20, tier: 'Bronce' },
      { id: 'mkf-ach2', title: 'Filo Astral Definitivo', desc: 'Desbloquea y remata a un jefe con Final Rayblade de Sakito Asagi.', pts: 25, tier: 'Plata' },
      { id: 'mkf-ach3', title: 'Resonancia de los Cuatro Elementos', desc: 'Activa el estado Possession en Cybuster, Gaddess, Granveil y Zamzeed en un mismo escenario.', pts: 30, tier: 'Oro' },
      { id: 'mkf-ach4', title: 'Singularidad Absoluta', desc: 'Libera al Neo Granzon jugable y ejecuta el Shukutaihou con Shu Shirakawa.', pts: 35, tier: 'Oro' },
      { id: 'mkf-ach5', title: 'Puño de la Prisión Oscura', desc: 'Alcanza el estado Ace con Yon Jevana y derriba a un jefe usando Dragon Break.', pts: 25, tier: 'Plata' },
      { id: 'mkf-ach6', title: 'El Ataúd Sellado (1996–2014)', desc: 'Derrota a Kadum Hakam y completa el cierre definitivo de la saga Masou Kishin.', pts: 50, tier: 'Platino' }
    ]
  };

  // ---------------------------------------------------------------------------
  // 2. RUTAS DE SECRETOS Y BASE DE SECRETOS AKURASU-GRADE (6 SECRETOS)
  // ---------------------------------------------------------------------------
  NS.SECRETS_ROUTES.mkf = [
    { id: 'all', label: 'Todas las Rutas' },
    { id: 'sakito', label: 'Arco Sakito & Almera' },
    { id: 'antiras', label: 'Antiras Squad & Possession' },
    { id: 'endgame', label: 'Clímax & Neo Granzon' }
  ];

  NS.SECRETS_DB.mkf = [
    {
      id: 'mkf-sec-final-rayblade',
      name: 'Desbloqueo Temprano y Potenciación de Final Rayblade',
      category: 'Arma',
      routeId: 'sakito',
      route: 'Arco Sakito & Almera',
      chapterNum: 33,
      chapterLabel: 'Cap. 11 → 33',
      triggerStage: 'Caps. 11, 24 y 33',
      obtainStage: 'Cap. 33 (Evento de Despertar)',
      prereqs: 'Mantener a Sakito Asagi como punta de lanza durante el Arco I y superar los 45 derribos antes del Cap. 32.',
      conditions: '1) Enfrentar a Amara con Sakito en el Cap. 11 para activar Astral Drive. 2) Alcanzar ≥ 45 derribos con Sakito y ≥ 20 asistencias/curaciones con Eri antes del Cap. 33. 3) Reducir al jefe del Cap. 33 por debajo del 40% de HP usando a Sakito.',
      tacticalTips: 'Aprovecha la ventaja de flanco/espalda propia de Masou Kishin (+20% a +30% daño) y remata enemigos debilitados por Filis y Eri para inflar el contador de Sakito sin arriesgarlo.',
      missConsequence: 'El arma se desbloquea más tarde con menor rango de bonificación inicial y pierdes la escena extendida de sincronía entre Sakito y Eri.',
      unitId: 'rayblade-mkf',
      status: 'Verified',
      source: 'Akurasu MK F / Official Complete Guide',
      steps: [
        { cap: 11, capLabel: 'Cap. 11', routeId: 'sakito', kind: 'trigger', action: 'Enfrentar a Amara (Galilnagant) con Sakito para despertar Astral Drive.' },
        { cap: 32, capLabel: 'Antes Cap. 33', routeId: 'sakito', kind: 'trigger', action: 'Llevar a Sakito a ≥ 45 derribos y mantener alto el nivel de apoyo de Eri.' },
        { cap: 33, capLabel: 'Cap. 33', routeId: 'sakito', kind: 'obtain', action: 'Sakito desbloquea Final Rayblade con bonificación completa de daño.' }
      ]
    },
    {
      id: 'mkf-sec-neogranzon',
      name: 'Desbloqueo de Neo Granzon Jugable (Shu Shirakawa)',
      category: 'Unidad',
      routeId: 'endgame',
      route: 'Clímax & Neo Granzon',
      chapterNum: 36,
      chapterLabel: 'Cap. 16 → 36',
      triggerStage: 'Caps. 16, 30 y 36',
      obtainStage: 'Cap. 36 (Clímax de La Gias)',
      prereqs: 'Invertir mejoras en el Granzon desde su incorporación y completar los diálogos tácticos de Shu con Monica y Masaki.',
      conditions: '1) Desplegar a Shu en todos los mapas principales tras el Cap. 16. 2) Superar los 40 derribos con Shu Shirakawa antes del Cap. 36. 3) Derrotar a los comandantes de los Gigantes en el Cap. 36 sin perder a Saphine ni a Yon.',
      tacticalTips: 'Todas las barras invertidas en el Granzon base se transfieren íntegramente al Neo Granzon: sube EN y Armas del Granzon sin miedo desde el Cap. 16.',
      missConsequence: 'Se retrasa la disponibilidad total del Shukutaihou en el tramo final, dificultando enormemente el combate contra Kadum Hakam.',
      unitId: 'neogranzon-mkf',
      status: 'Verified',
      source: 'Akurasu MK F / SRW Wiki',
      steps: [
        { cap: 16, capLabel: 'Cap. 16', routeId: 'endgame', kind: 'trigger', action: 'Incorporar al escuadrón de Shu y comenzar a acumular derribos con Granzon.' },
        { cap: 30, capLabel: 'Cap. 30', routeId: 'endgame', kind: 'trigger', action: 'Hacer combatir a Shu contra Amara / Galilnagant para avanzar su arco.' },
        { cap: 36, capLabel: 'Cap. 36', routeId: 'endgame', kind: 'obtain', action: 'Shu libera el Neo Granzon jugable con Black Hole Cluster y Shukutaihou.' }
      ]
    },
    {
      id: 'mkf-sec-four-possession',
      name: 'Despertar Completo de Possession en los 4 Masou Kishin',
      category: 'Mejora / Evento',
      routeId: 'antiras',
      route: 'Antiras Squad & Possession',
      chapterNum: 24,
      chapterLabel: 'Cap. 20 → 24',
      triggerStage: 'Caps. 20–24',
      obtainStage: 'Fin del Cap. 24',
      prereqs: 'Reunión del Antiras Squad completo (Masaki, Tytti, Yang Long y Mio).',
      conditions: 'Alcanzar 130+ de Moral con los cuatro pilotos de Masou Kishin durante el Cap. 24 y derrotar al menos un enemigo de élite con cada uno antes de cerrar el escenario.',
      tacticalTips: 'Usa Spirit / Cheer y posiciona a Masaki, Tytti, Yang Long y Mio cerca del centro del mapa para activar sus eventos de resonancia elemental en cadena.',
      missConsequence: 'Los ataques definitivos en estado Possession (Akashic Nova, Fenrir Crash, Megiddo Flame y Gogyou Reishou) tardan más escenarios en quedar completamente optimizados.',
      unitId: 'cybuster-mkf',
      status: 'Verified',
      source: 'Akurasu MK F',
      steps: [
        { cap: 20, capLabel: 'Cap. 20', routeId: 'antiras', kind: 'trigger', action: 'Reunir al Antiras Squad tras el colapso de Langran.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'antiras', kind: 'trigger', action: 'Elevar a 130+ Moral a Masaki, Tytti, Yang Long y Mio y lograr un derribo de élite con cada uno.' },
        { cap: 24, capLabel: 'Fin Cap. 24', routeId: 'antiras', kind: 'obtain', action: 'Consolidación completa del modo Possession en los cuatro Señores Elementales.' }
      ]
    },
    {
      id: 'mkf-sec-gbankaran-upgrade',
      name: 'Potenciación de Dragon Break (G-Bankaran de Yon)',
      category: 'Arma',
      routeId: 'antiras',
      route: 'Antiras Squad & Possession',
      chapterNum: 30,
      chapterLabel: 'Cap. 16 → 30',
      triggerStage: 'Caps. 16–30',
      obtainStage: 'Intermission tras Cap. 30',
      prereqs: 'Yon Jevana debe combatir regularmente junto al escuadrón de Shu.',
      conditions: 'Alcanzar el estado Ace con Yon Jevana (≥ 50 derribos) antes del Cap. 31 y hacerla enfrentar directamente a Amara en el Cap. 30.',
      tacticalTips: 'Dale a Yon partes de Movimiento (+1/+2) para compensar su Move 6 y permítele rematar enemigos pesados con Bankaran Fist.',
      missConsequence: 'Pierdes la bonificación de daño adicional y crítico en Dragon Break para el asalto final al Ataúd.',
      unitId: 'gbankaran-mkf',
      status: 'Verified',
      source: 'Akurasu MK F / Official Guide',
      steps: [
        { cap: 16, capLabel: 'Cap. 16', routeId: 'antiras', kind: 'trigger', action: 'Reclutar a Yon Jevana y el G-Bankaran junto a Shu.' },
        { cap: 30, capLabel: 'Cap. 30', routeId: 'antiras', kind: 'trigger', action: 'Enfrentar a Amara con Yon teniendo ≥ 50 derribos acumulados.' },
        { cap: 30, capLabel: 'Fin Cap. 30', routeId: 'antiras', kind: 'obtain', action: 'Desbloqueo de la mejora ofensiva completa de Dragon Break.' }
      ]
    },
    {
      id: 'mkf-sec-amara-lore',
      name: 'Evento Secreto de Amara y el Destino de Galilnagant',
      category: 'Evento / Parte',
      routeId: 'endgame',
      route: 'Clímax & Neo Granzon',
      chapterNum: 30,
      chapterLabel: 'Cap. 11 → 30',
      triggerStage: 'Caps. 11, 24 y 30',
      obtainStage: 'Fin del Cap. 30',
      prereqs: 'Activar todos los diálogos de combate entre Amara y Sakito/Shu.',
      conditions: '1) Combate Sakito vs Amara en Cap. 11. 2) Combate Shu vs Amara en Cap. 24. 3) Derribar al Galilnagant en el Cap. 30 usando a Sakito o Shu como golpe final.',
      tacticalTips: 'Aplica Daunt de Saphine para bajar la Moral de Amara y usa Strike + Valor para evitar que el Galilnagant esquive el golpe final.',
      missConsequence: 'Pierdes la pieza de equipo de rango S (Astral Core / Booster de élite) y los diálogos ocultos que conectan Dark Prison con MK F.',
      unitId: 'galilnagant-mkf',
      status: 'Verified',
      source: 'Akurasu MK F',
      steps: [
        { cap: 11, capLabel: 'Cap. 11', routeId: 'sakito', kind: 'trigger', action: 'Activar diálogo de combate entre Sakito y Amara.' },
        { cap: 24, capLabel: 'Cap. 24', routeId: 'endgame', kind: 'trigger', action: 'Activar diálogo de combate entre Shu y Amara.' },
        { cap: 30, capLabel: 'Cap. 30', routeId: 'endgame', kind: 'obtain', action: 'Rematar al Galilnagant con Sakito o Shu para obtener la parte de élite y escena secreta.' }
      ]
    },
    {
      id: 'mkf-sec-true-epilogue',
      name: 'Eventos de Final Verdadero y Epílogo Completo de La Gias',
      category: 'Final Verdadero',
      routeId: 'endgame',
      route: 'Clímax & Neo Granzon',
      chapterNum: 44,
      chapterLabel: 'Cap. 36 → 44',
      triggerStage: 'Caps. 36, 39 y 44',
      obtainStage: 'Tras derrotar a Kadum Hakam (Cap. 44)',
      prereqs: 'Desbloquear Final Rayblade, Neo Granzon y los 4 Possession.',
      conditions: '1) Derrotar a Luozorl en el Cap. 39 con Masaki o Shu. 2) Mantener con vida a Sakito, Eri, Masaki y Shu durante todo el Cap. 44. 3) Derrotar a Kadum Hakam antes de que agote el límite de turnos de colapso del Ataúd.',
      tacticalTips: 'En el Cap. 44, rompe primero la barrera de Kadum Hakam con armas de perforación/alto daño (Shukutaihou, Akashic Nova) y remata en el mismo turno con Valor/Soul encadenado.',
      missConsequence: 'Obtienes el cierre estándar sin las escenas de epílogo extendido para Sakito, Eri, Monica y el Antiras Squad.',
      unitId: 'kadumhakam-mkf',
      status: 'Verified',
      source: 'Akurasu MK F / Official Complete Guide',
      steps: [
        { cap: 39, capLabel: 'Cap. 39', routeId: 'endgame', kind: 'trigger', action: 'Rematar a Luozorl con Masaki o Shu en su batalla definitiva.' },
        { cap: 44, capLabel: 'Cap. 44', routeId: 'endgame', kind: 'trigger', action: 'Derrotar a Kadum Hakam sin perder a Sakito, Eri, Masaki ni Shu.' },
        { cap: 44, capLabel: 'Epílogo', routeId: 'endgame', kind: 'obtain', action: 'Se desbloquean las escenas completas del Final Verdadero de los 18 años de Masou Kishin.' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. RECOMENDACIONES DE MEJORAS POR UNIDAD Y PILOTO (UNIT_REC / PILOT_REC)
  // ---------------------------------------------------------------------------
  var unitRecs = {
    'mkf:rayblade-mkf': {
      priority: 'MÁXIMA — Movilidad + EN + Armas (Protagonista desde Cap. 01)',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'En el Arco I el grupo es pequeño y Sakito recibe muchos ataques; esquivar es tu mejor defensa.' },
        { stat: 'Armas (7–10 barras)', why: 'Potencia Astral Drive y Final Rayblade para rematar jefes y asegurar los 45+ derribos secretos.' },
        { stat: 'EN (5–7 barras)', why: 'Final Rayblade (75 EN) y Astral Drive (45 EN) exigen buena reserva energética en mapas largos.' }
      ],
      parts: 'Booster / High-Perf Radar + EN Chip o Prana Converter.',
      verdict: 'Inversión obligatoria desde el primer escenario. Escala desde superviviente frágil hasta asesino de jefes de primer nivel.'
    },
    'mkf:cybuster-mkf': {
      priority: 'MÁXIMA — EN + Movilidad + Armas (Rey del MAP)',
      upgrades: [
        { stat: 'EN (7–10 barras)', why: 'Cyflash (45 EN), Vanity Ripper (60 EN) y Akashic Nova (95 EN) consumen mucha energía.' },
        { stat: 'Armas (7–10 barras)', why: 'Eleva Cyflash para barrer oleadas y convierte Akashic Nova en uno de los golpes más fuertes de MK F.' },
        { stat: 'Movilidad (5–7 barras)', why: 'Con Move 9 y Possession se vuelve virtualmente intocable en primera línea.' }
      ],
      parts: 'Solar Panel / Mega Generator + Booster de Movimiento.',
      verdict: 'El núcleo de limpieza de mapas y daño explosivo del Antiras Squad.'
    },
    'mkf:neogranzon-mkf': {
      priority: 'MÁXIMA — EN + Armas + Armadura (Heredado del Granzon)',
      upgrades: [
        { stat: 'EN (8–10 barras)', why: 'Shukutaihou (120 EN) y Black Hole Cluster (75 EN) devoran energía si disparas cada turno.' },
        { stat: 'Armas (8–10 barras)', why: 'El mayor daño de un solo golpe de todo Masou Kishin F, esencial contra los 165,000 HP de Kadum Hakam.' },
        { stat: 'HP y Armadura (5–7 barras)', why: 'Junto al Distortion Field vuelve al Neo Granzon prácticamente indestructible.' }
      ],
      parts: 'EN Mega Generator + Range Booster (+1/+2 alcance para Shukutaihou).',
      verdict: 'La unidad más poderosa del juego. Todo lo invertido en el Granzon desde el Cap. 16 se hereda al 100%.'
    },
    'mkf:gbankaran-mkf': {
      priority: 'ALTA — HP + Armadura + Armas (Tanque Marcial)',
      upgrades: [
        { stat: 'HP y Armadura (6–8 barras)', why: 'Su movilidad es modesta (112); absorbe golpes de frente y contraataca con fuerza bruta.' },
        { stat: 'Armas (6–8 barras)', why: 'Dragon Break tiene un multiplicador altísimo en rango 1 contra jefes.' },
        { stat: 'EN (4–6 barras)', why: 'Sostiene varios usos consecutivos de Bankaran Fist y Dragon Break.' }
      ],
      parts: 'Chobham/Z.O. Armor + Booster (fundamental para compensar Move 6).',
      verdict: 'Mejor Super Robot cuerpo a cuerpo de apoyo para acompañar a Sakito y Shu.'
    },
    'mkf:carol-mkf': {
      priority: 'MEDIA-ALTA — Movilidad + EN (Soporte Vital)',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'Su tamaño S + alta movilidad evitan que sea derribada mientras repara en el frente.' },
        { stat: 'EN (4–5 barras)', why: 'Permite usar Carol Full Burst y mantener autonomía sin depender de Resupply externo.' }
      ],
      parts: 'Booster + SP Drink / Repair Range Module.',
      verdict: 'No necesitas subirle Armadura; invierte en Movilidad para que Eri cure y use Bless/Cheer sin peligro.'
    },
    'mkf:gaddess-mkf': {
      priority: 'ALTA — EN + Armas (Francotirador Elemental)',
      upgrades: [
        { stat: 'Armas (6–8 barras)', why: 'Fenrir Crash a rango 2-8 destroza jefes sin sufrir contraataques.' },
        { stat: 'EN (5–7 barras)', why: 'Permite alternar Kelvin Blizzard y Fenrir Crash con comodidad.' }
      ],
      parts: 'High-Perf Radar + EN Chip.',
      verdict: 'La unidad de largo alcance más segura del Antiras Squad.'
    },
    'mkf:granveil-mkf': {
      priority: 'ALTA — Armas + EN + Movilidad',
      upgrades: [
        { stat: 'Armas (6–9 barras)', why: 'Megiddo Flame es uno de los remates cuerpo a cuerpo más fuertes de MK F.' },
        { stat: 'EN (5–7 barras)', why: 'Sostiene Fire Tempest MAP y Megiddo Flame.' }
      ],
      parts: 'Solar Panel + Booster.',
      verdict: 'Excelente delantero contra jefes con alta armadura; evita meterlo en agua.'
    },
    'mkf:zamzeed-mkf': {
      priority: 'MEDIA-ALTA — HP + Armadura + Armas',
      upgrades: [
        { stat: 'HP y Armadura (6–8 barras)', why: 'Maximiza el rol de muro defensivo de Mio y potencia Support Defend.' },
        { stat: 'Armas (5–7 barras)', why: 'Gogyou Reishou pega muy duro en contraataque.' }
      ],
      parts: 'Heavy Armor + Booster (Move 6).',
      verdict: 'El escudo perfecto para proteger a unidades frágiles en los mapas finales.'
    },
    'mkf:valsioner-mkf': {
      priority: 'ALTA — Movilidad + EN + Armas',
      upgrades: [
        { stat: 'Movilidad (6–8 barras)', why: 'Permite a Lune posicionarse en medio de enemigos para Psy-Blaster MAP.' },
        { stat: 'EN (5–7 barras)', why: 'Psy-Blaster y Engetsu Sappou requieren buen colchón de energía.' }
      ],
      parts: 'Apogee Motor + EN Chip.',
      verdict: 'Complemento ideal de Cybuster para despejar mapas masivos.'
    },
    'mkf:wizolkai-mkf': {
      priority: 'MEDIA — EN + Movilidad',
      upgrades: [
        { stat: 'Movilidad (4–6 barras)', why: 'Mantiene a Saphine segura al acercarse para usar Evil Eye o Support Attack con Shu.' },
        { stat: 'EN (4–5 barras)', why: 'Asegura varios disparos de Astral Flare.' }
      ],
      parts: 'SP Drink (para más Daunt/Bless) + Radar.',
      verdict: 'Gran unidad de soporte ofensivo y control de Moral enemiga.'
    },
    'mkf:filisunit-mkf': {
      priority: 'MEDIA — Movilidad + Armas (Arco I)',
      upgrades: [
        { stat: 'Armas (4–5 barras)', why: 'Alivia enormemente la dificultad temprana del Arco I junto a Sakito.' },
        { stat: 'Movilidad (4–5 barras)', why: 'Mejora supervivencia en las ruinas de Almera.' }
      ],
      parts: 'Radar + Booster.',
      verdict: 'Muy rentable al inicio; en el endgame cumple bien como Support Attack.'
    }
  };
  for (var uk in unitRecs) {
    if (Object.prototype.hasOwnProperty.call(unitRecs, uk)) {
      NS.UNIT_RECOMMENDATIONS[uk] = unitRecs[uk];
    }
  }

  var pilotRecs = {
    'mkf:sakito-mkf': {
      role: 'Vanguardia de Asalto / Rematador Principal',
      skills: [
        { skill: 'In-Fight / Attacker', why: 'Dispara el daño de Astral Drive y Final Rayblade.' },
        { skill: 'Prevail + Counter', why: 'Cruciales para sobrevivir la curva difícil del Arco I.' }
      ],
      stats: 'Prioriza Melee (MEL) y Evade (EVD); aprovecha siempre ataques por la espalda (+30% daño).',
      secretTip: 'Alcanza ≥ 45 derribos antes del Cap. 33 y enfrenta a Amara en Cap. 11 para potenciar Final Rayblade.'
    },
    'mkf:eri-mkf': {
      role: 'Soporte Curativo / Motor Económico (Cheer & Bless)',
      skills: [
        { skill: 'Repair Master + SP Up', why: 'Sube de nivel rapidísimo reparando aliados y te regala más lanzamientos de Bless/Cheer.' },
        { skill: 'Support Defend', why: 'Cubre emergencias en el Arco I.' }
      ],
      stats: 'SP máximo y Evade (EVD).',
      secretTip: 'Usa Bless de Eri sobre el golpe final de Sakito, Masaki o Shu contra cada jefe para duplicar fondos.'
    },
    'mkf:masaki-mkf': {
      role: 'Limpiador MAP / Cazador de Jefes',
      skills: [
        { skill: 'Possession Mastery + Attacker', why: 'Maximiza Cyflash y Akashic Nova.' },
        { skill: 'Counter', why: 'Permite castigar enemigos en fase rival antes de que ataquen.' }
      ],
      stats: 'Melee (MEL) y Evade (EVD).',
      secretTip: 'Luck + Cyflash sobre grupos debilitados es la gran mina de oro del Arco II y III.'
    },
    'mkf:shu-mkf': {
      role: 'Artillero Supremo / Destructor de Jefes Finales',
      skills: [
        { skill: 'Genius + Gunfight', why: 'Precisión absoluta y máximo alcance en Black Hole Cluster y Shukutaihou.' },
        { skill: 'Hit & Away', why: 'Permite disparar armas pesadas y recolocar al Neo Granzon.' }
      ],
      stats: 'Ranged (RNG) y Hit.',
      secretTip: 'Supera los 40 derribos antes del Cap. 36 para asegurar la liberación total del Neo Granzon.'
    },
    'mkf:tytti-mkf': {
      role: 'Francotiradora de Largo Alcance / Soporte',
      skills: [
        { skill: 'Gunfight + Hit & Away', why: 'Fenrir Crash a rango 8 limpia objetivos prioritarios con cero riesgo.' }
      ],
      stats: 'Ranged (RNG) y Hit.',
      secretTip: 'Combina su Love en el mapa final para sostener al frente contra Kadum Hakam.'
    },
    'mkf:yanglong-mkf': {
      role: 'Asalto Pesado / Rompe-Armaduras',
      skills: [
        { skill: 'In-Fight + Attacker', why: 'Convierte Megiddo Flame en un arma anti-jefe devastadora.' }
      ],
      stats: 'Melee (MEL) y Hit.',
      secretTip: 'Colócalo adyacente a Masaki o Sakito para encadenar Support Attacks letales.'
    },
    'mkf:mio-mkf': {
      role: 'Tanque Defensivo / Ancla de Primera Línea',
      skills: [
        { skill: 'Guard + Support Defend', why: 'Absorbe los ataques más peligrosos de los Gigantes.' }
      ],
      stats: 'Defense (DEF) y Melee (MEL).',
      secretTip: 'Usa Courage en el turno explosivo final para sumar un gran golpe con Gogyou Reishou.'
    },
    'mkf:lune-mkf': {
      role: 'Limpiadora MAP Secundaria / Evasiva',
      skills: [
        { skill: 'Attacker + Counter', why: 'Potencia Psy-Blaster y Engetsu Sappou.' }
      ],
      stats: 'Evade (EVD) y Melee/Ranged equilibrados.',
      secretTip: 'Coordina Psy-Blaster con Cyflash para dejar a toda una oleada lista para remates con Bless.'
    },
    'mkf:yon-mkf': {
      role: 'Bruiser Cuerpo a Cuerpo / Rompe-Jefes',
      skills: [
        { skill: 'In-Fight + Prevail', why: 'Maximiza el daño crítico de Dragon Break.' }
      ],
      stats: 'Melee (MEL) y Defense (DEF).',
      secretTip: 'Llega a 50 derribos y enfrenta a Amara en el Cap. 30 para potenciar Dragon Break.'
    },
    'mkf:saphine-mkf': {
      role: 'Debuffer (Daunt) / Soporte de Shu',
      skills: [
        { skill: 'Support Attack + SP Up', why: 'Daunt (30 SP) desactiva las barreras y bonos de Moral de Amara, Luozorl y Kadum Hakam.' }
      ],
      stats: 'SP y Ranged (RNG).',
      secretTip: 'Mantén a Saphine pegada a Shu para activar su Ace Bonus (+15% daño en Support Attack).'
    },
    'mkf:filis-mkf': {
      role: 'Soporte Táctico / Cobertura Temprana',
      skills: [
        { skill: 'Support Attack + Hit & Away', why: 'Aporta daño constante sin exponerse en los primeros capítulos.' }
      ],
      stats: 'Hit y Ranged (RNG).',
      secretTip: 'Usa su Cheer económico para acelerar los niveles de Sakito durante el Arco I.'
    }
  };
  for (var pk in pilotRecs) {
    if (Object.prototype.hasOwnProperty.call(pilotRecs, pk)) {
      NS.PILOT_RECOMMENDATIONS[pk] = pilotRecs[pk];
    }
  }

  // ---------------------------------------------------------------------------
  // 4. LORE_DB (ACTOS DE HISTORIA, PERSONAJES CLAVE, FACCIONES Y CRONOLOGÍA)
  // ---------------------------------------------------------------------------
  NS.LORE_DB.storyActs.mkf = [
    {
      act: 'ACTO I — RUINAS DE LA GIAS Y EL DESPERTAR DE SAKITO',
      title: 'Supervivencia en la Zona Aislada de Almera',
      chapters: 'Caps. 01–14',
      summary: 'Tras el cataclismo del Reino de Langran y la desaparición del Antiras Squad, el joven terrestre Sakito Asagi despierta en una La Gias fragmentada. A bordo del Masouki experimental Rayblade y acompañado por Eri Anzai y Filis, debe abrirse paso entre ruinas, autómatas y la emboscada de Amara (Galilnagant) hasta romper la barrera que aísla la región.'
    },
    {
      act: 'ACTO II — CONVERGENCIA DE LEYENDAS',
      title: 'El Escuadrón de Shu y el Regreso del Antiras Squad',
      chapters: 'Caps. 15–30',
      summary: 'Sakito se une primero al enigmático Shu Shirakawa, Saphine Grace y Yon Jevana (procedente de OG Dark Prison), y posteriormente se produce el esperado retorno de Masaki Andoh, Lune Zoldark y los cuatro Señores Elementales. Frente a las intrigas de Luozorl y el avance de los Gigantes, los cuatro Masou Kishin consolidan el poder de Possession.'
    },
    {
      act: 'ACTO III — COFFIN OF THE END',
      title: 'Neo Granzon, Final Rayblade y el Cierre de 18 Años',
      chapters: 'Caps. 31–44',
      summary: 'Con el despertar del colosal Gigante del Fin, Kadum Hakam, el destino de La Gias y la superficie terrestre pende de un hilo. Sakito despierta el Final Rayblade y Shu libera al legendario Neo Granzon de forma jugable. Unidos junto al Antiras Squad, sellan el Ataúd del Fin y clausuran con broche de oro la saga Masou Kishin iniciada en 1996.'
    }
  ];

  NS.LORE_DB.keyCharacters.mkf = [
    { name: 'Sakito Asagi', role: 'Protagonista', faction: 'Almera / Coalición La Gias', pilotId: 'sakito-mkf', importance: 'Nuevo héroe terrestre de MK F; pilota el Rayblade y representa el relevo generacional de La Gias.' },
    { name: 'Eri Anzai', role: 'Co-protagonista / Soporte', faction: 'Almera / Coalición La Gias', pilotId: 'eri-mkf', importance: 'Ancla emocional de Sakito y soporte táctico indispensable en el Carol.' },
    { name: 'Masaki Andoh', role: 'Héroe Legendario', faction: 'Antiras Squad', pilotId: 'masaki-mkf', importance: 'Señor Elemental del Viento (Cybuster Possession) y símbolo histórico de toda la saga desde 1991.' },
    { name: 'Shu Shirakawa', role: 'Comandante / Anti-Héroe', faction: 'Escuadrón de Shu', pilotId: 'shu-mkf', importance: 'Guía estratégico del clímax de MK F; libera el Neo Granzon jugable contra Kadum Hakam.' },
    { name: 'Kadum Hakam', role: 'Antagonista Final', faction: 'Los Gigantes (Kyojin)', pilotId: 'kadumhakam-pilot-mkf', importance: 'El Gigante del Fin ("Coffin of the End"), amenaza definitiva que cierra la tetralogía de La Gias.' }
  ];

  NS.LORE_DB.factions.mkf = [
    { name: 'República de Almera / Escuadrón de Sakito', type: 'Fuerza de Resistencia', summary: 'Sobrevivientes atrapados en la zona aislada tras el colapso de Langran; desarrollaron el Rayblade y el Carol como tecnología Masouki alternativa.' },
    { name: 'Antiras Squad (Masou Kishin)', type: 'Fuerza de Élite de La Gias', summary: 'Los cuatro Señores Elementales (Cybuster, Gaddess, Granveil y Zamzeed) junto al Valsione R, protectores históricos del mundo subterráneo.' },
    { name: 'Escuadrón de Shu Shirakawa', type: 'Facción Independiente', summary: 'Grupo de operaciones de élite encabezado por Shu (Granzon / Neo Granzon), Saphine Grace (Wizol Kai) y Yon Jevana (G-Bankaran).' },
    { name: 'Los Gigantes (Kyojin) y Culto de Volkruss', type: 'Antagonistas', summary: 'Entidades ancestrales colosales lideradas por Kadum Hakam, junto a guerreros oscuros como Amara y las maquinaciones finales de Luozorl.' }
  ];

  NS.LORE_DB.chronology.mkf = [
    { era: '22 Mar 1996', title: 'Nacimiento de Masou Kishin: The Lord of Elemental (SNES)', desc: 'Winkysoft inaugura el universo subterráneo de La Gias con Masaki Andoh, Shu Shirakawa y los cuatro Señores Elementales.' },
    { era: '2012–2013', title: 'Masou Kishin II, III y OG Dark Prison', desc: 'Expansión moderna de la saga en PSP/PS3 que culmina en el colapso de Langran y presenta a Yon Jevana y el G-Bankaran.' },
    { era: '28 Ago 2014', title: 'Lanzamiento de Masou Kishin F: Coffin of the End (PS3)', desc: 'Cierre definitivo de los 18 años de la saga Masou Kishin con Sakito Asagi, Possession completo y Neo Granzon jugable.' }
  ];

  // ---------------------------------------------------------------------------
  // 5. GUÍA MAESTRA GAMEFAQS-GRADE (NS.GUIDES_DB.mkf)
  // ---------------------------------------------------------------------------
  NS.GUIDES_DB.mkf = {
    meta: {
      difficulty: 'Media–Alta (Exigente en el Arco I de Sakito)',
      playtime: '35–45 h',
      coreMechanic: 'Orientación Táctica (Flanco/Espalda) + Altura + Prana / Possession + Sin PP',
      overview: 'Masou Kishin F recupera las reglas clásicas de Winkysoft: atacar por el flanco (+20% daño/precisión) o por la espalda (+30%) y aprovechar la diferencia de altura son decisivos, especialmente durante los primeros 14 capítulos donde Sakito, Eri y Filis cuentan con recursos muy limitados. Al no existir sistema de Pilot Points (PP), tu gestión de dinero en mejoras, posicionamiento y el uso inteligente de Spirit Commands (Daunt, Bless, Valor) marcan toda la diferencia.',
      goldenRules: [
        'Nunca termines el turno dejando la espalda de Sakito o Eri expuesta: la penalización de ataque trasero en Masou Kishin es letal.',
        'Invierte tus primeros fondos en Movilidad y Armas del Rayblade y Movilidad del Carol; Sakito carga con el peso del Arco I.',
        'Apenas se una Shu Shirakawa en el Cap. 16, mejora EN y Armas del Granzon: todas sus mejoras se transfieren al 100% al Neo Granzon.',
        'Usa Daunt (Saphine) sobre Amara, Luozorl y Kadum Hakam para bajar su Moral y anular sus umbrales de barrera y daño máximo.'
      ]
    },
    routeGuide: [
      {
        phase: 'ARCO I · SUPERVIVENCIA (CAPS. 01–14)',
        recommended: 'Prioridad: Entrenar a Sakito y Eri',
        title: 'La Curva de Supervivencia de Sakito en Almera',
        strategy: 'Durante el primer tercio careces de los pesos pesados clásicos. Mantén una formación cerrada: atrae enemigos con Sakito en terreno favorable, debilita con Filis y remata con Sakito atacando por la espalda. Usa Repair de Eri cada turno que haya daño mínimo para farmear EXP gratis y desbloquear Cheer/Bless temprano.',
        warning: 'En el Cap. 11 contra Amara (Galilnagant), nunca la ataques sin Focus/Alert; su precisión y contraataque pueden derribar al Rayblade en un golpe.'
      },
      {
        phase: 'ARCO II · CONVERGENCIA (CAPS. 15–30)',
        recommended: 'Hito: Integración de Shu y Antiras Squad',
        title: 'Llegada del Granzon, G-Bankaran y los 4 Possession',
        strategy: 'Con Shu (Granzon), Yon (G-Bankaran) y el regreso del Antiras Squad, el equilibrio cambia por completo. Empieza a usar la dupla Cyflash (Masaki) + Psy-Blaster (Lune) para barrer mapas y acumular fondos con Luck/Bless. Acumula derribos en Sakito (45+), Shu (40+) y Yon (50+) antes de cerrar el Cap. 30.',
        warning: 'No descuides a Tytti, Yang Long ni Mio en el Cap. 24 si quieres consolidar el estado Possession de los cuatro Masou Kishin.'
      },
      {
        phase: 'ARCO III · EL ATAÚD DEL FIN (CAPS. 31–44)',
        recommended: 'Meta: Neo Granzon + Final Rayblade al 100%',
        title: 'Cierre de los 18 Años de La Gias contra Kadum Hakam',
        strategy: 'Una vez liberado el Neo Granzon en el Cap. 36 y Final Rayblade en el Cap. 33, concentra tus mejoras finales en EN y Armas de tus 6 rematadores principales. En el Cap. 44, limpia escoltas con Cyflash/Graviton Cannon, aplica Daunt sobre Kadum Hakam y encadena en un solo turno explosivo: Shukutaihou (Soul) + Akashic Nova (Soul) + Final Rayblade (Soul) + Dragon Break + Megiddo Flame.',
        warning: 'Kadum Hakam posee 165,000 HP, regeneración y doble acción: no prolongues el combate desgastándolo lento o regenerará tus esfuerzos.'
      }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Rayblade (Sakito): Movilidad (+6), Armas (+8) y EN (+6) desde el Arco I.',
        '2.º Granzon → Neo Granzon (Shu): EN (+10) y Armas (+10) desde el Cap. 16 para dominar el endgame.',
        '3.º Cybuster Possession (Masaki) y Valsione R (Lune): EN (+8) y Armas (+8) para barridos MAP.',
        '4.º G-Bankaran (Yon), Granveil y Gaddess: Armas (+7) y blindaje/EN según rol.'
      ],
      pilotOrder: [
        'MK F no utiliza Pilot Points (PP): el crecimiento depende de nivel, contador de derribos (Ace Bonus) y uso inteligente de Spirit Commands.',
        'Prioriza llegar a Ace (50 kills) con Sakito, Shu, Masaki y Yon para desbloquear sus bonos de daño y economía de EN.',
        'Sube rápidamente de nivel a Eri mediante Repair/Resupply para desbloquear Bless y Love antes de los jefes del Arco II y III.'
      ],
      economyTip: 'Aplica siempre Luck (Masaki/Mio) o Bless (Eri/Saphine) antes de dar el golpe final a Amara, Luozorl y los Guardianes Gigantes; el dinero extra financia las 10 barras del Neo Granzon.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Destructor Absoluto / Endgame', unit: 'Neo Granzon (Shu Shirakawa)', unitId: 'neogranzon-mkf', why: 'Shukutaihou (8400 ATK) + Distortion Field + Genius lo convierten en el rey indiscutible del clímax.', build: 'Parts: EN Mega Generator + Range Booster | Prioridad: EN 10, Armas 10.' },
      { tier: 'TIER S+', role: 'Limpieza MAP / Velocidad', unit: 'Cybuster Possession (Masaki)', unitId: 'cybuster-mkf', why: 'Cyflash seguro + Akashic Nova + Move 9 dominan tanto el farmeo como los jefes.', build: 'Parts: Solar Panel + Booster | Prioridad: EN 9, Armas 9, Movilidad 7.' },
      { tier: 'TIER S', role: 'Protagonista / Asalto', unit: 'Rayblade (Sakito Asagi)', unitId: 'rayblade-mkf', why: 'Presente toda la campaña; Final Rayblade con ataque trasero y Soul borra barras de jefes.', build: 'Parts: High-Perf Radar + EN Chip | Prioridad: Movilidad 8, Armas 9.' },
      { tier: 'TIER S', role: 'Tanque Marcial / Bruiser', unit: 'G-Bankaran (Yon Jevana)', unitId: 'gbankaran-mkf', why: 'Aguanta golpes de los Gigantes y responde con críticos brutales en Dragon Break.', build: 'Parts: Booster + Z.O. Armor | Prioridad: Armadura 7, Armas 8.' },
      { tier: 'TIER S', role: 'Soporte Curativo / Económico', unit: 'Carol (Eri Anzai)', unitId: 'carol-mkf', why: 'Repair, Resupply, Cheer, Bless y Love en una unidad tamaño S casi imposible de golpear.', build: 'Parts: SP Drink + Booster | Prioridad: Movilidad 8.' }
    ],
    missables: [
      { title: 'Potenciación Temprana de Final Rayblade', when: 'Caps. 11–33', detail: 'Haz que Sakito enfrente a Amara en el Cap. 11 y alcance ≥ 45 derribos antes del Cap. 33.' },
      { title: 'Liberación Completa del Neo Granzon', when: 'Caps. 16–36', detail: 'Mantén activo a Shu y supera los 40 derribos antes del Cap. 36; las mejoras del Granzon se heredan.' },
      { title: 'Consolidación de los 4 Possession', when: 'Cap. 24', detail: 'Eleva a 130+ Moral y consigue un derribo de élite con Masaki, Tytti, Yang Long y Mio durante el mapa.' },
      { title: 'Epílogo Completo del Final Verdadero', when: 'Caps. 39 y 44', detail: 'Remata a Luozorl con Masaki o Shu en Cap. 39 y vence a Kadum Hakam sin bajas en tus protagonistas.' }
    ],
    sources: ['Akurasu Wiki — Masou Kishin F: Coffin of the End', 'Masou Kishin F Official Complete Guide (Enterbrain)', 'SRW Wiki — La Gias Saga Archive']
  };

  // ---------------------------------------------------------------------------
  // 6. COMBAT_DB (ATAQUES COMBINADOS), UNIT_HISTORY, PILOT_HISTORY Y COVERAGE
  // ---------------------------------------------------------------------------
  NS.COMBAT_DB.combinedAttacks.mkf = [
    {
      name: 'Quad Elemental Resonance (Resonancia de los 4 Señores)',
      participants: 'Cybuster (Possession) + Gaddess (Possession) + Granveil (Possession) + Zamzeed (Possession)',
      atk: 8200,
      range: '1-4',
      cost: '90 EN',
      req: 'Los 4 Masou Kishin en modo Possession adyacentes · Moral 140',
      effect: 'Descarga elemental combinada de Viento, Agua, Fuego y Tierra capaz de perforar la barrera de Kadum Hakam.',
      status: 'Verified'
    },
    {
      name: 'Almera Astral Cross',
      participants: 'Rayblade (Sakito) + Carol (Eri)',
      atk: 6500,
      range: '1-3',
      cost: '65 EN',
      req: 'Sakito y Eri adyacentes · Moral 130',
      effect: 'Asalto coordinado donde Eri fija el objetivo y canaliza Prana para el corte acelerado de Sakito.',
      status: 'Verified'
    },
    {
      name: 'Gravitational Requiem',
      participants: 'Neo Granzon (Shu) + Wizol Kai (Saphine) + G-Bankaran (Yon)',
      atk: 7900,
      range: '2-6',
      cost: '85 EN',
      req: 'Escuadrón de Shu desplegado en formación · Moral 135',
      effect: 'Fuego de supresión astral y gravitatorio culminado por el colapso de singularidad de Shu.',
      status: 'Verified'
    }
  ];

  NS.GAMES_DB.mkf.units.forEach(function (u) {
    NS.UNIT_HISTORY['mkf:' + u.id] = {
      debut: u.id === 'rayblade-mkf' || u.id === 'carol-mkf' || u.id === 'filisunit-mkf' || u.id === 'kadumhakam-mkf'
        ? 'Masou Kishin F: Coffin of the End (PS3, 2014)'
        : 'Saga Masou Kishin / Original Generation (Edición MK F, 2014)',
      development: 'Diseñado bajo el sistema clásico de Winkysoft (orientación táctica, terreno elevado y gestión de Prana) para el capítulo final de La Gias.',
      campaignRole: u.lore,
      sagaLegacy: 'Pieza clave en el cierre definitivo de los 18 años de historia de Masou Kishin: The Lord of Elemental (1996–2014).'
    };
  });

  NS.GAMES_DB.mkf.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['mkf:' + p.id] = {
      debut: p.id === 'sakito-mkf' || p.id === 'eri-mkf' || p.id === 'filis-mkf' || p.id === 'kadumhakam-pilot-mkf'
        ? 'Masou Kishin F: Coffin of the End (PS3, 2014)'
        : 'Saga Masou Kishin / SRW OG (Edición MK F, 2014)',
      background: p.rank + ' perteneciente a ' + p.faction + '.',
      campaignRole: p.bio,
      sagaLegacy: 'Figura memorable del desenlace de La Gias en PlayStation 3.'
    };
  });

  NS.EXPECTED_COVERAGE.mkf = {
    units: 13,
    pilots: 16,
    scenarios: 15,
    weapons: 55,
    parts: 20,
    secrets: 6,
    achievements: 6
  };
})(window);
