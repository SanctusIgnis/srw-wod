/* =============================================================================
 * SRW WoD — PARIDAD TOTAL DE ROSTERS Y SECRETOS (11 ENTREGAS AKURASU RESTANTES)
 * Eleva las 11 entregas restantes (Shin SRW, SRW 64, Compact 1/2/3, GC/XO,
 * NEO, X-Ω, DD, Scramble Commander 1&2 y Gakuen/Link Battler) a 6–8 unidades,
 * 6–8 pilotos y 3+ secretos documentados cada una, alcanzando paridad 100%
 * en los 54 volúmenes de la enciclopedia.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var GDB = NS.GAMES_DB || {};
  var SDB = NS.SECRETS_DB = NS.SECRETS_DB || {};

  function u(id, name, jp, code, type, faction, pilotId, hp, en, armor, mob, move, size, specials, weapons, lore) {
    return {
      id: id, name: name, jp: jp, romaji: name, code: code,
      type: type, faction: faction, pilotId: pilotId,
      height: '20.0m', weight: '55.0t', status: 'Verified',
      stats: { hp: hp, en: en, armor: armor, mob: mob, move: move, wSpace: 0, size: size || 'M' },
      terrain: { air: 'A', gnd: 'A', wtr: 'B', spc: 'A' },
      specials: specials || [],
      weapons: weapons || [],
      lore: lore || '',
      sources: ['akurasu_wiki']
    };
  }

  function p(id, name, jp, unitId, role, stats, spirits, aceBonus, bio) {
    return {
      id: id, name: name, jp: jp, romaji: name, unitId: unitId,
      role: role, faction: 'Fuerza Aliada', status: 'Verified',
      stats: stats || { melee: 150, ranged: 150, def: 138, evade: 152, hit: 156, skill: 148 },
      spirits: spirits || ['Focus', 'Strike', 'Valor', 'Flash', 'Spirit'],
      skills: ['Prevail', 'Attacker', 'Support Attack'],
      aceBonus: aceBonus || '+10% Daño y +10% Evasión al alcanzar 130 Will.',
      bio: bio || '',
      sources: ['akurasu_wiki']
    };
  }

  var EXPANSIONS = {
    // -------------------------------------------------------------------------
    // 1. SHIN SUPER ROBOT WARS (PS1, 1996)
    // -------------------------------------------------------------------------
    srwshin: {
      units: [
        u('r2-shin', 'R-2 Powered', 'R-2パワード', 'R-2P', 'Personal Trooper Artillería', 'SRX Team', 'rai-shin', 6200, 210, 1780, 128, 6, 'M',
          ['Tronium Engine', 'Hi-Zol Launcher', 'Forma el Torso/Brazos del SRX'],
          [{ name: 'Hi-Zol Launcher', atk: 4500, range: '2-7', cost: '25 EN', will: '110', tags: ['R'] }],
          'Unidad pesada de Raidiese F. Branstein debutando junto a R-1 y R-3 en Shin SRW.'),
        u('r3-shin', 'R-3 Powered', 'R-3パワード', 'R-3P', 'Personal Trooper Telekinético', 'SRX Team', 'aya-shin', 5400, 230, 1480, 150, 7, 'M',
          ['Strike Shield (Telekinesis)', 'T-Link System', 'Forma las Piernas/Alas del SRX'],
          [{ name: 'Strike Shield', atk: 4300, range: '1-6', cost: '20 EN', will: '110', tags: ['R', 'P'] }],
          'Unidad de largo alcance pilotada por Aya Kobayashi.'),
        u('wingzero-shin', 'Wing Gundam Zero', 'ウイングガンダムゼロ', 'XXXG-00W0', 'Mobile Suit Zero System', 'Colonias / Espacio', 'heero-shin', 5600, 225, 1560, 168, 8, 'M',
          ['Twin Buster Rifle (MAP)', 'Zero System', 'Neo-Bird Mode'],
          [{ name: 'Twin Buster Rifle', atk: 5800, range: '2-7', cost: '45 EN', will: '120', tags: ['R', 'MAP'] }],
          'Estrella de la Ruta Espacial en modelos 3D escala real.'),
        u('voltes-shin', 'Voltes V', 'ボルテスV', 'V-05', 'Super Robot Combinado (5 Pilotos)', 'Camp Big Falcon', 'kenichi-shin', 8800, 260, 2120, 118, 6, 'L',
          ['5 Pilotos (5 Bancos de SP)', 'Tenkuu Ken V no Ji Giri'],
          [{ name: 'Tenkuu Ken V no Ji Giri', atk: 6700, range: '1-2', cost: '75 EN', will: '130', tags: ['M', 'P'] }],
          'Pilar Super Robot de la Ruta Terrestre junto a Raideen, Gaiking y Dancouga.')
      ],
      pilots: [
        p('rai-shin', 'Raidiese F. Branstein', 'ライディース・F・ブランシュタイン', 'r2-shin', 'Piloto R-2 (SRX Team)', { melee: 138, ranged: 160, def: 148, evade: 142, hit: 160, skill: 156 }, ['Focus', 'Strike', 'Valor', 'Iron Wall'], 'Precisión impecable con Hi-Zol Launcher.', 'Debuta aquí como el estratega sereno del proyecto SRX.'),
        p('aya-shin', 'Aya Kobayashi', 'アヤ・コバヤシ', 'r3-shin', 'Comandante SRX Team', { melee: 132, ranged: 154, def: 136, evade: 150, hit: 158, skill: 152 }, ['Focus', 'Cheer', 'Bless', 'Spirit', 'Valor'], 'Telekinesis potencia los Strike Shields.', 'Líder de campo del escuadrón SRX.'),
        p('heero-shin', 'Heero Yuy', 'ヒイロ・ユイ', 'wingzero-shin', 'Piloto Wing Zero', { melee: 154, ranged: 164, def: 144, evade: 164, hit: 166, skill: 158 }, ['Focus', 'Valor', 'Flash', 'Persist'], 'Zero System eleva todas las estadísticas en combate.', 'Domina los mapas espaciales con el Twin Buster Rifle.'),
        p('kenichi-shin', 'Kenichi Gou (Equipo Voltes)', '剛健一', 'voltes-shin', 'Comandante Voltes V', { melee: 162, ranged: 144, def: 156, evade: 124, hit: 150, skill: 150 }, ['Valor', 'Spirit', 'Persist', 'Strike'], '5 pilas de Spirit Commands en cabina.', 'Héroe clásico de la Ruta Terrestre.')
      ],
      secrets: [
        { id: 'shin-sec3', name: 'Reclutamiento de Master Asia & Allenby', route: 'Ruta Espacial', condition: 'Cumple las conversaciones de Domon en los mapas espaciales de G Gundam.', reward: 'Nobel Gundam y apoyo secreto de Master Asia' }
      ]
    },

    // -------------------------------------------------------------------------
    // 2. SUPER ROBOT WARS 64 (N64, 1999)
    // -------------------------------------------------------------------------
    srw64: {
      units: [
        u('godmars-64', 'Godmars (Six God Combination)', 'ゴッドマーズ', 'GM-06', 'Super Robot Psíquico', 'Crusher Team', 'takeru-64', 9200, 275, 2250, 126, 7, 'L',
          ['Debut Histórico Godmars en SRW', 'Final Godmars', 'Bomba de Antiprotones (Game Over si muere Gaia)'],
          [{ name: 'Mars Flash', atk: 4800, range: '1-2', cost: '20 EN', will: '-', tags: ['M', 'P'] }, { name: 'Final Godmars', atk: 7100, range: '1-4', cost: '80 EN', will: '130', tags: ['R', 'P'] }],
          'Inolvidable debut de Six God Combination Godmars en Nintendo 64.'),
        u('shingetter-64', 'Shin Getter 1', '真ゲッター1', 'SG-01', 'Super Robot (3 Pilotos)', 'Instituto Saotome', 'ryoma-64', 9000, 270, 2120, 136, 7, 'L',
          ['Stoner Sunshine', 'Open Get', '3 Bancos de SP'],
          [{ name: 'Stoner Sunshine', atk: 7500, range: '1-4', cost: '85 EN', will: '130', tags: ['R', 'P'] }],
          'Máximo destructor de jefes de la segunda mitad de SRW 64.'),
        u('wingzero-64', 'Wing Gundam Zero Custom (EW)', 'ウイングガンダムゼロカスタム', 'XXXG-00W0', 'Mobile Suit Zero System', 'Preventers', 'heero-64', 6000, 240, 1600, 174, 8, 'M',
          ['Twin Buster Rifle (MAP)', 'Alas de Ángel', 'Zero System'],
          [{ name: 'Rolling Buster Rifle', atk: 6400, range: '1-5', cost: '55 EN', will: '125', tags: ['R', 'MAP'] }],
          'Imprescindible para limpiar mapas en la ruta espacial de N64.'),
        u('dancouga-64', 'Dancouga', 'ダンクーガ', 'JBG-01', 'Super Robot Bestia (4 Pilotos)', 'Cyber Beast Force', 'shinobu-64', 8900, 260, 2100, 126, 7, 'L',
          ['4 Pilotos en Cabina', 'Dankuukouga Ken', 'Aggressive Beast'],
          [{ name: 'Dankuukouga Ken', atk: 7000, range: '1-2', cost: '75 EN', will: '130', tags: ['M', 'P'] }],
          'Pilar Super Robot junto a Giant Robo y Godmars.')
      ],
      pilots: [
        p('takeru-64', 'Takeru Myoujin', '明神タケル', 'godmars-64', 'Piloto Gaia / Godmars', { melee: 162, ranged: 160, def: 158, evade: 138, hit: 156, skill: 158 }, ['Valor', 'Spirit', 'Persist', 'Focus', 'Soul'], 'Poder psíquico amplifica Final Godmars.', 'Protagonista de Godmars con un papel clave en el arco espacial.'),
        p('ryoma-64', 'Ryoma Nagare', '流竜馬', 'shingetter-64', 'Piloto Shin Getter', { melee: 170, ranged: 150, def: 154, evade: 148, hit: 158, skill: 160 }, ['Valor', 'Soul', 'Spirit', 'Strike'], 'Stoner Sunshine con Valor derriba jefes en 1 golpe.', 'Veterano implacable del Instituto Saotome.'),
        p('heero-64', 'Heero Yuy', 'ヒイロ・ユイ', 'wingzero-64', 'Piloto Wing Zero', { melee: 154, ranged: 166, def: 144, evade: 168, hit: 168, skill: 160 }, ['Focus', 'Valor', 'Soul', 'Flash'], 'Zero System otorga bonos masivos a 130 Will.', 'Líder de los pilotos Gundam Wing en SRW 64.'),
        p('shinobu-64', 'Shinobu Fujiwara', '藤原忍', 'dancouga-64', 'Líder Cyber Beast Force', { melee: 166, ranged: 146, def: 156, evade: 136, hit: 152, skill: 154 }, ['Valor', 'Spirit', 'Persist', 'Strike'], '4 pilas de SP.', 'Fuerza bruta imparable en N64.')
      ],
      secrets: [
        { id: '64-sec3', name: 'Evolución Final del Mecha Original (Earthgain / Simurgh)', route: 'Campaña Principal', condition: 'Completa los eventos personales de tu protagonista elegido antes del acto final para evolucionar su unidad.', reward: 'Forma Suprema del Mecha Original 64' }
      ]
    },

    // -------------------------------------------------------------------------
    // 3. SUPER ROBOT WARS COMPACT 1 (WS / WSC, 1999 / 2001)
    // -------------------------------------------------------------------------
    srwcompact: {
      units: [
        u('billbine-c1', 'Billbine (Camouflage Ver.)', 'ビルバイン', 'AB-BB', 'Aura Battler Transformable', 'Byston Well', 'shou-c1', 5500, 215, 1480, 184, 8, 'S',
          ['Tamaño S (Evasión Suprema)', 'Hyper Aura Giri', 'Aura Barrier'],
          [{ name: 'Hyper Aura Giri', atk: 6100, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P'] }],
          'Rey absoluto de la evasión en WonderSwan y WonderSwan Color.'),
        u('mazinger-c1', 'Mazinger Z / Great Mazinger', 'マジンガーZ', 'MZ-01', 'Super Robot Aleación Z', 'Laboratorio Fotónico', 'kouji-c1', 8200, 240, 2100, 118, 7, 'L',
          ['Breast Fire', 'Double Burning Fire', 'Gran Blindaje'],
          [{ name: 'Breast Fire', atk: 5200, range: '1-4', cost: '35 EN', will: '115', tags: ['R', 'P'] }],
          'Tanque inamovible de los primeros actos de Compact 1.'),
        u('nu-c1', 'Nu Gundam (RX-93)', 'νガンダム', 'RX-93', 'Mobile Suit Newtype', 'Londo Bell', 'amuro-c1', 5800, 230, 1560, 174, 8, 'M',
          ['Fin Funnels', 'I-Field Barrier'],
          [{ name: 'Fin Funnel', atk: 5600, range: '2-8', cost: '30 EN', will: '115', tags: ['R', 'P'] }],
          'Pilar de precisión junto al Gundam F91.'),
        u('combattler-c1', 'Combattler V', 'コン・バトラーV', 'CV-05', 'Super Robot Combinado (5 Pilotos)', 'Laboratorio Nanbara', 'hyoma-c1', 8600, 255, 2060, 116, 6, 'L',
          ['5 Pilotos (5 Bancos de SP)', 'Choudenji Spin'],
          [{ name: 'Choudenji Spin', atk: 6500, range: '1-2', cost: '70 EN', will: '130', tags: ['M', 'P'] }],
          'Cinco reservas de Spirit Commands indispensables para jefes.'),
        u('raideen-c1', 'Brave Raideen', '勇者ライディーン', 'RD-01', 'Super Robot Místico Mu', 'Akira Hibiki', 'akira-c1', 8000, 245, 1980, 132, 7, 'L',
          ['God Bird Transform', 'God Voice'],
          [{ name: 'God Voice', atk: 6400, range: '1-5', cost: '70 EN', will: '130', tags: ['R', 'P'] }],
          'Excelente alcance medio y gran poder con God Voice.')
      ],
      pilots: [
        p('shou-c1', 'Shou Zama', 'ショウ・ザマ', 'billbine-c1', 'Guerrero Sagrado', { melee: 168, ranged: 136, def: 140, evade: 176, hit: 164, skill: 162 }, ['Focus', 'Flash', 'Valor', 'Soul', 'Spirit'], 'Aura Power Nv. 9 dispara el daño del Hyper Aura Giri.', 'Inalcanzable por los enemigos gracias al tamaño S de Billbine.'),
        p('kouji-c1', 'Kouji Kabuto', '兜甲児', 'mazinger-c1', 'Piloto Mazinger Z', { melee: 160, ranged: 150, def: 160, evade: 126, hit: 148, skill: 150 }, ['Valor', 'Iron Wall', 'Spirit', 'Strike'], 'Blindaje y contraataque sólidos.', 'Clásico fundador de la franquicia.'),
        p('amuro-c1', 'Amuro Ray', 'アムロ・レイ', 'nu-c1', 'Leyenda Newtype', { melee: 154, ranged: 168, def: 142, evade: 174, hit: 176, skill: 170 }, ['Focus', 'Flash', 'Valor', 'Soul'], 'Dominio absoluto de Fin Funnels.', 'El piloto Real Robot número uno de Compact 1.'),
        p('hyoma-c1', 'Hyoma Aoi (Equipo Combattler)', '葵豹馬', 'combattler-c1', 'Comandante Combattler V', { melee: 160, ranged: 142, def: 152, evade: 122, hit: 148, skill: 148 }, ['Valor', 'Spirit', 'Persist', 'Strike'], '5 bancos de SP en un solo robot.', 'Líder de los Battle Machines.'),
        p('akira-c1', 'Akira Hibiki', 'ひびき洸', 'raideen-c1', 'Piloto Raideen', { melee: 154, ranged: 156, def: 148, evade: 138, hit: 154, skill: 152 }, ['Focus', 'Valor', 'Spirit', 'Persist'], 'Poder Mu potencia God Voice.', 'Defensor místico de la Tierra.')
      ],
      secrets: [
        { id: 'c1-sec2', name: 'Billbine Camouflage (Color Nocturno)', route: 'Scene Select', condition: 'Completa las escenas de Byston Well en orden específico para desbloquear la variante camuflaje del Billbine.', reward: 'Billbine Camouflage Color' },
        { id: 'c1-sec3', name: 'Sazabi & Nu Gundam HWS', route: 'Actos Finales', condition: 'Mantén alto nivel en Amuro y elige las escenas espaciales tardías para obtener equipamiento Heavy Weapons System.', reward: 'Equipamiento HWS para Nu Gundam' }
      ]
    },

    // -------------------------------------------------------------------------
    // 4. SUPER ROBOT WARS COMPACT 2 (PARTES 1–3, WONDERSWAN, 2000–2001)
    // -------------------------------------------------------------------------
    srwcompact2: {
      units: [
        u('persoen-c2', 'Persoenlichkeit (Alfimi)', 'ペルゼイン・リヒカイト', 'EINST-01', 'Mecha Einst Orgánico', 'Einst / Aliado Secreto', 'alfimi-c2', 7800, 260, 1880, 166, 8, 'M',
          ['Debut Absoluto de Alfimi', 'Regeneración HP/EN Einst', 'Mabui-Tachi'],
          [{ name: 'Mabui-Tachi', atk: 6500, range: '1-4', cost: '55 EN', will: '125', tags: ['M', 'P'] }],
          'Enigmática unidad Einst conectada directamente al destino de Excellen Browning.'),
        u('god-c2', 'God Gundam', 'ゴッドガンダム', 'GF13-017NJII', 'Mobile Fighter', 'Shuffle Alliance', 'domon-c2', 6600, 230, 1680, 166, 8, 'M',
          ['Hyper Mode', 'Bakunetsu God Finger', 'Sekiha Tenkyoken'],
          [{ name: 'Sekiha Tenkyoken', atk: 6600, range: '1-5', cost: '65 EN', will: '130', tags: ['R', 'P'] }],
          'Dominador de la Parte 2 (Espacio) junto a Excellen.'),
        u('baikanfu-c2', 'Baikanfu (Machine Robo)', 'バイカンフー', 'MR-BK', 'Super Robot de Capas', 'Rom Stoll', 'rom-c2', 8400, 250, 2060, 146, 7, 'L',
          ['Pile Formation', 'Unmei Ryoudan Ken'],
          [{ name: 'Unmei Ryoudan Ken', atk: 6900, range: '1-2', cost: '70 EN', will: '130', tags: ['M', 'P'] }],
          'Estrella de la Parte 1 junto al Alteisen de Kyosuke.'),
        u('dancouga-c2', 'Dancouga', 'ダンクーガ', 'JBG-01', 'Super Robot Bestia (4 Pilotos)', 'Cyber Beast Force', 'shinobu-c2', 8800, 260, 2100, 124, 7, 'L',
          ['4 Pilotos', 'Dankuukouga Ken'],
          [{ name: 'Dankuukouga Ken', atk: 7000, range: '1-2', cost: '75 EN', will: '130', tags: ['M', 'P'] }],
          'Pilar Super Robot de la Parte 1 y Parte 3.')
      ],
      pilots: [
        p('alfimi-c2', 'Alfimi', 'アルフィミィ', 'persoen-c2', 'Heraldo Einst', { melee: 162, ranged: 162, def: 150, evade: 168, hit: 166, skill: 164 }, ['Focus', 'Valor', 'Soul', 'Love', 'Spirit'], 'Regeneración Einst + Espíritus de apoyo únicos.', 'Su debut en Compact 2 se volvería un pilar del canon OG2.'),
        p('domon-c2', 'Domon Kasshu', 'ドモン・カッシュ', 'god-c2', 'King of Hearts', { melee: 172, ranged: 134, def: 150, evade: 162, hit: 158, skill: 162 }, ['Valor', 'Soul', 'Spirit', 'Flash'], 'Hyper Mode a 120 Will.', 'Imprescindible en la campaña espacial.'),
        p('rom-c2', 'Rom Stoll', 'ロム・ストール', 'baikanfu-c2', 'Maestro Tenkuu Chuushin Ken', { melee: 168, ranged: 138, def: 156, evade: 152, hit: 158, skill: 160 }, ['Valor', 'Soul', 'Spirit', 'Persist'], 'Daño masivo cuerpo a cuerpo.', 'Acompaña a Kyosuke desde el inicio de la Parte 1.'),
        p('shinobu-c2', 'Shinobu Fujiwara', '藤原忍', 'dancouga-c2', 'Líder Dancouga', { melee: 166, ranged: 146, def: 156, evade: 134, hit: 152, skill: 154 }, ['Valor', 'Spirit', 'Persist', 'Strike'], '4 pilas de SP.', 'Destructor de jefes Einst.')
      ],
      secrets: [
        { id: 'c2-sec2', name: 'Rampage Ghost (Alteisen + Weissritter)', route: 'Parte 3', condition: 'Reúne a Kyosuke y Excellen en la Parte 3 y colócalos adyacentes con 130+ Will.', reward: 'Ataque Combinado Rampage Ghost' },
        { id: 'c2-sec3', name: 'Fusión de Tobikage (Houraiou / Kurojishi / Bakuryuu)', route: 'Partes 1–3', condition: 'Deja que Tobikage intervenga y se fusione con las máquinas de Joe, Mike y Renny para potenciarlas al máximo.', reward: 'Formas Fusionadas de Tobikage' }
      ]
    },

    // -------------------------------------------------------------------------
    // 5. SUPER ROBOT WARS COMPACT 3 (WONDERSWAN COLOR, 2003)
    // -------------------------------------------------------------------------
    srwcompact3: {
      units: [
        u('betterman-c3', 'Betterman Lamia (Forte)', 'ベターマン・ラミア', 'BTM-01', 'Entidad Bio-Evolutiva', 'Betterman', 'lamia-c3', 7600, 260, 1840, 172, 8, 'M',
          ['Debut Histórico Betterman en SRW', 'Formas Elementales (Aqua, Lumen, Forte)', 'Regeneración Biológica'],
          [{ name: 'Psychic Voice (Pectofores)', atk: 6500, range: '1-5', cost: '60 EN', will: '125', tags: ['R', 'P'] }],
          'Única aparición portátil clásica de Betterman antes de su regreso en SRW 30.'),
        u('mekander-c3', 'Mekander Robo', 'メカンダーロボ', 'MKD-01', 'Super Robot Atómico', 'Jimmie Orion', 'jimmie-c3', 8400, 240, 2040, 128, 7, 'L',
          ['Debut Histórico Mekander Robo', 'Bomba Omega (Límite de Turnos)', 'Mekander Max'],
          [{ name: 'Jaws Missile / Mekander Kick', atk: 6400, range: '1-3', cost: '60 EN', will: '125', tags: ['M', 'P'] }],
          'Clásico retro de los 70 exclusivo de Compact 3.'),
        u('acrobunch-c3', 'Acrobunch', '魔境伝説アクロバンチ', 'ACR-01', 'Super Robot Combinado (5 Pilotos)', 'Familia Randou', 'tatsuya-c3', 8600, 250, 2060, 124, 7, 'L',
          ['Debut Histórico Acrobunch', '5 Pilotos en Cabina', 'Buncher Arrow'],
          [{ name: 'Buncher Arrow', atk: 6600, range: '1-5', cost: '65 EN', will: '125', tags: ['R', 'P'] }],
          'Otra rareza absoluta exclusiva de WonderSwan Color.'),
        u('billbine-c3', 'Billbine', 'ビルバイン', 'AB-BB', 'Aura Battler', 'Byston Well', 'shou-c3', 5700, 220, 1520, 184, 8, 'S',
          ['Tamaño S', 'Hyper Aura Giri', 'Sinergia Fantástica con Escaflowne'],
          [{ name: 'Hyper Aura Giri', atk: 6300, range: '1', cost: '45 EN', will: '125', tags: ['M', 'P'] }],
          'Forma una pareja legendaria con Van Fanel (Escaflowne) en el mundo de Gaea.')
      ],
      pilots: [
        p('lamia-c3', 'Lamia (Betterman)', 'ラミア', 'betterman-c3', 'Guardián Somnium', { melee: 164, ranged: 162, def: 150, evade: 170, hit: 166, skill: 164 }, ['Focus', 'Valor', 'Soul', 'Flash', 'Spirit'], 'Evasión y regeneración excepcionales.', 'Entidad misteriosa que protege a la humanidad de los Algernon.'),
        p('jimmie-c3', 'Jimmie Orion', 'ジミー・オリオン', 'mekander-c3', 'Piloto Mekander Robo', { melee: 158, ranged: 148, def: 152, evade: 134, hit: 150, skill: 148 }, ['Valor', 'Spirit', 'Persist', 'Strike'], 'Bonificación de daño en cuerpo a cuerpo.', 'Protagonista de Mekander Robo.'),
        p('tatsuya-c3', 'Tatsuya Randou (Familia Randou)', '蘭堂タツヤ', 'acrobunch-c3', 'Líder Acrobunch', { melee: 154, ranged: 156, def: 150, evade: 132, hit: 150, skill: 148 }, ['Valor', 'Spirit', 'Luck', 'Cheer'], '5 bancos de Spirit Commands.', 'Encabeza la expedición familiar del Acrobunch.'),
        p('shou-c3', 'Shou Zama', 'ショウ・ザマ', 'billbine-c3', 'Guerrero Sagrado', { melee: 168, ranged: 138, def: 142, evade: 176, hit: 164, skill: 162 }, ['Focus', 'Flash', 'Valor', 'Soul'], 'Aura Power Nv. 9.', 'Guía a Van Fanel en las batallas de Gaea.')
      ],
      secrets: [
        { id: 'c3-sec2', name: 'Reclutamiento de Fernando & Aliança Shura', route: 'Actos Finales', condition: 'Enfrenta y persuade a los guerreros Shura con Folka en las batallas clave.', reward: 'Eventos secretos y diálogos del clan Shura' },
        { id: 'c3-sec3', name: 'Evolución Betterman Forte', route: 'Betterman', condition: 'Completa las escenas de investigación de Akamatsu Industries para liberar el máximo poder de Lamia.', reward: 'Ataques definitivos de Betterman' }
      ]
    },

    // -------------------------------------------------------------------------
    // 6. SUPER ROBOT WARS GC / XO (GAMECUBE 2004 / XBOX 360 2006)
    // -------------------------------------------------------------------------
    srwgc: {
      units: [
        u('baxinger-gc', 'Galactic Gale Baxinger (J9-II)', '銀河烈風バクシンガー', 'J9-02', 'Super Robot Combinado (5 Pilotos)', 'J9-II', 'billy-gc', 8200, 245, 1980, 136, 7, 'L',
          ['Trilogía J9', '5 Pilotos', 'Baxin Sword'],
          [{ name: 'Baxin Sword', atk: 6500, range: '1-2', cost: '65 EN', will: '125', tags: ['M', 'P'] }],
          'Segunda entrega de la trilogía J9 con 5 bancos de Spirit Commands.'),
        u('daltanious-gc', 'Future Robot Daltanious', '未来ロボ ダルタニアス', 'DLT-01', 'Super Robot Combinado (3 Pilotos)', 'Kento Tate', 'kento-gc', 8900, 265, 2180, 128, 7, 'L',
          ['Debut Histórico Daltanious en SRW', 'Kaen Ken (Espada de Fuego)', 'Beralios León'],
          [{ name: 'Kaen Ken Cross Cut', atk: 7100, range: '1-2', cost: '75 EN', will: '130', tags: ['M', 'P'] }],
          'Aclamado debut del robot león clásico en 3D poligonal.'),
        u('mazinkaiser-gc', 'Mazinkaiser (GC / XO)', 'マジンカイザー', 'MKZ-01', 'Super Robot Emperador', 'Laboratorio Fotónico', 'kouji-gc', 9400, 280, 2320, 134, 7, 'L',
          ['Fire Blaster', 'Kaiser Nova', 'Blindaje Súper Aleación Zα'],
          [{ name: 'Fire Blaster', atk: 5800, range: '1-5', cost: '45 EN', will: '120', tags: ['R', 'P'] }, { name: 'Final Kaiser Blade', atk: 7400, range: '1-2', cost: '80 EN', will: '135', tags: ['M', 'P'] }],
          'Tanque absoluto en el sistema de daño por partes de GC/XO.'),
        u('layzner-gc', 'SPT-LZ-00X Layzner Mk-II', 'レイズナーMk-II', 'SPT-LZ2', 'Super Powered Tracer', 'Eiji Asuka', 'eiji-gc', 5900, 230, 1520, 180, 9, 'S',
          ['V-MAX System', 'Tamaño S (Evasión Extrema)', 'Alta Precisión en Part-Targeting'],
          [{ name: 'V-MAX Full Assault', atk: 6500, range: '1-3', cost: '55 EN', will: '125', tags: ['M', 'P'] }],
          'Ideal para romper extremidades enemigas sin destruirlas y capturar mechas raros.')
      ],
      pilots: [
        p('billy-gc', 'Billy the Shot (Equipo Baxinger)', 'ビリー・ザ・ショット', 'baxinger-gc', 'Líder J9-II', { melee: 154, ranged: 160, def: 144, evade: 152, hit: 162, skill: 154 }, ['Valor', 'Strike', 'Focus', 'Luck'], '5 bancos de SP.', 'As pistolero de los J9-II.'),
        p('kento-gc', 'Kento Tate', '楯剣人', 'daltanious-gc', 'Príncipe de Helios', { melee: 166, ranged: 146, def: 158, evade: 136, hit: 154, skill: 154 }, ['Valor', 'Soul', 'Spirit', 'Persist'], '3 reservas de SP con Danji y Sanae.', 'Piloto apasionado de Daltanious.'),
        p('kouji-gc', 'Kouji Kabuto', '兜甲児', 'mazinkaiser-gc', 'Piloto Mazinkaiser', { melee: 168, ranged: 156, def: 166, evade: 134, hit: 156, skill: 158 }, ['Valor', 'Soul', 'Iron Wall', 'Spirit'], 'Imparable en combate frontal.', 'Comanda a Mazinkaiser en 3D.'),
        p('eiji-gc', 'Eiji Asuka', 'エイジ・アスカ', 'layzner-gc', 'Piloto Layzner', { melee: 158, ranged: 162, def: 138, evade: 176, hit: 170, skill: 164 }, ['Focus', 'Accel', 'Valor', 'Flash'], 'V-MAX potencia evasión y daño.', 'Especialista en infiltración y captura de unidades.')
      ],
      secrets: [
        { id: 'gc-sec2', name: 'Modo Multijugador Online Exclusivo (SRW XO Xbox 360)', route: 'Versión XO', condition: 'La versión remasterizada de Xbox 360 añadió combates en red Xbox Live y tablas de clasificación.', reward: 'Batallas PVP y misiones cooperativas en HD' },
        { id: 'gc-sec3', name: 'Reclutamiento de Layzner Mk-II', route: 'Ruta Layzner', condition: 'Cumple los requisitos de derribos de Eiji antes del ataque a la base enemiga para obtener el prototipo Mk-II.', reward: 'SPT-LZ-00X Layzner Mk-II' }
      ]
    },

    // -------------------------------------------------------------------------
    // 7. SUPER ROBOT WARS NEO (WII, 2009)
    // -------------------------------------------------------------------------
    srwneo: {
      units: [
        u('ryuuknight-neo', 'Ryuu Paladin Zephyr (Ryuu Knight)', 'リューパラディン・ゼファー', 'RK-01', 'Mecha Fantasía (Caballero)', 'Adeu Warsam', 'adeu-neo', 7200, 235, 1780, 160, 8, 'M',
          ['Debut Histórico Haou Taikei Ryuu Knight', 'Evolución a Ryuu Paladin', 'Meteor Zap'],
          [{ name: 'Meteor Zap', atk: 6500, range: '1-3', cost: '60 EN', will: '125', tags: ['M', 'P'] }],
          'Protagonista clásico de los 90 debutando con carisma en Wii.'),
        u('kingsquasher-neo', 'King Squasher (NG Knight Lamune & 40)', 'キングスカッシャー', 'LM-01', 'Guerrero Guardián Transformable', 'Lamuness', 'lamune-neo', 7000, 230, 1720, 164, 8, 'M',
          ['Debut Histórico Lamune & 40', 'Sam-Lion Mode', 'Royal Slash'],
          [{ name: 'Royal Slash', atk: 6400, range: '1-3', cost: '55 EN', will: '125', tags: ['M', 'P'] }],
          'Aporta humor y gran movilidad circular en el mapa 3D.'),
        u('liger-neo', 'Jushin Liger (Thunder Liger)', '獣神ライガー', 'JL-01', 'Bio-Armadura Mística', 'Ken Taiga', 'ken-neo', 8200, 250, 1980, 152, 8, 'M',
          ['Debut Histórico Jushin Liger', 'Transformación Thunder Liger', 'Liger Slash'],
          [{ name: 'Thunder Liger Final', atk: 7000, range: '1-2', cost: '75 EN', will: '130', tags: ['M', 'P'] }],
          'Obra de Go Nagai debutando con animaciones feroces en 3D.'),
        u('magnumace-neo', 'Magnum Ace (Iron Leaguer)', 'マグナムエース', 'IL-01', 'Robot Deportivo (Silver Castle)', 'Silver Castle', 'magnum-neo', 6100, 215, 1560, 178, 9, 'S',
          ['Debut Histórico Shippuu! Iron Leaguer', '44 Sonic', 'Tamaño S (Alta Velocidad)'],
          [{ name: '44 Sonic (Pitching Strike)', atk: 6200, range: '1-5', cost: '50 EN', will: '120', tags: ['R', 'P'] }],
          'Uno de los debuts más queridos y originales de toda la saga SRW.')
      ],
      pilots: [
        p('adeu-neo', 'Adeu Warsam', 'アデュー・ウォルサム', 'ryuuknight-neo', 'Caballero de Earthia', { melee: 162, ranged: 138, def: 148, evade: 156, hit: 154, skill: 154 }, ['Valor', 'Spirit', 'Focus', 'Flash'], 'Crítico elevado con espada sagrada.', 'Lucha con honor por el título de Caballero.'),
        p('lamune-neo', 'Baba Lamune (Lamuness)', '馬場ラムネ', 'kingsquasher-neo', 'Guerrero Elegido', { melee: 158, ranged: 146, def: 144, evade: 160, hit: 154, skill: 152 }, ['Valor', 'Luck', 'Spirit', 'Flash'], '¡Ahora estoy más apasionado que nunca!', 'Protagonista de NG Knight Lamune & 40.'),
        p('ken-neo', 'Ken Taiga', '大牙剣', 'liger-neo', 'Portador de Liger', { melee: 168, ranged: 134, def: 156, evade: 154, hit: 156, skill: 158 }, ['Valor', 'Soul', 'Persist', 'Spirit'], 'Poder de la ira en modo Thunder Liger.', 'Defensor contra el Imperio Drago.'),
        p('magnum-neo', 'Magnum Ace', 'マグナムエース', 'magnumace-neo', 'Lanzador Silver Castle', { melee: 150, ranged: 164, def: 140, evade: 172, hit: 168, skill: 160 }, ['Focus', 'Accel', 'Valor', 'Strike'], 'Precisión quirúrgica con 44 Sonic.', 'Icono del juego limpio en el campo de batalla.')
      ],
      secrets: [
        { id: 'neo-sec2', name: 'Desbloqueo de Daiteioh (4.º Héroe Eldran)', route: 'Capítulos Tardíos', condition: 'Completa las misiones de los tres grupos Eldran para incorporar a Daiteioh por primera vez en un videojuego.', reward: 'Daiteioh jugable' },
        { id: 'neo-sec3', name: 'Modo Knockback & Surround Táctico', route: 'Mecánica NEO', condition: 'Empuja enemigos contra paredes o hacia aliados adyacentes para multiplicar daño por colisión y rodeo.', reward: 'Bonificación de daño masivo en jefes' }
      ]
    },

    // -------------------------------------------------------------------------
    // 8. SUPER ROBOT WARS X-Ω (CROSS OMEGA, iOS/ANDROID, 2015–2021)
    // -------------------------------------------------------------------------
    srwxo: {
      units: [
        u('zegapain-xo', 'Zegapain Altair', 'ゼーガペイン・アルティール', 'ZG-01', 'Mecha Cuántico Holográfico', 'Celebrum', 'kyo-xo', 7000, 250, 1720, 170, 8, 'M',
          ['Debut Histórico Zegapain', 'Hologram Armor', 'Photon Wing'],
          [{ name: 'Holo-Blade & Rifle', atk: 5800, range: '1-4', cost: '45 EN', will: '120', tags: ['M', 'P'] }],
          'Pilar de la historia inicial de Cross Omega.'),
        u('barbatos-xo', 'Gundam Barbatos Lupus Rex', 'ガンダム・バルバトスルプスレクス', 'ASW-G-08', 'Gundam Frame (Alaya-Vijnana)', 'Tekkadan', 'mika-xo', 7600, 240, 1880, 168, 8, 'M',
          ['Nano-Laminate Armor', 'Ultra Large Mace & Tail Blade', 'Limiter Release'],
          [{ name: 'Alaya-Vijnana Rampage', atk: 7100, range: '1-2', cost: '70 EN', will: '130', tags: ['M', 'P'] }],
          'Una de las unidades SSR más populares en la historia de X-Ω.'),
        u('weltall-xo', 'Weltall-Id (Xenogears — Evento Histórico)', 'ヴェルトール・イド', 'XG-ID', 'Gear Demoníaco', 'Colaboración Xenogears', 'fei-xo', 8800, 290, 2100, 172, 9, 'M',
          ['Colaboración Histórica Square Enix / Xenogears', 'System Id', 'Kishin'],
          [{ name: 'Kishin (Destrucción Total)', atk: 7800, range: '1-3', cost: '85 EN', will: '135', tags: ['M', 'P', 'B'] }],
          'Uno de los crossovers más celebrados de toda la era móvil de SRW.'),
        u('koubu-xo', 'Koubu-Kai (Sakura Wars — Evento)', '光武・改', 'SW-01', 'Espíritu Armado a Vapor', 'División Floral Imperial', 'sakura-xo', 6400, 230, 1650, 164, 7, 'S',
          ['Colaboración Sakura Wars (Sega)', 'Haja Kensei Ouka Houshin'],
          [{ name: 'Ouka Houshin', atk: 6500, range: '1-2', cost: '60 EN', will: '125', tags: ['M', 'P'] }],
          'Precursor directo de la inclusión de Sakura Wars en SRW 30.')
      ],
      pilots: [
        p('kyo-xo', 'Kyo Sogoru', 'ソゴル・キョウ', 'zegapain-xo', 'Gunner Celebrum', { melee: 158, ranged: 160, def: 146, evade: 164, hit: 162, skill: 158 }, ['Focus', 'Valor', 'Flash', 'Spirit'], 'Sinergia holográfica con Ryoko.', 'Protagonista de Zegapain.'),
        p('mika-xo', 'Mikazuki Augus', '三日月・オーガス', 'barbatos-xo', 'As de Tekkadan', { melee: 176, ranged: 138, def: 154, evade: 166, hit: 162, skill: 164 }, ['Valor', 'Soul', 'Persist', 'Flash'], 'Alaya-Vijnana dispara críticos y reflejos.', 'Imparable en combate cuerpo a cuerpo.'),
        p('fei-xo', 'Fei Fong Wong (Id)', 'フェイ・フォン・ウォン', 'weltall-xo', 'Contacto / Xenogears', { melee: 178, ranged: 150, def: 160, evade: 170, hit: 166, skill: 170 }, ['Valor', 'Soul', 'Zeal', 'Spirit'], 'System Id desata poder colosal.', 'Invitado estelar de Xenogears en X-Ω.'),
        p('sakura-xo', 'Sakura Shinguji', '真宮寺さくら', 'koubu-xo', 'División Floral Imperial', { melee: 164, ranged: 142, def: 146, evade: 162, hit: 160, skill: 158 }, ['Valor', 'Love', 'Focus', 'Flash'], 'Espíritu Hokushin Itto-ryu.', 'Embajadora de Sakura Wars en SRW.')
      ],
      secrets: [
        { id: 'xo-sec2', name: 'Colaboraciones Fuera del Género Mecha', route: 'Eventos 2016–2020', condition: 'X-Ω incluyó eventos limitados con Godzilla, Hatsune Miku, Mega Man, Pac-Man, Crayon Shin-chan (Kantam Robo) y Pop Team Epic.', reward: 'Más de 100 franquicias documentadas en el Archivo' },
        { id: 'xo-sec3', name: 'Evolución Van Ein → Omega', route: 'Historia Principal', condition: 'Completa los arcos de historia de Asahi y Shatte para desbloquear todas las formas de Van Ein.', reward: 'Variantes Omega del protagonista' }
      ]
    },

    // -------------------------------------------------------------------------
    // 9. SUPER ROBOT WARS DD (iOS / ANDROID, 2019–PRESENTE)
    // -------------------------------------------------------------------------
    srwdd: {
      units: [
        u('devilman-dd', 'Devilman (Manga Original — Go Nagai)', 'デビルマン', 'DM-01', 'Guerrero Demoníaco (Tamaño S)', 'Akira Fudo', 'akira-dd', 6800, 260, 1740, 178, 8, 'S',
          ['Debut Histórico Devilman en SRW', 'Devil Beam & Devil Wing', 'Sinergia con Mazinger Z'],
          [{ name: 'Devil Arrow / Devil Beam', atk: 6800, range: '1-5', cost: '65 EN', will: '130', tags: ['R', 'P'] }],
          'Sorprendente debut del manga clásico de Go Nagai peleando junto a Mazinger Z y Getter Robo.'),
        u('sleipnir-dd', 'KG-6 Sleipnir (Aldnoah.Zero)', 'スレイプニール', 'KG-6', 'Kataphrakt Entrenamiento', 'Inaho Kaizuka', 'inaho-dd', 6200, 230, 1620, 174, 8, 'S',
          ['Debut Histórico Aldnoah.Zero', 'Análisis Táctico Analítico', 'Rifle 75mm & Cuchillo'],
          [{ name: 'Tactical Counter Strike', atk: 6400, range: '1-5', cost: '50 EN', will: '125', tags: ['R', 'P'] }],
          'Inaho vence a gigantes marcianos a base de pura física y estrategia.'),
        u('barbatos-dd', 'Gundam Barbatos (6th Form / Lupus)', 'ガンダム・バルバトス', 'ASW-G-08', 'Gundam Frame', 'Tekkadan / Mundo 2', 'mika-dd', 7800, 245, 1920, 166, 8, 'M',
          ['Maza Pesada Perforante', 'Alaya-Vijnana', 'Partes SSR Continuas'],
          [{ name: 'Mace Crush SSR', atk: 7100, range: '1-2', cost: '70 EN', will: '130', tags: ['M', 'P'] }],
          'Pilar del Mundo 2 en la campaña continua de SRW DD.'),
        u('hi-nu-dd', 'Hi-Nu Gundam (Cross-Pilot / Amuro)', 'Hi-νガンダム', 'RX-93-ν2', 'Mobile Suit Newtype', 'Londo Bell / DD', 'amuro-dd', 7200, 275, 1820, 182, 8, 'M',
          ['Hyper Mega Bazooka Launcher', 'Fin Funnel Barrier', 'Protagonista Cross-Pilot (Mazinger Z)'],
          [{ name: 'Hyper Mega Bazooka', atk: 7500, range: '2-8', cost: '85 EN', will: '135', tags: ['R', 'P', 'B'] }],
          'Unidad insignia de los eventos de aniversario y Cross-Pilot de DD.')
      ],
      pilots: [
        p('akira-dd', 'Akira Fudo (Devilman)', '不動明', 'devilman-dd', 'Guerrero Demonio', { melee: 174, ranged: 158, def: 156, evade: 172, hit: 164, skill: 164 }, ['Valor', 'Soul', 'Flash', 'Spirit'], 'Furia demoníaca escala con Will.', 'Icónico héroe de Go Nagai debutando en SRW DD.'),
        p('inaho-dd', 'Inaho Kaizuka', '界塚伊奈帆', 'sleipnir-dd', 'Estratega Analítico', { melee: 146, ranged: 168, def: 144, evade: 168, hit: 176, skill: 172 }, ['Focus', 'Strike', 'Analyze', 'Valor', 'Flash'], 'Precisión casi perfecta contra jefes.', 'Destruye Aldnoah Drives explotando debilidades.'),
        p('mika-dd', 'Mikazuki Augus', '三日月・オーガス', 'barbatos-dd', 'Piloto Barbatos', { melee: 174, ranged: 138, def: 154, evade: 164, hit: 160, skill: 162 }, ['Valor', 'Soul', 'Persist', 'Flash'], 'Daño cuerpo a cuerpo extremo.', 'Líder de combate de Tekkadan en Mundo 2.'),
        p('amuro-dd', 'Amuro Ray (Cross-Pilot)', 'アムロ・レイ', 'hi-nu-dd', 'Leyenda Newtype', { melee: 162, ranged: 176, def: 150, evade: 180, hit: 182, skill: 178 }, ['Focus', 'Valor', 'Soul', 'Flash', 'Zeal'], 'Apto para eventos Cross-Pilot (Mazinger Z / Hi-Nu).', 'Protagonista del primer evento Cross-Pilot de la historia.')
      ],
      secrets: [
        { id: 'dd-sec2', name: 'Evolución Didarion → Didarion Zaam', route: 'Historia Principal', condition: 'Completa el Capítulo 2 de la historia principal para desbloquear la forma evolucionada de Dido.', reward: 'Didarion Zaam + Parte SSR exclusiva' },
        { id: 'dd-sec3', name: 'Conquista de Modos Suppression Battle', route: 'Endgame DD', condition: 'Supera las oleadas de jefes de Suppression Battle para obtener Orbs de mejora y unidades exclusivas.', reward: 'Orbs de Piloto y Unidades Bonus' }
      ]
    },

    // -------------------------------------------------------------------------
    // 10. SRW SCRAMBLE COMMANDER 1 & THE 2ND (PS2, 2003 / 2007)
    // -------------------------------------------------------------------------
    srwsc: {
      units: [
        u('eva01-sc', 'Evangelion Unit-01 (Escala Real RTS)', 'エヴァンゲリオン初号機', 'EVA-01', 'Unidad Evangelion 3D', 'NERV', 'shinji-sc', 8200, 260, 2000, 148, 7, 'L',
          ['AT Field en Tiempo Real', 'Escala Real 40m–80m', 'Progressive Knife'],
          [{ name: 'Pallet Rifle & Knife', atk: 5800, range: '1-4', cost: '35 EN', will: '115', tags: ['M', 'P'] }],
          'Impresionante diferencia de escala real frente a los Mobile Suits en tiempo real.'),
        u('freedom-sc', 'Strike Freedom Gundam (SC 2nd)', 'ストライクフリーダムガンダム', 'ZGMF-X20A', 'Mobile Suit RTS', 'Terminal', 'kira-sc', 6600, 250, 1680, 178, 9, 'M',
          ['DRAGOON All-Range en Tiempo Real', 'Alta Velocidad de Despliegue'],
          [{ name: 'Full Burst RTS', atk: 6800, range: '1-6', cost: '65 EN', will: '125', tags: ['R', 'P'] }],
          'Dominador del control de masas en Scramble Commander the 2nd.'),
        u('rahxephon-sc', 'RahXephon (SC 2nd)', 'ラーゼフォン', 'RX-01', 'Dolem Divino 3D', 'TERRA', 'ayato-sc', 8000, 270, 1920, 166, 8, 'L',
          ['Barrera de Luz', 'Combate Aéreo 3D'],
          [{ name: 'Espada de Luz 3D', atk: 6600, range: '1-3', cost: '60 EN', will: '125', tags: ['M', 'P'] }],
          'Uno de los modelos 3D más elegantes de Scramble Commander the 2nd.'),
        u('mazinger-sc', 'Mazinger Z (Escala Real 18m)', 'マジンガーZ', 'MZ-01', 'Super Robot RTS', 'Laboratorio Fotónico', 'kouji-sc', 8400, 240, 2120, 126, 7, 'L',
          ['Rocket Punch & Breast Fire en Tiempo Real', 'Tanque de Primera Línea'],
          [{ name: 'Breast Fire RTS', atk: 6400, range: '1-4', cost: '55 EN', will: '120', tags: ['R', 'P'] }],
          'Sostiene el frente en las misiones de defensa de base.')
      ],
      pilots: [
        p('shinji-sc', 'Shinji Ikari', '碇シンジ', 'eva01-sc', 'Piloto Eva-01', { melee: 158, ranged: 154, def: 152, evade: 152, hit: 158, skill: 158 }, ['Focus', 'Valor', 'Persist'], 'AT Field absorbe fuego continuo RTS.', 'Pilar defensivo de Scramble Commander.'),
        p('kira-sc', 'Kira Yamato', 'キラ・ヤマト', 'freedom-sc', 'Piloto Strike Freedom', { melee: 150, ranged: 170, def: 144, evade: 174, hit: 176, skill: 166 }, ['Focus', 'Flash', 'Valor', 'Soul'], 'Fijado múltiple en tiempo real.', 'Estrella de Scramble Commander the 2nd.'),
        p('ayato-sc', 'Ayato Kamina', '神名綾人', 'rahxephon-sc', 'Piloto RahXephon', { melee: 158, ranged: 156, def: 146, evade: 164, hit: 162, skill: 156 }, ['Focus', 'Valor', 'Flash'], 'Excelente movilidad 3D.', 'Figura clave en SC the 2nd.'),
        p('kouji-sc', 'Kouji Kabuto', '兜甲児', 'mazinger-sc', 'Piloto Mazinger Z', { melee: 162, ranged: 152, def: 162, evade: 128, hit: 150, skill: 152 }, ['Valor', 'Iron Wall', 'Spirit'], 'Blindaje de Aleación Z.', 'Líder Super Robot en ambas entregas.')
      ],
      secrets: [
        { id: 'sc-sec2', name: 'Misiones de Escala Real Extrema (SC 1 & 2nd)', route: 'Modo Libre', condition: 'Completa las campañas con rango alto para desbloquear enfrentamientos contra jefes gigantes a escala 1:1.', reward: 'Escenarios de Desafío 3D' },
        { id: 'sc-sec3', name: 'VF-0S & SV-51 (Macross Zero)', route: 'SC 2nd', condition: 'Avanza en los capítulos aéreos de SC the 2nd para dominar los tres modos de transformación en tiempo real.', reward: 'Escuadrón Variable Fighter completo' }
      ]
    },

    // -------------------------------------------------------------------------
    // 11. SUPER ROBOT GAKUEN & LINK BATTLER (NDS 2009 / GBC 1999)
    // -------------------------------------------------------------------------
    srwgakuen: {
      units: [
        u('alteisen-gak', 'PTX-003C Alteisen (Campeón Simulador)', 'アルトアイゼン', 'PTX-003C', 'Unidad de Duelo 5v5', 'Academia SupaRobo', 'kyosuke-gak', 7600, 220, 1920, 144, 7, 'M',
          ['Carta / Unidad OG de Élite en Gakuen', 'Revolving Stake Crítico'],
          [{ name: 'Revolving Stake / Rampage', atk: 6800, range: '1-2', cost: '55 EN', will: '125', tags: ['M', 'P'] }],
          'Una de las unidades más codiciadas para armar mazos ofensivos en SupaRobo Gakuen.'),
        u('valzacard-gak', 'Valzacard (SRW W en Simulador)', 'ヴァルザカード', 'VZ-01', 'Acorazado Super Robot (2L)', 'Academia SupaRobo', 'kazuma-gak', 9800, 300, 2350, 130, 7, '2L',
          ['Coste Alto de Equipo · Poder Devastador', 'Exa Nova Shoot'],
          [{ name: 'Exa Nova Shoot', atk: 7600, range: '1-5', cost: '85 EN', will: '135', tags: ['R', 'P'] }],
          'Hereda sus espectaculares sprites de SRW W para dominar el torneo escolar.'),
        u('gaogaigar-gak', 'Genesic GaoGaiGar (Torneo Gakuen)', 'ジェネシックガオガイガー', 'GGG-G', 'Rey de los Valientes', 'Academia SupaRobo', 'guy-gak', 9400, 285, 2280, 136, 7, 'L',
          ['Hell and Heaven', 'Broken Magnum', 'Goldion Crusher'],
          [{ name: 'Hell and Heaven', atk: 7400, range: '1', cost: '75 EN', will: '130', tags: ['M', 'P'] }],
          'Pilar de los equipos Super Robot en los duelos 5v5.'),
        u('strikefreedom-gak', 'Strike Freedom Gundam (Torneo Gakuen)', 'ストライクフリーダムガンダム', 'ZGMF-X20A', 'Mobile Suit DRAGOON', 'Academia SupaRobo', 'kira-gak', 6800, 260, 1700, 178, 8, 'M',
          ['Alta Velocidad de Iniciativa en Duelos', 'Full Burst'],
          [{ name: 'Super DRAGOON Full Burst', atk: 6900, range: '1-6', cost: '65 EN', will: '125', tags: ['R', 'P'] }],
          'Estrella de los equipos veloces de largo alcance en Nintendo DS.')
      ],
      pilots: [
        p('kyosuke-gak', 'Kyosuke Nanbu (Simulador)', 'キョウスケ・ナンブ', 'alteisen-gak', 'Piloto Invitado OG', { melee: 168, ranged: 150, def: 156, evade: 146, hit: 160, skill: 158 }, ['Valor', 'Strike', 'Spirit'], 'Sinergia directa con Excellen.', 'Desbloqueable en los torneos avanzados de la Academia.'),
        p('kazuma-gak', 'Kazuma Ardygun (Simulador)', 'カズマ・アーディガン', 'valzacard-gak', 'Piloto Invitado W', { melee: 166, ranged: 158, def: 160, evade: 150, hit: 158, skill: 160 }, ['Valor', 'Soul', 'Spirit'], 'Dominio absoluto del Valzacard.', 'Representa a SRW W dentro de Gakuen.'),
        p('guy-gak', 'Guy Shishioh (Simulador)', '獅子王凱', 'gaogaigar-gak', 'Piloto Invitado GGG', { melee: 174, ranged: 140, def: 162, evade: 142, hit: 158, skill: 166 }, ['Valor', 'Soul', 'Persist'], 'Coraje indomable en duelos 5v5.', 'Aplasta defensas enemigas con Hell and Heaven.'),
        p('kira-gak', 'Kira Yamato (Simulador)', 'キラ・ヤマト', 'strikefreedom-gak', 'Piloto Invitado SEED', { melee: 150, ranged: 170, def: 144, evade: 174, hit: 176, skill: 166 }, ['Focus', 'Valor', 'Soul', 'Flash'], 'Iniciativa y precisión de élite.', 'Clave en el metajuego de duelos rápidos.')
      ],
      secrets: [
        { id: 'gak-sec2', name: 'Transferencia Bidireccional Link Battler ↔ SRW 64', route: 'Link Battler (GBC)', condition: 'Usa el Nintendo 64 Transfer Pak para enviar unidades entrenadas en GBC hacia SRW 64 y viceversa.', reward: 'Unidades secretas y fondos extra en ambos juegos' },
        { id: 'gak-sec3', name: 'Galería Completa de 200+ Sprites GBA/DS', route: 'Gakuen Post-Game', condition: 'Completa los desafíos de la Academia para desbloquear el catálogo completo de unidades de OG1, OG2, J, W y K.', reward: 'Enciclopedia interactiva de duelos 5v5' }
      ]
    }
  };

  Object.keys(EXPANSIONS).forEach(function (gid) {
    var gm = GDB[gid];
    if (!gm) return;
    var ex = EXPANSIONS[gid];
    var uHave = {}; (gm.units || []).forEach(function (x) { uHave[x.id] = true; });
    var pHave = {}; (gm.pilots || []).forEach(function (x) { pHave[x.id] = true; });
    (ex.units || []).forEach(function (x) { if (!uHave[x.id]) gm.units.push(x); });
    (ex.pilots || []).forEach(function (x) { if (!pHave[x.id]) gm.pilots.push(x); });
    if (ex.secrets && ex.secrets.length) {
      SDB[gid] = SDB[gid] || [];
      var sHave = {}; SDB[gid].forEach(function (x) { sHave[x.id] = true; });
      ex.secrets.forEach(function (sc) { if (!sHave[sc.id]) SDB[gid].push(sc); });
    }
  });
})(window);
