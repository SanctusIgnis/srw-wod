/* =============================================================================
 * SRW WoD — BASE DE DATOS CANÓNICA: SUPER ROBOT WARS F & F FINAL (SATURN, 1997-98)
 * La monumental bilogía de Sega Saturn (y port PS1) que reinventó la Guerra DC
 * de 4th SRW. Debut histórico de Neon Genesis Evangelion, Gunbuster, Space
 * Runaway Ideon, G Gundam, Gundam Wing (Endless Waltz) y el nacimiento
 * absoluto de MAZINKAISER creado expresamente por Go Nagai para F Final (1998).
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  NS.GAMES_DB = NS.GAMES_DB || {};
  NS.SECRETS_DB = NS.SECRETS_DB || {};
  NS.UNIT_HISTORY = NS.UNIT_HISTORY || {};
  NS.PILOT_HISTORY = NS.PILOT_HISTORY || {};
  NS.LORE_DB = NS.LORE_DB || { storyActs: {}, keyCharacters: {}, factions: {}, chronology: {}, glossary: [], evolution: [] };

  NS.GAMES_DB.srwf = {
    id: 'srwf',
    shortCode: 'SRW F',
    title: 'Super Robot Wars F / F Final',
    jpTitle: 'スーパーロボット大戦F / F完結編',
    platform: 'Sega Saturn (2 Discos)',
    year: 1997,
    developer: 'Winkysoft',
    publisher: 'Banpresto',
    accent: 'sky',
    maxUpgradeBars: 10,
    hasSpecialMode: false,
    features: {
      wGauge: false,
      parts: true,
      pp: false,
      bm: false,
      combos: false,
      ngPlus: true,
      humanPilots: true
    },
    heroTagline: 'BILOGÍA LEGENDARIA DE SEGA SATURN · DEBUT DE EVANGELION, GUNBUSTER, IDEON Y MAZINKAISER (1997–1998)',
    heroDesc: 'La cumbre definitiva de Winkysoft en Sega Saturn (más de 75 escenarios entre F y F Final). Reimagina la Guerra DC con actuaciones de voz completas, la llegada histórica de Neon Genesis Evangelion, Gunbuster, Space Runaway Ideon, G Gundam y Gundam Wing, y el estreno mundial de Mazinkaiser —creado originalmente para Super Robot Wars F Final.',
    featuredUnitIds: ['eva-01-srwf', 'gunbuster-srwf', 'mazinkaiser-srwf', 'ideon-srwf'],
    featuredPilotIds: ['shinji-srwf', 'noriko-srwf', 'koji-srwf', 'cosmo-srwf'],

    units: [
      {
        id: 'eva-01-srwf', name: 'Evangelion Unit-01', code: 'EVA-01', jp: 'エヴァンゲリオン初号機', romaji: 'Evangerion Shogouki', aliases: ['Unit 01', 'Eva 01'],
        type: 'Arma Biomecánica (Debut SRW F)', faction: 'NERV / Londo Bell', pilotId: 'shinji-srwf',
        height: '40.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 5200, en: 220, armor: 1380, mob: 118, move: 7, wSpace: 0, size: 'L', cost: 6500 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['Debut Histórico en SRW (1997)', 'AT Field (Bloquea <4000 daño)', 'Modo Berserk', 'Cable Umbilical'],
        weapons: [
          { name: 'Progressive Knife', atk: 2150, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Pallet Rifle', atk: 1900, range: '1-5', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Positron Rifle', atk: 3800, range: '2-8', cost: '60 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Berserk (Bousou)', atk: 4950, range: '1', cost: '0', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Estreno absoluto de Neon Genesis Evangelion en la franquicia Super Robot Wars. Su AT Field revolucionó la defensa táctica al neutralizar ataques inferiores a 4000 de daño, convirtiendo al EVA-01 en un muro casi invulnerable contra los Ángeles y el Imperio Guest.',
        sources: ['ogs_perfect_file'], auditNote: 'Requiere gestionar su batería interna (5 turnos sin cable umbilical) o equipar partes de energía.'
      },
      {
        id: 'eva-02-srwf', name: 'Evangelion Unit-02', code: 'EVA-02', jp: 'エヴァンゲリオン弐号機', romaji: 'Evangerion Nigouki', aliases: ['Unit 02', 'Eva 02'],
        type: 'Arma Biomecánica (Producción)', faction: 'NERV / Londo Bell', pilotId: 'asuka-srwf',
        height: '40.0m', weight: '700.0t', status: 'Verified',
        stats: { hp: 4900, en: 200, armor: 1300, mob: 124, move: 7, wSpace: 0, size: 'L', cost: 6000 },
        terrain: { air: 'B', gnd: 'A', wtr: 'A', spc: 'C' },
        specials: ['AT Field', 'Alta Tasa de Sincronización', 'Smash Hawk'],
        weapons: [
          { name: 'Progressive Knife (Tipo II)', atk: 2250, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Smash Hawk', atk: 3150, range: '1', cost: '20 EN', will: '105', tags: ['M', 'P'] },
          { name: 'S-Type Sonic Glaive', atk: 3650, range: '1-2', cost: '35 EN', will: '115', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La unidad carmesí de Asuka Langley Soryu destaca en SRW F y F Final por su agresividad cuerpo a cuerpo y su excelente desempeño con el AT Field activo frente a jefes pesados.',
        sources: ['ogs_perfect_file'], auditNote: 'A mayor tasa de sincronización de Asuka, mayor potencia y alcance de su AT Field.'
      },
      {
        id: 'eva-00-srwf', name: 'Evangelion Unit-00 (Kai)', code: 'EVA-00', jp: 'エヴァンゲリオン零号機', romaji: 'Evangerion Zerogouki', aliases: ['Unit 00', 'Eva 00'],
        type: 'Arma Biomecánica (Prototipo)', faction: 'NERV / Londo Bell', pilotId: 'rei-srwf',
        height: '40.0m', weight: '680.0t', status: 'Verified',
        stats: { hp: 4700, en: 210, armor: 1340, mob: 112, move: 6, wSpace: 0, size: 'L', cost: 5500 },
        terrain: { air: 'B', gnd: 'A', wtr: 'B', spc: 'C' },
        specials: ['AT Field', 'Escudo ESV', 'Soporte de Precisión'],
        weapons: [
          { name: 'Pallet Rifle', atk: 1900, range: '1-5', cost: '12 Bal', will: '-', tags: ['R', 'P'] },
          { name: 'Positron Sniper Rifle', atk: 3500, range: '3-9', cost: '50 EN', will: '110', tags: ['R', 'B'] }
        ],
        lore: 'El prototipo azulado de Rei Ayanami ofrece fuego de francotirador de largo alcance y cobertura defensiva de primer nivel en las misiones de Tokio-3.',
        sources: ['ogs_perfect_file'], auditNote: 'Su baja curva de coste de reparación y gran AT Field la hacen ideal para atraer jefes.'
      },
      {
        id: 'gunbuster-srwf', name: 'Gunbuster', code: 'RX-7 / BUSTER', jp: 'ガンバスター', romaji: 'Ganbasutaa', aliases: ['Buster Machine 1 & 2'],
        type: 'Super Robot Espacial (Debut SRW F Final)', faction: 'Fuerza Espacial / Londo Bell', pilotId: 'noriko-srwf',
        height: '240.0m', weight: '9800.0t', status: 'Verified',
        stats: { hp: 9600, en: 255, armor: 2400, mob: 96, move: 7, wSpace: 0, size: 'LL', cost: 12000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico SRW F Final (1998)', '240m de Altura', 'Buster Shield', '2 Pilotos (Noriko + Kazumi)'],
        weapons: [
          { name: 'Buster Beam', atk: 3400, range: '1-6', cost: '30 EN', will: '105', tags: ['R'] },
          { name: 'Buster Homing Laser', atk: 3100, range: '1-7', cost: '45 EN', will: '115', tags: ['MAP'] },
          { name: 'Double Buster Collider', atk: 4700, range: '1', cost: '50 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Super Inazuma Kick', atk: 5900, range: '1', cost: '70 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Uno de los debuts más aclamados de la historia de SRW. Con 240 metros de altura, reactor de degeneración y dos pilotos en cabina, Gunbuster destruye flotas enteras de los Guests y Poseidal en F Final.',
        sources: ['ogs_perfect_file'], auditNote: 'Imprescindible en el tramo final de F Final por su armadura abrumadora y Super Inazuma Kick.'
      },
      {
        id: 'ideon-srwf', name: 'Space Runaway Ideon', code: 'IDE-01', jp: '伝説巨神イデオン', romaji: 'Densetsu Kyojin Ideon', aliases: ['Ideon', 'Sixth Civilization'],
        type: 'Dios Mecánico (Debut SRW F Final)', faction: 'Solo Ship / Londo Bell', pilotId: 'cosmo-srwf',
        height: '105.0m', weight: '5650.0t', status: 'Verified',
        stats: { hp: 14000, en: 255, armor: 2600, mob: 72, move: 6, wSpace: 0, size: 'LL', cost: 20000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'A', spc: 'S' },
        specials: ['Debut Histórico SRW F Final (1998)', 'Ideon Gauge (5 Niveles)', '¡Cuidado: Game Over si muere al Máx!', 'Ideon Gun MAP'],
        weapons: [
          { name: 'All-Direction Missile', atk: 2900, range: '1-6', cost: '16 Bal', will: '-', tags: ['R'] },
          { name: 'Ideon Sword', atk: 7200, range: '1-9', cost: '80 EN', will: '130', tags: ['M', 'MAP', 'B'] },
          { name: 'Ideon Gun', atk: 9999, range: '1-12', cost: '120 EN', will: '140', tags: ['R', 'MAP', 'B'] }
        ],
        lore: 'El arma más temida —y arriesgada— de toda la historia de Super Robot Wars. A medida que recibe daño, el medidor Ideon Gauge despierta ataques capaces de cortar planetas (Ideon Sword) o borrar el mapa completo (Ideon Gun), pero si es destruido en nivel crítico desata la aniquilación del universo (Game Over inmediato).',
        sources: ['ogs_perfect_file'], auditNote: 'Mecánica legendaria exclusiva de SRW F Final y Alpha 3.'
      },
      {
        id: 'mazinkaiser-srwf', name: 'Mazinkaiser', code: 'MZ-KAISER', jp: 'マジンカイザー', romaji: 'Majinkaizaa', aliases: ['Emperador Demonio'],
        type: 'Super Robot Original de SRW (Debut 1998)', faction: 'Instituto Fotónico / Londo Bell', pilotId: 'koji-srwf',
        height: '23.0m', weight: '32.0t', status: 'Verified',
        stats: { hp: 7200, en: 240, armor: 2250, mob: 98, move: 7, wSpace: 0, size: 'L', cost: 10000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['¡CREADO ORIGINALMENTE PARA SRW F FINAL!', 'HP Regen (S)', 'Aleación Super Z Alpha', 'Unidad Secreta'],
        weapons: [
          { name: 'Turbo Smasher Punch', atk: 3100, range: '1-4', cost: '20 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Kaiser Blade', atk: 3800, range: '1', cost: '15 EN', will: '110', tags: ['M', 'P'] },
          { name: 'Fire Blaster', atk: 5400, range: '1-5', cost: '60 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'Hito histórico absoluto: Mazinkaiser NO nació de un anime, sino que fue diseñado por Go Nagai y Dynamic Planning específicamente para debutar en Super Robot Wars F Final (1998) como evolución definitiva de Mazinger Z cuando es expuesto a los Rayos Getter. Su éxito fue tan colosal que dio origen a sus famosos OVAs de 2001.',
        sources: ['ogs_perfect_file'], auditNote: 'Desbloqueable en la ruta Super Robot de SRW F Final.'
      },
      {
        id: 'shin-getter-srwf', name: 'Shin Getter-1', code: 'SGR-01', jp: '真ゲッター1', romaji: 'Shin Gettaa Wan', aliases: ['Shin Getter Robo'],
        type: 'Super Robot (3 Pilotos)', faction: 'Instituto Saotome', pilotId: 'ryoma-srwf',
        height: '55.0m', weight: '220.0t', status: 'Verified',
        stats: { hp: 6400, en: 235, armor: 1750, mob: 110, move: 7, wSpace: 0, size: 'L', cost: 8500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'C', spc: 'A' },
        specials: ['3 Pilotos (Ryoma/Hayato/Benkei)', 'Open Get', 'Stoner Sunshine'],
        weapons: [
          { name: 'Getter Tomahawk', atk: 2700, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Getter Beam', atk: 3900, range: '1-5', cost: '40 EN', will: '110', tags: ['R'] },
          { name: 'Stoner Sunshine', atk: 5600, range: '1-4', cost: '70 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'La evolución definitiva del linaje Getter irrumpe en SRW F Final con el devastador Stoner Sunshine y la reserva combinada de Spirit Commands de tres pilotos veteranos.',
        sources: ['ogs_perfect_file'], auditNote: 'Combinando Valor + Stoner Sunshine lidera los récords de daño en Saturn.'
      },
      {
        id: 'god-gundam-srwf', name: 'God Gundam', code: 'GF13-017NJII', jp: 'ゴッドガンダム', romaji: 'Goddo Gandamu', aliases: ['Burning Gundam'],
        type: 'Mobile Fighter (Debut SRW F Final)', faction: 'Shuffle Alliance', pilotId: 'domon-srwf',
        height: '16.6m', weight: '20.6t', status: 'Verified',
        stats: { hp: 5100, en: 215, armor: 1380, mob: 136, move: 7, wSpace: 0, size: 'M', cost: 6500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Debut de G Gundam en SRW', 'Hyper Mode (Moral 120+)', 'Bunshin', 'Sekiha Tenkyoken'],
        weapons: [
          { name: 'God Slash', atk: 2450, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Bakunetsu God Finger', atk: 4200, range: '1', cost: '40 EN', will: '120', tags: ['M', 'P', 'B'] },
          { name: 'Sekiha Tenkyoken', atk: 4950, range: '1-4', cost: '60 EN', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Estreno triunfal de Mobile Fighter G Gundam en F Final. Con Hyper Mode activo, el God Gundam de Domon Kasshu destruye jefes con el mismo poder que un Super Robot de 50 metros.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los debuts de anime más celebrados de la era 32-bit.'
      },
      {
        id: 'wing-zero-ew-srwf', name: 'Wing Gundam Zero Custom (EW)', code: 'XXXG-00W0', jp: 'ウイングガンダムゼロカスタム', romaji: 'Uingu Zero Kasutamu', aliases: ['Wing Zero EW'],
        type: 'Real Robot (Debut Endless Waltz)', faction: 'Pilotos Gundam / Londo Bell', pilotId: 'heero-srwf',
        height: '16.7m', weight: '8.0t', status: 'Verified',
        stats: { hp: 4600, en: 220, armor: 1320, mob: 144, move: 8, wSpace: 0, size: 'M', cost: 7200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Debut Endless Waltz (1998)', 'Sistema ZERO', 'Rolling Buster Rifle (MAP)'],
        weapons: [
          { name: 'Beam Saber', atk: 2300, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Twin Buster Rifle', atk: 4250, range: '2-7', cost: '50 EN', will: '115', tags: ['R', 'B'] },
          { name: 'Rolling Buster Rifle', atk: 3600, range: '1-4', cost: '70 EN', will: '125', tags: ['MAP'] }
        ],
        lore: 'La versión alada de Endless Waltz debutó en SRW F Final como secreto de élite, redefiniendo el alcance y poder de los Real Robots en el espacio.',
        sources: ['ogs_perfect_file'], auditNote: 'En F Final requiere cumplir condiciones específicas con Heero y los pilotos de Wing.'
      },
      {
        id: 'huckebein-srwf', name: 'Huckebein (PTX-008R)', code: 'PTX-008R', jp: 'ヒュッケバイン', romaji: 'Hyukkebain', aliases: ['Vanishing Trooper'],
        type: 'Personal Trooper Original (Voiced)', faction: 'Londo Bell / Protagonista Real', pilotId: 'ring-srwf',
        height: '19.8m', weight: '58.4t', status: 'Verified',
        stats: { hp: 4400, en: 205, armor: 1250, mob: 142, move: 8, wSpace: 0, size: 'M', cost: 6800 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Black Hole Engine', 'Black Hole Cannon', 'Personalización de Colores'],
        weapons: [
          { name: 'Roche Saber', atk: 2150, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Leap Slasher', atk: 2950, range: '1-4', cost: '20 EN', will: '105', tags: ['R', 'P'] },
          { name: 'Black Hole Cannon', atk: 4300, range: '2-7', cost: '55 EN', will: '125', tags: ['R', 'B'] }
        ],
        lore: 'La máquina Real Robot definitiva del protagonista en SRW F Final, heredera directa de 4th SRW ahora con voces completas y animaciones revisadas en 32-bit.',
        sources: ['ogs_perfect_file'], auditNote: 'Ruta Real Robot del protagonista original.'
      },
      {
        id: 'grungust-srwf', name: 'Grungust', code: 'SRG-01', jp: 'グルンガスト', romaji: 'Gurungasuto', aliases: ['Super Robot Original'],
        type: 'Super Robot Original (Voiced)', faction: 'Londo Bell / Protagonista Super', pilotId: 'irm-srwf',
        height: '50.0m', weight: '260.0t', status: 'Verified',
        stats: { hp: 6200, en: 225, armor: 1850, mob: 94, move: 6, wSpace: 0, size: 'L', cost: 7000 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Transformación Triple', 'Keito Raikoken', 'Final Beam'],
        weapons: [
          { name: 'Final Beam', atk: 3200, range: '1-5', cost: '35 EN', will: '110', tags: ['R'] },
          { name: 'Keito Raikoken', atk: 4800, range: '1', cost: '55 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'El coloso insignia de la ruta Super Robot original de 4th SRW regresa en Saturn con toda la espectacularidad de su espada Keito Raikoken gritada a viva voz.',
        sources: ['ogs_perfect_file'], auditNote: 'Hereda el protagonismo de la ruta Super Robot en F y F Final.'
      },
      {
        id: 'cybuster-srwf', name: 'Cybuster', code: 'AGX-05', jp: 'サイバスター', romaji: 'Saibasutaa', aliases: ['Lord of Elemental'],
        type: 'Masou Kishin (Señor del Viento)', faction: 'La Gias / Londo Bell', pilotId: 'masaki-srwf',
        height: '28.4m', weight: '38.4t', status: 'Verified',
        stats: { hp: 4600, en: 215, armor: 1280, mob: 146, move: 9, wSpace: 0, size: 'M', cost: 6500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Cyflash (MAP sin fuego amigo)', 'Akashic Buster', 'Cosmo Nova'],
        weapons: [
          { name: 'Cyflash', atk: 2450, range: '1-5', cost: '50 EN', will: '110', tags: ['MAP'] },
          { name: 'Akashic Buster', atk: 3750, range: '1-4', cost: '45 EN', will: '120', tags: ['M', 'P'] },
          { name: 'Cosmo Nova', atk: 4700, range: '1-5', cost: '2 Bal', will: '130', tags: ['R', 'B'] }
        ],
        lore: 'Masaki Andoh y el Señor Elemental del Viento regresan en SRW F Final como pieza clave de limpieza de mapas y apoyo contra los ejércitos de Poseidal y Guest.',
        sources: ['ogs_perfect_file'], auditNote: 'Su Cyflash sigue siendo esencial para debilitar oleadas de enemigos con alto HP en F Final.'
      },
      {
        id: 'billbine-srwf', name: 'Billbine', code: 'AB-BILLBINE', jp: 'ビルバイン', romaji: 'Birubain', aliases: ['Aura Battler'],
        type: 'Aura Battler (Rey de la Evasión)', faction: 'Byston Well / Londo Bell', pilotId: 'shou-srwf',
        height: '8.8m', weight: '8.4t', status: 'Verified',
        stats: { hp: 3600, en: 185, armor: 1080, mob: 158, move: 8, wSpace: 0, size: 'S', cost: 5200 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['Tamaño S (Evasión Extrema)', 'Aura Barrier', 'Bunshin', 'Hyper Aura Giri'],
        weapons: [
          { name: 'Aura Sword', atk: 2400, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Hyper Aura Giri', atk: 4550, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P', 'B'] }
        ],
        lore: 'Famosísimo entre los veteranos de SRW F Final: gracias a su tamaño S, Bunshin, Aura Barrier y movilidad absurda, Billbine es casi intocable incluso en los mapas finales de Saturn.',
        sources: ['ogs_perfect_file'], auditNote: 'Considerado universalmente uno de los 3 mejores mechas de SRW F Final.'
      },
      {
        id: 'dancouga-srwf', name: 'Dancouga', code: 'JBS-01', jp: 'ダンクーガ', romaji: 'Dankuuga', aliases: ['Juu Ki Shin'],
        type: 'Super Robot Combinado (4 Pilotos)', faction: 'Cyber Beast Force', pilotId: 'shinobu-srwf',
        height: '34.6m', weight: '113.0t', status: 'Verified',
        stats: { hp: 5800, en: 215, armor: 1620, mob: 96, move: 6, wSpace: 0, size: 'L', cost: 6400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
        specials: ['4 Pilotos', 'Dancouken', 'Dankuukouga Ken'],
        weapons: [
          { name: 'Dancouken', atk: 3450, range: '1', cost: '25 EN', will: '115', tags: ['M', 'P'] },
          { name: 'Dankuukouga Ken', atk: 4700, range: '1', cost: '55 EN', will: '130', tags: ['M', 'P', 'B'] }
        ],
        lore: 'La Fuerza Bestia Cibernética regresa con voces completas y el grito icónico "¡Yatte yaruze!" de Shinobu Fujiwara.',
        sources: ['ogs_perfect_file'], auditNote: 'Cuatro pilotos proporcionan una enorme reserva de Spirit Commands en F Final.'
      },
      {
        id: 'nu-srwf', name: 'Nu Gundam', code: 'RX-93', jp: 'νガンダム', romaji: 'Nyuu Gandamu', aliases: ['ν Gundam'],
        type: 'Mobile Suit Newtype', faction: 'Londo Bell', pilotId: 'amuro-srwf',
        height: '23.0m', weight: '63.0t', status: 'Verified',
        stats: { hp: 4200, en: 195, armor: 1220, mob: 138, move: 8, wSpace: 0, size: 'M', cost: 6400 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Fin Funnels', 'I-Field / Escudo', 'Newtype'],
        weapons: [
          { name: 'Beam Rifle', atk: 2100, range: '1-5', cost: '10 EN', will: '-', tags: ['R', 'P'] },
          { name: 'Fin Funnel', atk: 3650, range: '1-7', cost: '30 EN', will: '110', tags: ['R', 'P', 'B'] }
        ],
        lore: 'El Mobile Suit definitivo de Amuro Ray se enfrenta de nuevo a Char Aznable en la recreación de Char\'s Counterattack dentro de SRW F Final.',
        sources: ['ogs_perfect_file'], auditNote: 'Fundamental en las misiones espaciales de Axis.'
      },
      {
        id: 'sazabi-srwf', name: 'Sazabi', code: 'MSN-04', jp: 'サザビー', romaji: 'Sazabii', aliases: ['Char Sazabi'],
        type: 'Mobile Suit Newtype (Jefe / Secreto)', faction: 'Neo Zeon', pilotId: 'char-srwf',
        height: '25.6m', weight: '71.2t', status: 'Verified',
        stats: { hp: 5200, en: 210, armor: 1420, mob: 142, move: 8, wSpace: 0, size: 'L', cost: 7500 },
        terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' },
        specials: ['Funnels', 'Mega Particle Cannon', 'Unidad Emblema de Char'],
        weapons: [
          { name: 'Beam Tomahawk', atk: 2400, range: '1', cost: '0', will: '-', tags: ['M', 'P'] },
          { name: 'Funnel', atk: 3750, range: '1-7', cost: '30 EN', will: '110', tags: ['R', 'P', 'B'] }
        ],
        lore: 'La montura carmesí de Char Aznable protagoniza el clímax de Neo Zeon y puede obtenerse mediante secretos en las rutas de Universal Century de F Final.',
        sources: ['ogs_perfect_file'], auditNote: 'Uno de los rivales más carismáticos y buscados de la bilogía Saturn.'
      }
    ],

    pilots: [
      {"id":"shinji-srwf","name":"Shinji Ikari","jp":"碇シンジ","age":14,"rank":"Third Children (NERV)","faction":"NERV / Londo Bell","mainUnitId":"eva-01-srwf","status":"Verified","terrain":{"air":"B","gnd":"A","wtr":"B","spc":"B"},"stats":{"mel":142,"rng":138,"hit":142,"evd":140,"def":136,"man":134,"sp":118,"refNote":"SRW F / F Final (Saturn)"},"skills":["Sync Rate (シンクロ率)","Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Guts","sp":20,"lv":10},{"name":"Guard","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Awaken","sp":55,"lv":38}],"bio":"El Tercer Niño debuta en Super Robot Wars F. Aunque al principio duda en pilotar el EVA-01, su contacto con veteranos como Amuro, Koji y Noriko le da un inesperado crecimiento emocional dentro de la saga.","sources":["ogs_perfect_file"]},
      {"id":"asuka-srwf","name":"Asuka Langley Soryu","jp":"惣流・アスカ・ラングレー","age":14,"rank":"Second Children (NERV)","faction":"NERV / Londo Bell","mainUnitId":"eva-02-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"B"},"stats":{"mel":148,"rng":136,"hit":144,"evd":144,"def":130,"man":140,"sp":116,"refNote":"SRW F / F Final (Saturn)"},"skills":["Sync Rate (シンクロ率)","Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Accel","sp":10,"lv":1},{"name":"Focus","sp":15,"lv":6},{"name":"Strike","sp":15,"lv":13},{"name":"Spirit","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":26},{"name":"Luck","sp":35,"lv":33}],"bio":"Piloto prodigio del EVA-02 llegada de Alemania. Su rivalidad amistosa con otros ases adolescentes de Londo Bell aporta algunos de los mejores diálogos crossover de Saturn.","sources":["ogs_perfect_file"]},
      {"id":"rei-srwf","name":"Rei Ayanami","jp":"綾波レイ","age":14,"rank":"First Children (NERV)","faction":"NERV / Londo Bell","mainUnitId":"eva-00-srwf","status":"Verified","terrain":{"air":"B","gnd":"A","wtr":"B","spc":"B"},"stats":{"mel":128,"rng":146,"hit":148,"evd":134,"def":142,"man":132,"sp":124,"refNote":"SRW F / F Final (Saturn)"},"skills":["Sync Rate (シンクロ率)","Shield Defense (シールド防御)"],"spirits":[{"name":"Alert","sp":10,"lv":1},{"name":"Trust","sp":20,"lv":7},{"name":"Strike","sp":15,"lv":14},{"name":"Guard","sp":25,"lv":22},{"name":"Self-Sacrifice","sp":50,"lv":30},{"name":"Enable","sp":70,"lv":41}],"bio":"La Primera Niña y piloto del EVA-00. Destaca por su precisión fría con el rifle de positrones y su disposición a cubrir a sus compañeros con el AT Field.","sources":["ogs_perfect_file"]},
      {"id":"noriko-srwf","name":"Noriko Takaya","jp":"タカヤ・ノリコ","age":16,"rank":"Piloto Espacial (Gunbuster)","faction":"Fuerza Espacial / Londo Bell","mainUnitId":"gunbuster-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"A","spc":"S"},"stats":{"mel":158,"rng":142,"hit":146,"evd":136,"def":154,"man":142,"sp":126,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","Shield Defense (シールド防御)"],"spirits":[{"name":"Guts","sp":20,"lv":1},{"name":"Effort","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":14},{"name":"Spirit","sp":25,"lv":21},{"name":"Valor","sp":35,"lv":27},{"name":"Miracle","sp":75,"lv":44}],"bio":"Protagonista de Gunbuster que irrumpe en F Final con la fuerza del esfuerzo puro. Junto a Kazumi Amano transforma al Gunbuster en el golpeador definitivo de Saturn.","sources":["ogs_perfect_file"]},
      {"id":"cosmo-srwf","name":"Cosmo Yuki","jp":"ユウキ・コスモ","age":16,"rank":"Piloto Principal Ideon","faction":"Solo Ship","mainUnitId":"ideon-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":146,"rng":148,"hit":144,"evd":126,"def":150,"man":138,"sp":124,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":25,"lv":8},{"name":"Strike","sp":15,"lv":15},{"name":"Spirit","sp":25,"lv":22},{"name":"Valor","sp":35,"lv":28},{"name":"Awaken","sp":60,"lv":42}],"bio":"Piloto principal del legendario Ideon. Bajo presión extrema despierta el poder insondable de la Sexta Civilización.","sources":["ogs_perfect_file"]},
      {"id":"koji-srwf","name":"Koji Kabuto","jp":"兜甲児","age":17,"rank":"Piloto Mazinkaiser","faction":"Instituto Fotónico","mainUnitId":"mazinkaiser-srwf","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":152,"rng":142,"hit":140,"evd":124,"def":156,"man":136,"sp":118,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":7},{"name":"Guard","sp":25,"lv":14},{"name":"Spirit","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":25},{"name":"Super Guts","sp":45,"lv":34}],"bio":"En SRW F Final, Koji protagoniza uno de los momentos más legendarios de la franquicia al despertar por primera vez al emperador demoníaco Mazinkaiser.","sources":["ogs_perfect_file"]},
      {"id":"ryoma-srwf","name":"Ryoma Nagare","jp":"流竜馬","age":17,"rank":"Líder Shin Getter Robo","faction":"Instituto Saotome","mainUnitId":"shin-getter-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":156,"rng":136,"hit":142,"evd":128,"def":148,"man":140,"sp":120,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","2x Action (2回行動)"],"spirits":[{"name":"Strike","sp":15,"lv":1},{"name":"Spirit","sp":25,"lv":8},{"name":"Guts","sp":25,"lv":15},{"name":"Valor","sp":35,"lv":22},{"name":"Fury","sp":35,"lv":32},{"name":"Awaken","sp":60,"lv":43}],"bio":"Líder del equipo Getter que en F Final asciende al temible Shin Getter Robo.","sources":["ogs_perfect_file"]},
      {"id":"domon-srwf","name":"Domon Kasshu","jp":"ドモン・カッシュ","age":20,"rank":"King of Hearts (Shuffle Alliance)","faction":"Shuffle Alliance","mainUnitId":"god-gundam-srwf","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":164,"rng":126,"hit":150,"evd":152,"def":146,"man":152,"sp":120,"refNote":"SRW F / F Final (Saturn)"},"skills":["Meikyou Shisui (明鏡止水)","Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Guts","sp":20,"lv":7},{"name":"Strike","sp":15,"lv":13},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":25},{"name":"Love","sp":65,"lv":38}],"bio":"Debuta en SRW F Final como el mejor duelista cuerpo a cuerpo entre los Mobile Suits.","sources":["ogs_perfect_file"]},
      {"id":"heero-srwf","name":"Heero Yuy","jp":"ヒイロ・ユイ","age":15,"rank":"Agente Operación Meteoro","faction":"Pilotos Gundam","mainUnitId":"wing-zero-ew-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":144,"rng":156,"hit":154,"evd":150,"def":138,"man":148,"sp":118,"refNote":"SRW F / F Final (Saturn)"},"skills":["ZERO System (ゼロシステム)","Prevail (底力)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":6},{"name":"Strike","sp":15,"lv":13},{"name":"Guard","sp":25,"lv":21},{"name":"Valor","sp":35,"lv":28},{"name":"Awaken","sp":55,"lv":40}],"bio":"Piloto del Wing Gundam Zero Custom en F Final; su Sistema ZERO le otorga precisión y evasión de élite.","sources":["ogs_perfect_file"]},
      {"id":"ring-srwf","name":"Ring Mao","jp":"リン・マオ","age":21,"rank":"Protagonista Real Robot","faction":"Londo Bell / Protagonista Real","mainUnitId":"huckebein-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":144,"rng":154,"hit":152,"evd":152,"def":134,"man":146,"sp":122,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Luck","sp":35,"lv":12},{"name":"Valor","sp":35,"lv":22},{"name":"Awaken","sp":55,"lv":35},{"name":"Miracle","sp":75,"lv":45}],"bio":"Representante de los protagonistas originales Real Robot de SRW F y F Final, ya con actuación de voz completa en Sega Saturn.","sources":["ogs_perfect_file"]},
      {"id":"irm-srwf","name":"Irmgard Kazahara","jp":"イルムガルト・カザハラ","age":22,"rank":"Protagonista Super Robot","faction":"Londo Bell / Protagonista Super","mainUnitId":"grungust-srwf","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":140,"hit":144,"evd":136,"def":150,"man":140,"sp":122,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Guts","sp":25,"lv":1},{"name":"Strike","sp":15,"lv":6},{"name":"Guard","sp":25,"lv":13},{"name":"Valor","sp":35,"lv":21},{"name":"Love","sp":60,"lv":34},{"name":"Miracle","sp":75,"lv":45}],"bio":"Piloto emblema del Grungust en la bilogía F/F Final, carismático y letal en primera línea.","sources":["ogs_perfect_file"]},
      {"id":"masaki-srwf","name":"Masaki Andoh","jp":"マサキ・アンドー","age":17,"rank":"Señor Elemental del Viento","faction":"La Gias / Londo Bell","mainUnitId":"cybuster-srwf","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":146,"rng":144,"hit":148,"evd":154,"def":132,"man":144,"sp":124,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":10,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":11},{"name":"Luck","sp":35,"lv":18},{"name":"Valor","sp":35,"lv":26},{"name":"Spirit","sp":25,"lv":33}],"bio":"Regresa con Cybuster en SRW F Final para apoyar a Londo Bell contra Poseidal y los Guests.","sources":["ogs_perfect_file"]},
      {"id":"shou-srwf","name":"Shou Zama","jp":"ショウ・ザマ","age":18,"rank":"Guerrero Santo de Byston Well","faction":"Byston Well / Londo Bell","mainUnitId":"billbine-srwf","status":"Verified","terrain":{"air":"S","gnd":"A","wtr":"B","spc":"A"},"stats":{"mel":156,"rng":134,"hit":154,"evd":162,"def":136,"man":150,"sp":120,"refNote":"SRW F / F Final (Saturn)"},"skills":["Holy Warrior (聖戦士 Nv.9)","Sword Cut (切り払い)","Shield Defense (シールド防御)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":10},{"name":"Spirit","sp":25,"lv":18},{"name":"Valor","sp":35,"lv":25},{"name":"Awaken","sp":55,"lv":39}],"bio":"Al mando del Billbine, Shou Zama es temido por todos los jefes de F Final gracias a su poder de Aura y evasión casi perfecta.","sources":["ogs_perfect_file"]},
      {"id":"shinobu-srwf","name":"Shinobu Fujiwara","jp":"藤原忍","age":17,"rank":"Comandante Cyber Beast Force","faction":"Cyber Beast Force","mainUnitId":"dancouga-srwf","status":"Verified","terrain":{"air":"A","gnd":"S","wtr":"B","spc":"A"},"stats":{"mel":154,"rng":136,"hit":140,"evd":132,"def":148,"man":138,"sp":118,"refNote":"SRW F / F Final (Saturn)"},"skills":["Prevail (底力)","Sword Cut (切り払い)"],"spirits":[{"name":"Spirit","sp":25,"lv":1},{"name":"Guts","sp":25,"lv":7},{"name":"Strike","sp":15,"lv":14},{"name":"Guard","sp":25,"lv":20},{"name":"Valor","sp":35,"lv":24}],"bio":"Comandante impulsivo del Dancouga que aporta potencia bruta y espíritu indomable.","sources":["ogs_perfect_file"]},
      {"id":"amuro-srwf","name":"Amuro Ray","jp":"アムロ・レイ","age":29,"rank":"Capitán Londo Bell","faction":"Londo Bell","mainUnitId":"nu-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":148,"rng":160,"hit":162,"evd":160,"def":142,"man":154,"sp":126,"refNote":"SRW F / F Final (Saturn)"},"skills":["Newtype (ニュータイプ Nv.9)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":4},{"name":"Strike","sp":15,"lv":11},{"name":"Spirit","sp":25,"lv":19},{"name":"Valor","sp":35,"lv":26},{"name":"Awaken","sp":55,"lv":37}],"bio":"El piloto Newtype legendario encabeza las fuerzas de Londo Bell durante toda la campaña F y F Final.","sources":["ogs_perfect_file"]},
      {"id":"char-srwf","name":"Char Aznable","jp":"シャア・アズナブル","age":33,"rank":"Comandante Supremo Neo Zeon","faction":"Neo Zeon","mainUnitId":"sazabi-srwf","status":"Verified","terrain":{"air":"A","gnd":"A","wtr":"B","spc":"S"},"stats":{"mel":152,"rng":158,"hit":158,"evd":158,"def":144,"man":154,"sp":126,"refNote":"SRW F / F Final (Saturn)"},"skills":["Newtype (ニュータイプ Nv.9)","Shield Defense (シールド防御)","Sword Cut (切り払い)","2x Action (2回行動)"],"spirits":[{"name":"Focus","sp":15,"lv":1},{"name":"Alert","sp":10,"lv":5},{"name":"Accel","sp":10,"lv":11},{"name":"Strike","sp":15,"lv":18},{"name":"Valor","sp":35,"lv":27},{"name":"Awaken","sp":55,"lv":38}],"bio":"En F Final, Char lidera Neo Zeon en la caída de Axis a bordo del Sazabi, en uno de los clímax más intensos de Sega Saturn.","sources":["ogs_perfect_file"]}
    ],

    arcs: [
      {
        id: 'srwf-disc1', label: 'Disco 1: SRW F (1997 · Eps. 01–35)',
        scenarios: [
          { id: 'srwf-01', num: 'Ep. 01', name: 'El Primer Contacto con los Guests y Ángeles', boss: 'Sachiel / Fuerzas DC', bm: 'Elige Protagonista Super (Grungust) o Real (Huckebein) y supera la defensa inicial.' },
          { id: 'srwf-12', num: 'Ep. 12', name: 'Tokio-3: El Despertar del EVA-01', boss: 'Shamshel / Ramiel', bm: 'Coordina a Londo Bell con NERV y el AT Field de Shinji Ikari.' },
          { id: 'srwf-24', num: 'Ep. 24', name: 'Lucha por la Órbita: Poseidal y Neo Zeon', boss: 'Ejército de Poseidal', bm: 'Protege la transferencia de datos antes de la transición a F Final.' },
          { id: 'srwf-35', num: 'Ep. 35 (Fin Disco 1)', name: 'Preludio al Abismo: Rumbo a F Final', boss: 'Comandantes Guest', bm: 'Guarda tu partida limpia de Sega Saturn para importarla directamente a SRW F Final.' }
        ]
      },
      {
        id: 'srwf-disc2', label: 'Disco 2: SRW F Final (1998 · Eps. 36–77)',
        scenarios: [
          { id: 'srwf-42', num: 'Ep. 42', name: 'El Emperador Demonio: Nacimiento de Mazinkaiser', boss: 'Dr. Hell / Imperio Mycenae', bm: 'Cumple la ruta Super Robot para que Mazinger Z evolucione al legendario Mazinkaiser.' },
          { id: 'srwf-51', num: 'Ep. 51', name: 'Esfuerzo y Coraje: Llegada del Gunbuster', boss: 'Monstruos Espaciales / Guests', bm: 'Noriko y Kazumi se unen a Londo Bell con el coloso de 240 metros.' },
          { id: 'srwf-58', num: 'Ep. 58', name: 'La Sexta Civilización: Despierta Ideon', boss: 'Ejército Buff Clan', bm: 'Controla el Ideon Gauge con extremo cuidado para evitar el Game Over cósmico.' },
          { id: 'srwf-65', num: 'Ep. 65', name: 'Caída de Axis: Nu Gundam vs Sazabi', boss: 'Char Aznable (Sazabi)', bm: 'Resuelve el duelo final de Char\'s Counterattack en el espacio.' },
          { id: 'srwf-72', num: 'Ep. 72', name: 'Estrellas de Endless Waltz y G Gundam', boss: 'Devil Gundam / White Fang', bm: 'Despliega a Wing Zero Custom y God Gundam con Hyper Mode.' },
          { id: 'srwf-77', num: 'Ep. 77 (Gran Final)', name: 'El Desenlace de la Guerra DC (Guest & Poseidal)', boss: 'Seki / Mekibos / Shagia (Comandantes Guest)', bm: 'Derrota a los comandantes supremos de los Guests con Mazinkaiser, Gunbuster, Ideon y EVA-01.' }
        ]
      }
    ],

    ngPlus: {
      title: 'Transferencia de Partida F → F Final y Rutas Exclusivas',
      intro: 'SRW F (1997) y SRW F Final (1998) conforman una única campaña colosal de dos discos en Sega Saturn (y posteriormente PlayStation). Tu dinero, mejoras, protagonistas, nivel de pilotos y secretos de F se transfieren directamente a F Final.',
      checklist: [
        { id: 'srwf-ng1', label: 'Importar archivo de guardado completo de SRW F a SRW F Final' },
        { id: 'srwf-ng2', label: 'Desbloquear el debut mundial de Mazinkaiser (Ruta Super Robot)' },
        { id: 'srwf-ng3', label: 'Desbloquear Wing Gundam Zero Custom (EW) en F Final' },
        { id: 'srwf-ng4', label: 'Ejecutar el Ideon Gun al máximo nivel de Ideon Gauge sin perder la unidad' }
      ],
      notes: 'La edición de PlayStation (1998–1999) añadió videos FMV y tiempos de carga reducidos, pero la edición original de Sega Saturn es la pieza reina del coleccionismo 32-bit.'
    },

    achievements: [
      { id: 'srwf-a1', name: 'Emperador de Saturn', desc: 'Desbloquea por primera vez en la historia a Mazinkaiser en SRW F Final.', pts: 50 },
      { id: 'srwf-a2', name: 'Super Inazuma Kick', desc: 'Derrota a un comandante Guest con la técnica definitiva de Gunbuster.', pts: 25 },
      { id: 'srwf-a3', name: 'Poder del Ide', desc: 'Dispara el Ideon Gun MAP y sobrevive a la batalla.', pts: 50 },
      { id: 'srwf-a4', name: 'Santuario Tokio-3', desc: 'Bloquea un ataque de jefe usando el AT Field del EVA-01.', pts: 25 }
    ]
  };

  NS.SECRETS_DB.srwf = [
  {
    "id": "srwf-sec-mazinkaiser",
    "name": "Mazinkaiser (Debut Mundial 1998)",
    "category": "Unidad",
    "route": "F Final · Ruta Super",
    "triggerStage": "SRW F Final · Ruta Super Robot",
    "obtainStage": "Ep. 42–45",
    "prereqs": "Desplegar a los protagonistas clave en SRW F Final · Ruta Super Robot.",
    "conditions": "Selecciona la ruta Super Robot en el inicio de F, lleva a Koji Kabuto en el frente cuando Mazinger Z es expuesto a los Rayos Getter y completa el escenario de prueba en el Instituto Fotónico.",
    "tacticalTips": "Recompensa: Obtienes permanentemente al legendario Mazinkaiser con Fire Blaster y armadura Super Z Alpha.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "mazinkaiser-srwf",
    "status": "Verified",
    "source": "SRW F (1997)"
  },
  {
    "id": "srwf-sec-wingzero-ew",
    "name": "Wing Gundam Zero Custom (Endless Waltz)",
    "category": "Unidad",
    "route": "F Final · Ruta Espacio",
    "triggerStage": "SRW F Final · Ruta Espacial (DC/OZ)",
    "obtainStage": "Ep. 62",
    "prereqs": "Desplegar a los protagonistas clave en SRW F Final · Ruta Espacial (DC/OZ).",
    "conditions": "Elige la ruta espacial de Gundam Wing en F Final y mantén con vida a todos los pilotos de Wing cumpliendo los diálogos de Heero.",
    "tacticalTips": "Recompensa: Wing Zero evoluciona a su versión alada de Endless Waltz con mayor movilidad y potencia.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "wing-zero-ew-srwf",
    "status": "Verified",
    "source": "SRW F (1997)"
  },
  {
    "id": "srwf-sec-masterasia",
    "name": "Reclutamiento de Master Asia (Master Gundam)",
    "category": "Unidad",
    "route": "F Final · Ruta G Gundam",
    "triggerStage": "SRW F Final · Ruta Tierra / G Gundam",
    "obtainStage": "Ep. 60+",
    "prereqs": "Desplegar a los protagonistas clave en SRW F Final · Ruta Tierra / G Gundam.",
    "conditions": "Sigue la ruta de G Gundam, persuade a Master Asia con Domon Kasshu en dos escenarios clave y cumple el límite de turnos.",
    "tacticalTips": "Recompensa: Master Asia sobrevive y se une con Master Gundam para la batalla final.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "god-gundam-srwf",
    "status": "Secondary Source",
    "source": "SRW F (1997)"
  },
  {
    "id": "srwf-sec-sazabi",
    "name": "Sazabi / Qubeley (Rutas Neo Zeon)",
    "category": "Unidad",
    "route": "F Final · Ruta Real",
    "triggerStage": "SRW F Final · Ruta Real Robot",
    "obtainStage": "Ep. 66",
    "prereqs": "Desplegar a los protagonistas clave en SRW F Final · Ruta Real Robot.",
    "conditions": "En la ruta Real Robot con alta afinidad con Quattro/Amuro, elige la bifurcación de negociación con Neo Zeon en Axis.",
    "tacticalTips": "Recompensa: Desbloquea unidades avanzadas de Neo Zeon (Sazabi / Qubeley) para el asalto final.",
    "missConsequence": "No se obtiene este desbloqueable en la vuelta actual.",
    "unitId": "sazabi-srwf",
    "status": "Secondary Source",
    "source": "SRW F (1997)"
  }
];

  NS.LORE_DB.storyActs.srwf = [
    { act: 'ACTO I — SRW F (1997)', title: 'El Contacto en Tokio-3 y la Guerra DC Reinventada', summary: 'Banpresto y Winkysoft reconstruyeron por completo la historia de 4th SRW en Sega Saturn: Londo Bell debe lidiar simultáneamente con la rebelión de los Titans/DC, los ataques de los Ángeles en Tokio-3 defendidos por los Evangelion de NERV y las intrigas de Poseidal y los alienígenas Guest.' },
    { act: 'ACTO II — SRW F FINAL (1998)', title: 'Mazinkaiser, Gunbuster y el Poder Cósmico de Ideon', summary: 'En el segundo disco la escala salta al cosmos: nacen el emperador Mazinkaiser y Shin Getter, Noriko despliega al colosal Gunbuster, Domon y Heero suman el fuego de G Gundam y Endless Waltz, y el Solo Ship desata la fuerza apocalíptica del Ideon.' },
    { act: 'ACTO III — EL FIN DE UNA ERA', title: 'Despedida de la Saga Clásica de Winkysoft', summary: 'Tras derrotar a Neo Zeon, Poseidal y los comandantes supremos de los Guests, SRW F Final cerró de forma épica la continuidad clásica de la Guerra DC iniciada en 1991, dando paso a la revolución técnica de SRW Alpha en el año 2000.' }
  ];

  var srwfHist = {
    'srwf:eva-01-srwf': {
      debut: 'Super Robot Wars F (Sega Saturn, 1997)',
      development: 'Construido por NERV como unidad de pruebas biomecánica capaz de proyectar un Campo AT absoluto.',
      campaignRole: 'Pilar defensivo de toda la primera mitad de SRW F y pieza central del arco de Tokio-3.',
      sagaLegacy: 'Su entrada en 1997 disparó las ventas de Sega Saturn por encima del millón de unidades y abrió la puerta al anime moderno en SRW.'
    },
    'srwf:mazinkaiser-srwf': {
      debut: 'Super Robot Wars F Final (Sega Saturn, 1998)',
      development: 'Creado expresamente por Go Nagai para SRW F Final como la evolución suprema de Mazinger Z bañada en Rayos Getter.',
      campaignRole: 'El Super Robot más equilibrado e indestructible del disco 2 junto a Gunbuster.',
      sagaLegacy: 'Tan influyente que inspiró la aclamada serie de OVAs Mazinkaiser (2001) y se convirtió en icono eterno del género mecha.'
    },
    'srwf:gunbuster-srwf': {
      debut: 'Super Robot Wars F Final (Sega Saturn, 1998)',
      development: 'Arma de combate espacial de 240 metros alimentada por dos reactores de degeneración gemelos.',
      campaignRole: 'Rompedor definitivo de jefes gracias a sus dos pilotos (Noriko y Kazumi) y el Super Inazuma Kick.',
      sagaLegacy: 'Una de las unidades más esperadas por los fans cada vez que regresa en Alpha, Alpha 3 o SRW T.'
    },
    'srwf:ideon-srwf': {
      debut: 'Super Robot Wars F Final (Sega Saturn, 1998)',
      development: 'Reliquia inexplicable de la Sexta Civilización capaz de canalizar energía infinita mediante el Ideon Gauge.',
      campaignRole: 'Arma de doble filo capaz de barrer cualquier mapa de F Final con el Ideon Gun… o provocar un Game Over instantáneo si cae en nivel crítico.',
      sagaLegacy: 'Leyenda absoluta del diseño de mecánicas narrativas en RPGs tácticos.'
    }
  };
  Object.keys(srwfHist).forEach(function (k) { NS.UNIT_HISTORY[k] = srwfHist[k]; });

  NS.LORE_DB.keyCharacters.srwf = [
  {
    "name": "Shinji Ikari",
    "role": "Protagonista",
    "faction": "NERV / Londo Bell",
    "pilotId": "shinji-srwf",
    "importance": "El Tercer Niño debuta en Super Robot Wars F. Aunque al principio duda en pilotar el EVA-01, su contacto con veteranos como Amuro, Koji y Noriko le da un inesperado crecimiento emocional dentro de la saga."
  },
  {
    "name": "Asuka Langley Soryu",
    "role": "Protagonista",
    "faction": "NERV / Londo Bell",
    "pilotId": "asuka-srwf",
    "importance": "Piloto prodigio del EVA-02 llegada de Alemania. Su rivalidad amistosa con otros ases adolescentes de Londo Bell aporta algunos de los mejores diálogos crossover de Saturn."
  },
  {
    "name": "Rei Ayanami",
    "role": "Aliado Clave",
    "faction": "NERV / Londo Bell",
    "pilotId": "rei-srwf",
    "importance": "La Primera Niña y piloto del EVA-00. Destaca por su precisión fría con el rifle de positrones y su disposición a cubrir a sus compañeros con el AT Field."
  },
  {
    "name": "Noriko Takaya",
    "role": "Aliado Clave",
    "faction": "Fuerza Espacial / Londo Bell",
    "pilotId": "noriko-srwf",
    "importance": "Protagonista de Gunbuster que irrumpe en F Final con la fuerza del esfuerzo puro. Junto a Kazumi Amano transforma al Gunbuster en el golpeador definitivo de Saturn."
  }
];
  NS.LORE_DB.factions.srwf = [
  {
    "name": "Londo Bell / NERV / Solo Ship",
    "type": "Coalición Aliada",
    "summary": "Unión de los héroes clásicos de Winkysoft con Evangelion, Gunbuster e Ideon."
  },
  {
    "name": "Guests / Poseidal / Neo Zeon / Ángeles",
    "type": "Antagonistas",
    "summary": "Las amenazas definitivas que pusieron a prueba la dificultad legendaria de Sega Saturn."
  }
];
  NS.LORE_DB.chronology.srwf = [
  {
    "era": "25 Sep 1997",
    "title": "Lanzamiento de SRW F (Sega Saturn)",
    "desc": "Debut histórico de Neon Genesis Evangelion en la franquicia."
  },
  {
    "era": "23 Abr 1998",
    "title": "Lanzamiento de SRW F Final (Sega Saturn)",
    "desc": "Estreno mundial de Mazinkaiser, Gunbuster e Ideon."
  }
];
})(window);
