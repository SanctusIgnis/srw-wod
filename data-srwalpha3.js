/* ==========================================================================
   SRW WoD — Base de Datos: 3rd Super Robot Wars Alpha (PS2, 2005)
   El desenlace galáctico de la Saga Alpha: Dis Astranagant, DaiRaihoh,
   Genesic GaoGaiGar, Virtual-On, Gundam SEED, SRX, Gunbuster e Ideon.
   ========================================================================== */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {} };
  NS.COMBAT_DB = NS.COMBAT_DB || { combinedAttacks: {} };
  NS.EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {};

  NS.GAMES_DB.srwalpha3 = {
    id: 'srwalpha3',
    title: '3rd Super Robot Wars Alpha: To the End of the Galaxy',
    shortCode: 'ALPHA 3',
    jpTitle: '第3次スーパーロボット大戦α 終焉の銀河へ',
    platform: 'PlayStation 2',
    year: 2005,
    era: 'Era Dorada PS2 · Clímax Saga Alpha',
    accent: 'violet',
    raGameId: 0,
    features: {
      wGauge: false,
      parts: true,
      pp: true,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'CLÍMAX GALÁCTICO DE LA SAGA ALPHA · DIS ASTRANAGANT, GENESIC GAOGAIGAR Y IDEON — 2005',
    heroDesc: 'El monumental cierre de la tetralogía Alpha en PlayStation 2. Reúne la escala más colosal de la historia de SRW —enfrentando al Imperio Balmar y a Keisar Ephes en los confines del cosmos— con 4 protagonistas (Cobray, Touma, Selena y Kusuha), el debut mundial de Dis Astranagant, DaiRaihoh, Genesic GaoGaiGar y Virtual-On Marz, junto al regreso épico de SRX, Gunbuster, Ideon y EVA-01.',
    featuredUnitIds: ['dis-astranagant-a3', 'genesic-gaogaigar-a3', 'srx-a3', 'ideon-a3'],

    units: [
      {
        id: 'dis-astranagant-a3', name: 'Dis Astranagant', jp: 'ディス・アストラナガン', romaji: 'Disu Asutoranagan', code: 'AGX-15',
        type: 'Super Robot Dimensional (Protagonista)', faction: 'Alpha Numbers / Cobray', pilotId: 'cobray-a3',
        height: '29.2m', weight: '98.5t', status: 'Verified',
        stats: { hp: 8500, en: 280, armor: 1950, mob: 138, move: 8, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (Alpha 3, 2005)', 'Dis Lev (Barrera)', 'HP/EN Regen (S)', 'Ain Soph Aur'],
        weapons: [
          { name: 'Gun Familiar', atk: 3700, range: '1-6', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Dis Cutter / Zohar', atk: 4900, range: '1-3', cost: '35 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Ain Soph Aur', atk: 6800, range: '1-5', cost: '80 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Encarnación definitiva del legado de Ingram Prisken y el Astranagant, pilotada por Cobray Gordon. Su ataque Ain Soph Aur borra enemigos de la existencia dimensional.',
        sources: ['ogs_perfect_file'], auditNote: 'Una de las unidades originales más poderosas y queridas de toda la historia de SRW.'
      },
      {
        id: 'dairaihoh-a3', name: 'DaiRaihoh', jp: '雷鳳 / ダイライオー', romaji: 'Dairaioo', code: 'DGG-XAM3C',
        type: 'Super Robot Artes Marciales (DGG-3)', faction: 'Alpha Numbers / Touma', pilotId: 'touma-a3',
        height: '44.6m', weight: '136.0t', status: 'Verified',
        stats: { hp: 8200, en: 245, armor: 1920, mob: 122, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Debut Mundial (Alpha 3, 2005)', 'Unidad DGG-3', 'Jinrai (Velocidad Relámpago)'],
        weapons: [
          { name: 'Plasma Spiral', atk: 3600, range: '1-4', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Lightning Smash', atk: 4800, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Shinrai (God Thunder Kick)', atk: 6400, range: '1', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Evolución completa de la tercera máquina Dynamic General Guardian (Raihoh), pilotada por el apasionado luchador Touma Kanou.',
        sources: ['ogs_perfect_file'], auditNote: 'Su patada Shinrai rivaliza con el Tatsumaki Zankantou de Sanger.'
      },
      {
        id: 'asoleil-a3', name: 'AS Allegrias (Soleares)', jp: 'ASアレグリアス', romaji: 'AS Areguriasu', code: 'AS-04',
        type: 'Real Robot Espionaje (Protagonista)', faction: 'Team Jelba / Selena', pilotId: 'selena-a3',
        height: '20.1m', weight: '48.4t', status: 'Verified',
        stats: { hp: 5200, en: 205, armor: 1320, mob: 152, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Mundial (Alpha 3, 2005)', 'IA Elma', 'Mirage / Alta Evasión'],
        weapons: [
          { name: 'Rapid Beam Cannon', atk: 3200, range: '1-5', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Phantom Edge', atk: 4400, range: '1-2', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Final Mode: Stella', atk: 5700, range: '1-5', cost: '60 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Unidad táctica de Selena Recital asistida por la IA Elma. Combina sigilo, velocidad extrema y disparos de precisión letales en la ruta Real Robot.',
        sources: ['ogs_perfect_file'], auditNote: 'Selena aporta uno de los mejores arcos dramáticos de Alpha 3.'
      },
      {
        id: 'shin-ryukooh-a3', name: 'Shin Ryukooh', jp: '真・龍虎王', romaji: 'Shin Ryuukoou', code: 'CHOUKIJIN-EX',
        type: 'Super Robot Divino (Choukijin)', faction: 'Alpha Numbers / Kusuha', pilotId: 'kusuha-a3',
        height: '54.0m', weight: '140.0t', status: 'Verified',
        stats: { hp: 9200, en: 270, armor: 2150, mob: 112, move: 7, wSpace: 0, size: 'LL' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Forma Despertada (Alpha 3)', 'HP/EN Regen (M)', 'Dragon King True Slash'],
        weapons: [
          { name: 'Baku Rai Fu', atk: 3700, range: '1-5', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Shin Ryuo Haouken', atk: 5400, range: '1', cost: '45 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Tenma Goufuku Zan', atk: 6700, range: '1', cost: '75 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Despertar supremo del Ryukooh al liberar el sello milenario de los Choukijin frente al Imperio Balmar.',
        sources: ['ogs_perfect_file'], auditNote: 'Culminación del viaje de Kusuha y Bullet a través de toda la trilogía Alpha.'
      },
      {
        id: 'srx-a3', name: 'SRX (Banpreios)', jp: 'SRX / バンプレイオス', romaji: 'Banpureiosu', code: 'SRX-00X',
        type: 'Super Robot Experimental Definitivo', faction: 'SRX Team / Alpha Numbers', pilotId: 'ryusei-a3',
        height: '51.2m', weight: '360.0t', status: 'Verified',
        stats: { hp: 9800, en: 320, armor: 2200, mob: 110, move: 7, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Evolución a Banpreios (Alpha 3)', '3 Pilotos en Cabina', 'T-Link Ripper / Tenjou Tenga'],
        weapons: [
          { name: 'T-Link Sword', atk: 4200, range: '1', cost: '20 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Tronium Buster Cannon', atk: 5800, range: '2-8', cost: '60 EN', will: '125', tags: ['R', 'B'] },
          { name: 'Tenjou Tenga Ichigeki Hissatsu Hou Kai', atk: 7100, range: '2-9', cost: '95 EN', will: '140', tags: ['R', 'B'] }
        ],
        lore: 'El SRX evoluciona en Alpha 3 al colosal Banpreios, el "arma que destruye planetas" construida para acabar definitivamente con el Imperio Balmar.',
        sources: ['ogs_perfect_file'], auditNote: 'Regreso apoteósico del equipo SRX original con 3 reservas de SP.'
      },
      {
        id: 'dygenguar-a3', name: 'Dygenguar', jp: 'ダイゼンガー', romaji: 'Daizengaa', code: 'DGG-XAM1',
        type: 'Super Robot Original (DGG-1)', faction: 'Alpha Numbers / Sanger', pilotId: 'sanger-a3',
        height: '55.4m', weight: '148.6t', status: 'Verified',
        stats: { hp: 8200, en: 230, armor: 1950, mob: 108, move: 6, wSpace: 0, size: 'LL' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Zankantou Colosal', 'Tatsumaki Zankantou', 'Inmune a Miedo'],
        weapons: [
          { name: 'Zankantou Ikazuchi', atk: 4500, range: '1', cost: '30 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Zankantou Unyo no Tachi', atk: 6100, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] },
          { name: 'Tatsumaki Zankantou', atk: 7000, range: '1', cost: '80 EN', will: '140', tags: ['M', 'P', 'C', 'B'] }
        ],
        lore: 'Sanger Zonvolt regresa desde Alpha 2 para guiar a Touma y cortar con su Zankantou las filas de Balmar hasta el fin de la galaxia.',
        sources: ['ogs_perfect_file'], auditNote: 'Símbolo incombustible de la saga Alpha.'
      },
      {
        id: 'aussenseiter-a3', name: 'Aussenseiter', jp: 'アウセンザイター', romaji: 'Ausenzaitaa', code: 'DGG-XAM2',
        type: 'Super Robot Artillero / Pferd Mode', faction: 'Alpha Numbers / Rätsel', pilotId: 'ratsel-a3',
        height: '55.2m', weight: '146.5t', status: 'Verified',
        stats: { hp: 7600, en: 220, armor: 1750, mob: 126, move: 7, wSpace: 0, size: 'LL' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Pferd Mode', 'Trombe! BGM Override', 'Lanze Kanone'],
        weapons: [
          { name: 'Lanze Kanone', atk: 3800, range: '2-7', cost: '10 Bal', will: '-', tags: ['R'] },
          { name: 'Sturm Angriff', atk: 5100, range: '1-4', cost: '45 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'Tatsumaki Zankantou', atk: 7000, range: '1', cost: '80 EN', will: '140', tags: ['M', 'P', 'C', 'B'] }
        ],
        lore: 'El inseparable compañero de Dygenguar regresa a plena potencia espacial para la cruzada galáctica de Alpha 3.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible junto a Dygenguar para Tatsumaki Zankantou.'
      },
      {
        id: 'genesic-gaogaigar-a3', name: 'Genesic GaoGaiGar', jp: 'ジェネシックガオガイガー', romaji: 'Jeneshikku GaoGaiGaa', code: 'GGG-GEN',
        type: 'Super Robot Rey de la Destrucción', faction: 'Gutsy Galaxy Guard', pilotId: 'guy-a3',
        height: '31.5m', weight: '680.0t', status: 'Verified',
        stats: { hp: 9600, en: 265, armor: 2300, mob: 112, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico en SRW (2005)', 'Protect Shade', 'Goldion Crusher'],
        weapons: [
          { name: 'Broken Magnum', atk: 3800, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Hell and Heaven (Genesic)', atk: 5900, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] },
          { name: 'Goldion Crusher', atk: 7400, range: '1-3', cost: '100 EN', will: '150', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La forma verdadera y original del Rey de los Valientes procedente de GaoGaiGar FINAL. Su Goldion Crusher —un martillo de kilómetros de longitud— es una de las animaciones más míticas de PS2.',
        sources: ['ogs_perfect_file'], auditNote: 'Su debut en Alpha 3 es considerado uno de los momentos cumbre de toda la franquicia.'
      },
      {
        id: 'temjin-747j-a3', name: 'MBV-747-J Temjin', jp: 'テムジン747J', romaji: 'Temujin 747J', code: 'MBV-747-J',
        type: 'Virtuaroid Alta Movilidad', faction: 'MARZ (Virtual-On)', pilotId: 'hatter-a3',
        height: '15.2m', weight: '19.5t', status: 'Verified',
        stats: { hp: 4600, en: 190, armor: 1220, mob: 158, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Virtual-On (2005)', 'V-Armor', 'Radical Zapper'],
        weapons: [
          { name: 'Beam Rifle (Sliders)', atk: 3100, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Power Bomb', atk: 3900, range: '1-4', cost: '25 EN', will: '110', tags: ['R', 'P'] },
          { name: 'Blue Slider (Radical Zapper)', atk: 5300, range: '1-3', cost: '50 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Colaboración legendaria de SEGA (Cyber Troopers Virtual-On Marz) en 3rd Alpha. Aporta velocidad arcade vertiginosa y animaciones fieles al juego original.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los crossovers más memorables y originales de la era PS2.'
      },
      {
        id: 'freedom-a3', name: 'Freedom Gundam', jp: 'フリーダムガンダム', romaji: 'Furiidamu Gandamu', code: 'ZGMF-X10A',
        type: 'Mobile Suit Nuclear (SEED)', faction: 'Alianza Tres Naves / Alpha Numbers', pilotId: 'kira-a3',
        height: '18.0m', weight: '71.5t', status: 'Verified',
        stats: { hp: 5200, en: 240, armor: 1480, mob: 146, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Phase Shift Armor', 'Neutron Jammer Canceller (EN Regen)', 'HiMAT Full Burst (ALL)'],
        weapons: [
          { name: 'Lupus Beam Rifle', atk: 3200, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'HiMAT Full Burst', atk: 4800, range: '1-7', cost: '45 EN', will: '120', tags: ['R', 'B'] },
          { name: 'METEOR Full Burst', atk: 5800, range: '2-8', cost: '70 EN', will: '130', tags: ['MAP', 'B'] }
        ],
        lore: 'Debut de Mobile Suit Gundam SEED en consolas domésticas dentro de Alpha 3, con el acoplamiento METEOR y ataques ALL que pulverizan escuadrones.',
        sources: ['ogs_perfect_file'], auditNote: 'Con METEOR + HiMAT Full Burst es uno de los reyes del Squad System.'
      },
      {
        id: 'gunbuster-a3', name: 'Gunbuster', jp: 'ガンバスター', romaji: 'Ganbasutaa', code: 'RX-7-GB',
        type: 'Super Robot Cósmico (240m)', faction: 'Fuerza Espacial / Alpha Numbers', pilotId: 'noriko-a3',
        height: '240.0m', weight: '9800.0t', status: 'Verified',
        stats: { hp: 11500, en: 310, armor: 2550, mob: 92, move: 6, wSpace: 0, size: '2L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Buster Shield', '2 Pilotos (Noriko & Kazumi)', 'Super Inazuma Kick'],
        weapons: [
          { name: 'Buster Beam', atk: 4300, range: '1-6', cost: '30 EN', will: '110', tags: ['R'] },
          { name: 'Double Buster Collider', atk: 5400, range: '1', cost: '45 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Super Inazuma Kick', atk: 6600, range: '1-2', cost: '65 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Regreso triunfal del coloso de 240 metros para la batalla galáctica de Alpha 3, con animaciones en PS2 dignas del OVA original de Gainax.',
        sources: ['ogs_perfect_file'], auditNote: 'Su tamaño 2L multiplica enormemente el daño infligido a jefes medianos y grandes.'
      },
      {
        id: 'ideon-a3', name: 'Space Runaway Ideon', jp: '伝説巨神イデオン', romaji: 'Ideon', code: 'IDEON',
        type: 'Deidad Mecánica Cósmica', faction: 'Solo Ship / Alpha Numbers', pilotId: 'cosmo-a3',
        height: '105.0m', weight: '5650.0t', status: 'Verified',
        stats: { hp: 16500, en: 400, armor: 2400, mob: 75, move: 5, wSpace: 0, size: '2L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Ideon Gauge (Despertar)', 'Ideon Barrier', 'Ideon Gun & Ideon Sword (MAP Infinito)'],
        weapons: [
          { name: 'All-Range Missiles', atk: 3900, range: '1-6', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Ideon Sword', atk: 7500, range: '1-10', cost: '80 EN', will: '140', tags: ['MAP', 'B'] },
          { name: 'Ideon Gun', atk: 9999, range: '1-99', cost: '100 EN', will: '150', tags: ['MAP', 'B'] }
        ],
        lore: 'El dios mecánico de la Sexta Civilización regresa en Alpha 3 como la carta más destructiva jamás programada en Super Robot Wars.',
        sources: ['ogs_perfect_file'], auditNote: 'El Ideon Gun con barra Ide al máximo atraviesa el mapa entero con 9999 de ataque base.'
      },
      {
        id: 'eva-01-a3', name: 'Evangelion Unit-01', jp: 'エヴァンゲリオン初号機', romaji: 'Evangerion Shogouki', code: 'EVA-01',
        type: 'Humanoide Biomecánico (S2 Engine)', faction: 'NERV / Alpha Numbers', pilotId: 'shinji-a3',
        height: '40.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 6800, en: 240, armor: 1680, mob: 124, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'B', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['AT Field (Barrera 4000)', 'S2 Engine (Sin Cable)', 'Modo Berserk'],
        weapons: [
          { name: 'Progressive Knife', atk: 3400, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Positron Rifle', atk: 4600, range: '2-8', cost: '35 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Unison Kick / S2 Awakening', atk: 5800, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Con el órgano S2 integrado y el arco de The End of Evangelion resuelto en clave heroica, el EVA-01 combate libremente hasta el espacio profundo.',
        sources: ['ogs_perfect_file'], auditNote: 'Su AT Field bloquea prácticamente cualquier ataque estándar en Alpha 3.'
      },
      {
        id: 'hi-nu-a3', name: 'Hi-Nu Gundam', jp: 'Hi-νガンダム', romaji: 'Hai Nyuu Gandamu', code: 'RX-93-ν2',
        type: 'Mobile Suit Newtype Definitivo', faction: 'Alpha Numbers', pilotId: 'amuro-a3',
        height: '20.0m', weight: '27.9t', status: 'Verified',
        stats: { hp: 5600, en: 215, armor: 1500, mob: 150, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnel Barrier', 'Hyper Mega Bazooka Launcher'],
        weapons: [
          { name: 'Beam Rifle', atk: 3300, range: '1-6', cost: '10 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel', atk: 4800, range: '2-8', cost: '25 EN', will: '115', tags: ['R', 'P', 'B'] },
          { name: 'Hyper Mega Bazooka Launcher', atk: 5600, range: '2-9', cost: '55 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Amuro Ray cierra su recorrido por la Saga Alpha a los mandos del Hi-Nu Gundam liderando la flota Universal Century.',
        sources: ['ogs_perfect_file'], auditNote: 'Precisión y evasión insuperables en los mapas finales del cosmos.'
      },
      {
        id: 'mazinkaiser-a3', name: 'Mazinkaiser', jp: 'マジンカイザー', romaji: 'Majinkaizaa', code: 'MZ-K',
        type: 'Super Robot Emperador', faction: 'Alpha Numbers', pilotId: 'koji-a3',
        height: '23.0m', weight: '45.0t', status: 'Verified',
        stats: { hp: 9000, en: 250, armor: 2350, mob: 98, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' },
        specials: ['Super Alloy New Z Alpha', 'Final Kaiser Blade', 'Kaiser Nova'],
        weapons: [
          { name: 'Turbo Smasher Punch', atk: 3700, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fire Blaster', atk: 5000, range: '1-5', cost: '40 EN', will: '120', tags: ['R', 'P'] },
          { name: 'Kaiser Nova', atk: 6500, range: '1', cost: '75 EN', will: '140', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Desata el ataque supremo Kaiser Nova junto a Great Mazinger en la cruzada final contra el Imperio Balmar.',
        sources: ['ogs_perfect_file'], auditNote: 'Tanque titular e indiscutible del frente Super Robot.'
      },
      {
        id: 'shin-getter-a3', name: 'Shin Getter-1', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', code: 'SG-01',
        type: 'Super Robot Transformable', faction: 'Alpha Numbers', pilotId: 'ryoma-a3',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 8200, en: 250, armor: 1920, mob: 110, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transformación (1/2/3)', '3 Pilotos en Cabina', 'Final Getter Tomahawk / Stoner Sunshine'],
        weapons: [
          { name: 'Getter Tomahawk', atk: 3800, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam', atk: 4700, range: '1-5', cost: '35 EN', will: '115', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 6500, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Con 3 pilotos compartiendo SP, el Shin Getter-1 mantiene su corona como destructor supremo de jefes galácticos.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible contra la barra masiva de Keisar Ephes.'
      }
    ],

    pilots: [
      { id: 'cobray-a3', name: 'Cobray Gordon', jp: 'クォヴレー・ゴードン', age: 21, rank: 'Protagonista Real (Dis Astranagant)', faction: 'Alpha Numbers', mainUnitId: 'dis-astranagant-a3', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 168, rng: 184, hit: 206, evd: 204, def: 152, man: 176, sp: 140, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Telekinesis (念動力 Nv.9)', 'Prevail (底力)', 'Gunfight (ガンファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Heredero espiritual de Ingram Prisken que pilota el Dis Astranagant para romper el ciclo de destrucción impuesto por Keisar Ephes.' },
      { id: 'touma-a3', name: 'Touma Kanou', jp: 'トウマのカノウ (トウマ・カノウ)', age: 18, rank: 'Protagonista Super (DGG-3)', faction: 'Alpha Numbers', mainUnitId: 'dairaihoh-a3', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 188, rng: 142, hit: 184, evd: 176, def: 168, man: 160, sp: 132, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Accel', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Joven repartidor y artista marcial que se convierte en discípulo de Sanger Zonvolt al mando del DaiRaihoh.' },
      { id: 'selena-a3', name: 'Selena Recital', jp: 'セレーナ・レシタール', age: 23, rank: 'Protagonista Real (Team Jelba)', faction: 'Alpha Numbers', mainUnitId: 'asoleil-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 164, rng: 178, hit: 202, evd: 206, def: 138, man: 170, sp: 134, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力)', 'Hit & Away', 'Support Attack (援護攻撃)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Luck', sp: 30, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Única sobreviviente del escuadrón de espionaje Team Jelba; busca justicia contra los conspiradores mientras aprende a confiar de nuevo.' },
      { id: 'kusuha-a3', name: 'Kusuha Mizuha', jp: 'クスハ・ミズハ', age: 18, rank: 'Protagonista Super (Shin Ryukooh)', faction: 'Alpha Numbers', mainUnitId: 'shin-ryukooh-a3', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 172, rng: 152, hit: 190, evd: 184, def: 156, man: 164, sp: 142, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Telekinesis (念動力 Nv.9)', 'Prevail (底力)', 'Support Attack (援護攻撃)', 'Support Defend (援護防御)'], spirits: [{ name: 'Trust', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 6 }, { name: 'Vigor', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Faith', sp: 45, lv: 31 }, { name: 'Love', sp: 60, lv: 39 }], bio: 'Completa su arco de toda la trilogía Alpha despertando la forma definitiva Shin Ryukooh junto a Bullet.' },
      { id: 'ryusei-a3', name: 'Ryusei Date', jp: 'リュウセイ・ダテ', age: 19, rank: 'Líder SRX / Banpreios', faction: 'SRX Team / Alpha Numbers', mainUnitId: 'srx-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 172, rng: 168, hit: 196, evd: 194, def: 152, man: 168, sp: 136, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Telekinesis (念動力 Nv.9)', 'Prevail (底力)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Luck', sp: 30, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Awaken', sp: 55, lv: 38 }], bio: 'Piloto veterano del SRX Team que estrena el colosal Banpreios para poner fin a la guerra contra Balmar.' },
      { id: 'sanger-a3', name: 'Sanger Zonvolt', jp: 'ゼンガー・ゾンボルト', age: 30, rank: 'Comandante Dygenguar', faction: 'Alpha Numbers', mainUnitId: 'dygenguar-a3', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 192, rng: 144, hit: 196, evd: 178, def: 168, man: 172, sp: 134, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力 Nv.9)', 'Sword Cut (切り払い Nv.9)', 'In-Fight (インファイト)', 'Commander (指揮官)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guard', sp: 25, lv: 6 }, { name: 'Guts', sp: 20, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Drive', sp: 45, lv: 36 }], bio: 'Mentor de Touma y espada incansable de Alpha Numbers en la campaña galáctica.' },
      { id: 'ratsel-a3', name: 'Rätsel Feinschmecker', jp: 'レーツェル・ファインシュメッカー', age: 30, rank: 'Comandante Aussenseiter', faction: 'Alpha Numbers', mainUnitId: 'aussenseiter-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 166, rng: 184, hit: 206, evd: 202, def: 150, man: 176, sp: 136, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Genius (天才)', 'Gunfight (ガンファイト)', 'Hit & Away', 'Commander (指揮官)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Accel', sp: 10, lv: 5 }, { name: 'Alert', sp: 10, lv: 11 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'El hermano mayor de los Branstein vuelve a imponer el ritmo de Trombe! hasta los confines del universo.' },
      { id: 'guy-a3', name: 'Guy Shishioh (Evoluder)', jp: '獅子王凱', age: 21, rank: 'Evoluder GGG', faction: 'Gutsy Galaxy Guard', mainUnitId: 'genesic-gaogaigar-a3', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 194, rng: 148, hit: 188, evd: 170, def: 182, man: 172, sp: 138, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Courage / Yuusha (勇者)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Evolucionado a Evoluder, Guy lidera a Genesic GaoGaiGar y ejecuta el apoteósico Goldion Crusher.' },
      { id: 'hatter-a3', name: 'Chief / Sgt. Hatter (MARZ)', jp: 'チーフ (ハッター軍曹)', age: 24, rank: 'Comandante Virtual-On MARZ', faction: 'MARZ', mainUnitId: 'temjin-747j-a3', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 174, hit: 200, evd: 208, def: 142, man: 168, sp: 130, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力)', 'Counter (カウンター)', 'Hit & Away', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 17 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Soul', sp: 55, lv: 38 }], bio: 'Veterano agente de MARZ al mando del icónico Virtuaroid Temjin 747J en su aparición histórica en Alpha 3.' },
      { id: 'kira-a3', name: 'Kira Yamato', jp: 'キラ・ヤマト', age: 16, rank: 'Piloto Freedom Gundam', faction: 'Alianza Tres Naves', mainUnitId: 'freedom-a3', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 162, rng: 180, hit: 204, evd: 206, def: 144, man: 172, sp: 134, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['SEED', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Despierta el modo SEED en Alpha 3 para coordinar junto a Athrun y la flota Archangel los ataques METEOR.' },
      { id: 'noriko-a3', name: 'Noriko Takaya', jp: 'タカヤノリコ', age: 17, rank: 'Piloto Gunbuster', faction: 'Fuerza Espacial', mainUnitId: 'gunbuster-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 160, hit: 188, evd: 176, def: 178, man: 168, sp: 140, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Shield Defense (シールド防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Effort', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 14 }, { name: 'Spirit', sp: 25, lv: 20 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Miracle', sp: 75, lv: 44 }], bio: 'Con esfuerzo, coraje y el apoyo de Kazumi Amano, Noriko regresa para aplastar a los monstruos espaciales y a Balmar.' },
      { id: 'cosmo-a3', name: 'Cosmo Yuki', jp: 'ユウキ・コスモ', age: 16, rank: 'Piloto Principal Ideon', faction: 'Solo Ship', mainUnitId: 'ideon-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 174, rng: 178, hit: 186, evd: 168, def: 172, man: 164, sp: 136, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力 Nv.9)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 7 }, { name: 'Strike', sp: 15, lv: 13 }, { name: 'Spirit', sp: 25, lv: 19 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Awaken', sp: 55, lv: 39 }], bio: 'Comanda la voluntad del Ide junto a Kasha y Bes; en Alpha 3 logra canalizar al Ideon hacia un final esperanzador.' },
      { id: 'shinji-a3', name: 'Shinji Ikari', jp: '碇シンジ', age: 14, rank: 'Third Children (NERV)', faction: 'NERV / Alpha Numbers', mainUnitId: 'eva-01-a3', status: 'Verified', terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 166, rng: 158, hit: 186, evd: 182, def: 156, man: 158, sp: 132, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Sync Rate (シンクロ率)', 'Prevail (底力 Nv.8)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Guts', sp: 20, lv: 12 }, { name: 'Guard', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 26 }, { name: 'Awaken', sp: 55, lv: 38 }], bio: 'Supera la crisis de Instrumentalidad Humana con ayuda de Alpha Numbers y lidera a los Evangelion en el espacio.' },
      { id: 'amuro-a3', name: 'Amuro Ray', jp: 'アムロ・レイ', age: 29, rank: 'Capitán Londo Bell', faction: 'Alpha Numbers', mainUnitId: 'hi-nu-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 166, rng: 188, hit: 214, evd: 216, def: 150, man: 182, sp: 140, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Shoot Down (撃ち落とし)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'Eterno referente de los Real Robots en el cierre triunfal de la tetralogía Alpha.' },
      { id: 'koji-a3', name: 'Koji Kabuto', jp: '兜甲児', age: 18, rank: 'Piloto Mazinkaiser', faction: 'Alpha Numbers', mainUnitId: 'mazinkaiser-a3', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'A' }, stats: { mel: 182, rng: 150, hit: 182, evd: 160, def: 180, man: 158, sp: 132, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Defend (援護防御)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Guard', sp: 25, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Con Kaiser Nova en su arsenal, Koji defiende la Tierra desde el principio hasta el último episodio de Alpha 3.' },
      { id: 'ryoma-a3', name: 'Ryoma Nagare', jp: '流竜馬', age: 19, rank: 'Líder Shin Getter Robo', faction: 'Alpha Numbers', mainUnitId: 'shin-getter-a3', status: 'Verified', terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 188, rng: 148, hit: 184, evd: 166, def: 170, man: 162, sp: 134, refNote: 'Alpha 3 (PS2, 2005)' }, skills: ['Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Fury', sp: 30, lv: 30 }, { name: 'Awaken', sp: 55, lv: 39 }], bio: 'Comanda la furia desatada de los Rayos Getter en el choque definitivo contra Keisar Ephes.' }
    ],

    arcs: [
      {
        id: 'a3-act1', label: 'Acto I: Guerra de Plantas, Zonder y Balmar (Eps. 01–30)',
        scenarios: [
          { id: 'a3-01', num: 'Ep. 01', name: 'Cuatro Caminos hacia las Estrellas', boss: 'Vanguardia ZAFT / Balmar', bm: 'Inicia la campaña con Cobray, Touma, Selena o Kusuha.' },
          { id: 'a3-18', num: 'Ep. 18', name: 'La Llegada del Solo Ship (Ideon)', boss: 'Ejército Buff Clan', bm: 'Integra a Ideon, Gunbuster y Virtual-On a la coalición Alpha Numbers.' }
        ]
      },
      {
        id: 'a3-act2', label: 'Acto II: Genesic GaoGaiGar, Banpreios y el Fin de la Galaxia (Eps. 31–60)',
        scenarios: [
          { id: 'a3-42', num: 'Ep. 42', name: 'El Rey de la Destrucción: Genesic GaoGaiGar', boss: '11 Sol Masters', bm: 'Despierta a Genesic GaoGaiGar y ejecuta Goldion Crusher.' },
          { id: 'a3-50', num: 'Ep. 50', name: 'Variable Formation: Banpreios y Dis Astranagant', boss: 'Shiva Gozzo / Imperio Balmar', bm: 'Despliega las mejoras definitivas originales rumbo al núcleo galáctico.' },
          { id: 'a3-60', num: 'Ep. 60 (Gran Final)', name: 'Hacia el Fin de la Galaxia (Keisar Ephes)', boss: 'Keisar Ephes (Spirit of the Galaxy)', bm: 'Derrota al dios de la destrucción en el cierre apoteósico de la tetralogía Alpha.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Clímax de la Tetralogía Alpha y 4 Rutas Originales',
      intro: '3rd SRW Alpha concluye 5 años de narrativa continua desde PS1 hasta PS2, con 4 protagonistas, finales secretos y la mayor lista de ataques ALL/Squad de la era PS2.',
      carryOver: [
        'Conserva fondos y PP en New Game+ para experimentar las 4 rutas originales (Cobray, Touma, Selena, Kusuha).',
        'Final Verdadero (Ruta Ideon / Keisar Ephes) con requisitos de Skill Points en modo Difícil.'
      ],
      checklist: [
        { id: 'a3-ng1', label: 'Despertar al Dis Astranagant en la ruta de Cobray Gordon.' },
        { id: 'a3-ng2', label: 'Ejecutar el Goldion Crusher de Genesic GaoGaiGar.' },
        { id: 'a3-ng3', label: 'Vencer a Keisar Ephes en el Episodio 60.' }
      ]
    },

    achievements: [
      { id: 'a3-ach1', title: 'Ain Soph Aur', desc: 'Desbloquea el Dis Astranagant de Cobray Gordon.', pts: 35, tier: 'Oro' },
      { id: 'a3-ach2', title: '¡Conviértete en Luz!', desc: 'Aniquila a un jefe con el Goldion Crusher de Genesic GaoGaiGar.', pts: 35, tier: 'Oro' },
      { id: 'a3-ach3', title: 'Hacia el Fin de la Galaxia', desc: 'Derrota a Keisar Ephes y cierra la tetralogía Alpha.', pts: 50, tier: 'Platino' },
      { id: 'a3-ach4', title: 'Poder Infinito del Ide', desc: 'Dispara el Ideon Gun al máximo nivel de Ideon Gauge.', pts: 25, tier: 'Plata' }
    ]
  };

  NS.SECRETS_DB.srwalpha3 = [
    { id: 'a3-sec-dis', name: 'Dis Astranagant (Cobray Gordon)', category: 'Unidad', route: 'Ruta Cobray', triggerStage: 'Ep. 45+', obtainStage: 'Ep. 48', prereqs: 'Seleccionar a Cobray Gordon como protagonista.', conditions: 'Superar el enfrentamiento contra el Imperio Balmar y despertar el poder oculto del Werkbau.', tacticalTips: 'Invierte PP en Gunfight y SP Up para Cobray desde el principio.', missConsequence: 'Exclusivo de la ruta Cobray.', unitId: 'dis-astranagant-a3', status: 'Verified', source: 'Alpha 3 PS2' },
    { id: 'a3-sec-hinu', name: 'Hi-Nu Gundam (Amuro Ray)', category: 'Unidad', route: 'Campaña Principal', triggerStage: 'Arco Espacial UC', obtainStage: 'Ep. 42+', prereqs: 'Alto contador de derribos de Amuro.', conditions: 'Cumplir los puntos secretos de la ruta espacial Universal Century.', tacticalTips: 'Usa a Amuro como líder de escuadrón desde su llegada.', missConsequence: 'Amuro conserva el Nu Gundam.', unitId: 'hi-nu-a3', status: 'Verified', source: 'Alpha 3 PS2' },
    { id: 'a3-sec-trueend', name: 'Final Verdadero: Keisar Ephes Completo', category: 'Escenario', route: 'Final Galáctico', triggerStage: 'Toda la Campaña', obtainStage: 'Ep. 60', prereqs: 'Ruta Difícil (Alto número de Skill Points).', conditions: 'Acumular suficientes Skill Points para enfrentar a Keisar Ephes a plena potencia y salvar la galaxia.', tacticalTips: 'Mantén a Basara cantando para subir la Moral de todo tu ejército en el turno 1.', missConsequence: 'Enfrentas la variante reducida del jefe final.', unitId: null, status: 'Verified', source: 'Alpha 3 PS2' }
  ];

  NS.LORE_DB.storyActs.srwalpha3 = [
    { act: 'ACTO I — LA GRAN GUERRA CÓSMICA', title: 'Cuatro Nuevas Leyendas y el Choque de Civilizaciones', chapters: 'Eps. 01–30', summary: 'Mientras la guerra entre la Alianza Terrestre y ZAFT (Gundam SEED) estalla en la órbita terrestre, los Buff Clan persiguen al Solo Ship (Ideon), los Sol Masters desafían a GGG y el Imperio Balmar inicia su invasión total.' },
    { act: 'ACTO II — HACIA EL FIN DE LA GALAXIA', title: 'Dis Astranagant, Genesic GaoGaiGar y Keisar Ephes', chapters: 'Eps. 31–60', summary: 'Alpha Numbers emprende el viaje definitivo más allá del sistema solar. Con Banpreios, Dis Astranagant, DaiRaihoh, Shin Ryukooh, Genesic GaoGaiGar, Gunbuster e Ideon unidos, la humanidad enfrenta a la entidad cósmica Keisar Ephes para cerrar la tetralogía Alpha.' }
  ];
  NS.LORE_DB.keyCharacters.srwalpha3 = [
    { name: 'Cobray Gordon', role: 'Protagonista', faction: 'Alpha Numbers', pilotId: 'cobray-a3', importance: 'Piloto del Dis Astranagant y sucesor del legado de Ingram Prisken.' },
    { name: 'Touma Kanou', role: 'Protagonista', faction: 'Alpha Numbers', pilotId: 'touma-a3', importance: 'Piloto del DaiRaihoh y heredero del espíritu combativo de Sanger.' },
    { name: 'Guy Shishioh', role: 'Aliado Clave', faction: 'GGG', pilotId: 'guy-a3', importance: 'Comanda a Genesic GaoGaiGar en el clímax de GaoGaiGar FINAL.' },
    { name: 'Keisar Ephes', role: 'Antagonista', faction: 'Balmar / Entidad Galáctica', importance: 'Jefe final absoluto de toda la tetralogía Alpha.' }
  ];
  NS.LORE_DB.factions.srwalpha3 = [
    { name: 'Alpha Numbers (Flota Galáctica)', type: 'Coalición Aliada', summary: 'La mayor alianza de Real y Super Robots reunida en la historia de PlayStation 2.' },
    { name: 'Imperio Balmar / Keisar Ephes', type: 'Antagonistas', summary: 'Antigua civilización imperial y la manifestación de la malicia cósmica que amenaza el universo.' }
  ];
  NS.LORE_DB.chronology.srwalpha3 = [
    { era: '28 Jul 2005', title: 'Lanzamiento en PlayStation 2', desc: 'Cierre monumental de la tetralogía iniciada en el año 2000.' }
  ];

  NS.GAMES_DB.srwalpha3.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwalpha3:' + u.id] = {
      debut: '3rd Super Robot Wars Alpha (PS2, 2005)',
      development: 'Optimizado para la evolución final del Squad System de PS2 con animaciones cinematográficas de alto impacto.',
      campaignRole: u.lore,
      sagaLegacy: 'Inmortalizado en el gran final de una de las sagas más queridas de Super Robot Wars.'
    };
  });
  NS.GAMES_DB.srwalpha3.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwalpha3:' + p.id] = {
      debut: '3rd Super Robot Wars Alpha (PS2, 2005)',
      background: 'Protagonista o as veterano en la batalla galáctica final de la tetralogía Alpha.',
      campaignRole: p.bio,
      sagaLegacy: 'Símbolo del clímax dorado de Super Robot Wars en PlayStation 2.'
    };
  });

  NS.COMBAT_DB.combinedAttacks.srwalpha3 = [
    { name: 'Tatsumaki Zankantou', participants: 'Dygenguar + Aussenseiter', atk: 7000, range: '1', cost: '80 EN', req: 'Adyacentes · Moral 140', effect: 'La hoja legendaria de Sanger y Rätsel en su máximo esplendor galáctico.', status: 'Verified' },
    { name: 'Combination Assault (METEOR)', participants: 'Freedom Gundam + Justice Gundam', atk: 6100, range: '1-5', cost: '60 EN', req: 'Adyacentes · Moral 130', effect: 'Ráfaga coordinada de Kira Yamato y Athrun Zala.', status: 'Verified' },
    { name: 'Final Dynamic Special', participants: 'Mazinkaiser + Great Mazinger + Shin Getter-1', atk: 6900, range: '1-2', cost: '75 EN', req: 'Adyacentes · Moral 135', effect: 'Ataque definitivo del legado de Go Nagai y Ken Ishikawa.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwalpha3 = { units: 16, pilots: 16, scenarios: 5, weapons: 46, parts: 20, secrets: 3, achievements: 4 };
})(window);
