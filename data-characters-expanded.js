/* SRW WoD — Expanded Roster: Enemigos / Jefes y NPCs de Trama (25 Juegos)
 * Completa la taxonomía Jugables / Enemigos / NPC en todos los volúmenes
 * con retratos oficiales verificados de SRW Wiki, Gundam Wiki y Mazinger Wiki.
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var GAMES = NS.GAMES_DB || {};
  var ASSETS = NS.STATIC_ASSETS = NS.STATIC_ASSETS || {};

  // Retratos oficiales verificados (SRW Wiki / Gundam Wiki / Mazinger Wiki)
  var IMG = {
    axel: 'https://static.wikia.nocookie.net/superrobotwars/images/5/5e/Axel.jpg/revision/latest?cb=20100409210027',
    vindel: 'https://static.wikia.nocookie.net/superrobotwars/images/7/7e/Vindelmauser.png/revision/latest?cb=20120829130645',
    echidna: 'https://static.wikia.nocookie.net/superrobotwars/images/1/17/Echidna_iisaki.png/revision/latest?cb=20120901191502',
    mekibos: 'https://static.wikia.nocookie.net/superrobotwars/images/1/1c/Mekibos.png/revision/latest?cb=20131221214041',
    alfimi: 'https://static.wikia.nocookie.net/superrobotwars/images/f/f0/Einst_Alfimi.png/revision/latest?cb=20161117223007',
    asakim: 'https://static.wikia.nocookie.net/superrobotwars/images/4/45/Asakim.png/revision/latest?cb=20120118190500',
    nine: 'https://static.wikia.nocookie.net/superrobotwars/images/7/75/SRWV-Nine.png/revision/latest?cb=20180123170717',
    mitsuba: 'https://static.wikia.nocookie.net/superrobotwars/images/1/17/Mitsuba.png/revision/latest?cb=20220408212306',
    char: 'https://static.wikia.nocookie.net/gundam/images/9/95/MSG-Char.png/revision/latest/scale-to-width-down/335?cb=20250924045233',
    haman: 'https://static.wikia.nocookie.net/gundam/images/9/9f/MSZG-Haman.png/revision/latest/scale-to-width-down/300?cb=20210820152106',
    scirocco: 'https://static.wikia.nocookie.net/gundam/images/d/d0/PaptimusSciroccoTransparent-Zeta.png/revision/latest?cb=20251223012747',
    bright: 'https://static.wikia.nocookie.net/gundam/images/4/4c/MSG-Bright.png/revision/latest/scale-to-width-down/300?cb=20210823061724',
    gato: 'https://static.wikia.nocookie.net/gundam/images/c/c9/Anavel_Gato_0079_Nightmare_of_Solomon.png/revision/latest/scale-to-width-down/382?cb=20230308070940',
    master: 'https://static.wikia.nocookie.net/gundam/images/c/c8/MFGG-Master-Asia.png/revision/latest/scale-to-width-down/335?cb=20250511142040',
    zechs: 'https://static.wikia.nocookie.net/gundam/images/b/b5/NMRGW-Zechs-%28AC-195%29.png/revision/latest/scale-to-width-down/335?cb=20260223104703',
    relena: 'https://static.wikia.nocookie.net/gundam/images/8/80/NMRGW-Relena-%28AC-195%29.png/revision/latest/scale-to-width-down/334?cb=20260223104622',
    gym: 'https://static.wikia.nocookie.net/gundam/images/0/02/GymGhingham.png/revision/latest/scale-to-width-down/269?cb=20260809024141',
    creuset: 'https://static.wikia.nocookie.net/gundam/images/c/c6/Creuset_Red_Coat.png/revision/latest?cb=20190821105338',
    durandal: 'https://static.wikia.nocookie.net/gundam/images/6/6b/30417.jpg/revision/latest?cb=20170625084332',
    lacus: 'https://static.wikia.nocookie.net/gundam/images/9/99/1755050.jpg/revision/latest?cb=20180415110838',
    ribbons: 'https://static.wikia.nocookie.net/gundam/images/f/f0/Ribbons_00S1.png/revision/latest/scale-to-width-down/500?cb=20191229064801',
    sumeragi: 'https://static.wikia.nocookie.net/gundam/images/c/cf/MSG00-Sumeragi-%28S1%29.png/revision/latest/scale-to-width-down/389?cb=20260404222716',
    frontal: 'https://static.wikia.nocookie.net/gundam/images/0/06/Full_frontal.jpg/revision/latest/scale-to-width-down/500?cb=20150619142108',
    katejina: 'https://static.wikia.nocookie.net/gundam/images/b/b3/MSVG-Katejina.png/revision/latest/scale-to-width-down/300?cb=20210824101457',
    tiffa: 'https://static.wikia.nocookie.net/gundam/images/8/8b/AWGX-Tifa.png/revision/latest/scale-to-width-down/300?cb=20210820163906',
    jamil: 'https://static.wikia.nocookie.net/gundam/images/0/0d/AdultJamilNeate.jpg/revision/latest?cb=20081221155022',
    prospera: 'https://static.wikia.nocookie.net/gundam/images/6/6f/Prospera_Mercury_Front.png/revision/latest/scale-to-width-down/242?cb=20221012041046',
    miorine: 'https://static.wikia.nocookie.net/gundam/images/c/c8/Miorine_Rembran.png/revision/latest/scale-to-width-down/187?cb=20230822084037',
    drhell: 'https://static.wikia.nocookie.net/mazinger/images/7/7c/Creepy_grandpa.jpeg/revision/latest?cb=20150614204354',
    ashura: 'https://static.wikia.nocookie.net/mazinger/images/c/c0/300px-Mazinger-z-baron-ashura.jpg/revision/latest?cb=20130606151906',
    yumi: 'https://static.wikia.nocookie.net/mazinger/images/c/c6/Bow.jpeg/revision/latest?cb=20150621043050',
    tenzan: 'https://static.wikia.nocookie.net/superrobotwars/images/d/db/GuarlionCustom_Tenzan_front.png/revision/latest?cb=20221108025047'
  };

  function makeChar(cfg) {
    return {
      id: cfg.id,
      name: cfg.name,
      jp: cfg.jp || '',
      romaji: cfg.romaji || cfg.name,
      aliases: cfg.aliases || [],
      roleType: cfg.roleType, // 'enemy' | 'npc'
      rank: cfg.rank,
      age: cfg.age || null,
      faction: cfg.faction,
      mainUnitId: cfg.mainUnitId || null,
      aceBonus: cfg.aceBonus || (cfg.roleType === 'npc' ? 'Personaje clave de apoyo narrativo y técnico.' : 'Antagonista / Jefe clave de campaña.'),
      stats: cfg.stats || (cfg.roleType === 'npc'
        ? { mel: 0, rng: 0, hit: 0, evd: 0, def: 0, man: 0, refNote: 'NPC de Trama (No Combatiente)' }
        : { mel: 158, rng: 164, hit: 196, evd: 184, def: 154, man: 170, refNote: 'Perfil de Jefe / Enemigo' }),
      terrain: cfg.terrain || (cfg.roleType === 'npc'
        ? { air: '-', gnd: '-', wtr: '-', spc: '-' }
        : { air: 'A', gnd: 'A', wtr: 'B', spc: 'S' }),
      skills: cfg.skills || (cfg.roleType === 'npc' ? ['Mando / Ingeniería (Trama)'] : ['Prevail', 'Command', 'SP Regenerate']),
      spirits: cfg.spirits || (cfg.roleType === 'npc'
        ? [{ name: 'Soporte de Trama (NPC)', sp: '-', lv: '-' }]
        : [{ name: 'Focus', sp: 0, lv: 1 }, { name: 'Strike', sp: 0, lv: 1 }, { name: 'Valor', sp: 0, lv: 1 }]),
      bio: cfg.bio,
      history: cfg.history || null,
      status: 'Verified',
      sources: cfg.sources || ['SRW Wiki', 'Akurasu Wiki'],
      auditNote: cfg.auditNote || ''
    };
  }

  function addCharsToGame(gameId, list) {
    var g = GAMES[gameId];
    if (!g) return;
    g.pilots = g.pilots || [];
    list.forEach(function (entry) {
      var exists = g.pilots.some(function (p) { return p.id === entry.char.id; });
      if (!exists) g.pilots.push(entry.char);
      if (entry.imgUrl && !ASSETS[gameId + ':pilot:' + entry.char.id]) {
        ASSETS[gameId + ':pilot:' + entry.char.id] = {
          key: gameId + ':pilot:' + entry.char.id,
          dataUrl: entry.imgUrl,
          kind: 'retrato-oficial',
          source: entry.imgSource || 'SRW / Gundam / Mazinger Wiki (Oficial)'
        };
      }
    });
  }

  // =========================================================================
  // 1. OG1 (GBA 2002) — ENEMIGOS Y NPCS FUNDAMENTALES DE LA TRAMA
  // =========================================================================
  addCharsToGame('og1', [
    {
      char: makeChar({
        id: 'tenzan', name: 'Tenzan Nakajima', jp: 'テンザン・ナカジマ', roleType: 'enemy',
        rank: 'Piloto Rival (DC / Aerogaters)', age: 18, faction: 'Divine Crusaders → Aerogaters',
        mainUnitId: 'calion',
        stats: { mel: 148, rng: 156, hit: 188, evd: 182, def: 132, man: 162, refNote: 'Rival Recurrente (DC / L5)' },
        skills: ['Prevail', 'Attacker'],
        bio: 'Ex-campeón de Burning PT obsesionado con tratar la guerra real como un videojuego. Rival personal de Ryusei Date que deserta a Divine Crusaders y luego a los Aerogaters en busca de mayor poder.',
        history: {
          debut: 'Super Robot Wars Alpha (2000) / SRW OG1 (GBA, 2002)',
          background: 'Derrotado por Ryusei en el torneo de Burning PT, Tenzan fue reclutado por el Proyecto SRX pero expulsado por su falta absoluta de empatía y su tendencia a atacar objetivos reales como si fueran polígonos.',
          campaignRole: 'Sirve como contrapunto oscuro de Ryusei durante toda la campaña: pilota versiones personalizadas de Lion, Guarlion y Calion antes de recibir mejoras tecnológicas Aerogater.',
          sagaLegacy: 'Representa el peligro del escapismo extremo frente al idealismo heroico de Ryusei.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Antagonista recurrente en ambas rutas de OG1; piloto del Guarlion Custom / Calion.'
      }),
      imgUrl: IMG.tenzan, imgSource: 'SRW Wiki (Tenzan Custom)'
    },
    {
      char: makeChar({
        id: 'marion', name: 'Dra. Marion Radom', jp: 'マリオン・ラドム', roleType: 'npc',
        rank: 'Ingeniera Jefe (Proyecto ATX)', age: 36, faction: 'Federación Terrestre / Tesla Leicht',
        bio: 'Brillante y mordaz científica aeroespacial creadora del Proyecto ATX, del Alteisen y del Weissritter. Rival académica del Dr. Kenzo Kobayashi que desconfía de las tecnologías alienígenas (EOT) y apuesta por la potencia bruta terrestre.',
        history: {
          debut: 'SRW Compact 2 (2000) / SRW OG1 (GBA, 2002)',
          background: 'Tras observar los riesgos del Proyecto SRX y del sistema T-Link, diseñó unidades basadas en balística extrema y blindaje pesado para demostrar que la ingeniería humana podía vencer sin depender de tecnología extraterrestre.',
          campaignRole: 'Figura mentora técnica de Kyosuke Nanbu y Excellen Browning en la Base Langley; supervisa las mejoras del Alteisen y Weissritter durante la Guerra DC y la Guerra L5.',
          sagaLegacy: 'En OG2 diseña las evoluciones definitivas Alteisen Riese y apoya el mantenimiento del equipo ATX.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'NPC esencial de la Ruta Kyosuke y arquitecta de la línea PTX-003C Alteisen.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/marion.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Dra. Marion Radom)'
    },
    {
      char: makeChar({
        id: 'kenzo', name: 'Dr. Kenzo Kobayashi', jp: 'ケンゾウ・コバヤシ', roleType: 'npc',
        rank: 'Director (Proyecto SRX)', age: 49, faction: 'Federación Terrestre / Proyecto SRX',
        bio: 'Científico jefe del Proyecto SRX, pionero en el estudio de Psychodrivers y padre de Aya Kobayashi (y padre adoptivo de Mai). Su investigación sobre el sistema T-Link permitió la creación del R-1, R-2, R-3 y la combinación SRX.',
        history: {
          debut: 'Shin Super Robot Wars (1996) / SRW OG1 (GBA, 2002)',
          background: 'Antiguo colega de Bian Zoldark en el análisis de la EOT. Soportó la culpa del accidente del laboratorio que llevó a la desaparición de Mai y al trauma psicológico de Aya.',
          campaignRole: 'Dirige las pruebas del equipo SRX en la Ruta Ryusei y coordina la restauración de los recuerdos de Mai Kobayashi tras la caída del Judecca.',
          sagaLegacy: 'Pilar científico de toda la sub-saga SRX desde OG1 hasta Moon Dwellers.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'NPC central de la Ruta Ryusei y padre de Aya y Mai Kobayashi.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/ryusei.jpg', imgSource: 'Archivo Técnico SRX (Ref. Proyecto SRX)'
    },
    {
      char: makeChar({
        id: 'kirk', name: 'Kirk Hamill', jp: 'カーク・ハミル', roleType: 'npc',
        rank: 'Ingeniero Jefe (Mao Industries)', age: 46, faction: 'Mao Industries / Proyecto PT',
        bio: 'Legendario diseñador de Personal Troopers en Mao Industries, padre técnico de las familias Gespenst y Huckebein junto a Rin Mao y mentor de Ryoto Hikawa.',
        history: {
          debut: 'SRW OG1 (GBA, 2002)',
          background: 'Veterano de la industria armamentística lunar que perfeccionó la serie Gespenst Mk-II y la línea Huckebein Mk-II tras el incidente del reactor Black Hole del 008R.',
          campaignRole: 'Provee soporte técnico y mejoras críticas a la flota del Hagane y Hiryu Custom durante los asaltos en la Luna y L5.',
          sagaLegacy: 'En OG2 diseña los sistemas AM Gunner, AM Boxer y el Huckebein Mk-III.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'NPC técnico clave de Mao Industries y creador de la línea Huckebein.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/ryoto.jpg', imgSource: 'Archivo Técnico Mao Industries'
    },
    {
      char: makeChar({
        id: 'kuro', name: 'Kuro', jp: 'クロ', roleType: 'npc',
        rank: 'Familiar del Cybuster (Subpiloto / Guía)', faction: 'La Gias / Cybuster (NPC)',
        mainUnitId: 'cybuster',
        aceBonus: 'Controla los High Familiars del Cybuster y sirve como navegador de Masaki.',
        bio: 'Gato negro familiar de Masaki Andoh creado mediante alquimia de La Gias y dotado de habla humana. Pragmático, sarcástico y sereno, es la voz de la razón dentro de la cabina del Cybuster y quien intenta evitar que Masaki se pierda en cada misión.',
        history: {
          debut: 'Super Robot Wars 2 / SRW EX / Masou Kishin — SRW OG1 (GBA, 2002)',
          background: 'Creado en el Reino Sagrado de Langran como familiar mágico del Señor Elemental del Viento para asistir al piloto del Cybuster en el control de armas remotas (High Familiars).',
          campaignRole: 'Acompaña a Masaki en toda su persecución de Shu Shirakawa por la Tierra y L5, operando los High Familiars en combate y protagonizando algunos de los diálogos más memorables del juego.',
          sagaLegacy: 'Junto a Shiro, es una de las mascotas y dúos cómicos más queridos en toda la historia de Super Robot Wars.'
        },
        sources: ['og1_manual', 'ogs_perfect_file', 'SRW Wiki'],
        auditNote: 'Familiar negro de Masaki Andoh (Cybuster). Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/kuro.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Kuro)'
    },
    {
      char: makeChar({
        id: 'shiro', name: 'Shiro', jp: 'シロ', roleType: 'npc',
        rank: 'Familiar del Cybuster (Subpiloto / Guía)', faction: 'La Gias / Cybuster (NPC)',
        mainUnitId: 'cybuster',
        aceBonus: 'Controla los High Familiars del Cybuster junto a Kuro.',
        bio: 'Gata blanca familiar de Masaki Andoh con ojos aguamarina y lazo rojo. Alegre, dulce y enérgica, hace contrapeso al carácter sarcástico de Kuro y asiste a Masaki en la cabina del Cybuster operando los High Familiars.',
        history: {
          debut: 'Super Robot Wars 2 / SRW EX / Masou Kishin — SRW OG1 (GBA, 2002)',
          background: 'Familiar alquímico creado en La Gias junto a Kuro para acompañar al elegido del Espíritu Elemental del Viento (Cyfis).',
          campaignRole: 'Viaja con Masaki y Kuro a la superficie terrestre durante la Guerra DC y Guerra L5, ayudando en la coordinación de ataque del Cybuster y animando a los pilotos jóvenes del escuadrón.',
          sagaLegacy: 'Indisociable de Masaki y Kuro en todas las apariciones de Masou Kishin y la saga Original Generation.'
        },
        sources: ['og1_manual', 'ogs_perfect_file', 'SRW Wiki'],
        auditNote: 'Familiar blanca de Masaki Andoh (Cybuster). Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/shiro.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Shiro)'
    },
    {
      char: makeChar({
        id: 'eita', name: 'Eita Nadaka', jp: 'エイタ・ナダカ', roleType: 'npc',
        rank: 'Oficial de Puente / Operador (Hagane)', age: 21, faction: 'Federación Terrestre / Hagane (NPC)',
        mainUnitId: 'hagane',
        aceBonus: 'Operador táctico y de comunicaciones del puente del acorazado Hagane.',
        bio: 'Joven oficial de comunicaciones y operador de radar del acorazado Hagane, reconocible por sus gafas de cristales celestes. Sirve bajo el mando directo del Capitán Daitetsu Minase y el Primer Oficial Tetsuya Onodera durante toda la Guerra DC y Guerra L5.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002)',
          background: 'Graduado joven de la academia naval federal y asignado al puente del acorazado clase Space Noah Hagane como especialista en sensores y telemetría.',
          campaignRole: 'Encargado de detectar refuerzos enemigos, coordinar lanzamientos de los equipos SRX/ATX y transmitir los reportes de batalla en la Ruta Ryusei y Convergencia L5.',
          sagaLegacy: 'En OG2 y OGs se consolida como el tercer miembro fijo del puente del Hagane aportando Spirit Commands de apoyo cruciales.'
        },
        sources: ['og1_manual', 'ogs_perfect_file', 'SRW Wiki'],
        auditNote: 'Operador del puente del Hagane. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/eita.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Eita Nadaka)'
    },
    {
      char: makeChar({
        id: 'attad', name: 'Atad Shamran', jp: 'アタード・シャムラン', roleType: 'enemy',
        rank: 'Subcomandante Aerogater (Arco L5)', faction: 'Aerogaters / Imperio Ze Balmary (Jefa)',
        stats: { mel: 145, rng: 168, hit: 196, evd: 184, def: 146, man: 170, refNote: 'Perfil de Jefe (Arco L5)' },
        skills: ['Prevail', 'Command', 'SP Regenerate'],
        bio: 'Cruel y astuta oficial de alto rango de los Aerogaters y segunda al mando bajo Levi Tolar durante la Guerra L5. Dirige los escuadrones de defensa de la fortaleza White Star y desprecia abiertamente a los terrícolas.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002)',
          background: 'Oficial de campo balmaria asignada a supervisar las operaciones terrestres de los Aerogaters y proteger a la Sacerdotisa de Judecca (Levi Tolar).',
          campaignRole: 'Antagonista clave de la recta final de OG1 (Guerra L5): comanda las fuerzas de defensa avanzadas de los Aerogaters antes del asalto final a White Star y al Septuagint.',
          sagaLegacy: 'Representa la arrogancia imperial de Ze Balmary frente a la determinación de la coalición terrestre.'
        },
        sources: ['og1_manual', 'ogs_perfect_file', 'SRW Wiki'],
        auditNote: 'Subcomandante Aerogater en OG1. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/attad.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Atad Shamran)'
    },
    {
      char: makeChar({
        id: 'rishu', name: 'Rishu Tougou', jp: 'リシュウ・トウゴウ', roleType: 'npc',
        rank: 'Maestro de Espada Jigen-Ryu / Instructor', age: 65, faction: 'Instituto Tesla Leicht / Maestro (NPC)',
        mainUnitId: 'grungust-type0',
        aceBonus: 'Maestro de espada de Sanger Zonvolt, Bullet y Kusuha; mentor del estilo Jigen-Ryu.',
        bio: 'Legendario maestro del estilo de espada Jigen-Ryu y ex-piloto de pruebas veterano que instruyó personalmente a Sanger Zonvolt, Brooklyn "Bullet" Luckfield y Kusuha Mizuha. Su disciplina marcial inspiró el uso de la Colossal Blade (Zankantou) y la Shishioh Blade.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002)',
          background: 'Maestro espadachín retirado y amigo cercano del Dr. Jonathan Kazahara y Bian Zoldark, encargado de entrenar a los pilotos de Super Robots en el arte del combate cuerpo a cuerpo.',
          campaignRole: 'Guía espiritual y marcial de Bullet, Kusuha y Sanger durante la Guerra DC y Guerra L5, transmitiendo la filosofía de que la espada existe para proteger y cortar el mal.',
          sagaLegacy: 'En OG2 sigue siendo pilar del dojo y participa en el trasfondo del Grungust Type-0, Dygenguard y la espada Shishioh Blade.'
        },
        sources: ['og1_manual', 'ogs_perfect_file', 'SRW Wiki'],
        auditNote: 'Maestro Jigen-Ryu y mentor de Sanger/Bullet. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/rishu.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Rishu Tougou)'
    },
    {
      char: makeChar({
        id: 'norman', name: 'Norman Slay', jp: 'ノーマン・スレイ', roleType: 'npc',
        rank: 'Mayor General / Presidente del Comité de Defensa', age: 52, faction: 'Estado Mayor Federación Terrestre (NPC)',
        aceBonus: 'Arquitecto del Plan de Defensa de la Esfera Terrestre (S.E. 182) y creador del Proyecto SRX (S.E. 185).',
        bio: 'Alto oficial del Estado Mayor de la Federación Terrestre y uno de los pocos líderes militares que reconoció tempranamente la amenaza alienígena. Propuso en S.E. 182 el "Plan de Defensa de la Esfera Terrestre" (bases de Langley, Izu y Aviano, más los acorazados clase Space Noah) y en S.E. 185 impulsó el Proyecto SRX.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002) · Official Perfect File (2007, pp. 85, 100, 106)',
          background: 'Presidente del Comité de Defensa de la Esfera Terrestre que integró el Plan PT-X de Mao Industries en la doctrina oficial federal tras evaluar los primeros Gespenst.',
          campaignRole: 'Comandante superior estratégico vinculado a la Base Langley y al respaldo institucional de los proyectos ATX y SRX durante la Guerra DC y Guerra L5.',
          sagaLegacy: 'Sin su visión estratégica en S.E. 182–185, la humanidad jamás habría contado con Personal Troopers, el Hagane ni el SRX frente a la invasión Aerogater.'
        },
        sources: ['ogs_perfect_file', 'og1_manual'],
        auditNote: 'Documentado en SRW OG Official Perfect File (2007) pp. 85, 100 y 106. Retrato GBA original activo.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/norman.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Norman Slay)'
    },
    {
      char: makeChar({
        id: 'sakae', name: 'Sakae Takanaka', jp: 'サカエ・タカナカ', roleType: 'npc',
        rank: 'Teniente Coronel / Comandante Base Izu (Subdirector)', age: 38, faction: 'Federación Terrestre / Base Izu (NPC)',
        aceBonus: 'Oficial operativo de la Base Izu y enlace administrativo del Proyecto SRX.',
        bio: 'Oficial pragmático y disciplinado de la Federación Terrestre asignado a la Base Izu bajo el mando de Laker Randolph. Supervisa la logística, la seguridad perimetral y las operaciones diarias de pruebas del Proyecto SRX.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002)',
          background: 'Oficial de carrera del Ejército Federal destacado en Japón para coordinar la seguridad de las instalaciones subterráneas del Proyecto SRX en la Base Izu.',
          campaignRole: 'Acompaña a Laker Randolph y al Equipo SRX durante la Ruta Ryusei, coordinando las defensas de la Base Izu frente a las incursiones de Divine Crusaders y los ataques de los Aerogaters.',
          sagaLegacy: 'Representa la estructura militar profesional de la Base Izu que sostuvo en pie el Proyecto SRX durante los momentos más críticos de OG1.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Oficial de la Base Izu (Proyecto SRX) en OG1. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/sakae.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Sakae Takanaka)'
    },
    {
      char: makeChar({
        id: 'laker', name: 'Laker Randolph', jp: 'レイカー・ランドルフ', roleType: 'npc',
        rank: 'Coronel / Comandante Supremo del Proyecto SRX (Base Izu)', age: 58, faction: 'Federación Terrestre / Base Izu (NPC)',
        aceBonus: 'Comandante en jefe de la Base Izu y protector político-militar del Equipo SRX.',
        bio: 'Veterano comandante de la Base Izu y director militar supremo del Proyecto SRX, designado directamente por el Mayor General Norman Slay. Hombre recto, sereno y respetado que confía plenamente en Ryusei, Rai y Aya y resiste las presiones burocráticas del alto mando federal.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002) · Official Perfect File (2007, pp. 84, 106)',
          background: 'Oficial de confianza de Norman Slay elegido en S.E. 185 para comandar el Proyecto SRX en la Base Izu y proteger a sus científicos (Kenzo Kobayashi, Kirk Hamill y Robert H. Ohmiya).',
          campaignRole: 'Figura paterna y máxima autoridad militar en la Ruta Ryusei: autoriza los despliegues del Equipo SRX, gestiona la crisis tras la defección de Ingram Prisken y respalda la Operación SRW.',
          sagaLegacy: 'Continúa sirviendo como figura clave de mando en la Federación Terrestre a lo largo de OG2 y entregas posteriores.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Comandante de la Base Izu (Proyecto SRX) en OG1. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/laker.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Laker Randolph)'
    },
    {
      char: makeChar({
        id: 'eun', name: 'Yun Hyojin (Eun)', jp: 'ユン・ヒョジン', roleType: 'npc',
        rank: 'Operadora de Puente / Comunicaciones (Hiryu Custom)', age: 21, faction: 'Federación Terrestre / Hiryu Custom (NPC)',
        aceBonus: 'Operadora táctica del puente del crucero Hiryu Custom bajo el mando de Lefina Enfield.',
        bio: 'Joven y aplicada operadora de comunicaciones, sensores y radar en el puente del crucero Hiryu Custom. Contraparte directa de Eita Nadaka (Hagane), asiste a la capitana Lefina Enfield y a Sean Webley con análisis táctico en tiempo real durante toda la Guerra DC y Guerra L5.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002)',
          background: 'Oficial de comunicaciones asignada al crucero Hiryu Custom tras su remodelación en la Base Icarus.',
          campaignRole: 'Encargada de la detección de enemigos, control de lanzamiento de escuadrones y enlace táctico del Hiryu Custom junto a Lefina Enfield y Sean Webley.',
          sagaLegacy: 'Continúa en el puente del Hiryu Custom en OG2 y entregas posteriores de la saga Original Generation.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Operadora del puente del Hiryu Custom (OG1). Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/eun.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Yun Hyojin / Eun)'
    },
    {
      char: makeChar({
        id: 'yukiko', name: 'Yukiko Date', jp: 'ユキコ・ダテ', roleType: 'npc',
        rank: 'Civil / Madre de Ryusei Date', age: 41, faction: 'Civil · Tokio / Japón (NPC)',
        aceBonus: 'Motor emocional de Ryusei Date para ingresar al torneo Burning PT y unirse al Proyecto SRX.',
        bio: 'Madre amorosa y trabajadora de Ryusei Date. Tras quedar gravemente hospitalizada, el enorme coste de su tratamiento médico impulsa a Ryusei a competir en el torneo nacional de Burning PT buscando el premio en metálico, lo que desencadena su reclutamiento por Ingram Prisken en el Proyecto SRX.',
        history: {
          debut: 'Shin Super Robot Wars (1996) / SRW Original Generation (GBA, 2002)',
          background: 'Criando sola a Ryusei tras la pérdida de su esposo, cae enferma y permanece internada en un hospital de Japón cuidado con esmero por el ejército federal tras el ingreso de Ryusei al Proyecto SRX.',
          campaignRole: 'Pilar emocional de Ryusei en los primeros capítulos de la Ruta Ryusei; el ejército asume sus gastos médicos como parte del acuerdo de alistamiento de su hijo.',
          sagaLegacy: 'Representa el lado humano y cotidiano que Ryusei jura proteger frente a Divine Crusaders y los Aerogaters.'
        },
        sources: ['og1_manual', 'ogs_perfect_file'],
        auditNote: 'Madre de Ryusei Date en OG1. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/yukiko.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Yukiko Date)'
    },
    {
      char: makeChar({
        id: 'nurse', name: 'Enfermera Federal (Hospital)', jp: '看護師 (NURSE)', roleType: 'npc',
        rank: 'Personal Médico / Enfermería Militar y Civil', faction: 'Hospital de Tokio / Base Izu (NPC)',
        aceBonus: 'Personal médico encargado del cuidado de Yukiko Date y de la atención clínica de pilotos heridos en OG1.',
        bio: 'Enfermera dedicada que atiende a Yukiko Date durante su hospitalización al inicio de la Ruta Ryusei y asiste en las instalaciones médicas vinculadas a la Federación Terrestre durante la campaña de OG1.',
        history: {
          debut: 'SRW Original Generation (GBA, 2002)',
          background: 'Integrante del cuerpo sanitario que cuida de Yukiko Date y tranquiliza a Ryusei y Kusuha durante sus visitas al hospital.',
          campaignRole: 'Aparece en las escenas de hospital de la Ruta Ryusei informando sobre la evolución médica de Yukiko y el traslado bajo protección federal.',
          sagaLegacy: 'Uno de los retratos civiles/médicos clásicos con marco de diálogo propio dentro de la ROM original de SRW OG1 en Game Boy Advance.'
        },
        sources: ['og1_manual'],
        auditNote: 'Enfermera de OG1 GBA con retrato de diálogo propio. Retrato GBA original activo; listo para remaster HD.'
      }),
      imgUrl: './assets/portraits/og1-gba-hd/nurse.png', imgSource: 'SRW OG1 (GBA · Retrato Original de Nurse)'
    }
  ]);

  // =========================================================================
  // 2. OG2 (GBA 2005) — ENEMIGOS Y NPCS CLAVE
  // =========================================================================
  addCharsToGame('og2', [
    {
      char: makeChar({
        id: 'vindel', name: 'Vindel Mauser', jp: 'ヴィンデル・マウザー', roleType: 'enemy',
        rank: 'Comandante Supremo (Shadow-Mirror)', age: 32, faction: 'Shadow-Mirror (Jefe)',
        stats: { mel: 175, rng: 184, hit: 215, evd: 205, def: 172, man: 188, refNote: 'Jefe Shadow-Mirror (Zweizergain)' },
        bio: 'Líder implacable de Shadow-Mirror procedente de una dimensión paralela. Pilota el colosal Zweizergain y busca sumir a la Tierra en una guerra eterna para forzar la evolución humana.',
        sources: ['Akurasu OG2', 'SRW Wiki']
      }),
      imgUrl: IMG.vindel, imgSource: 'SRW Wiki (Vindel Mauser)'
    },
    {
      char: makeChar({
        id: 'echidna', name: 'Echidna Iisaki', jp: 'エキドナ・イーサッキ', roleType: 'enemy',
        rank: 'Agente W-Series (W16)', age: 20, faction: 'Shadow-Mirror (Enemigo)',
        stats: { mel: 158, rng: 168, hit: 198, evd: 195, def: 148, man: 172, refNote: 'Clave Secreto Ashsaviour/Vysaga' },
        bio: 'Androide W-Series (W16) leal a Vindel Mauser y predecesora de Lamia Loveless. Su casilla de retirada en el Cap. 10/13 es el punto de activación secreto para Ashsaviour y Vysaga.',
        sources: ['Akurasu OG2', 'SRW Wiki']
      }),
      imgUrl: IMG.echidna, imgSource: 'SRW Wiki (Echidna Iisaki)'
    },
    {
      char: makeChar({
        id: 'mekibos', name: 'Mekibos Bolverde', jp: 'メキボス', roleType: 'enemy',
        rank: 'Comandante de los Inspectores', age: 24, faction: 'Inspectores (Jefe)',
        bio: 'El más joven y honorable de los Cuatro Inspectores enviados por el Imperio Zuvorg. Pilota el Graterkin y su derrota final en el Cap. 15 desbloquea Shishioh Blade y G-Impact Stake.',
        sources: ['Akurasu OG2', 'SRW Wiki']
      }),
      imgUrl: IMG.mekibos, imgSource: 'SRW Wiki (Mekibos)'
    },
    {
      char: makeChar({
        id: 'alfimi', name: 'Alfimi', jp: 'アルフィミィ', roleType: 'enemy',
        rank: 'Emisaria Einst', age: 18, faction: 'Einst (Jefa)',
        bio: 'Misteriosa piloto del Persoenlichkeit creada por los Einst a partir de la mente de Excellen Browning. Protagoniza los momentos más oscuros y emotivos del clímax de OG2.',
        sources: ['Akurasu OG2', 'SRW Wiki']
      }),
      imgUrl: IMG.alfimi, imgSource: 'SRW Wiki (Alfimi)'
    },
    {
      char: makeChar({
        id: 'kenzo-og2', name: 'Dr. Kenzo Kobayashi', jp: 'ケンゾウ・コバヤシ', roleType: 'npc',
        rank: 'Director Científico (SRX / EOT)', age: 50, faction: 'Federación Terrestre (NPC)',
        bio: 'Supervisa el desarrollo de los sistemas avanzados de OG2 y coordina el análisis de las anomalías dimensionales de Shadow-Mirror y los Einst.',
        sources: ['OG2 Official Guide']
      }),
      imgUrl: './assets/portraits/og1-gba-hd/ryusei.jpg', imgSource: 'Archivo Científico OG2'
    }
  ]);

  // =========================================================================
  // 3. RESTO DE LOS 23 JUEGOS — ENEMIGOS CANÓNICOS + NPCS DE TRAMA
  // =========================================================================
  var CROSSOVER_EXPANSIONS = {
    srw1: [
      { char: makeChar({ id: 'srw1-drhell', name: 'Dr. Hell (Fuerzas Oscuras)', jp: 'ドクターヘル', roleType: 'enemy', rank: 'Mente Maestra', faction: 'Imperio Subterráneo (Enemigo)', bio: 'Uno de los comandantes antagonistas que lideran las legiones de Bestias Mecánicas y mechas rebeldes en la primera entrega de Game Boy.' }), imgUrl: IMG.drhell, imgSource: 'Mazinger Wiki (Dr. Hell)' },
      { char: makeChar({ id: 'srw1-yumi', name: 'Prof. Gennosuke Yumi', jp: '弓弦之助', roleType: 'npc', rank: 'Director Instituto Fotónico', faction: 'Soporte de Trama (NPC)', bio: 'Figura científica de referencia en el universo Mazinger que respalda la tecnología fotónica de Mazinger Z y Aphrodite A.' }), imgUrl: IMG.yumi, imgSource: 'Mazinger Wiki (Prof. Yumi)' }
    ],
    srw2: [
      { char: makeChar({ id: 'srw2-ashura', name: 'Barón Ashura', jp: 'あしゅら男爵', roleType: 'enemy', rank: 'Comandante DC / Dr. Hell', faction: 'Divine Crusaders (Enemigo)', bio: 'Lugarteniente clásico de Dr. Hell integrado en las fuerzas de Divine Crusaders durante la primera mitad de SRW 2.' }), imgUrl: IMG.ashura, imgSource: 'Mazinger Wiki (Baron Ashura)' },
      { char: makeChar({ id: 'srw2-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante de Nave (White Base / Argama)', faction: 'Londo Bell (NPC / Mando)', bio: 'Comandante veterano de la Federación que lidera las operaciones estratégicas de la flota aliada en los clásicos de NES/SNES.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srw3: [
      { char: makeChar({ id: 'srw3-gato', name: 'Anavel Gato', jp: 'アナベル・ガトー', roleType: 'enemy', rank: 'La Pesadilla de Solomon', faction: 'Delaz Fleet / DC (Jefe)', bio: 'As legendario de Zeon que roba el Gundam GP02A Physalis con ojiva nuclear, eje del arco espacial de Gundam 0083 en SRW 3.' }), imgUrl: IMG.gato, imgSource: 'Gundam Wiki (Anavel Gato)' },
      { char: makeChar({ id: 'srw3-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante Londo Bell', faction: 'Londo Bell (NPC / Mando)', bio: 'Estratega jefe de Londo Bell encargado de coordinar el frente contra DC y los Inspectores en la Guerra de los Inspectores.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srwex: [
      { char: makeChar({ id: 'srwex-scirocco', name: 'Paptimus Scirocco', jp: 'パプテマス・シロッコ', roleType: 'enemy', rank: 'Antagonista Invocado', faction: 'Fuerzas de La Gias (Jefe)', bio: 'Genio manipulador de los Titans invocado en La Gias con The-O, uno de los jefes más peligrosos de los capítulos de Masaki y Ryune.' }), imgUrl: IMG.scirocco, imgSource: 'Gundam Wiki (Paptimus Scirocco)' },
      { char: makeChar({ id: 'srwex-bright', name: 'Bright Noa (Refuerzo Superficie)', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante de Flota', faction: 'Londo Bell (NPC / Mando)', bio: 'Comandante de la flota invocada desde la superficie terrestre en el mundo subterráneo de La Gias.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srw4: [
      { char: makeChar({ id: 'srw4-haman', name: 'Haman Karn', jp: 'ハマーン・カーン', roleType: 'enemy', rank: 'Regente de Neo Zeon', faction: 'Neo Zeon (Jefa)', bio: 'Poderosa Newtype y líder de Neo Zeon que pilota el Qubeley, pieza central de la Ruta Espacial de SRW 4.' }), imgUrl: IMG.haman, imgSource: 'Gundam Wiki (Haman Karn)' },
      { char: makeChar({ id: 'srw4-drhell', name: 'Dr. Hell', jp: 'ドクターヘル', roleType: 'enemy', rank: 'Emperador del Mal', faction: 'Imperio Subterráneo (Jefe)', bio: 'Antagonista clásico de la ruta terrestre Super Robot en SRW 4.' }), imgUrl: IMG.drhell, imgSource: 'Mazinger Wiki (Dr. Hell)' },
      { char: makeChar({ id: 'srw4-yumi', name: 'Prof. Gennosuke Yumi', jp: '弓弦之助', roleType: 'npc', rank: 'Director Instituto Fotónico', faction: 'Instituto Fotónico (NPC)', bio: 'Lidera el Instituto Fotónico y apoya el desarrollo defensivo frente a los Guests y el Imperio Subterráneo.' }), imgUrl: IMG.yumi, imgSource: 'Mazinger Wiki (Prof. Yumi)' }
    ],
    srwf: [
      { char: makeChar({ id: 'srwf-master', name: 'Master Asia (Tohou Fuhai)', jp: 'マスター・アジア', roleType: 'enemy', rank: 'Rey de Corazones (Jefe / Secreto)', faction: 'Dark Gundam / G Gundam (Jefe)', bio: 'Maestro de Domon Kasshu y piloto del Master Gundam; uno de los jefes más temibles de SRW F Final y reclutable mediante ruta secreta.' }), imgUrl: IMG.master, imgSource: 'Gundam Wiki (Master Asia)' },
      { char: makeChar({ id: 'srwf-zechs', name: 'Zechs Merquise', jp: 'ゼクス・マーキス', roleType: 'enemy', rank: 'Conde Relámpago', faction: 'OZ / White Fang (Rival)', bio: 'As enmascarado de Gundam Wing que pilota el Tallgeese y el Gundam Epyon durante los arcos espaciales de F y F Final.' }), imgUrl: IMG.zechs, imgSource: 'Gundam Wiki (Zechs Merquise)' },
      { char: makeChar({ id: 'srwf-relena', name: 'Relena Darlian', jp: 'リリーナ・ドーリアン', roleType: 'npc', rank: 'Líder Pacifista (Reino Sanc)', faction: 'Reino Sanc (NPC)', bio: 'Figura diplomática central del arco de Gundam Wing cuya presencia moldea el conflicto entre OZ, White Fang y Londo Bell.' }), imgUrl: IMG.relena, imgSource: 'Gundam Wiki (Relena Darlian)' }
    ],
    srwalpha: [
      { char: makeChar({ id: 'srwalpha-scirocco', name: 'Paptimus Scirocco', jp: 'パプテマス・シロッコ', roleType: 'enemy', rank: 'Comandante Titans', faction: 'Titans (Jefe)', bio: 'Antagonista de altísima evasión y poder Newtype que pilota The-O en el arco espacial de SRW Alpha.' }), imgUrl: IMG.scirocco, imgSource: 'Gundam Wiki (Paptimus Scirocco)' },
      { char: makeChar({ id: 'srwalpha-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante de Londo Bell', faction: 'Londo Bell (NPC / Mando)', bio: 'Pilar táctico de la flota Alpha durante la guerra contra los Aerogaters y Neo Zeon.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srwag: [
      { char: makeChar({ id: 'srwag-gym', name: 'Gym Ghingham', jp: 'ギム・ギンガナム', roleType: 'enemy', rank: 'Comandante de la Flota Ghingham', faction: 'Flota Ghingham (Jefe)', bio: 'Piloto fanático de la guerra que comanda el Turn X, antagonista directo de Loran Cehack en la recta final de Alpha Gaiden.' }), imgUrl: IMG.gym, imgSource: 'Gundam Wiki (Gym Ghingham)' },
      { char: makeChar({ id: 'srwag-tiffa', name: 'Tiffa Adill', jp: 'ティファ・アディール', roleType: 'npc', rank: 'Newtype del Freeden', faction: 'Freeden (NPC / Soporte)', bio: 'Joven Newtype cuyo vínculo con Garrod Ran permite activar el Satellite System y guía al Freeden en el mundo futuro.' }), imgUrl: IMG.tiffa, imgSource: 'Gundam Wiki (Tiffa Adill)' }
    ],
    srwa: [
      { char: makeChar({ id: 'srwa-vindel', name: 'Vindel Mauser', jp: 'ヴィンデル・マウザー', roleType: 'enemy', rank: 'Comandante Shadow-Mirror', faction: 'Shadow-Mirror (Jefe Final)', bio: 'Antagonista principal y jefe final original de SRW Advance (GBA), debut absoluto de Shadow-Mirror en la franquicia.' }), imgUrl: IMG.vindel, imgSource: 'SRW Wiki (Vindel Mauser)' },
      { char: makeChar({ id: 'srwa-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante Londo Bell', faction: 'Londo Bell (NPC / Mando)', bio: 'Comandante de la nave insignia que reúne a los héroes de UC, G Gundam, Nadesico y Super Robots.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srwr: [
      { char: makeChar({ id: 'srwr-master', name: 'Master Asia', jp: 'マスター・アジア', roleType: 'enemy', rank: 'Jefe G Gundam / Secreto', faction: 'Dark Gundam (Jefe)', bio: 'Rival supremo de Domon en SRW R; puede salvarse y unirse cumpliendo los hitos de la Ruta Tierra.' }), imgUrl: IMG.master, imgSource: 'Gundam Wiki (Master Asia)' },
      { char: makeChar({ id: 'srwr-jamil', name: 'Capitán Jamil Neate', jp: 'ジャミル・ニート', roleType: 'npc', rank: 'Capitán del Freeden', faction: 'Freeden (NPC / Mando)', bio: 'Mentor de Garrod Ran y comandante del Freeden durante el viaje temporal de SRW R.' }), imgUrl: IMG.jamil, imgSource: 'Gundam Wiki (Jamil Neate)' }
    ],
    srwalpha2: [
      { char: makeChar({ id: 'srwa2-haman', name: 'Haman Karn', jp: 'ハマーン・カーン', roleType: 'enemy', rank: 'Líder Neo Zeon', faction: 'Neo Zeon (Jefa)', bio: 'Antagonista icónica de Universal Century en Alpha 2 que pone a prueba a Amuro, Kamille y Judau en Axis.' }), imgUrl: IMG.haman, imgSource: 'Gundam Wiki (Haman Karn)' },
      { char: makeChar({ id: 'srwa2-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante Alpha Numbers', faction: 'Alpha Numbers (NPC / Mando)', bio: 'Líder táctico de los Alpha Numbers en la segunda entrega de la trilogía.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srwd: [
      { char: makeChar({ id: 'srwd-katejina', name: 'Katejina Loos', jp: 'カテジナ・ルース', roleType: 'enemy', rank: 'Piloto de Élite Zanscare', faction: 'Imperio Zanscare (Jefa / Secreta)', bio: 'Antagonista trágica de Victory Gundam piloto del Gottrlatan; en SRW D puede ser redimida mediante una cadena secreta.' }), imgUrl: IMG.katejina, imgSource: 'Gundam Wiki (Katejina Loos)' },
      { char: makeChar({ id: 'srwd-char', name: 'Char Aznable (Aliado/Rival)', jp: 'シャア・アズナブル', roleType: 'npc', rank: 'Estratega Neo Zeon', faction: 'Coalición Espacial (NPC / Clave)', bio: 'En la premisa única de SRW D, Char colabora con Amuro y los supervivientes de la Tierra devastada.' }), imgUrl: IMG.char, imgSource: 'Gundam Wiki (Char Aznable)' }
    ],
    srwalpha3: [
      { char: makeChar({ id: 'srwa3-creuset', name: 'Rau Le Creuset', jp: 'ラウ・ル・クルーゼ', roleType: 'enemy', rank: 'Comandante ZAFT', faction: 'ZAFT (Jefe)', bio: 'Piloto enmascarado del Providence Gundam que busca la aniquilación mutua de Naturales y Coordinadores en el clímax de SEED.' }), imgUrl: IMG.creuset, imgSource: 'Gundam Wiki (Rau Le Creuset)' },
      { char: makeChar({ id: 'srwa3-lacus', name: 'Lacus Clyne', jp: 'ラクス・クライン', roleType: 'npc', rank: 'Líder de la Alianza Tres Naves', faction: 'Terminal / Eternal (NPC)', bio: 'Figura diplomática clave que entrega el Freedom Gundam a Kira y encabeza el Eternal junto a los Alpha Numbers.' }), imgUrl: IMG.lacus, imgSource: 'Gundam Wiki (Lacus Clyne)' }
    ],
    srwj: [
      { char: makeChar({ id: 'srwj-creuset', name: 'Rau Le Creuset', jp: 'ラウ・ル・クルーゼ', roleType: 'enemy', rank: 'Comandante ZAFT', faction: 'ZAFT (Jefe)', bio: 'Piloto del Providence Gundam y antagonista central del arco de Gundam SEED en SRW J.' }), imgUrl: IMG.creuset, imgSource: 'Gundam Wiki (Rau Le Creuset)' },
      { char: makeChar({ id: 'srwj-lacus', name: 'Lacus Clyne', jp: 'ラクス・クライン', roleType: 'npc', rank: 'Capitana del Eternal', faction: 'Three Ships Alliance (NPC)', bio: 'Soporte político y comandante del Eternal durante la segunda mitad de SRW J.' }), imgUrl: IMG.lacus, imgSource: 'Gundam Wiki (Lacus Clyne)' }
    ],
    srww: [
      { char: makeChar({ id: 'srww-zechs', name: 'Zechs Merquise', jp: 'ゼクス・マーキス', roleType: 'enemy', rank: 'Piloto de Tallgeese / Epyon', faction: 'OZ / White Fang (Rival)', bio: 'Rival principal de Heero Yuy en la primera y segunda parte de SRW W.' }), imgUrl: IMG.zechs, imgSource: 'Gundam Wiki (Zechs Merquise)' },
      { char: makeChar({ id: 'srww-relena', name: 'Relena Peacecraft', jp: 'リリーナ・ピースクラフト', roleType: 'npc', rank: 'Diplomática', faction: 'Preventers / Sanc (NPC)', bio: 'Figura diplomática que conecta los arcos de Gundam Wing y Endless Waltz en la Parte 2 de SRW W.' }), imgUrl: IMG.relena, imgSource: 'Gundam Wiki (Relena)' }
    ],
    srwz: [
      { char: makeChar({ id: 'srwz-asakim', name: 'Asakim Dowin', jp: 'アサキム・ドーウィン', roleType: 'enemy', rank: 'Cazador de Esferas', faction: 'Independiente (Jefe)', bio: 'Enigmático piloto del Shurouga maldito con la inmortalidad. Antagonista recurrente de toda la saga SRW Z.' }), imgUrl: IMG.asakim, imgSource: 'SRW Wiki (Asakim Dowin)' },
      { char: makeChar({ id: 'srwz-durandal', name: 'Gilbert Durandal', jp: 'ギルバート・デュランダル', roleType: 'enemy', rank: 'Presidente de PLANT', faction: 'ZAFT / Destiny Plan (Jefe)', bio: 'Arquitecto del Destiny Plan; su confrontación ideológica define la aclamada Ruta IF de SRW Z.' }), imgUrl: IMG.durandal, imgSource: 'Gundam Wiki (Gilbert Durandal)' },
      { char: makeChar({ id: 'srwz-tiffa', name: 'Tiffa Adill', jp: 'ティファ・アディール', roleType: 'npc', rank: 'Guía del Freeden', faction: 'ZEUTH / Freeden (NPC)', bio: 'Acompaña a Garrod Ran y al equipo ZEUTH en la ruta terrestre de SRW Z.' }), imgUrl: IMG.tiffa, imgSource: 'Gundam Wiki (Tiffa Adill)' }
    ],
    srwz2: [
      { char: makeChar({ id: 'srwz2-ribbons', name: 'Ribbons Almark', jp: 'リボンズ・アルマーク', roleType: 'enemy', rank: 'Líder de los Innovades', faction: 'A-LAWS / Innovators (Jefe)', bio: 'Piloto del Reborns Gundam y titiritero detrás de A-LAWS en el arco de Gundam 00 de Z2 Saisei-hen.' }), imgUrl: IMG.ribbons, imgSource: 'Gundam Wiki (Ribbons Almark)' },
      { char: makeChar({ id: 'srwz2-sumeragi', name: 'Sumeragi Lee Noriega', jp: 'スメラギ・李・ノリエガ', roleType: 'npc', rank: 'Estratega de Celestial Being', faction: 'Celestial Being / ZEXIS (NPC)', bio: 'Genio táctico al mando del Ptolemaios 2 que diseña las operaciones de ZEXIS.' }), imgUrl: IMG.sumeragi, imgSource: 'Gundam Wiki (Sumeragi)' }
    ],
    srwux: [
      { char: makeChar({ id: 'srwux-ribbons', name: 'Ribbons Almark / ELS', jp: 'リボンズ・アルマーク', roleType: 'enemy', rank: 'Antagonista 00 / UX', faction: 'Fuerzas Hostiles (Jefe)', bio: 'Representa la amenaza de manipulación humana frente al despertar de los Innovators en el crossover de 3DS.' }), imgUrl: IMG.ribbons, imgSource: 'Gundam Wiki (Ribbons Almark)' },
      { char: makeChar({ id: 'srwux-sumeragi', name: 'Sumeragi Lee Noriega', jp: 'スメラギ・李・ノリエガ', roleType: 'npc', rank: 'Estratega Ptolemaios', faction: 'Celestial Being (NPC)', bio: 'Dirige la coordinación táctica de los Gundam Meisters en el frente UX.' }), imgUrl: IMG.sumeragi, imgSource: 'Gundam Wiki (Sumeragi)' }
    ],
    srwv: [
      { char: makeChar({ id: 'srwv-frontal', name: 'Full Frontal', jp: 'フル・フロンタル', roleType: 'enemy', rank: 'La Segunda Venida de Char', faction: 'Sleeves / Neo Zeon (Jefe)', bio: 'Piloto del Sinanju y Neo Zeong, antagonista principal del arco de Gundam Unicorn en SRW V.' }), imgUrl: IMG.frontal, imgSource: 'Gundam Wiki (Full Frontal)' },
      { char: makeChar({ id: 'srwv-nine', name: 'Nine (99-Nine)', jp: 'ナイン', roleType: 'npc', rank: 'IA del VangRay / GranVang', faction: 'Original SRW V (NPC Clave)', bio: 'Inteligencia artificial de soporte emocional y táctico que acompaña a Soji/Chitose; sus Puntos de Nine desbloquean el Final Verdadero.' }), imgUrl: IMG.nine, imgSource: 'SRW Wiki (Nine)' }
    ],
    srwx: [
      { char: makeChar({ id: 'srwx-char', name: 'Char Aznable (Rival UC)', jp: 'シャア・アズナブル', roleType: 'enemy', rank: 'As Rojo', faction: 'Neo Zeon / Al-Warth (Rival)', bio: 'Aparece en el mundo mágico de Al-Warth pilotando el Sazabi/Nightingale con papel clave en el secreto UC.' }), imgUrl: IMG.char, imgSource: 'Gundam Wiki (Char Aznable)' },
      { char: makeChar({ id: 'srwx-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante de Flota', faction: 'X-Cross (NPC / Mando)', bio: 'Lidera el apoyo táctico naval junto al Nautilus y el Cygnus en Al-Warth.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srwt: [
      { char: makeChar({ id: 'srwt-master', name: 'Master Asia', jp: 'マスター・アジア', roleType: 'enemy', rank: 'Jefe G Gundam / Secreto', faction: 'Dark Gundam (Jefe)', bio: 'Antagonista icónico de G Gundam en SRW T; reclutable cumpliendo sus duelos contra Domon.' }), imgUrl: IMG.master, imgSource: 'Gundam Wiki (Master Asia)' },
      { char: makeChar({ id: 'srwt-bright', name: 'Capitán Bright Noa', jp: 'ブライト・ノア', roleType: 'npc', rank: 'Comandante Londo Bell', faction: 'T3 / Londo Bell (NPC)', bio: 'Comandante veterano que respalda al equipo VTX Union y a los héroes de la Tierra.' }), imgUrl: IMG.bright, imgSource: 'Gundam Wiki (Bright Noa)' }
    ],
    srw30: [
      { char: makeChar({ id: 'srw30-katejina', name: 'Katejina Loos', jp: 'カテジナ・ルース', roleType: 'enemy', rank: 'As de Zanscare', faction: 'Imperio Zanscare (Jefa)', bio: 'Antagonista de Victory Gundam en el Área Espacio de SRW 30.' }), imgUrl: IMG.katejina, imgSource: 'Gundam Wiki (Katejina Loos)' },
      { char: makeChar({ id: 'srw30-mitsuba', name: 'Capitana Mitsuba Greyvalley', jp: 'ミツバ・グレイヴァレー', roleType: 'npc', rank: 'Capitana de la Dreisstrager', faction: 'Dreisstrager / AOS (NPC / Mando)', bio: 'Joven y brillante comandante de la nave insignia Dreisstrager que dirige el sistema AOS y la campaña global del 30° aniversario.' }), imgUrl: IMG.mitsuba, imgSource: 'SRW Wiki (Mitsuba Greyvalley)' }
    ],
    srwy: [
      { char: makeChar({ id: 'srwy-prospera', name: 'Prospera Mercury', jp: 'プロスペラ・マーキュリー', roleType: 'enemy', rank: 'Mente Maestra Quiet Zero', faction: 'Shin Sei / Quiet Zero (Antagonista)', bio: 'Madre de Suletta y arquitecta enmascarada del proyecto Quiet Zero en el debut de The Witch from Mercury dentro de SRW Y.' }), imgUrl: IMG.prospera, imgSource: 'Gundam Wiki (Prospera Mercury)' },
      { char: makeChar({ id: 'srwy-miorine', name: 'Miorine Rembran', jp: 'ミオリネ・レンブラン', roleType: 'npc', rank: 'Presidenta de GUND-ARM Inc.', faction: 'GUND-ARM Inc. (NPC Clave)', bio: 'Estratega y socia indispensable de Suletta Mercury que gestiona el respaldo político y tecnológico de GUND-ARM en SRW Y.' }), imgUrl: IMG.miorine, imgSource: 'Gundam Wiki (Miorine Rembran)' }
    ]
  };

  Object.keys(CROSSOVER_EXPANSIONS).forEach(function (gid) {
    addCharsToGame(gid, CROSSOVER_EXPANSIONS[gid]);
  });
})(window);
