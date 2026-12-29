/* ==========================================================================
   SRW WoD — Base de Datos: Super Robot Wars Y (PS5 / Switch / PC, 2025)
   La nueva entrega insignia de 2025: Lunedrache, Gundam Aerial (Witch from
   Mercury), SSSS.DYNAZENON, Godzilla Singular Point, Getter Robo Arc y Macross Delta.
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

  NS.GAMES_DB.srwy = {
    id: 'srwy',
    title: 'Super Robot Wars Y',
    shortCode: 'SRW Y',
    jpTitle: 'スーパーロボット大戦Y',
    platform: 'PS5 / Switch / PC (Steam)',
    year: 2025,
    era: 'Nueva Generación · Presente 2025',
    accent: 'rose',
    raGameId: 0,
    features: {
      wGauge: false,
      parts: true,
      pp: true,
      bm: false,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'NUEVA GENERACIÓN 2025 · WITCH FROM MERCURY, DYNAZENON, GODZILLA SP Y GETTER ARC — 2025',
    heroDesc: 'El lanzamiento insignia de nueva generación de Bandai Namco (agosto 2025) que renueva el motor táctico con el sistema Assist Link. Presenta a Cross y Forte Tsukinowa (Lunedrache) junto a la ciudad móvil A.Advent (Echika) y debuts explosivos: Mobile Suit Gundam: The Witch from Mercury, SSSS.DYNAZENON, Godzilla Singular Point (Jet Jaguar), Getter Robo Arc y Macross Delta.',
    featuredUnitIds: ['lunedrache-y', 'aerial-y', 'dynazenon-y', 'getter-arc-y'],

    units: [
      {
        id: 'lunedrache-y', name: 'Lunedrache', jp: 'ルーンドラッヘ', romaji: 'Ruundorahhe', code: 'NINJA-Y',
        type: 'Super/Real Ninja Original (Protagonista)', faction: 'NINJA / A.Advent', pilotId: 'cross-y',
        height: '20.8m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 7200, en: 265, armor: 1820, mob: 168, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Mundial (SRW Y, 2025)', 'Artes Ninja (Kunai & Espada)', 'Variante Lunedrache II (Forte)'],
        weapons: [
          { name: 'Shinobi Shuriken / Kunai', atk: 3700, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Dragon Fang Blade', atk: 5200, range: '1-2', cost: '35 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Lunedrache Secret Art', atk: 7000, range: '1-4', cost: '80 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Máquina ninja de vanguardia pilotada por Cross o Forte Tsukinowa, guardianes jurados de Echika Y. Franburnett y la ciudad móvil A.Advent.',
        sources: ['ogs_perfect_file'], auditNote: 'Protagonista insignia de Super Robot Wars Y (2025).'
      },
      {
        id: 'aadvent-y', name: 'A.Advent (Ciudad Móvil)', jp: 'エーアデント', romaji: 'Ee Adento', code: 'A-ADVENT',
        type: 'Ciudad Fortaleza Móvil (Nave Madre)', faction: 'A.Advent / Echika', pilotId: 'echika-y',
        height: '1800.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 26500, en: 400, armor: 2900, mob: 78, move: 6, wSpace: 0, size: '2L' },
        terrain: { air: 'S', gnd: 'A', wtr: 'S', spc: 'S' },
        specials: ['Debut Mundial (SRW Y, 2025)', 'Sistema Assist Link', 'Escudo de Ciudad'],
        weapons: [
          { name: 'City Defense Batteries', atk: 4500, range: '2-8', cost: '25 EN', will: '-', tags: ['R'] },
          { name: 'Advent Main Cannon', atk: 7200, range: '2-9', cost: '90 EN', will: '135', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Fortaleza-ciudad móvil comandada por la joven líder de 14 años Echika Y. Franburnett, eje central del viaje en SRW Y.',
        sources: ['ogs_perfect_file'], auditNote: 'Base de operaciones del nuevo sistema Assist Link.'
      },
      {
        id: 'aerial-y', name: 'Gundam Aerial (Rebuild)', jp: 'ガンダム・エアリアル', romaji: 'Gandamu Eariaru', code: 'XVX-016',
        type: 'Mobile Suit GUND-ARM', faction: 'Casa Tierra / A.Advent', pilotId: 'suletta-y',
        height: '18.0m', weight: '43.9t', status: 'Verified',
        stats: { hp: 5900, en: 265, armor: 1620, mob: 168, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Witch from Mercury (2025)', 'Permet Score Six / Eight', 'GUND-BITs (Escudo y Ataque)'],
        weapons: [
          { name: 'Beam Rifle / Escutcheon', atk: 3800, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'GUND-BIT All-Range', atk: 5300, range: '2-8', cost: '35 EN', will: '120', tags: ['R', 'P', 'B'] },
          { name: 'Bit Stave Full Output (Permet)', atk: 6700, range: '1-7', cost: '75 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El fenómeno mundial de Mobile Suit Gundam: The Witch from Mercury debuta en SRW Y con Suletta Mercury y sus letales GUND-BITs.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los debuts más esperados de la década en Super Robot Wars.'
      },
      {
        id: 'dynazenon-y', name: 'Dynazenon (Kaiser Gridknight)', jp: 'ダイナゼノン', romaji: 'Dainazenon', code: 'DYNA-01',
        type: 'Super Robot Combinado (4 Pilotos)', faction: 'Gauma Squad / A.Advent', pilotId: 'yomogi-y',
        height: '50.0m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 9400, en: 280, armor: 2250, mob: 122, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico SSSS.DYNAZENON (2025)', '4 Pilotos en Cabina', 'Dyna Rex Transform', 'Full Burst'],
        weapons: [
          { name: 'Dyna Saber', atk: 4300, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Dynazenon Full Burst', atk: 6600, range: '1-6', cost: '70 EN', will: '130', tags: ['R', 'P', 'B'] },
          { name: 'Rex Roar (Combinado)', atk: 7300, range: '1-5', cost: '85 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Secuela espiritual de SSSS.GRIDMAN con cuatro pilotos (Yomogi, Yume, Koyomi y Gauma) alternando entre Dynazenon y el feroz dragón Dyna Rex.',
        sources: ['ogs_perfect_file'], auditNote: 'Cuatro reservas simultáneas de Spirit Commands.'
      },
      {
        id: 'jet-jaguar-y', name: 'Jet Jaguar PP (Singular Point)', jp: 'ジェットジャガーPP', romaji: 'Jetto Jagaa PP', code: 'OTAKI-JJ',
        type: 'Robot Kaiju-Hunter (Fábrica Otaki)', faction: 'Otaki Factory / A.Advent', pilotId: 'yun-y',
        height: '3.5m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5600, en: 230, armor: 1580, mob: 166, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico Godzilla Singular Point (2025)', 'IA Pelops II', 'Lanza de Anguirus', 'Protocolo Ortogonal'],
        weapons: [
          { name: 'Lanza de Anguirus', atk: 4100, range: '1-2', cost: '15 EN', will: '-', tags: ['M', 'P', 'B'] },
          { name: 'Orthogonal Diagonalizer', atk: 6400, range: '1-4', cost: '70 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Por primera vez Godzilla irrumpe en la saga principal de SRW con Godzilla Singular Point, trayendo a Jet Jaguar PP como valiente defensor de tamaño S.',
        sources: ['ogs_perfect_file'], auditNote: 'Crossover histórico con el universo Godzilla.'
      },
      {
        id: 'getter-arc-y', name: 'Getter Arc', jp: 'ゲッターアーク', romaji: 'Gettaa Aaku', code: 'GA-01',
        type: 'Super Robot Rayos Getter (3 Pilotos)', faction: 'Instituto Saotome / A.Advent', pilotId: 'takuma-y',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 9200, en: 275, armor: 2180, mob: 118, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico Getter Robo Arc (2025)', 'Transformación (Arc/Kirik/Khan)', 'Thunder Bomber'],
        weapons: [
          { name: 'Battle Shot Cutter', atk: 4300, range: '1-4', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Thunder Bomber', atk: 6800, range: '1-4', cost: '75 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'La obra póstuma de Ken Ishikawa debuta por fin en la línea principal de SRW con Takuma Nagare (hijo de Ryoma) desatando el Thunder Bomber.',
        sources: ['ogs_perfect_file'], auditNote: 'Heredero directo de la sangre Getter.'
      },
      {
        id: 'vf31j-y', name: 'VF-31J Siegfried', jp: 'VF-31J ジークフリード', romaji: 'Jiikufuriido', code: 'VF-31J',
        type: 'Variable Fighter (Delta Flight)', faction: 'Xaos / Walküre', pilotId: 'hayate-y',
        height: '15.5m', weight: '8.5t', status: 'Verified',
        stats: { hp: 5200, en: 230, armor: 1420, mob: 174, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico Macross Delta (2025)', 'Sinergia Walküre (Canciones)', 'Immelmann Dance'],
        weapons: [
          { name: 'Gunpod / Micro Missiles', atk: 3700, range: '1-6', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Immelmann Dance Assault', atk: 6200, range: '1-5', cost: '60 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Estreno absoluto de Macross Delta: Passionate Walküre en consolas, combinando las acrobacias de Hayate Immelmann con los conciertos tácticos de Walküre.',
        sources: ['ogs_perfect_file'], auditNote: 'Evasión y velocidad aérea de nueva generación.'
      },
      {
        id: 'god-gundam-y', name: 'God Gundam', jp: 'ゴッドガンダム', romaji: 'Goddo Gandamu', code: 'GF13-017NJII',
        type: 'Mobile Fighter Artes Marciales', faction: 'Shuffle Alliance / A.Advent', pilotId: 'domon-y',
        height: '16.6m', weight: '20.6t', status: 'Verified',
        stats: { hp: 6600, en: 260, armor: 1780, mob: 164, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Hyper Mode (Meikyou Shisui)', 'Sekiha Tenkyouken'],
        weapons: [
          { name: 'Bakunetsu God Finger', atk: 5200, range: '1', cost: '35 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Sekiha Tenkyouken', atk: 7000, range: '1-5', cost: '80 EN', will: '140', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Domon Kasshu regresa en SRW Y como mentor de artes marciales para la nueva generación de pilotos.',
        sources: ['ogs_perfect_file'], auditNote: 'Clásico infaltable en el frente cuerpo a cuerpo.'
      },
      {
        id: 'red-five-y', name: 'AHSMB-005 Red Five', jp: 'レッドファイブ', romaji: 'Reddo Faibu', code: 'AHSMB-005',
        type: 'ASHMB (JURIA-System)', faction: 'Team Rabbits / A.Advent', pilotId: 'izuru-y',
        height: '15.2m', weight: 'Desconocido', status: 'Verified',
        stats: { hp: 5800, en: 260, armor: 1560, mob: 172, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Full Burst Mode', 'Team Rabbits Formation'],
        weapons: [
          { name: 'HEPC Cannon', atk: 3900, range: '1-5', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Full Burst Mode Assault', atk: 6800, range: '1-4', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Izuru Hitachi y Team Rabbits regresan desde SRW 30 para combatir junto a Suletta y Dynazenon.',
        sources: ['ogs_perfect_file'], auditNote: 'Excelente movilidad y ataque combinado.'
      },
      {
        id: 'billbine-y', name: 'Billbine', jp: 'ビルバイン', romaji: 'Birubain', code: 'AB-BILL',
        type: 'Aura Battler Transformable', faction: 'Byston Well / A.Advent', pilotId: 'shou-y',
        height: '8.8m', weight: '7.4t', status: 'Verified',
        stats: { hp: 5600, en: 235, armor: 1560, mob: 174, move: 8, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Aura Barrier', 'Bunshin', 'Hyper Aura Cut'],
        weapons: [
          { name: 'Aura Sword', atk: 3900, range: '1', cost: '10 EN', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Cut', atk: 6600, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Shou Zama aporta su poder de Aura de Byston Well al elenco de SRW Y.',
        sources: ['ogs_perfect_file'], auditNote: 'Intocable en primera línea.'
      },
      {
        id: 'lancelot-sin-y', name: 'Lancelot siN', jp: 'ランスロットsiN', romaji: 'Ransurotto Shin', code: 'Z-01/S',
        type: 'Knightmare Frame Novena Gen.', faction: 'Zero / A.Advent', pilotId: 'suzaku-y',
        height: '5.15m', weight: '9.3t', status: 'Verified',
        stats: { hp: 5800, en: 250, armor: 1600, mob: 178, move: 9, wSpace: 0, size: 'S' },
        terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' },
        specials: ['Geass: ¡VIVE!', 'White Fang Assault'],
        weapons: [
          { name: 'MVS Twin Blades', atk: 4300, range: '1', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'White Fang Assault', atk: 6600, range: '1-3', cost: '65 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Suzaku Kururugi y Lelouch vuelven a demostrar su maestría táctica en la nueva generación.',
        sources: ['ogs_perfect_file'], auditNote: 'Velocidad y reflejos de élite.'
      },
      {
        id: 'nu-y', name: 'Nu Gundam', jp: 'νガンダム', romaji: 'Nyuu Gandamu', code: 'RX-93',
        type: 'Mobile Suit Newtype', faction: 'Londo Bell / A.Advent', pilotId: 'amuro-y',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 6400, en: 260, armor: 1680, mob: 168, move: 8, wSpace: 0, size: 'M' },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnel Barrier', 'All-Range Attack'],
        weapons: [
          { name: 'Beam Rifle', atk: 3800, range: '1-6', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel (All-Range)', atk: 6400, range: '2-8', cost: '55 EN', will: '130', tags: ['R', 'P', 'B'] }
        ],
        lore: 'Amuro Ray vuelve a coincidir con Suletta Mercury y las nuevas generaciones de pilotos Gundam.',
        sources: ['ogs_perfect_file'], auditNote: 'Eterno pilar de la franquicia.'
      },
      {
        id: 'combattler-v-y', name: 'Combattler V', jp: 'コン・バトラーV', romaji: 'Konbatoraa Bui', code: 'CV-05',
        type: 'Super Robot Electromagnético (5 Pilotos)', faction: 'Nambara Connection', pilotId: 'hyouma-y',
        height: '57.0m', weight: '550.0t', status: 'Verified',
        stats: { hp: 9800, en: 275, armor: 2300, mob: 104, move: 6, wSpace: 0, size: 'L' },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['5 Pilotos en Cabina', 'Choudenji Spin'],
        weapons: [
          { name: 'Choudenji Yo-Yo', atk: 4300, range: '1-4', cost: '15 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Choudenji Spin', atk: 6800, range: '1-2', cost: '70 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Combattler V acompaña el regreso de Brave Raideen en el bloque clásico de SRW Y.',
        sources: ['ogs_perfect_file'], auditNote: 'Cinco reservas de Spirit Commands.'
      },
      {
        id: 'reideen-y', name: 'Brave Raideen', jp: '勇者ライディーン', romaji: 'Yuusha Raidiin', code: 'MU-01',
        type: 'Super Robot Místico de Mu', faction: 'Imperio Mu / A.Advent', pilotId: 'akira-y',
        height: '52.0m', weight: '380.0t', status: 'Verified',
        stats: { hp: 8800, en: 265, armor: 2150, mob: 118, move: 7, wSpace: 0, size: 'L' },
        terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Regreso Clásico en HD (2025)', 'God Bird Transform', 'God Voice'],
        weapons: [
          { name: 'God Gorgon', atk: 4300, range: '1-6', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'God Voice', atk: 6900, range: '1-5', cost: '80 EN', will: '135', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El legendario Raideen regresa triunfalmente en alta definición tras años de espera para desatar su God Voice contra los kaiju.',
        sources: ['ogs_perfect_file'], auditNote: 'Regreso muy celebrado por los veteranos de la saga.'
      }
    ],

    pilots: [
      { id: 'cross-y', name: 'Cross / Forte Tsukinowa', jp: 'クロス / フォルテ・ツキノワ', age: 18, rank: 'Protagonista (NINJA)', faction: 'A.Advent', mainUnitId: 'lunedrache-y', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 188, rng: 184, hit: 212, evd: 216, def: 156, man: 180, sp: 142, refNote: 'SRW Y (2025)' }, skills: ['Shinobi Arts', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Hit & Away'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Guardianes ninja protagonistas de SRW Y que protegen a Echika a los mandos del Lunedrache.' },
      { id: 'echika-y', name: 'Echika Y. Franburnett', jp: 'エチカ・Y・フランバーネット', age: 14, rank: 'Líder de la Ciudad A.Advent', faction: 'A.Advent', mainUnitId: 'aadvent-y', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'S', spc: 'S' }, stats: { mel: 146, rng: 194, hit: 214, evd: 164, def: 192, man: 202, sp: 156, refNote: 'SRW Y (2025)' }, skills: ['Commander (指揮官 Nv.4)', 'Assist Link Boost', 'Prevail (底力 Nv.8)', 'Hit & Away'], spirits: [{ name: 'Trust', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Cheer', sp: 25, lv: 12 }, { name: 'Bless', sp: 35, lv: 18 }, { name: 'Valor', sp: 35, lv: 25 }, { name: 'Love', sp: 60, lv: 36 }], bio: 'Joven gobernante de la ciudad móvil A.Advent que coordina a héroes y asistentes tácticos.' },
      { id: 'suletta-y', name: 'Suletta Mercury', jp: 'スレッタ・マーキュリー', age: 17, rank: 'Titular (Gundam Aerial)', faction: 'Casa Tierra / A.Advent', mainUnitId: 'aerial-y', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 178, rng: 190, hit: 214, evd: 216, def: 154, man: 180, sp: 142, refNote: 'SRW Y (2025)' }, skills: ['Permet Link (パーメット)', 'Prevail (底力)', 'Shield Defense (シールド防御)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Si corres ganas uno, si avanzas ganas dos: Suletta Mercury lleva la dulzura y poder de Aerial a SRW Y.' },
      { id: 'yomogi-y', name: 'Yomogi Asanaka (Dynazenon)', jp: '麻中蓬', age: 16, rank: 'Piloto Dynazenon (4 Pilotos)', faction: 'Gauma Squad', mainUnitId: 'dynazenon-y', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 186, rng: 174, hit: 200, evd: 194, def: 172, man: 172, sp: 142, refNote: 'SRW Y (2025)' }, skills: ['Instance Domination', 'Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Estudiante que junto a Yume, Koyomi y Gauma defiende la ciudad de los kaiju en el Dynazenon.' },
      { id: 'yun-y', name: 'Yun Arikawa & Jet Jaguar AI', jp: '有川ユン & ジェットジャガー', age: 18, rank: 'Ingeniero Fábrica Otaki', faction: 'Otaki Factory', mainUnitId: 'jet-jaguar-y', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 178, rng: 174, hit: 206, evd: 210, def: 158, man: 186, sp: 140, refNote: 'SRW Y (2025)' }, skills: ['Genius (天才)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Scan', sp: 5, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Joven genio de la Fábrica Otaki que guía a la IA evolutiva de Jet Jaguar frente a la catástrofe de Godzilla Ultima.' },
      { id: 'takuma-y', name: 'Takuma Nagare', jp: '流拓馬', age: 19, rank: 'Piloto Getter Arc', faction: 'Instituto Saotome', mainUnitId: 'getter-arc-y', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'S' }, stats: { mel: 194, rng: 154, hit: 188, evd: 172, def: 176, man: 166, sp: 138, refNote: 'SRW Y (2025)' }, skills: ['Getter Rays (ゲッター線)', 'Prevail (底力 Nv.9)', 'In-Fight (インファイト)', 'Counter (カウンター)'], spirits: [{ name: 'Strike', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Spirit', sp: 25, lv: 13 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Courage', sp: 55, lv: 35 }], bio: 'Hijo de Ryoma Nagare que hereda la voluntad indomable de los Rayos Getter junto a Sho Kamui y Baku.' },
      { id: 'hayate-y', name: 'Hayate Immelmann', jp: 'ハヤテ・インメルマン', age: 17, rank: 'Piloto Delta-05 (Xaos)', faction: 'Delta Flight / Walküre', mainUnitId: 'vf31j-y', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 168, rng: 184, hit: 208, evd: 220, def: 146, man: 176, sp: 138, refNote: 'SRW Y (2025)' }, skills: ['Prevail (底力)', 'Shoot Down (撃ち落とし)', 'Hit & Away', 'Counter (カウンター)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Vuela bailando al ritmo de las canciones de Freyja y Walküre en el VF-31J Siegfried.' },
      { id: 'domon-y', name: 'Domon Kasshu', jp: 'ドモン・カッシュ', age: 20, rank: 'King of Hearts', faction: 'Shuffle Alliance', mainUnitId: 'god-gundam-y', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 196, rng: 156, hit: 202, evd: 204, def: 168, man: 176, sp: 138, refNote: 'SRW Y (2025)' }, skills: ['Meikyou Shisui (明鏡止水)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)', 'In-Fight (インファイト)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Guts', sp: 20, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Valor', sp: 35, lv: 23 }, { name: 'Soul', sp: 55, lv: 34 }, { name: 'Love', sp: 60, lv: 38 }], bio: 'Lleva el fuego de G Gundam a la nueva generación.' },
      { id: 'izuru-y', name: 'Izuru Hitachi', jp: 'ヒタチ・イズル', age: 16, rank: 'Líder Team Rabbits', faction: 'Team Rabbits', mainUnitId: 'red-five-y', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 184, rng: 180, hit: 206, evd: 214, def: 150, man: 172, sp: 140, refNote: 'SRW Y (2025)' }, skills: ['Heroic Instinct (ヒーロースキル)', 'Prevail (底力 Nv.8)', 'Counter (カウンター)'], spirits: [{ name: 'Accel', sp: 10, lv: 1 }, { name: 'Focus', sp: 15, lv: 5 }, { name: 'Alert', sp: 10, lv: 10 }, { name: 'Strike', sp: 15, lv: 16 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Regresa liderando al Team Rabbits en el universo de SRW Y.' },
      { id: 'shou-y', name: 'Shou Zama', jp: 'ショウ・ザマ', age: 18, rank: 'Guerrero Santo', faction: 'Byston Well', mainUnitId: 'billbine-y', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'A' }, stats: { mel: 186, rng: 154, hit: 200, evd: 216, def: 150, man: 172, sp: 136, refNote: 'SRW Y (2025)' }, skills: ['Holy Warrior (聖戦士 Nv.9)', 'Sword Cut (切り払い)', 'Shield Defense (シールド防御)', 'Counter (カウンター)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Accel', sp: 10, lv: 10 }, { name: 'Spirit', sp: 25, lv: 17 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Veterano eterno de Byston Well.' },
      { id: 'suzaku-y', name: 'Suzaku Kururugi (Zero)', jp: '枢木スザク', age: 20, rank: 'Zero (Lancelot siN)', faction: 'A.Advent', mainUnitId: 'lancelot-sin-y', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'B', spc: 'S' }, stats: { mel: 192, rng: 178, hit: 214, evd: 220, def: 158, man: 180, sp: 138, refNote: 'SRW Y (2025)' }, skills: ['Geass: Live! (ギアスの呪縛)', 'Prevail (底力 Nv.9)', 'Counter (カウンター)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Guts', sp: 20, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Soul', sp: 55, lv: 37 }], bio: 'Defiende la paz en el Lancelot siN.' },
      { id: 'amuro-y', name: 'Amuro Ray', jp: 'アムロ・レイ', age: 29, rank: 'Capitán Londo Bell', faction: 'A.Advent', mainUnitId: 'nu-y', status: 'Verified', terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' }, stats: { mel: 172, rng: 194, hit: 220, evd: 220, def: 156, man: 188, sp: 144, refNote: 'SRW Y (2025)' }, skills: ['Newtype (ニュータイプ Nv.9)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 5 }, { name: 'Strike', sp: 15, lv: 11 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Awaken', sp: 55, lv: 34 }, { name: 'Soul', sp: 55, lv: 39 }], bio: 'El Diablo Blanco cierra los 34 años de historia activa de SRW WoD (1991–2025).' },
      { id: 'hyouma-y', name: 'Hyouma Aoi', jp: '葵豹馬', age: 17, rank: 'Líder Equipo Combattler V', faction: 'Nambara Connection', mainUnitId: 'combattler-v-y', status: 'Verified', terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 186, rng: 152, hit: 186, evd: 168, def: 174, man: 162, sp: 134, refNote: 'SRW Y (2025)' }, skills: ['Prevail (底力 Nv.8)', 'In-Fight (インファイト)', 'Support Attack (援護攻撃)'], spirits: [{ name: 'Guts', sp: 20, lv: 1 }, { name: 'Strike', sp: 15, lv: 6 }, { name: 'Spirit', sp: 25, lv: 14 }, { name: 'Valor', sp: 35, lv: 22 }, { name: 'Courage', sp: 55, lv: 35 }], bio: 'Pilar clásico de los Super Robots.' },
      { id: 'akira-y', name: 'Akira Hibiki', jp: 'ひびき洸', age: 15, rank: 'Elegido de Mu (Raideen)', faction: 'A.Advent', mainUnitId: 'reideen-y', status: 'Verified', terrain: { air: 'S', gnd: 'S', wtr: 'A', spc: 'A' }, stats: { mel: 184, rng: 172, hit: 196, evd: 186, def: 168, man: 174, sp: 138, refNote: 'SRW Y (2025)' }, skills: ['Telekinesis (念動力)', 'Prevail (底力 Nv.8)', 'Shield Defense (シールド防御)', 'Sword Cut (切り払い)'], spirits: [{ name: 'Focus', sp: 15, lv: 1 }, { name: 'Alert', sp: 10, lv: 6 }, { name: 'Strike', sp: 15, lv: 12 }, { name: 'Spirit', sp: 25, lv: 18 }, { name: 'Valor', sp: 35, lv: 24 }, { name: 'Courage', sp: 55, lv: 36 }], bio: 'Regresa con el místico Raideen y su letal God Voice en 2025.' }
    ],

    arcs: [
      {
        id: 'srwy-arc', label: 'Crónicas de A.Advent: Nueva Generación 2025',
        scenarios: [
          { id: 'sy-01', num: 'Inicio', name: 'La Ciudad Móvil A.Advent y Lunedrache', boss: 'Fuerzas Invasoras / Kaiju', bm: 'Aprende el nuevo sistema Assist Link junto a Cross/Forte y Echika.' },
          { id: 'sy-mid', num: 'Arco Medio', name: 'Duelo en Asticassia, Dynazenon y Godzilla Ultima', boss: 'Godzilla Ultima / Eugenicists', bm: 'Une a Suletta (Aerial), Yomogi (Dynazenon), Jet Jaguar y Getter Arc.' },
          { id: 'sy-fin', num: 'Final', name: 'A la Derecha la Perdición, a la Izquierda la Ruina', boss: 'Amenaza Final de A.Advent', bm: 'Abre un nuevo destino rompiendo el ciclo de guerra.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema Assist Link, Árbol STG Memory y DLCs de Nueva Generación (2025)',
      intro: 'SRW Y perfecciona la libertad táctica de SRW 30 incorporando el sistema Assist Link (personajes de apoyo que suben de rango y otorgan habilidades activas en combate) y el árbol STG Memory.',
      carryOver: [
        'Conserva dinero, rangos Assist Link, mejoras del árbol STG Memory y registros de derribos.',
        'Lanzamiento global simultáneo en PS5, Nintendo Switch y PC (Steam) con edición coleccionista física.'
      ],
      checklist: [
        { id: 'sy-ng1', label: 'Llevar a rango máximo tus Assist Crew favoritos en A.Advent.' },
        { id: 'sy-ng2', label: 'Desbloquear el Permet Score completo de Gundam Aerial Rebuild.' },
        { id: 'sy-ng3', label: 'Derrotar a Godzilla Ultima con Jet Jaguar PP y Getter Arc.' }
      ]
    },

    achievements: [
      { id: 'sy-ach1', title: 'Si Avanzas Ganas Dos', desc: 'Despliega a Suletta Mercury y activa Permet Score en Aerial.', pts: 30, tier: 'Oro' },
      { id: 'sy-ach2', title: '¡Combine! Dynazenon', desc: 'Ejecuta Dynazenon Full Burst con los 4 pilotos.', pts: 25, tier: 'Plata' },
      { id: 'sy-ach3', title: 'Punto Singular', desc: 'Activa el Orthogonal Diagonalizer de Jet Jaguar PP contra Godzilla.', pts: 35, tier: 'Oro' },
      { id: 'sy-ach4', title: 'Guardián de A.Advent', desc: 'Completa Super Robot Wars Y (2025).', pts: 50, tier: 'Platino' }
    ]
  };

  NS.SECRETS_DB.srwy = [
    { id: 'sy-sec-aerial', name: 'Gundam Aerial Rebuild (Permet Score 8)', category: 'Unidad', route: 'Arco Witch from Mercury', triggerStage: 'Misiones Asticassia / Plant Quetta', obtainStage: 'Arco Medio', prereqs: 'Mantener alto nivel de derribos con Suletta Mercury y Miorine en Assist Link.', conditions: 'Completar la cadena de misiones de The Witch from Mercury y superar los duelos en el espacio.', tacticalTips: 'Asigna a Miorine como Assist Link principal de Suletta.', missConsequence: 'Mejora de historia clave con bonos adicionales si cumples los objetivos secundarios.', unitId: 'aerial-y', status: 'Verified', source: 'SRW Y (2025)' },
    { id: 'sy-sec-kaiser', name: 'Kaiser Gridknight (Combinación Dynazenon)', category: 'Unidad', route: 'Arco SSSS.DYNAZENON', triggerStage: 'Misiones Kaiju', obtainStage: 'Arco Medio-Final', prereqs: 'Desplegar a Yomogi y Gauma en las misiones de los Kaiju Eugenicists.', conditions: 'Cumplir los eventos de encuentro con Knight y Goldburn para habilitar la forma combinada Kaiser Gridknight.', tacticalTips: 'Aprovecha los 4 Spirit pools de Dynazenon para cumplir objetivos por turnos.', missConsequence: 'Dynazenon opera sin el enlace combinado completo.', unitId: 'dynazenon-y', status: 'Verified', source: 'SRW Y (2025)' },
    { id: 'sy-sec-godzilla', name: 'Protocolo Ortogonal (Jet Jaguar PP)', category: 'Arma', route: 'Arco Singular Point', triggerStage: 'Misiones Red Dust / Kaiju', obtainStage: 'Clímax Godzilla', prereqs: 'Completar las misiones de investigación de la Fábrica Otaki.', conditions: 'Descifrar el código de la canción Alapu Upala con Yun y Pelops II antes del enfrentamiento con Godzilla Ultima.', tacticalTips: 'Mejora la movilidad de Jet Jaguar PP para sobrevivir a los ataques de área de Godzilla.', missConsequence: 'Pierdes la ventaja decisiva contra Godzilla Ultima.', unitId: 'jet-jaguar-y', status: 'Verified', source: 'SRW Y (2025)' }
  ];

  NS.LORE_DB.storyActs.srwy = [
    { act: 'ACTO I — LA CIUDAD MÓVIL A.ADVENT', title: 'Guardianes Ninja y el Sistema Assist Link', chapters: 'Inicio 2025', summary: 'Bajo el lema "A la derecha la perdición, a la izquierda la ruina: rompe el destino, Guardián de Acero", Cross y Forte Tsukinowa protegen la ciudad móvil A.Advent de Echika mientras convergen The Witch from Mercury, SSSS.DYNAZENON, Macross Delta y Getter Robo Arc.' },
    { act: 'ACTO II — PUNTO SINGULAR Y DESTINO', title: 'Godzilla Ultima y la Nueva Era de Super Robot Wars', chapters: 'Clímax 2025', summary: 'Cuando la niebla roja de Godzilla Singular Point amenaza con colapsar la realidad, los héroes de 2025 unen ciencia, canciones Walküre y espíritu Super Robot para abrir un nuevo futuro.' }
  ];
  NS.LORE_DB.keyCharacters.srwy = [
    { name: 'Cross & Forte Tsukinowa', role: 'Protagonista', faction: 'A.Advent', pilotId: 'cross-y', importance: 'Protagonistas ninja del Lunedrache.' },
    { name: 'Echika Y. Franburnett', role: 'Protagonista', faction: 'A.Advent', pilotId: 'echika-y', importance: 'Líder de la ciudad móvil A.Advent.' },
    { name: 'Suletta Mercury', role: 'Aliado Clave', faction: 'Witch from Mercury', pilotId: 'suletta-y', importance: 'Debut histórico de Gundam Aerial en SRW Y.' }
  ];
  NS.LORE_DB.factions.srwy = [
    { name: 'A.Advent', type: 'Coalición Aliada', summary: 'Ciudad fortaleza móvil que reúne a los héroes de la nueva generación 2025.' },
    { name: 'Kaiju Eugenicists / Godzilla Ultima', type: 'Antagonistas', summary: 'Amenazas kaiju y anomalías dimensionales de SRW Y.' }
  ];
  NS.LORE_DB.chronology.srwy = [
    { era: '28 Ago 2025', title: 'Lanzamiento Mundial (PS5 / Switch / Steam)', desc: 'Entrega más reciente de la saga principal Super Robot Wars.' }
  ];

  NS.GAMES_DB.srwy.units.forEach(function (u) {
    NS.UNIT_HISTORY['srwy:' + u.id] = { debut: 'Super Robot Wars Y (2025)', development: 'Estrenado en la nueva generación (PS5/Switch/PC) con el sistema Assist Link y STG Memory.', campaignRole: u.lore, sagaLegacy: 'Representa el presente y futuro inmediato de la franquicia Super Robot Wars.' };
  });
  NS.GAMES_DB.srwy.pilots.forEach(function (p) {
    NS.PILOT_HISTORY['srwy:' + p.id] = { debut: 'Super Robot Wars Y (2025)', background: 'Héroe de la coalición A.Advent en Super Robot Wars Y.', campaignRole: p.bio, sagaLegacy: 'Cierra el recorrido histórico de 34 años en SRW WoD (1991–2025).' };
  });

  NS.COMBAT_DB.combinedAttacks.srwy = [
    { name: 'Walküre Delta Resonance', participants: 'VF-31J Siegfried + Delta Flight', atk: 6500, range: '1-5', cost: '65 EN', req: 'Moral 130', effect: 'Asalto aéreo coordinado al ritmo de las canciones de Walküre.', status: 'Verified' }
  ];
  NS.EXPECTED_COVERAGE.srwy = { units: 14, pilots: 14, scenarios: 3, weapons: 30, parts: 20, secrets: 3, achievements: 4 };
})(window);
