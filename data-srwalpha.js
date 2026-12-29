/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS ALPHA / α (PS1, 2000)
 * El punto de inflexión técnico de toda la franquicia en PlayStation 1:
 * animaciones de batalla 2D completamente fluidas, Skill Points (Jukurendo),
 * debut absoluto de Macross, Giant Robo, Voltes V, Ryukooh, Huckebein Mk-II,
 * Grungust Type-2, SRX completamente animado y el temible Astranagant.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwalpha = {
    id: 'srwalpha',
    shortCode: 'SRW α',
    title: 'Super Robot Wars Alpha (α)',
    jpTitle: 'スーパーロボット大戦α',
    platform: 'PlayStation 1 (PS1)',
    year: 2000,
    developer: 'Banpresoft',
    publisher: 'Banpresto',
    accent: 'amber',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: true,
      combos: true,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'LA REVOLUCIÓN ANIMADA DE PLAYSTATION 1 · MACROSS, SRX, RYUKOOH, GIANT ROBO Y SKILL POINTS (2000)',
    heroDesc: 'El título más vendido de la era dorada clásica (>700,000 copias en Japón). Inauguró la saga Alpha con animaciones de combate 2D nunca vistas, introdujo los Skill Points (Jukurendo) que ajustan la dificultad y los secretos, estrenó a Macross, Giant Robo y Voltes V, y dio vida al Proyecto SRX, Ryukooh y al legendario Astranagant.',
    featuredUnitIds: ['srx-alpha', 'ryukooh-alpha', 'vf1s-alpha', 'astranagant-alpha'],
    featuredPilotIds: ['ryusei-alpha', 'kusuha-alpha', 'hikaru-alpha', 'ingram-alpha'],

    units: [
      {
        id: 'srx-alpha', name: 'SRX (Super Robot Type-X)', code: 'SRX-00', jp: 'SRX', romaji: 'Esu Aaru Ekkusu', aliases: ['Variable Formation'],
        type: 'Super Robot Combinado Original', faction: 'SRX Team / Londo Bell', pilotId: 'ryusei-alpha',
        height: '51.4m', weight: '360.8t', status: 'Verified',
        stats: { hp: 8200, en: 280, armor: 2150, mob: 104, move: 7, wSpace: 0, size: 'LL', cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Variable Formation (R-1+R-2+R-3)', '3 Pilotos', 'T-Link Field', 'HTB Cannon (COMB)'],
        weapons: [
          { name: 'Hi-Finger Launcher', atk: 2950, range: '1-5', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Z.O. Sword', atk: 3800, range: '1', cost: '25 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Tenjou Tenga Nendou Bakusai Ken', atk: 5400, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] },
          { name: 'Hyper Tronium Buster Cannon', atk: 6800, range: '2-8', cost: '100 EN', will: '140', tags: ['R', 'COMB', 'B'] }
        ],
        lore: 'Aunque debutó en Shin SRW (1996), fue en Super Robot Wars Alpha (2000) donde el SRX alcanzó su consagración absoluta con secuencias animadas de combinación Variable Formation y el glorioso HTB Cannon.',
        sources: ['ogs_perfect_file'], auditNote: 'Pilar del arco Balmar / Aerogater que luego cimentaría toda la saga Original Generation.'
      },
      {
        id: 'ryukooh-alpha', name: 'Ryukooh', code: 'CHOKIJIN', jp: '龍虎王', romaji: 'Ryuukoou', aliases: ['Dragon Tiger King'],
        type: 'Super Robot Místico (Debut SRW α)', faction: 'Chokijin / Protagonista Super', pilotId: 'kusuha-alpha',
        height: '51.2m', weight: '138.0t', status: 'Verified',
        stats: { hp: 7600, en: 250, armor: 2100, mob: 108, move: 7, wSpace: 0, size: 'L', cost: 9800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico SRW α (2000)', 'Transformación Koryuoh', '2 Pilotos (Kusuha + Bullet)', 'HP Regen (S)'],
        weapons: [
          { name: 'Gekirin Dan', atk: 3100, range: '1-5', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Bakurai Fu', atk: 3750, range: '1-5', cost: '35 EN', will: '110', tags: ['R'] },
          { name: 'Ryuo Haouken', atk: 5500, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Nacido en Super Robot Wars Alpha como la evolución mística del Grungust Type-2 al fusionarse con los Chokijin Ryuohki y Koohki. Su tema Ware ni Teki Nashi y su Ryuo Haouken se convirtieron en clásicos instantáneos.',
        sources: ['ogs_perfect_file'], auditNote: 'Protagonista definitivo de la ruta Super Robot en SRW Alpha (posteriormente clave en OG2 GBA).'
      },
      {
        id: 'huckebein-mk2-alpha', name: 'Huckebein Mk-II', code: 'RTX-010-01', jp: 'ヒュッケバインMk-II', romaji: 'Hyukkebain Maaku Tsuu', aliases: ['Huckebein 2'],
        type: 'Personal Trooper (Debut SRW α)', faction: 'Protagonista Real Robot', pilotId: 'bullet-alpha',
        height: '21.1m', weight: '55.4t', status: 'Verified',
        stats: { hp: 4600, en: 205, armor: 1320, mob: 142, move: 8, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW α (2000)', 'G-Territory (Barrera)', 'Chakram Shooter'],
        weapons: [
          { name: 'Chakram Shooter', atk: 2700, range: '1-4', cost: '15 EN', will: '-', tags: ['M', 'P'] },
          { name: 'G-Impact Cannon', atk: 4300, range: '2-7', cost: '50 EN', will: '120', tags: ['R', 'B'] }
        ],
        lore: 'Sucesor perfeccionado del Huckebein original, diseñado por Mao Industries con sistema T-Link y el cañón gravitatorio G-Impact Cannon. Su debut en SRW Alpha definió el estándar moderno de los Real Robots originales.',
        sources: ['ogs_perfect_file'], auditNote: 'Máquina base de la ruta Real Robot antes de evolucionar al Huckebein Mk-III.'
      },
      {
        id: 'grungust-type2-alpha', name: 'Grungust Type-2', code: 'SRG-02', jp: 'グルンガスト弐式', romaji: 'Gurungasuto Nishiki', aliases: ['Grungust Nishiki'],
        type: 'Super Robot Original (Debut SRW α)', faction: 'Protagonista Super Robot', pilotId: 'kusuha-alpha',
        height: '50.8m', weight: '275.0t', status: 'Verified',
        stats: { hp: 6000, en: 215, armor: 1780, mob: 98, move: 6, wSpace: 0, size: 'L', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico SRW α (2000)', 'G-Hawk', 'Keito Raikoken'],
        weapons: [
          { name: 'Max Blaster', atk: 3000, range: '1-5', cost: '30 EN', will: '105', tags: ['R'] },
          { name: 'Keito Raikoken', atk: 4450, range: '1', cost: '50 EN', will: '120', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El segundo modelo de la serie Grungust debuta en SRW Alpha como montura inicial de la ruta Super Robot, combinando estética heroica clásica con la precisión del sistema T-Link.',
        sources: ['ogs_perfect_file'], auditNote: 'Evoluciona argumentalmente hacia Ryukooh/Koryuoh a mitad de campaña.'
      },
      {
        id: 'astranagant-alpha', name: 'Astranagant', code: 'AGX-15', jp: 'アストラナガン', romaji: 'Asutoranagan', aliases: ['Black Angel'],
        type: 'Mecha Dimensional (Debut SRW α)', faction: 'Ingram Prisken / Balmar', pilotId: 'ingram-alpha',
        height: '24.6m', weight: '77.8t', status: 'Verified',
        stats: { hp: 65000, en: 255, armor: 2200, mob: 156, move: 9, wSpace: 0, size: 'M', cost: 18000 },
        terrain: { air: 'S', gnd: 'S', wtr: 'S', spc: 'S' },
        specials: ['Debut Histórico SRW α (2000)', 'Quantum Wave', 'Infinity Cylinder', 'Time Diver'],
        weapons: [
          { name: 'T-Link Feather', atk: 3400, range: '1-6', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Axion Buster', atk: 4600, range: '2-8', cost: '45 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Infinity Cylinder', atk: 6400, range: '1-7', cost: '80 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Una de las máquinas antagonistas más veneradas de la historia de SRW. Creado por Ingram Prisken utilizando tecnología Balmar y singularidades cuánticas, el Astranagant trasciende el tiempo y el espacio con su ataque definitivo Infinity Cylinder.',
        sources: ['ogs_perfect_file'], auditNote: 'Su tema Time Diver y su diseño oscuro lo convirtieron en mito absoluto de los fans.'
      },
      {
        id: 'vf1s-alpha', name: 'VF-1S Strike Valkyrie', code: 'VF-1S', jp: 'VF-1S ストライクバルキリー', romaji: 'Sutoraiku Barukirii', aliases: ['Valkyrie', 'Skull-1'],
        type: 'Variable Fighter (Debut Macross)', faction: 'UN Spacy / SDF-1 Macross', pilotId: 'hikaru-alpha',
        height: '12.6m', weight: '13.2t', status: 'Verified',
        stats: { hp: 3700, en: 180, armor: 1080, mob: 152, move: 9, wSpace: 0, size: 'S', cost: 4800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico de Macross (2000)', '3 Modos: Fighter/Gerwalk/Battroid', 'Micro Missiles'],
        weapons: [
          { name: 'GU-11 Gun Pod', atk: 2050, range: '1-4', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Double Beam Cannon', atk: 2850, range: '1-5', cost: '20 EN', will: '-', tags: ['R'] },
          { name: 'All-Out Micro Missile Attack', atk: 3850, range: '1-6', cost: '4 Bal', will: '115', tags: ['R', 'B'] }
        ],
        lore: 'La llegada oficial de Super Dimension Fortress Macross a Super Robot Wars fue un acontecimiento sísmico en el año 2000. El VF-1S de Hikaru Ichijyo vuela con velocidad S y bombardeo de micro-misiles icónico.',
        sources: ['ogs_perfect_file'], auditNote: 'Sus 3 transformaciones cambian movimiento y estadísticas al instante.'
      },
      {
        id: 'vf19-alpha', name: 'YF-19 Excalibur', code: 'YF-19', jp: 'YF-19 エクスカリバー', romaji: 'Ekusukaribaa', aliases: ['Macross Plus'],
        type: 'Variable Fighter Avanzado (Debut)', faction: 'Project Super Nova', pilotId: 'isamu-alpha',
        height: '15.4m', weight: '8.5t', status: 'Verified',
        stats: { hp: 4100, en: 195, armor: 1120, mob: 162, move: 10, wSpace: 0, size: 'S', cost: 5800 },
        terrain: { air: 'S', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Macross Plus (2000)', 'Pinpoint Barrier Punch', 'Máxima Movilidad del Juego'],
        weapons: [
          { name: 'GU-15 Gun Pod', atk: 2250, range: '1-5', cost: '14 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Pinpoint Barrier Punch', atk: 4150, range: '1', cost: '30 EN', will: '115', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El caza experimental de alas invertidas de Isamu Dyson ofrece la mayor velocidad y evasión aérea de todo SRW Alpha.',
        sources: ['ogs_perfect_file'], auditNote: 'Su Pinpoint Barrier Punch atraviesa barreras con facilidad.'
      },
      {
        id: 'giant-robo-alpha', name: 'Giant Robo', code: 'GR-1', jp: 'ジャイアントロボ', romaji: 'Jaianto Robo', aliases: ['GR1'],
        type: 'Super Robot Clásico (Debut SRW α)', faction: 'Expertos de la Justicia', pilotId: 'daisaku-alpha',
        height: '30.0m', weight: '500.0t', status: 'Verified',
        stats: { hp: 7400, en: 220, armor: 2280, mob: 82, move: 6, wSpace: 0, size: 'L', cost: 8000 },
        terrain: { air: 'A', gnd: 'S', wtr: 'A', spc: 'A' },
        specials: ['Debut Histórico de Giant Robo (2000)', 'Blindaje Colosal', 'Zenryoku Punch', 'Solo 1 Aparición en PS1'],
        weapons: [
          { name: 'Rocket Bazooka', atk: 2950, range: '1-5', cost: '8 Bal', will: '-', tags: ['R'] },
          { name: 'Back Draft / Mega Fire', atk: 4200, range: '1-5', cost: '45 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Zenryoku Punch', atk: 5450, range: '1', cost: '60 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Una de las inclusiones más queridas y exclusivas de la saga Alpha (apareció únicamente en Alpha 1). Giant Robo combina una resistencia física increíble con el dramático Zenryoku Punch comandado por el joven Daisaku Kusama.',
        sources: ['ogs_perfect_file'], auditNote: 'Joya irrepetible de SRW Alpha en PlayStation 1.'
      },
      {
        id: 'eva-01-alpha', name: 'Evangelion Unit-01', code: 'EVA-01', jp: 'エヴァンゲリオン初号機', romaji: 'Evangerion Shogouki', aliases: ['Eva 01'],
        type: 'Arma Biomecánica', faction: 'NERV / Londo Bell', pilotId: 'shinji-alpha',
        height: '40.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 5600, en: 230, armor: 1460, mob: 122, move: 7, wSpace: 0, size: 'L', cost: 6800 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['AT Field Animado', 'S2 Engine (En Final)', 'Ataque Combinado Unison'],
        weapons: [
          { name: 'Progressive Knife', atk: 2300, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Positron Rifle', atk: 3950, range: '2-8', cost: '55 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Unison Kick (con EVA-02)', atk: 4900, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'COMB'] }
        ],
        lore: 'En SRW Alpha, la historia de Evangelion se integra magistralmente con End of Evangelion y el resto del elenco crossover, incluyendo el icónico ataque combinado Unison Kick.',
        sources: ['ogs_perfect_file'], auditNote: 'A partir del último tramo obtiene el órgano S2 eliminando la dependencia del cable umbilical.'
      },
      {
        id: 'gunbuster-alpha', name: 'Gunbuster', code: 'RX-7', jp: 'ガンバスター', romaji: 'Ganbasutaa', aliases: ['Buster Machine'],
        type: 'Super Robot Espacial', faction: 'Fuerza Espacial / Londo Bell', pilotId: 'noriko-alpha',
        height: '240.0m', weight: '9800.0t', status: 'Verified',
        stats: { hp: 9800, en: 260, armor: 2450, mob: 98, move: 7, wSpace: 0, size: 'LL', cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Animaciones Épicas PS1', 'Buster Shield', '2 Pilotos', 'Super Inazuma Kick'],
        weapons: [
          { name: 'Buster Beam', atk: 3500, range: '1-6', cost: '30 EN', will: '105', tags: ['R'] },
          { name: 'Double Buster Collider', atk: 4900, range: '1', cost: '50 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Super Inazuma Kick', atk: 6200, range: '1', cost: '70 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Sus nuevas animaciones 2D en PS1 inmortalizaron el grito de Noriko y el destello eléctrico del Super Inazuma Kick contra las hordas Balmar y los Monstruos Espaciales.',
        sources: ['ogs_perfect_file'], auditNote: 'Rey indiscutible del daño Super Robot en Alpha 1.'
      },
      {
        id: 'mazinkaiser-alpha', name: 'Mazinkaiser', code: 'MZ-KAISER', jp: 'マジンカイザー', romaji: 'Majinkaizaa', aliases: ['Kaiser'],
        type: 'Super Robot Supremo', faction: 'Instituto Fotónico', pilotId: 'koji-alpha',
        height: '23.0m', weight: '32.0t', status: 'Verified',
        stats: { hp: 7600, en: 245, armor: 2300, mob: 102, move: 7, wSpace: 0, size: 'L', cost: 10500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Primera Vez Animado en 2D', 'Kaiser Nova', 'Final Dynamic Special (COMB)'],
        weapons: [
          { name: 'Kaiser Blade', atk: 3900, range: '1', cost: '15 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Fire Blaster', atk: 5400, range: '1-5', cost: '60 EN', will: '125', tags: ['R', 'B'] },
          { name: 'Kaiser Nova', atk: 6100, range: '1', cost: '75 EN', will: '135', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Mazinkaiser regresa desde F Final ahora completamente animado con su técnica definitiva Kaiser Nova.',
        sources: ['ogs_perfect_file'], auditNote: 'Desbloqueable cumpliendo los eventos clave de Mazinger en la campaña Alpha.'
      },
      {
        id: 'shin-getter-alpha', name: 'Shin Getter-1', code: 'SGR-01', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', aliases: ['Shin Getter'],
        type: 'Super Robot (3 Pilotos)', faction: 'Instituto Saotome', pilotId: 'ryoma-alpha',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 6600, en: 240, armor: 1800, mob: 112, move: 7, wSpace: 0, size: 'L', cost: 8800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['3 Pilotos', 'Open Get', 'Stoner Sunshine Animado'],
        weapons: [
          { name: 'Getter Beam', atk: 3900, range: '1-5', cost: '40 EN', will: '110', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 5800, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'La animación del Stoner Sunshine en SRW Alpha fue uno de los momentos más impactantes de toda la generación PlayStation 1.',
        sources: ['ogs_perfect_file'], auditNote: 'Pilar indispensable contra Euzeth Gozzo (Judecca).'
      },
      {
        id: 'wing-zero-ew-alpha', name: 'Wing Gundam Zero Custom (EW)', code: 'XXXG-00W0', jp: 'ウイングガンダムゼロカスタム', romaji: 'Uingu Zero Kasutamu', aliases: ['Wing Zero EW'],
        type: 'Real Robot (Sistema ZERO)', faction: 'Preventers / Londo Bell', pilotId: 'heero-alpha',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4800, en: 225, armor: 1360, mob: 148, move: 8, wSpace: 0, size: 'M', cost: 7500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Alas de Pluma Animadas (PS1)', 'Sistema ZERO', 'Rolling Buster Rifle MAP'],
        weapons: [
          { name: 'Twin Buster Rifle', atk: 4400, range: '2-7', cost: '50 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 3700, range: '1-4', cost: '70 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'Primera representación con sprites fluidos de las icónicas alas angelicales del Wing Zero Custom en un videojuego táctico.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los limpiadores de mapa más eficientes de SRW Alpha.'
      },
      {
        id: 'hi-nu-alpha', name: 'Hi-Nu Gundam (Hi-ν)', code: 'RX-93-ν2', jp: 'Hi-νガンダム', romaji: 'Hai Nyuu Gandamu', aliases: ['Hi-v Gundam'],
        type: 'Mobile Suit Secreto (Debut SRW α)', faction: 'Londo Bell', pilotId: 'amuro-alpha',
        height: '20.0m', weight: '27.9t', status: 'Verified',
        stats: { hp: 4900, en: 230, armor: 1480, mob: 152, move: 8, wSpace: 0, size: 'M', cost: 9200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Histórico de Beltorchika\'s Children', 'Unidad Secreta de Skill Points', 'Fin Funnel Barrier'],
        weapons: [
          { name: 'Fin Funnel', atk: 3950, range: '1-7', cost: '30 EN', will: '110', tags: ['R', 'P', 'B'] },
          { name: 'Hyper Mega Bazooka Launcher', atk: 4950, range: '2-9', cost: '65 EN', will: '125', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'Premio máximo para los estrategas con altos Skill Points: el legendario Hi-Nu Gundam de la novela Beltorchika\'s Children debutó en videojuegos tácticos precisamente en SRW Alpha.',
        sources: ['ogs_perfect_file'], auditNote: 'Requiere mantener alta puntuación de Skill Points (Jukurendo) en la ruta espacial.'
      },
      {
        id: 'combattler-v-alpha', name: 'Combattler V', code: 'CB-V', jp: 'コン・バトラーV', romaji: 'Kon Batoraa Bui', aliases: ['Choudenji Robo'],
        type: 'Super Robot Combinado (5 Pilotos)', faction: 'Nambara Connection', pilotId: 'hyouma-alpha',
        height: '57.0m', weight: '550.0t', status: 'Verified',
        stats: { hp: 6200, en: 230, armor: 1680, mob: 92, move: 6, wSpace: 0, size: 'LL', cost: 7000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['5 Pilotos', 'Grand Dasher', 'Choudenji Spin V-no-Ji Giri (COMB)'],
        weapons: [
          { name: 'Choudenji Spin', atk: 4550, range: '1', cost: '50 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Choudenji Spin V-no-Ji Giri', atk: 5800, range: '1', cost: '60 EN', will: '135', tags: ['M', 'P', 'COMB', 'B'] }
        ],
        lore: 'Por primera vez en la historia, Combattler V se reúne en pantalla con su hermano espiritual Voltes V para ejecutar ataques combinados electromagnéticos.',
        sources: ['ogs_perfect_file'], auditNote: 'Reserva colosal de Spirit Commands de 5 pilotos.'
      },
      {
        id: 'voltes-v-alpha', name: 'Voltes V', code: 'VV-01', jp: 'ボルテスV', romaji: 'Borutesu Faibu', aliases: ['Super Electromagnetic Machine'],
        type: 'Super Robot Combinado (Debut SRW α)', faction: 'Fuerza Voltes', pilotId: 'kenichi-alpha',
        height: '58.0m', weight: '600.0t', status: 'Verified',
        stats: { hp: 6300, en: 235, armor: 1700, mob: 94, move: 6, wSpace: 0, size: 'LL', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut Histórico en SRW (2000)', '5 Pilotos', 'Tenkuuken V-no-Ji Giri', 'Combo con Combattler V'],
        weapons: [
          { name: 'Tenkuuken V-no-Ji Giri', atk: 4650, range: '1', cost: '55 EN', will: '125', tags: ['M', 'P', 'B'] },
          { name: 'Choudenji Spin V-no-Ji Giri', atk: 5800, range: '1', cost: '60 EN', will: '135', tags: ['M', 'P', 'COMB', 'B'] }
        ],
        lore: 'Esperado durante años por los fans, Voltes V se estrenó en SRW Alpha con una recreación fiel de su espada Tenkuuken y el encuentro soñado con Combattler V.',
        sources: ['ogs_perfect_file'], auditNote: 'Un favorito eterno en Japón, Filipinas y Latinoamérica.'
      }
    ],

    pilots: [
      {"id":"ryusei-alpha","name":"Ryusei Date","jp":"リュウセイ・ダテ","age":18,"rank":"Sargento SRX Team","faction":"SRX Team","mainUnitId":"srx-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":146,"hit":148,"evd":146,"def":142,"man":144,"sp":122,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Telekinesis (念動力 Nv.8)","Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Luck","sp":30,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Awaken","sp":55,"lv":38}],"bio":"Piloto central del Proyecto SRX cuya pasión por los Super Robots da corazón a la historia original de SRW Alpha.","sources":["ogs_perfect_file"]},
      {"id":"kusuha-alpha","name":"Kusuha Mizuha","jp":"クスハ・ミズハ","age":17,"rank":"Protagonista Super (Choukijin)","faction":"Protagonista Super / Chokijin","mainUnitId":"ryukooh-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"A","spc":"A"},"stats":{"mel":148,"rng":142,"hit":146,"evd":142,"def":146,"man":140,"sp":128,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Telekinesis (念動力 Nv.9)","Prevail (底力)"],"spirits":[{"name":"Trust","sp":20,"lv":1},{"name":"Focus","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":13},{"name":"Valor","sp":35,"lv":24},{"name":"Faith","sp":45,"lv":31},{"name":"Love","sp":60,"lv":39}],"bio":"Protagonista canónica de la línea Super Robot de Alpha; su vínculo con Ryukooh y Bullet definió la mitología Chokijin de la saga.","sources":["ogs_perfect_file"]},
      {"id":"bullet-alpha","name":"Brooklyn \"Bullet\" Luckfield","jp":"ブルックリン・ラックフィールド","age":18,"rank":"Protagonista Real / Choukijin","faction":"Protagonista Real / Chokijin","mainUnitId":"huckebein-mk2-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":150,"rng":148,"hit":148,"evd":146,"def":144,"man":142,"sp":120,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Telekinesis (念動力 Nv.8)","Prevail (底力)","Sword Cut (切り払い)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Accel","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Spirit","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":26},{"name":"Soul","sp":55,"lv":38}],"bio":"Piloto disciplinado del Huckebein Mk-II y compañero inseparable de Kusuha en la lucha contra los Aerogater.","sources":["ogs_perfect_file"]},
      {"id":"ingram-alpha","name":"Ingram Prisken","jp":"イングラム・プリスケン","age":24,"rank":"Mayor SRX / Agente Balmar","faction":"SRX Team / Balmar","mainUnitId":"astranagant-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":158,"rng":162,"hit":164,"evd":160,"def":154,"man":158,"sp":140,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Telekinesis (念動力 Nv.9)","Genius (天才)","Prevail (底力)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":13},{"name":"Valor","sp":35,"lv":24},{"name":"Soul","sp":55,"lv":36}],"bio":"Mentor del SRX Team y figura trágica central de toda la trilogía Alpha; su sacrificio y su Astranagant son leyenda absoluta.","sources":["ogs_perfect_file"]},
      {"id":"hikaru-alpha","name":"Hikaru Ichijyo","jp":"一条輝","age":17,"rank":"Teniente Skull Squadron","faction":"UN Spacy / Skull Squadron","mainUnitId":"vf1s-alpha","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":142,"rng":154,"hit":154,"evd":158,"def":132,"man":150,"sp":118,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Accel","sp":10,"lv":5},{"name":"Alert","sp":10,"lv":11},{"name":"Valor","sp":35,"lv":23},{"name":"Soul","sp":55,"lv":36},{"name":"Love","sp":60,"lv":41}],"bio":"Protagonista de Macross que lidera el escuadrón Skull en la defensa de la Tierra y del SDF-1 Macross.","sources":["ogs_perfect_file"]},
      {"id":"isamu-alpha","name":"Isamu Dyson","jp":"イサム・ダイソン","age":24,"rank":"Piloto de Pruebas Super Nova","faction":"UN Spacy / Project Super Nova","mainUnitId":"vf19-alpha","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":158,"hit":156,"evd":164,"def":130,"man":156,"sp":116,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Genius (天才)","Prevail (底力)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":6},{"name":"Strike","sp":15,"lv":13},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":34},{"name":"Soul","sp":55,"lv":40}],"bio":"As temerario de Macross Plus cuya destreza al mando del YF-19 rivaliza con los mejores Newtypes.","sources":["ogs_perfect_file"]},
      {"id":"daisaku-alpha","name":"Daisaku Kusama","jp":"草間大作","age":12,"rank":"Agente Expertos de la Justicia","faction":"Expertos de la Justicia","mainUnitId":"giant-robo-alpha","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"A","spc":"B"},"stats":{"mel":154,"rng":138,"hit":142,"evd":124,"def":156,"man":138,"sp":122,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":14},{"name":"Spirit","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":26},{"name":"Courage","sp":60,"lv":38}],"bio":"El joven heredero del reloj de control de Giant Robo demuestra una madurez heroica inolvidable en SRW Alpha.","sources":["ogs_perfect_file"]},
      {"id":"shinji-alpha","name":"Shinji Ikari","jp":"碇シンジ","age":14,"rank":"Third Children (NERV)","faction":"NERV / Londo Bell","mainUnitId":"eva-01-alpha","status":"Verified","terrain":{"air":"B","gnd":"A","wtr":"B","spc":"B"},"stats":{"mel":144,"rng":140,"hit":144,"evd":142,"def":138,"man":136,"sp":120,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Sync Rate (シンクロ率)","Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Guts","sp":20,"lv":12},{"name":"Guard","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":26},{"name":"Awaken","sp":55,"lv":39}],"bio":"Regresa en SRW Alpha con una versión más esperanzadora y unida junto a Londo Bell frente a SEELE y los Ángeles.","sources":["ogs_perfect_file"]},
      {"id":"noriko-alpha","name":"Noriko Takaya","jp":"タカヤ・ノリコ","age":16,"rank":"Piloto Espacial (Gunbuster)","faction":"Fuerza Espacial","mainUnitId":"gunbuster-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"A","spc":"S"},"stats":{"mel":160,"rng":144,"hit":148,"evd":138,"def":156,"man":144,"sp":128,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)","Shield Defense (シールド防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Effort","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":14},{"name":"Spirit","sp":25,"lv":21},{"name":"Valor","sp":35,"lv":27},{"name":"Miracle","sp":80,"lv":44}],"bio":"Al mando del Gunbuster animado en PS1, Noriko encarna el clímax emocional del arco espacial.","sources":["ogs_perfect_file"]},
      {"id":"koji-alpha","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinkaiser","faction":"Instituto Fotónico","mainUnitId":"mazinkaiser-alpha","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":144,"hit":142,"evd":126,"def":158,"man":138,"sp":120,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":24},{"name":"Courage","sp":55,"lv":36}],"bio":"Koji vuelve a desatar a Mazinkaiser con animaciones memorables en la saga Alpha.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-alpha","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Shin Getter Robo","faction":"Instituto Saotome","mainUnitId":"shin-getter-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":158,"rng":138,"hit":144,"evd":130,"def":150,"man":142,"sp":122,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Spirit","sp":25,"lv":8},{"name":"Guts","sp":25,"lv":14},{"name":"Valor","sp":35,"lv":22},{"name":"Fury","sp":35,"lv":31},{"name":"Awaken","sp":55,"lv":40}],"bio":"Líder implacable del equipo Shin Getter en la guerra contra el Imperio Dinosaurio y Balmar.","sources":["ogs_perfect_file"]},
      {"id":"heero-alpha","name":"Heero Yuy","jp":"ヒイロ・ユイ","age":16,"rank":"Agente Preventers","faction":"Preventers","mainUnitId":"wing-zero-ew-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":158,"hit":156,"evd":152,"def":140,"man":150,"sp":120,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["ZERO System (ゼロシステム)","Prevail (底力)","Shield Defense (シールド防御)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":12},{"name":"Valor","sp":35,"lv":24},{"name":"Awaken","sp":55,"lv":34},{"name":"Soul","sp":55,"lv":41}],"bio":"Piloto principal de Gundam Wing Endless Waltz dentro de la alianza Londo Bell.","sources":["ogs_perfect_file"]},
      {"id":"amuro-alpha","name":"Amuro Ray","jp":"アムロ・レイ","age":29,"rank":"Capitán Londo Bell","faction":"Londo Bell","mainUnitId":"hi-nu-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":150,"rng":162,"hit":164,"evd":162,"def":144,"man":156,"sp":128,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Newtype (ニュータイプ Nv.9)","Shield Defense (シールド防御)","Sword Cut (切り払い)","Shoot Down (撃ち落とし)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Strike","sp":15,"lv":11},{"name":"Valor","sp":35,"lv":23},{"name":"Awaken","sp":55,"lv":33},{"name":"Soul","sp":55,"lv":40}],"bio":"Piloto del Nu Gundam y del secreto Hi-Nu Gundam en SRW Alpha.","sources":["ogs_perfect_file"]},
      {"id":"hyouma-alpha","name":"Hyouma Aoi","jp":"葵豹馬","age":16,"rank":"Líder Equipo Combattler","faction":"Nambara Connection","mainUnitId":"combattler-v-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":150,"rng":134,"hit":140,"evd":124,"def":144,"man":136,"sp":116,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Spirit","sp":25,"lv":15},{"name":"Valor","sp":35,"lv":22},{"name":"Courage","sp":55,"lv":36}],"bio":"Líder de Combattler V que forma una dupla imbatible junto a Kenichi Gou de Voltes V.","sources":["ogs_perfect_file"]},
      {"id":"kenichi-alpha","name":"Kenichi Gou","jp":"剛健一","age":16,"rank":"Líder Equipo Voltes V","faction":"Fuerza Voltes","mainUnitId":"voltes-v-alpha","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":134,"hit":142,"evd":126,"def":144,"man":138,"sp":116,"refNote":"SRW Alpha (PS1, 2000)"},"skills":["Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":14},{"name":"Spirit","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":25},{"name":"Love","sp":60,"lv":37}],"bio":"Capitán de Voltes V en su esperado estreno dentro de Super Robot Wars.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'alpha-act1', label: 'Acto I: Despertar de Macross, Giant Robo y Proyecto SRX (Eps. 01–35)',
        scenarios: [
          { id: 'alpha-01', num: 'Ep. 01', name: 'Lanzamiento: Macross y el Ataque Aerogater', boss: 'Fuerzas Zentradi / Aerogater', bm: 'Skill Point: Derriba al comandante enemigo antes de que se retire.' },
          { id: 'alpha-14', num: 'Ep. 14', name: 'El Despertar de los Expertos de la Justicia', boss: 'Grupo BF (Big Fire)', bm: 'Skill Point: Protege a Giant Robo y derrota al jefe en 6 turnos.' },
          { id: 'alpha-26', num: 'Ep. 26', name: 'Choudenji Unidos: Combattler V & Voltes V', boss: 'Imperio Boazan / Campbell', bm: 'Skill Point: Ejecuta el asalto combinado de los dos gigantes electromagnéticos.' },
          { id: 'alpha-35', num: 'Ep. 35', name: 'El Despertar de Ryukooh / Variable Formation', boss: 'Levi Tolar (Judecca Preludio)', bm: 'Skill Point: Derrota al comandante Aerogater para abrir la ruta difícil.' }
        ]
      },
      {
        id: 'alpha-act2', label: 'Acto II: Astranagant, End of Evangelion y Euzeth Gozzo (Eps. 36–67)',
        scenarios: [
          { id: 'alpha-45', num: 'Ep. 45', name: 'Estrellas de Amor: Do You Remember Love?', boss: 'Flota Bodolza (Macross)', bm: 'Skill Point: Defiende el canto de Lynn Minmay y derrota a Bodolza.' },
          { id: 'alpha-55', num: 'Ep. 55', name: 'Traición y Tiempo: Ingram y el Astranagant', boss: 'Ingram Prisken (Astranagant)', bm: 'Skill Point: Sobrevive al Infinity Cylinder y reduce a Ingram bajo 30% HP.' },
          { id: 'alpha-61', num: 'Ep. 61', name: 'Tercer Impacto Detenido en Tokio-3', boss: 'EVA Serie de Producción en Masa', bm: 'Skill Point: Derrota a toda la serie Mass Production antes del límite de turnos.' },
          { id: 'alpha-67', num: 'Ep. 67 (Gran Final)', name: 'El Arquitecto de la Guerra: Euzeth Gozzo', boss: 'Euzeth Gozzo (Judecca)', bm: 'Derrota al Judecca con SRX, Ryukooh, Gunbuster, Mazinkaiser y Hi-Nu Gundam.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Sistema de Skill Points (Jukurendo) y Edición Dreamcast 3D',
      intro: 'Super Robot Wars Alpha inauguró el sistema moderno de Skill Points (puntos de habilidad por objetivos opcionales) que decide si juegas la ruta Normal o Hard y desbloquea tesoros como el Hi-Nu Gundam.',
      checklist: [
        { id: 'alpha-ng1', label: 'Completar la campaña en Ruta Hard (altos Skill Points) para conseguir el Hi-Nu Gundam' },
        { id: 'alpha-ng2', label: 'Jugar tanto la Ruta Super Robot (Ryukooh) como la Ruta Real Robot (Huckebein Mk-III)' },
        { id: 'alpha-ng3', label: 'Desbloquear a Mazinkaiser y ejecutar el ataque combinado de Combattler V + Voltes V' },
        { id: 'alpha-ng4', label: 'Experimentar el clímax de Macross: Do You Remember Love? con voz y música' }
      ],
      notes: 'En 2001 recibió una ambiciosa versión para Sega Dreamcast (SRW Alpha for Dreamcast) con batallas poligonales en 3D completo.'
    },

    achievements: [
      { id: 'alpha-a1', name: 'Variable Formation', desc: 'Combina a R-1, R-2 Powered y R-3 Powered en el SRX y dispara el HTB Cannon.', pts: 30 },
      { id: 'alpha-a2', name: 'Heredero de Beltorchika', desc: 'Obtén el secreto Hi-Nu Gundam manteniendo altos Skill Points.', pts: 50 },
      { id: 'alpha-a3', name: 'Rey Dragón-Tigre', desc: 'Despierta a Ryukooh y derrota a un jefe Aerogater con Ryuo Haouken.', pts: 30 },
      { id: 'alpha-a4', name: 'Cazador de Judecca', desc: 'Derrota a Euzeth Gozzo y completa Super Robot Wars Alpha.', pts: 50 }
    ]
  };

  NS.SECRETS_DB.srwalpha = [
  {
    "id": "alpha-sec-hinu",
    "name": "Hi-Nu Gundam (RX-93-ν2)",
    "category": "Unidad",
    "route": "Ruta Espacial UC",
    "triggerStage": "Ruta Hard (Skill Points >= 35)",
    "obtainStage": "Ep. 54",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Hard (Skill Points >= 35).",
    "conditions": "Acumula al menos 35 Skill Points antes de la recta final de Neo Zeon y elige la ruta espacial de Amuro Ray.",
    "tacticalTips": "Recompensa: Amuro recibe el legendario Hi-Nu Gundam en lugar del Nu Gundam estándar.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "hi-nu-alpha",
    "status": "Verified",
    "source": "SRW α (2000)"
  },
  {
    "id": "alpha-sec-mazinkaiser",
    "name": "Mazinkaiser (Ruta Alpha)",
    "category": "Unidad",
    "route": "Ruta Super Robot",
    "triggerStage": "Eps. 44–48 (Instituto Fotónico)",
    "obtainStage": "Ep. 49",
    "prereqs": "Desplegar a los protagonistas clave en Eps. 44–48 (Instituto Fotónico).",
    "conditions": "Lleva a Koji Kabuto con suficientes derribos y elige defender el Instituto Fotónico frente a la ofensiva de Mycenae.",
    "tacticalTips": "Recompensa: Mazinkaiser se une permanentemente con Kaiser Nova.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "mazinkaiser-alpha",
    "status": "Verified",
    "source": "SRW α (2000)"
  },
  {
    "id": "alpha-sec-fahyaku",
    "name": "Full Armor Hyaku Shiki Kai",
    "category": "Unidad",
    "route": "Campaña Principal",
    "triggerStage": "Eps. 38–46 (Ruta UC)",
    "obtainStage": "Ep. 48",
    "prereqs": "Desplegar a los protagonistas clave en Eps. 38–46 (Ruta UC).",
    "conditions": "Mantén una alta cuenta de derribos con Quattro Bajeena y protege el prototipo en la colonia lunar.",
    "tacticalTips": "Recompensa: Añade el potente Full Armor Hyaku Shiki Kai al hangar de Londo Bell.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Secondary Source",
    "source": "SRW α (2000)"
  },
  {
    "id": "alpha-sec-sazabi",
    "name": "Sazabi / Nightingale (Rutas Altas)",
    "category": "Unidad",
    "route": "Campaña Principal",
    "triggerStage": "Ruta Espacial Final",
    "obtainStage": "Ep. 56",
    "prereqs": "Desplegar a los protagonistas clave en Ruta Espacial Final.",
    "conditions": "Cumple las banderas de diálogo de Quattro/Char en el espacio con altos Skill Points.",
    "tacticalTips": "Recompensa: Desbloquea el Sazabi para la ofensiva contra el Imperio Balmar.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": null,
    "status": "Secondary Source",
    "source": "SRW α (2000)"
  }
];

  NS.LORE_DB.storyActs.srwalpha = [
    { act: 'ACTO I — LA NUEVA CONTINUIDAD ALPHA', title: 'Macross, Aerogater y el Nacimiento de los Chokijin', summary: 'Reiniciando la cronología desde cero en el año 2000, la caída de la nave alienígena SDF-1 Macross y el Meteorito-3 desencadenan la creación del Proyecto SRX, el despertar de los Chokijin (Ryukooh) y una alianza sin precedentes con Giant Robo, Voltes V y los pilotos Gundam.' },
    { act: 'ACTO II — SINGULARIDAD Y TRAICIÓN', title: 'Ingram Prisken, el Astranagant y End of Evangelion', summary: 'Mientras la flota Zentradi y SEELE empujan al planeta al borde del Tercer Impacto, Ingram Prisken revela su verdadero papel a bordo del Astranagant, empujando a Ryusei y al SRX Team más allá de sus límites.' },
    { act: 'ACTO III — GUERRA CONTRA BALMAR', title: 'Euzeth Gozzo y el Precio de la Victoria', summary: 'La alianza derrota al colosal Judecca de Euzeth Gozzo, pero la amenaza de la onda de choque estelar (Aegis Plan) dejará el escenario preparado para la secuela directa: Super Robot Wars Alpha Gaiden.' }
  ];

  var alphaHist = {
    'srwalpha:srx-alpha': {
      debut: 'Shin SRW (1996) / Consagración en SRW Alpha (PS1, 2000)',
      development: 'Resultado supremo del Proyecto SRX: fusión de R-1, R-2 Powered y R-3 Powered impulsada por el Motor Tronium.',
      campaignRole: 'Eje dramático de la guerra contra los Aerogater y rival directo del Astranagant.',
      sagaLegacy: 'Su historia en Alpha fue adaptada directamente como columna vertebral de SRW Original Generation 1 (GBA).'
    },
    'srwalpha:ryukooh-alpha': {
      debut: 'Super Robot Wars Alpha (PS1, 2000)',
      development: 'Super Máquina Divina (Chokijin) surgida de la resonancia de Kusuha Mizuha y Bullet con el Grungust Type-2.',
      campaignRole: 'El Super Robot original estrella de la ruta Super en Alpha 1.',
      sagaLegacy: 'Icono inmortal de Banpresto Originals, posteriormente jugable en OG2 GBA y Alpha 2/3.'
    },
    'srwalpha:astranagant-alpha': {
      debut: 'Super Robot Wars Alpha (PS1, 2000)',
      development: 'Prototipo experimental de Ingram Prisken que combina tecnología Balmar, sistema T-Link y manipulación cuántica del tiempo.',
      campaignRole: 'El antagonista más carismático y temible de la recta final de Alpha.',
      sagaLegacy: 'Considerado uno de los mejores diseños originales en la historia de los videojuegos mecha.'
    },
    'srwalpha:vf1s-alpha': {
      debut: 'Super Robot Wars Alpha (PS1, 2000)',
      development: 'Caza variable insignia del Escuadrón Skull equipado con paquete Strike FAST Pack.',
      campaignRole: 'Vanguardia de evasión extrema y protagonista del arco de SDF-1 Macross.',
      sagaLegacy: 'El estreno de Macross en Alpha cumplió uno de los mayores sueños de los fans del anime mecha.'
    }
  };
  Object.keys(alphaHist).forEach(function (k) { NS.UNIT_HISTORY[k] = alphaHist[k]; });

  NS.LORE_DB.keyCharacters.srwalpha = [
  {
    "name": "Ryusei Date",
    "role": "Protagonista",
    "faction": "SRX Team",
    "pilotId": "ryusei-alpha",
    "importance": "Piloto central del Proyecto SRX cuya pasión por los Super Robots da corazón a la historia original de SRW Alpha."
  },
  {
    "name": "Kusuha Mizuha",
    "role": "Protagonista",
    "faction": "Protagonista Super / Chokijin",
    "pilotId": "kusuha-alpha",
    "importance": "Protagonista canónica de la línea Super Robot de Alpha; su vínculo con Ryukooh y Bullet definió la mitología Chokijin de la saga."
  },
  {
    "name": "Brooklyn \"Bullet\" Luckfield",
    "role": "Aliado Clave",
    "faction": "Protagonista Real / Chokijin",
    "pilotId": "bullet-alpha",
    "importance": "Piloto disciplinado del Huckebein Mk-II y compañero inseparable de Kusuha en la lucha contra los Aerogater."
  },
  {
    "name": "Ingram Prisken",
    "role": "Aliado Clave",
    "faction": "SRX Team / Balmar",
    "pilotId": "ingram-alpha",
    "importance": "Mentor del SRX Team y figura trágica central de toda la trilogía Alpha; su sacrificio y su Astranagant son leyenda absoluta."
  }
];
  NS.LORE_DB.factions.srwalpha = [
  {
    "name": "Londo Bell / SRX Team / UN Spacy",
    "type": "Coalición Aliada",
    "summary": "Nueva línea temporal Alpha reuniendo Macross, Giant Robo, EVA, Gunbuster y el SRX Team."
  },
  {
    "name": "Imperio Aerogater (Balmar)",
    "type": "Antagonistas",
    "summary": "Imperio galáctico detrás de la manipulación de Ingram Prisken y la guerra L5."
  }
];
  NS.LORE_DB.chronology.srwalpha = [
  {
    "era": "25 May 2000",
    "title": "Lanzamiento de SRW Alpha (PlayStation)",
    "desc": "Revolución técnica con animaciones fluidas, Skill Points y venta récord de la saga."
  },
  {
    "era": "30 Ago 2001",
    "title": "SRW Alpha for Dreamcast",
    "desc": "Versión con batallas poligonales 3D."
  }
];
})(window);
