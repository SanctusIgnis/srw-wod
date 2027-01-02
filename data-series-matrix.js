/* =============================================================================
 * SRW WoD — MATRIZ DE FRANQUICIAS ANIME (SERIES DEBUT & APPEARANCE TRACKER)
 * Base de datos verificada de 60 franquicias legendarias en Super Robot Wars:
 *   - Año original del anime, estudio/creador y categoría
 *   - Debut histórico en la saga SRW
 *   - Apariciones exactas enlazadas a los 54 juegos de GAMES_DB
 *   - Mechas emblema y recomendación curatorial ("Si eres fan, juega primero...")
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  NS.SERIES_MATRIX_DB = {
    meta: {
      title: 'Matriz de Franquicias Anime — Super Robot Wars',
      subtitle: '¿En qué SRW aparece tu anime mecha favorito? Explora 60 franquicias legendarias, su debut histórico en la franquicia, sus mechas insignia y salta directo a cada entrega.'
    },
    categories: [
      { id: 'all', label: 'Todas (60)' },
      { id: 'gundam-uc', label: 'Gundam UC' },
      { id: 'gundam-au', label: 'Gundam AU' },
      { id: 'dynamic', label: 'Dynamic Pro' },
      { id: 'super-classic', label: 'Super Robots' },
      { id: 'real-classic', label: 'Real Robots' },
      { id: 'brave-modern', label: 'Brave & Moderna' },
      { id: 'banpresto', label: 'Banpresto OG' }
    ],
    series: [
      // === GUNDAM UNIVERSAL CENTURY ===
      {
        id: 'msg-0079', cat: 'gundam-uc', year: 1979,
        name: 'Mobile Suit Gundam (0079)', jpName: '機動戦士ガンダム',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['RX-78-2 Gundam', 'Char\'s Zaku II', 'Zeong', 'White Base'],
        recommendedGame: 'srwa',
        curatorNote: 'Pilar fundacional de SRW desde 1991 junto a Mazinger Z y Getter Robo. En SRW A Portable y SRW GC brilla con la Guerra de Un Año completa.',
        games: ['srw1', 'srw2', 'srw3', 'srw4', 'srwf', 'srwalpha', 'srwa', 'srwap', 'srwcompact', 'srwimpact', 'srwgc', 'srwoe', 'srw30', 'srwdd']
      },
      {
        id: 'zeta-gundam', cat: 'gundam-uc', year: 1985,
        name: 'Mobile Suit Zeta Gundam', jpName: '機動戦士Zガンダム',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['MSZ-006 Zeta Gundam', 'Hyaku Shiki', 'Qubeyley', 'The-O'],
        recommendedGame: 'srwz',
        curatorNote: 'Una de las series con más presencias en toda la historia de SRW. SRW Z (PS2) tiene una de las mejores adaptaciones del conflicto Titans vs AEUG.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwr', 'srwd', 'srwz', 'srwz2', 'srwz3', 'srwv', 'srw30', 'srw64', 'srwimpact', 'srwmx', 'srwgc', 'srwdd']
      },
      {
        id: 'gundam-zz', cat: 'gundam-uc', year: 1986,
        name: 'Mobile Suit Gundam ZZ', jpName: '機動戦士ガンダムZZ',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['MSZ-010 ZZ Gundam', 'Full Armor ZZ', 'Qubeley Mk-II'],
        recommendedGame: 'srwv',
        curatorNote: 'El High Mega Cannon (MAP) de Judau Ashta es leyenda absoluta para limpiar mapas enteros desde SRW 3 hasta SRW V y 30.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwd', 'srwv', 'srwx', 'srwt', 'srw30', 'srwimpact', 'srwmx', 'srwgc']
      },
      {
        id: 'gundam-cca', cat: 'gundam-uc', year: 1988,
        name: 'Gundam: Char\'s Counterattack', jpName: '機動戦士ガンダム 逆襲のシャア',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['RX-93 Nu Gundam', 'Hi-Nu Gundam', 'MSN-04 Sazabi', 'Nightingale'],
        recommendedGame: 'srw30',
        curatorNote: 'Amuro Ray y el Nu Gundam son sinónimo de "esquiva perfecta y Fin Funnel". En Alpha 2, V, X, T y 30 destaca también el Hi-Nu Gundam.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwr', 'srwd', 'srwz', 'srwz2', 'srwz3', 'srwv', 'srwx', 'srwt', 'srw30', 'srwy', 'srw64', 'srwimpact', 'srwmx', 'srwgc', 'srwdd']
      },
      {
        id: 'gundam-f91', cat: 'gundam-uc', year: 1991,
        name: 'Mobile Suit Gundam F91', jpName: '機動戦士ガンダムF91',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['F91 Gundam', 'Vigna Ghina'],
        recommendedGame: 'srwalpha2',
        curatorNote: 'Debutó en SRW el mismo año de su estreno en cines (1991). Seabook Arno brilla especialmente en Alpha 2 y SRW X.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwalpha2', 'srwx', 'srwcompact', 'srwimpact']
      },
      {
        id: 'gundam-0083', cat: 'gundam-uc', year: 1991,
        name: 'Gundam 0083: Stardust Memory', jpName: '機動戦士ガンダム0083',
        studio: 'Sunrise / Shoji Kawamori',
        debut: '3rd Super Robot Wars (SNES, 1993)',
        mechas: ['GP01Fb Zephyranthes', 'GP02A Physalis', 'GP03 Dendrobium'],
        recommendedGame: 'srwalpha',
        curatorNote: 'El colosal GP03 Dendrobium y el cañón atómico del GP02A son algunos de los momentos más recordados de SRW 3, 4 y Alpha.',
        games: ['srw3', 'srw4', 'srwf', 'srwalpha', 'srwalpha2', 'srwa', 'srwap', 'srw64', 'srwimpact', 'srwgc']
      },
      {
        id: 'gundam-victory', cat: 'gundam-uc', year: 1993,
        name: 'Mobile Suit Victory Gundam', jpName: '機動戦士Vガンダム',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars 2G (GB, 1995)',
        mechas: ['V2 Gundam', 'V2 Assault-Buster', 'Victory Gundam'],
        recommendedGame: 'srw30',
        curatorNote: 'El V2 Assault-Buster de Uso Ewin es históricamente uno de los Real Robots más rotos y versátiles (Wings of Light + Mega Beam Shield).',
        games: ['srwalpha', 'srwd', 'srw30', 'srwshin', 'srwdd']
      },
      {
        id: 'gundam-crossbone', cat: 'gundam-uc', year: 1994,
        name: 'Mobile Suit Crossbone Gundam', jpName: '機動戦士クロスボーン・ガンダム',
        studio: 'Yuichi Hasegawa / Kadokawa',
        debut: '2nd SRW Alpha (PS2, 2003)',
        mechas: ['Crossbone X-1 Kai', 'Crossbone X-1 Full Cloth', 'Crossbone X-3'],
        recommendedGame: 'srwv',
        curatorNote: 'Serie nacida en manga que recibió voces y animaciones espectaculares gracias a SRW Alpha 2, V, X y T.',
        games: ['srwalpha2', 'srwv', 'srwx', 'srwt']
      },
      {
        id: 'gundam-unicorn', cat: 'gundam-uc', year: 2010,
        name: 'Mobile Suit Gundam Unicorn', jpName: '機動戦士ガンダムUC',
        studio: 'Sunrise',
        debut: '3rd SRW Z: Jigoku-hen (PS3/Vita, 2014)',
        mechas: ['RX-0 Unicorn Gundam (NT-D)', 'Banshee Norn', 'Sinanju', 'Kshatriya'],
        recommendedGame: 'srwv',
        curatorNote: 'Banagher Links y el modo NT-D dominaron la era moderna en Z3, V y BX con algunas de las mejores animaciones HD de la saga.',
        games: ['srwz3', 'srwbx', 'srwv', 'srwdd']
      },
      {
        id: 'gundam-nt', cat: 'gundam-uc', year: 2018,
        name: 'Mobile Suit Gundam Narrative (NT)', jpName: '機動戦士ガンダムNT',
        studio: 'Sunrise',
        debut: 'Super Robot Wars 30 (2021)',
        mechas: ['Narrative Gundam C-Packs', 'Phenex (NT ver.)', 'Sinanju Stein'],
        recommendedGame: 'srw30',
        curatorNote: 'Debutó en SRW 30 cerrando el arco Psycho-Frame post-Unicorn junto a la historia de Rita y el Phenex dorado.',
        games: ['srw30', 'srwdd']
      },

      // === GUNDAM UNIVERSOS ALTERNOS ===
      {
        id: 'g-gundam', cat: 'gundam-au', year: 1994,
        name: 'Mobile Fighter G Gundam', jpName: '機動武闘伝Gガンダム',
        studio: 'Sunrise / Yasuhiro Imagawa',
        debut: 'Super Robot Wars F (Saturn, 1997)',
        mechas: ['Shining Gundam', 'God Gundam', 'Master Gundam', 'Nobel Gundam'],
        recommendedGame: 'srwt',
        curatorNote: 'Domon Kasshu y Master Asia son pura adrenalina Super Robot disfrazada de Gundam. El Sekiha Love-Love Tenkyoken es obligatorio.',
        games: ['srwf', 'srwa', 'srwap', 'srwr', 'srwj', 'srwt', 'srwy', 'srwshin', 'srw64', 'srwimpact', 'srwmx', 'srwdd']
      },
      {
        id: 'gundam-wing', cat: 'gundam-au', year: 1995,
        name: 'Gundam Wing / Endless Waltz', jpName: '新機動戦記ガンダムW',
        studio: 'Sunrise',
        debut: 'Super Robot Wars F (Saturn, 1997)',
        mechas: ['Wing Gundam Zero (EW)', 'Deathscythe Hell', 'Heavyarms Custom', 'Tallgeese III'],
        recommendedGame: 'srwz2',
        curatorNote: 'El Twin Buster Rifle (Rolling MAP) de Heero Yuy es uno de los ataques más icónicos de toda la franquicia SRW.',
        games: ['srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwr', 'srwd', 'srww', 'srwz2', 'srwz3', 'srwx', 'srwy', 'srwshin', 'srw64', 'srwcompact', 'srwl', 'srwdd']
      },
      {
        id: 'gundam-x', cat: 'gundam-au', year: 1996,
        name: 'After War Gundam X', jpName: '機動新世紀ガンダムX',
        studio: 'Sunrise',
        debut: 'SRW Alpha Gaiden (PS1, 2001)',
        mechas: ['Gundam X', 'Gundam Double X', 'Gundam Virsago'],
        recommendedGame: 'srwz',
        curatorNote: 'El Satellite Cannon en Alpha Gaiden, R y Z es un espectáculo de destrucción lunar cuando se carga la energía microondas.',
        games: ['srwag', 'srwr', 'srwz', 'srwz2', 'srwdd']
      },
      {
        id: 'turn-a-gundam', cat: 'gundam-au', year: 1999,
        name: 'Turn A Gundam', jpName: '∀ガンダム',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'SRW Alpha Gaiden (PS1, 2001)',
        mechas: ['System-∀99 Turn A Gundam', 'Turn X'],
        recommendedGame: 'srwz',
        curatorNote: 'Moonlight Butterfly en Alpha Gaiden y Z es una de las animaciones más reverenciadas de la saga.',
        games: ['srwag', 'srwz', 'srwz2', 'srwz3']
      },
      {
        id: 'gundam-seed', cat: 'gundam-au', year: 2002,
        name: 'Gundam SEED / SEED Destiny', jpName: '機動戦士ガンダムSEED / DESTINY',
        studio: 'Sunrise / Mitsuo Fukuda',
        debut: '3rd SRW Alpha (PS2, 2005)',
        mechas: ['Freedom Gundam', 'Strike Freedom', 'Infinite Justice', 'Destiny Gundam', 'Astray Red Frame'],
        recommendedGame: 'srwz',
        curatorNote: 'SRW Z reescribió la historia de Shinn Asuka con tanto cariño que muchos fans consideran la versión de Z superior al anime original.',
        games: ['srwalpha3', 'srwj', 'srww', 'srwz', 'srwz2', 'srwz3', 'srwk', 'srwl', 'srwux', 'srwv', 'srwdd']
      },
      {
        id: 'gundam-00', cat: 'gundam-au', year: 2007,
        name: 'Mobile Suit Gundam 00', jpName: '機動戦士ガンダム00',
        studio: 'Sunrise / Seiji Mizushima',
        debut: '2nd SRW Z: Hakai-hen (PSP, 2011)',
        mechas: ['Gundam Exia', '00 Raiser', '00 Qan[T]', 'Zabanya', 'Harute'],
        recommendedGame: 'srwv',
        curatorNote: 'El sistema Trans-Am y el Quantum Burst del 00 Qan[T] son estrellas absolutas en Z2, UX y V.',
        games: ['srwz2', 'srwz3', 'srwux', 'srwv', 'srwdd']
      },
      {
        id: 'gundam-ibo', cat: 'gundam-au', year: 2015,
        name: 'Gundam: Iron-Blooded Orphans', jpName: '機動戦士ガンダム 鉄血のオルフェンズ',
        studio: 'Sunrise',
        debut: 'SRW DD (2019) / Consola: SRW 30 DLC (2021)',
        mechas: ['Gundam Barbatos Lupus Rex', 'Gusion Rebake Full City', 'Bael'],
        recommendedGame: 'srw30',
        curatorNote: 'Mikazuki Augus y el Barbatos Lupus Rex brillan con brutales animaciones cuerpo a cuerpo en SRW 30 y SRW DD.',
        games: ['srwdd', 'srw30']
      },
      {
        id: 'gundam-wfm', cat: 'gundam-au', year: 2022,
        name: 'Gundam: The Witch from Mercury', jpName: '機動戦士ガンダム 水星の魔女',
        studio: 'Bandai Namco Filmworks',
        debut: 'Super Robot Wars Y (2025)',
        mechas: ['Gundam Aerial', 'Gundam Aerial Rebuild', 'Darilbalde', 'Pharact'],
        recommendedGame: 'srwy',
        curatorNote: 'Gran estreno estrella de consola en SRW Y (2025) liderado por Suletta Mercury y el sistema GUND-ARM.',
        games: ['srwy', 'srwdd']
      },

      // === DYNAMIC PRO (GO NAGAI) ===
      {
        id: 'mazinger-z', cat: 'dynamic', year: 1972,
        name: 'Mazinger Z / Infinity', jpName: 'マジンガーZ',
        studio: 'Toei Animation / Go Nagai',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['Mazinger Z', 'Aphrodite A', 'Boss Borot'],
        recommendedGame: 'srw30',
        curatorNote: 'El padre de los Super Robots y presente desde el primer cartucho de 1991. Koji Kabuto es el corazón inmortal de la franquicia.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwd', 'srwz', 'srwt', 'srw30', 'srwshin', 'srw64', 'srwcompact', 'srwimpact', 'srwmx', 'srwgc', 'srwoe', 'srwdd']
      },
      {
        id: 'great-mazinger', cat: 'dynamic', year: 1974,
        name: 'Great Mazinger', jpName: 'グレートマジンガー',
        studio: 'Toei Animation / Go Nagai',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['Great Mazinger', 'Venus A', 'Great Booster'],
        recommendedGame: 'srwalpha2',
        curatorNote: 'Tetsuya Tsurugi y su Thunder Break forman el dúo inseparable con Koji en casi todas las entregas clásicas y modernas.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwd', 'srwz', 'srwv', 'srwt', 'srw30', 'srw64', 'srwimpact', 'srwmx', 'srwdd']
      },
      {
        id: 'grendizer', cat: 'dynamic', year: 1975,
        name: 'UFO Robo Grendizer', jpName: 'UFOロボ グレンダイザー',
        studio: 'Toei Animation / Go Nagai',
        debut: '2nd Super Robot Wars (NES, 1991)',
        mechas: ['Grendizer', 'Spazer', 'Double Spazer'],
        recommendedGame: 'srwa',
        curatorNote: 'Duke Fleed completa la trinidad Mazinger en SRW 2, 3, 4, A Portable, Z y MX.',
        games: ['srw2', 'srw3', 'srwex', 'srw4', 'srwa', 'srwap', 'srwz', 'srwmx', 'srwdd']
      },
      {
        id: 'mazinkaiser', cat: 'dynamic', year: 1998,
        name: 'Mazinkaiser (SRW Original → OVA)', jpName: 'マジンカイザー',
        studio: 'Dynamic Pro / Brain\'s Base',
        debut: 'Super Robot Wars F Final (Saturn/PS1, 1998)',
        mechas: ['Mazinkaiser', 'Mazinkaiser SKL', 'Kaiser Pilder'],
        recommendedGame: 'srwj',
        curatorNote: 'Dato legendario: ¡Mazinkaiser nació PRIMERO en un videojuego de SRW (F Final, 1998) y fue tan popular que luego le hicieron su propio anime OVA!',
        games: ['srwf', 'srwalpha', 'srwalpha2', 'srwalpha3', 'srwj', 'srww', 'srwl', 'srwux', 'srwbx', 'srwx', 'srw30', 'srwdd']
      },
      {
        id: 'shin-mazinger-zero', cat: 'dynamic', year: 2009,
        name: 'Shin Mazinger Z / Mazinger ZERO', jpName: '真マジンガー 衝撃! Z編 / ZERO',
        studio: 'Imagawa / Yoshiaki Tabata & Yuki Yogo',
        debut: '2nd SRW Z: Hakai-hen (2011) / ZERO en SRW V (2017)',
        mechas: ['Shin Mazinger Z (Big Bang Punch)', 'Mazinger ZERO', 'Mazinger Emperor G'],
        recommendedGame: 'srwv',
        curatorNote: 'SRW V nos regaló a Mazinger ZERO y al debut original de Mazinger Emperor G con animaciones apoteósicas.',
        games: ['srwz2', 'srwz3', 'srwbx', 'srwv', 'srwx', 'srwdd']
      },
      {
        id: 'getter-robo', cat: 'dynamic', year: 1974,
        name: 'Getter Robo / Getter Robo G', jpName: 'ゲッターロボ / G',
        studio: 'Toei Animation / Ken Ishikawa & Go Nagai',
        debut: 'Super Robot Wars (GB, 1991)',
        mechas: ['Getter-1/2/3', 'Getter Dragon/Liger/Poseidon', 'Shin Getter-1'],
        recommendedGame: 'srwa',
        curatorNote: 'El sistema de 3 pilotos (3 bancos de Spirits simultáneos) convirtió a Getter Robo en el rey del daño contra jefes desde 1991.',
        games: ['srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwr', 'srw64', 'srwcompact', 'srwimpact', 'srwdd']
      },
      {
        id: 'shin-getter-armageddon', cat: 'dynamic', year: 1998,
        name: 'Getter Robo Armageddon / Arc / Devolution', jpName: '真ゲッターロボ 世界最後の日',
        studio: 'Brain\'s Base / Ken Ishikawa',
        debut: 'Super Robot Wars D (GBA, 2003)',
        mechas: ['Shin Getter-1', 'Shin Dragon', 'Black Getter', 'Getter Arc'],
        recommendedGame: 'srwv',
        curatorNote: 'Ryoma Nagare de Armageddon y el Stoner Sunshine son un fenómeno de culto absoluto en SRW D, Z2, Z3, V, T, 30 y Y.',
        games: ['srwd', 'srwz2', 'srwz3', 'srwv', 'srwt', 'srw30', 'srwy', 'srwdd']
      },
      {
        id: 'steel-jeeg', cat: 'dynamic', year: 1975,
        name: 'Kotetsu Jeeg (Steel Jeeg)', jpName: '鋼鉄ジーグ',
        studio: 'Toei Animation / Go Nagai',
        debut: '2nd SRW Alpha (PS2, 2003)',
        mechas: ['Kotetsu Jeeg', 'Pantheroid', 'Kotetsushin Jeeg'],
        recommendedGame: 'srwalpha2',
        curatorNote: 'Debutó por fin en Alpha 2 tras años de petición de los fans; su secuela Kotetsushin Jeeg brilló en SRW K y L.',
        games: ['srwalpha2', 'srwalpha3', 'srwk', 'srwl', 'srwdd']
      },

      // === SUPER ROBOTS CLÁSICOS ===
      {
        id: 'combattler-v', cat: 'super-classic', year: 1976,
        name: 'Chodenji Robo Combattler V', jpName: '超電磁ロボ コン・バトラーV',
        studio: 'Sunrise / Tadao Nagahama',
        debut: '3rd Super Robot Wars (SNES, 1993)',
        mechas: ['Combattler V'],
        recommendedGame: 'srw30',
        curatorNote: 'El Super Robot de 5 pilotos por excelencia: 5 listas de Spirits y el inmortal Chodenji Spin.',
        games: ['srw3', 'srw4', 'srwf', 'srwalpha', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwr', 'srwj', 'srwl', 'srw30', 'srwy', 'srw64', 'srwimpact', 'srwdd']
      },
      {
        id: 'voltes-v', cat: 'super-classic', year: 1977,
        name: 'Chodenji Machine Voltes V', jpName: '超電磁マシーン ボルテスV',
        studio: 'Sunrise / Tadao Nagahama',
        debut: 'Super Robot Wars Alpha (PS1, 2000)',
        mechas: ['Voltes V'],
        recommendedGame: 'srwj',
        curatorNote: 'Hermano inseparable de Combattler V; juntos desatan ataques combinados electromagnéticos demoledores.',
        games: ['srwalpha', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwr', 'srwj', 'srwl', 'srw30', 'srwdd']
      },
      {
        id: 'daimos', cat: 'super-classic', year: 1978,
        name: 'Tosho Daimos', jpName: '闘将ダイモス',
        studio: 'Sunrise / Tadao Nagahama',
        debut: 'Super Robot Wars 4 (SNES, 1995)',
        mechas: ['Daimos'],
        recommendedGame: 'srwa',
        curatorNote: 'Kazuya Ryuzaki y el Reppu Seikenzuki Kai cierran la Trilogía Romántica de Nagahama junto a Combattler y Voltes.',
        games: ['srw4', 'srwalpha2', 'srwalpha3', 'srwa', 'srwap', 'srwmx', 'srwdd']
      },
      {
        id: 'daitarn-3', cat: 'super-classic', year: 1978,
        name: 'Invincible Steel Man Daitarn 3', jpName: '無敵鋼人ダイターン3',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars 4 (SNES, 1995)',
        mechas: ['Daitarn 3'],
        recommendedGame: 'srwz',
        curatorNote: 'Haran Banjo, su Sun Attack (que reduce blindaje enemigo) y su tamaño 2L lo hacen un destructor de jefes clásico.',
        games: ['srw4', 'srwf', 'srwalpha', 'srwa', 'srwap', 'srwz', 'srwz2', 'srwz3', 'srwv', 'srwx', 'srwimpact', 'srwdd']
      },
      {
        id: 'zambot-3', cat: 'super-classic', year: 1977,
        name: 'Invincible Super Man Zambot 3', jpName: '無敵超人ザンボット3',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars 4 (SNES, 1995)',
        mechas: ['Zambot 3'],
        recommendedGame: 'srwz',
        curatorNote: 'Su Ion Cannon y Moon Attack (con 3 pilotos) son claves en SRW 4, A Portable, Z y V.',
        games: ['srw4', 'srwa', 'srwap', 'srwz', 'srwv', 'srwimpact']
      },
      {
        id: 'raideen', cat: 'super-classic', year: 1975,
        name: 'Brave Raideen', jpName: '勇者ライディーン',
        studio: 'Sunrise / Tadao Nagahama',
        debut: '3rd Super Robot Wars (SNES, 1993)',
        mechas: ['Raideen'],
        recommendedGame: 'srwalpha2',
        curatorNote: 'Akira Hibiki y el God Bird / God Voice son pilares de la era clásica y Alpha, además de brillar en SRW MX junto a RahXephon.',
        games: ['srw3', 'srw4', 'srwalpha', 'srwalpha2', 'srwalpha3', 'srwshin', 'srw64', 'srwimpact', 'srwmx', 'srwdd']
      },
      {
        id: 'dancouga', cat: 'super-classic', year: 1985,
        name: 'Dancouga / Dancouga Nova', jpName: '超獣機神ダンクーガ',
        studio: 'Ashi Productions / Masami Obari',
        debut: 'Super Robot Wars 4 (SNES, 1995)',
        mechas: ['Dancouga', 'Final Dancouga', 'Dancouga Nova Max God'],
        recommendedGame: 'srwalpha2',
        curatorNote: '¡YATTE YARU ZE! 4 pilotos, Dankuken devastador y el increíble Dancouga Nova en Z2/Z3.',
        games: ['srw4', 'srwf', 'srwalpha', 'srwalpha2', 'srwalpha3', 'srwj', 'srwz2', 'srwz3', 'srwimpact', 'srwgc', 'srwdd']
      },
      {
        id: 'gunbuster', cat: 'super-classic', year: 1988,
        name: 'Aim for the Top! Gunbuster', jpName: 'トップをねらえ!',
        studio: 'Gainax / Hideaki Anno',
        debut: 'Super Robot Wars F Final (1998)',
        mechas: ['Gunbuster', 'Sizzler Black'],
        recommendedGame: 'srwalpha3',
        curatorNote: 'Noriko Takaya y el Inazuma Kick / Buster Collider en Alpha 3, Z3 y T son momentos que ponen la piel de gallina.',
        games: ['srwf', 'srwalpha', 'srwalpha3', 'srwz3', 'srwt', 'srwdd']
      },
      {
        id: 'big-o', cat: 'super-classic', year: 1999,
        name: 'The Big O', jpName: 'THEビッグオー',
        studio: 'Sunrise / Kazuyoshi Katayama',
        debut: 'Super Robot Wars D (GBA, 2003)',
        mechas: ['Big O'],
        recommendedGame: 'srwz',
        curatorNote: 'Roger Smith ("Big O, Showtime!") aporta un estilo noir inconfundible en SRW D, Z, Z2 y Z3.',
        games: ['srwd', 'srwz', 'srwz2', 'srwz3']
      },

      // === REAL ROBOTS CLÁSICOS ===
      {
        id: 'dunbine', cat: 'real-classic', year: 1983,
        name: 'Aura Battler Dunbine', jpName: '聖戦士ダンバイン',
        studio: 'Sunrise / Yoshiyuki Tomino',
        debut: 'Super Robot Wars EX (SNES, 1994)',
        mechas: ['Dunbine', 'Billbine', 'Sirbine', 'Zwauth'],
        recommendedGame: 'srwx',
        curatorNote: 'Show Zama en el Billbine es el rey de la evasión de tamaño S y daño con Aura Shoot. En SRW X y T regresa el mítico Sirbine.',
        games: ['srwex', 'srw4', 'srwf', 'srwalpha', 'srwux', 'srwbx', 'srwx', 'srwt', 'srwy', 'srwcompact', 'srwimpact', 'srwdd']
      },
      {
        id: 'lgaim', cat: 'real-classic', year: 1984,
        name: 'Heavy Metal L-Gaim', jpName: '重戦機エルガイム',
        studio: 'Sunrise / Yoshiyuki Tomino & Mamoru Nagano',
        debut: 'Super Robot Wars 4 (SNES, 1995)',
        mechas: ['L-Gaim', 'L-Gaim Mk-II', 'Auge'],
        recommendedGame: 'srw30',
        curatorNote: 'Daba Myroad y el Buster Launcher del L-Gaim Mk-II regresaron a lo grande en SRW 30 tras casi dos décadas.',
        games: ['srw4', 'srwf', 'srw30', 'srwy', 'srwcompact', 'srwoe']
      },
      {
        id: 'macross', cat: 'real-classic', year: 1982,
        name: 'Macross (SDF / Plus / 7 / Frontier / Delta)', jpName: '超時空要塞マクロス / F / Δ',
        studio: 'Studio Nue / Shoji Kawamori',
        debut: 'Super Robot Wars Alpha (PS1, 2000)',
        mechas: ['VF-1S Valkyrie', 'YF-19', 'VF-19 Fire Valkyrie', 'VF-25F Messiah', 'VF-31J Siegfried'],
        recommendedGame: 'srwz2',
        curatorNote: 'Por derechos internacionales estuvo años ausente en occidente, hasta el histórico regreso de Macross Delta en SRW Y (2025).',
        games: ['srwalpha', 'srwag', 'srwalpha3', 'srwd', 'srwz2', 'srwz3', 'srwl', 'srwux', 'srwbx', 'srwy', 'srwsc']
      },
      {
        id: 'votoms', cat: 'real-classic', year: 1983,
        name: 'Armored Trooper VOTOMS', jpName: '装甲騎兵ボトムズ',
        studio: 'Sunrise / Ryosuke Takahashi',
        debut: '2nd SRW Z: Hakai-hen (PSP, 2011)',
        mechas: ['ATM-09-ST Scopedog', 'Scopedog Turbo Custom', 'Rabidly Dog'],
        recommendedGame: 'srwt',
        curatorNote: 'Chirico Cuvie es leyenda viva en SRW: su habilidad "Abnormally Survivor" lo vuelve literalmente inmortal bajo 10% de HP.',
        games: ['srwz2', 'srwz3', 'srwt', 'srwoe', 'srwdd']
      },
      {
        id: 'nadesico', cat: 'real-classic', year: 1996,
        name: 'Martian Successor Nadesico / Prince of Darkness', jpName: '機動戦艦ナデシコ',
        studio: 'Xebec / Tatsuo Sato',
        debut: 'Super Robot Wars A (GBA, 2001)',
        mechas: ['Aestivalis', 'Black Sarena', 'Nadesico B/C'],
        recommendedGame: 'srwv',
        curatorNote: 'Akito Tenkawa en el Black Sarena es uno de los favoritos absolutos de los fans en R, W, MX, V y T.',
        games: ['srwa', 'srwap', 'srwr', 'srww', 'srwmx', 'srwbx', 'srwv', 'srwt', 'srwdd']
      },
      {
        id: 'fmp', cat: 'real-classic', year: 2002,
        name: 'Full Metal Panic! (TSR / Invisible Victory)', jpName: 'フルメタル・パニック!',
        studio: 'Gonzo / Kyoto Animation / Xebec',
        debut: 'Super Robot Wars J (GBA, 2005)',
        mechas: ['ARX-7 Arbalest', 'ARX-8 Laevatein', 'M9 Gernsback', 'Tuatha de Danaan'],
        recommendedGame: 'srwv',
        curatorNote: 'Sousuke Sagara y el Lambda Driver del Arbalest/Laevatein son sinónimo de golpes críticos imposibles en J, W, Z3 y V.',
        games: ['srwj', 'srww', 'srwz3', 'srwv', 'srwdd']
      },
      {
        id: 'layzner', cat: 'real-classic', year: 1985,
        name: 'Blue Comet SPT Layzner', jpName: '蒼き流星SPTレイズナー',
        studio: 'Sunrise / Ryosuke Takahashi',
        debut: 'Super Robot Wars J (GBA, 2005)',
        mechas: ['SPT-LZ-00X Layzner', 'New Layzner', 'Zakaal'],
        recommendedGame: 'srwj',
        curatorNote: 'El modo V-MAX de Eiji Asuka es una joya de velocidad en SRW J, GC y OE.',
        games: ['srwj', 'srwgc', 'srwoe', 'srwdd']
      },
      {
        id: 'tekkaman', cat: 'real-classic', year: 1992,
        name: 'Tekkaman Blade', jpName: '宇宙の騎士テッカマンブレード',
        studio: 'Tatsunoko Production',
        debut: 'Super Robot Wars J (GBA, 2005)',
        mechas: ['Tekkaman Blade', 'Blaster Tekkaman Blade', 'Tekkaman Evil'],
        recommendedGame: 'srww',
        curatorNote: 'D-Boy y el Voltekka son el ejemplo perfecto de unidad tamaño SS que esquiva todo y golpea como un Super Robot.',
        games: ['srwj', 'srww']
      },

      // === ERA BRAVE, 2000s & MODERNA ===
      {
        id: 'gaogaigar', cat: 'brave-modern', year: 1997,
        name: 'King of Braves GaoGaiGar / FINAL / vs Betterman', jpName: '勇者王ガオガイガー',
        studio: 'Sunrise / Yoshitomo Yonetani',
        debut: '2nd SRW Alpha (PS2, 2003)',
        mechas: ['GaoGaiGar', 'Star GaoGaiGar', 'Genesic GaoGaiGar', 'Final GaoGaiGar'],
        recommendedGame: 'srw30',
        curatorNote: 'Guy Shishioh y el Goldion Hammer / Hell and Heaven son culto puro. SRW 30 debutó al descomunal Final GaoGaiGar.',
        games: ['srwalpha2', 'srwalpha3', 'srww', 'srwbx', 'srwt', 'srw30', 'srwdd']
      },
      {
        id: 'evangelion', cat: 'brave-modern', year: 1995,
        name: 'Neon Genesis Evangelion / Rebuild', jpName: '新世紀エヴァンゲリオン',
        studio: 'Gainax / Khara / Hideaki Anno',
        debut: 'Super Robot Wars F (Saturn, 1997)',
        mechas: ['EVA-01', 'EVA-02', 'EVA-00', 'EVA-13'],
        recommendedGame: 'srwv',
        curatorNote: 'Su campo AT y el modo Berserk revolucionaron las mecánicas de barreras en SRW desde F hasta Alpha, MX, Z3 y V.',
        games: ['srwf', 'srwalpha', 'srwalpha3', 'srwmx', 'srwl', 'srwz3', 'srwv', 'srwdd']
      },
      {
        id: 'code-geass', cat: 'brave-modern', year: 2006,
        name: 'Code Geass: Lelouch of the Rebellion / Re;surrection', jpName: 'コードギアス 反逆のルルーシュ',
        studio: 'Sunrise / Goro Taniguchi',
        debut: '2nd SRW Z: Hakai-hen (PSP, 2011)',
        mechas: ['Shinkiro', 'Lancelot Albion', 'Guren Seiten Eight Elements', 'Lancelot siN'],
        recommendedGame: 'srw30',
        curatorNote: 'Lelouch como comandante táctico (Tactical Command) + Kallen y Suzaku como ases imparables en Z2, Z3, X, 30 y Y.',
        games: ['srwz2', 'srwz3', 'srwx', 'srw30', 'srwy', 'srwdd']
      },
      {
        id: 'gurren-lagann', cat: 'brave-modern', year: 2007,
        name: 'Tengen Toppa Gurren Lagann', jpName: '天元突破グレンラガン',
        studio: 'Gainax / Hiroyuki Imaishi',
        debut: '2nd SRW Z: Hakai-hen (PSP, 2011)',
        mechas: ['Gurren Lagann', 'Arc-Gurren Lagann', 'Chouginga Gurren Lagann', 'Tengen Toppa Gurren Lagann'],
        recommendedGame: 'srwx',
        curatorNote: 'Simon y el Giga Drill Break rompen literalmente los límites de escala del juego, llegando a pilotar al Tengen Toppa en Z3 y X.',
        games: ['srwz2', 'srwz3', 'srwx', 'srwdd']
      },
      {
        id: 'eureka-seven', cat: 'brave-modern', year: 2005,
        name: 'Eureka Seven (Psalms of Planets)', jpName: '交響詩篇エウレカセブン',
        studio: 'Bones',
        debut: 'Super Robot Wars Z (PS2, 2008)',
        mechas: ['Nirvash typeZERO', 'Nirvash spec2', 'Gekko'],
        recommendedGame: 'srwz',
        curatorNote: 'Renton y Eureka fueron piezas centrales del arco emocional de SRW Z y Z2.',
        games: ['srwz', 'srwz2']
      },
      {
        id: 'rahxephon', cat: 'brave-modern', year: 2002,
        name: 'RahXephon', jpName: 'ラーゼフォン',
        studio: 'Bones / Yutaka Izubuchi',
        debut: 'Super Robot Wars MX (PS2, 2004)',
        mechas: ['RahXephon', 'Vermilion'],
        recommendedGame: 'srwmx',
        curatorNote: 'Su cruce temático con Brave Raideen y Evangelion en SRW MX es considerado uno de los mejores guiones crossover de toda la saga.',
        games: ['srwmx', 'srwsc']
      },
      {
        id: 'yamato-2199', cat: 'brave-modern', year: 2012,
        name: 'Space Battleship Yamato 2199', jpName: '宇宙戦艦ヤマト2199',
        studio: 'Xebec / AIC',
        debut: 'Super Robot Wars V (PS4/Vita, 2017)',
        mechas: ['Space Battleship Yamato (Wave Motion Gun)'],
        recommendedGame: 'srwv',
        curatorNote: 'La nave protagonista absoluta de SRW V; el Wave Motion Gun tiene una de las secuencias más épicas de la era HD.',
        games: ['srwv']
      },
      {
        id: 'cowboy-bebop', cat: 'brave-modern', year: 1998,
        name: 'Cowboy Bebop', jpName: 'カウボーイビバップ',
        studio: 'Sunrise / Shinichiro Watanabe',
        debut: 'Super Robot Wars T (PS4/Switch, 2019)',
        mechas: ['Swordfish II'],
        recommendedGame: 'srwt',
        curatorNote: 'Spike Spiegel debutó en SRW T con el Swordfish II al ritmo de "Tank!" y diálogos antológicos con Harlock y Domon.',
        games: ['srwt']
      },
      {
        id: 'rayearth', cat: 'brave-modern', year: 1994,
        name: 'Magic Knight Rayearth', jpName: '魔法騎士レイアース',
        studio: 'TMS Entertainment / CLAMP',
        debut: 'Super Robot Wars T (PS4/Switch, 2019)',
        mechas: ['Rayearth', 'Ceres', 'Windam', 'Combined Rune God Rayearth'],
        recommendedGame: 'srw30',
        curatorNote: 'Hikaru, Umi y Fuu llevaron la magia de CLAMP a SRW T y 30 con una química fantástica con Dunbine.',
        games: ['srwt', 'srw30']
      },
      {
        id: 'gridman', cat: 'brave-modern', year: 2018,
        name: 'SSSS.GRIDMAN / SSSS.DYNAZENON', jpName: 'SSSS.GRIDMAN / DYNAZENON',
        studio: 'Studio Trigger / Tsuburaya',
        debut: 'Super Robot Wars 30 (2021) / Dynazenon en SRW Y (2025)',
        mechas: ['Gridman', 'Full Powered Gridman', 'Dynazenon', 'Kaiser Gridknight'],
        recommendedGame: 'srwy',
        curatorNote: 'El crossover moderno más celebrado de Trigger en SRW 30 (Gridman) y SRW Y (Dynazenon).',
        games: ['srw30', 'srwy', 'srwdd']
      },
      {
        id: 'majestic-prince', cat: 'brave-modern', year: 2013,
        name: 'Majestic Prince', jpName: '銀河機攻隊 マジェスティックプリンス',
        studio: 'Doga Kobo / Orange',
        debut: 'Super Robot Wars 30 (2021)',
        mechas: ['Red Five (Full Burst)', 'Blue One', 'Purple Two', 'Gold Four'],
        recommendedGame: 'srw30',
        curatorNote: 'El Team Rabbits brilló por su sistema de cooperación y los despliegues espectaculares de Red Five en SRW 30 y Y.',
        games: ['srw30', 'srwy', 'srwdd']
      },
      {
        id: 'cross-ange', cat: 'brave-modern', year: 2014,
        name: 'Cross Ange: Rondo of Angel and Dragon', jpName: 'クロスアンジュ 天使と竜の輪舞',
        studio: 'Sunrise',
        debut: 'Super Robot Wars V (2017)',
        mechas: ['Villkiss', 'Enryugo', 'Hysterica'],
        recommendedGame: 'srwv',
        curatorNote: 'Ange y el Villkiss se volvieron iconos instantáneos del meta en SRW V y X por su movilidad y generación de dinero.',
        games: ['srwv', 'srwx', 'srwdd']
      },
      {
        id: 'gun-x-sword', cat: 'brave-modern', year: 2005,
        name: 'Gun x Sword', jpName: 'ガン×ソード',
        studio: 'AIC ASTA / Goro Taniguchi',
        debut: 'Super Robot Wars K (DS, 2009)',
        mechas: ['Dann of Thursday', 'El Dora Soul', 'Volkein'],
        recommendedGame: 'srwt',
        curatorNote: 'Van y el Dann of Thursday regresaron en SRW T y 30 con una de las mejores animaciones de espada de la era HD.',
        games: ['srwk', 'srwt', 'srw30', 'srwdd']
      },

      // === BANPRESTO ORIGINALS ===
      {
        id: 'masou-kishin', cat: 'banpresto', year: 1991,
        name: 'Masou Kishin: The Lord of Elemental', jpName: '魔装機神 THE LORD OF ELEMENTAL',
        studio: 'Winkysoft / Banpresto',
        debut: '2nd Super Robot Wars (NES, 1991)',
        mechas: ['Cybuster', 'Granzon', 'Neo Granzon', 'Valsione', 'Goddess', 'Zamzeed', 'Granveil'],
        recommendedGame: 'mk1',
        curatorNote: 'Masaki Andoh y Shu Shirakawa fueron los primeros personajes 100% originales de SRW y fundaron el universo de La Gias.',
        games: ['srw2', 'srw3', 'srwex', 'srw4', 'srwf', 'srwalpha', 'srwag', 'mk1', 'mk2', 'mk3', 'mkf', 'og1', 'og2', 'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'srwx', 'srw30', 'srwdd']
      },
      {
        id: 'srw-og-atx-srx', cat: 'banpresto', year: 2002,
        name: 'SRW Original Generation (ATX / SRX / Dygenguar)', jpName: 'スーパーロボット大戦OG',
        studio: 'Banpresto / B.B. Studio',
        debut: 'SRW Original Generation (GBA, 2002)',
        mechas: ['Alteisen Riese', 'Rein Weissritter', 'SRX', 'Dygenguar', 'Aussenseiter', 'RyuKoOh', 'Huckebein'],
        recommendedGame: 'ogs',
        curatorNote: 'El panteón supremo de los mechas originales de Banpresto, reuniendo héroes de Classic, Alpha, Compact, Advance y más.',
        games: ['og1', 'og2', 'ogs', 'ogg', '2og', 'ogdp', 'ogmd', 'ef', 'srw30', 'srwdd']
      },
      {
        id: 'srw-shadow-mirror', cat: 'banpresto', year: 2001,
        name: 'SRW Advance & Shadow-Mirror Originals', jpName: 'シャドウミラー (SRW A)',
        studio: 'Banpresto',
        debut: 'Super Robot Wars A (GBA, 2001)',
        mechas: ['Soulgain', 'Angelg', 'Vysaga', 'Ashsaviour', 'Zweizergain'],
        recommendedGame: 'og2',
        curatorNote: 'Axel Almer y Lamia Loveless debutaron en SRW A (GBA) y se volvieron pilares dramáticos de SRW OG2 y The Inspector.',
        games: ['srwa', 'srwap', 'og2', 'ogs', 'ogg', '2og', 'ogmd', 'ef']
      },
      {
        id: 'compati-hero', cat: 'banpresto', year: 1990,
        name: 'Compati Hero / Fighter Roar', jpName: 'コンパチヒーロー (ファイター・ロア)',
        studio: 'Banpresto',
        debut: 'Great Battle (1990) / SRW OG Gaiden (2007)',
        mechas: ['Compatible Kaiser', 'G Compatible Kaiser', 'G Bankaran'],
        recommendedGame: 'ogg',
        curatorNote: 'Homenaje a las raíces de Banpresto antes incluso de SRW, integrado al canon OG en OG Gaiden, 2nd OG y Moon Dwellers.',
        games: ['ogg', '2og', 'ogmd', 'srwdd']
      }
    ]
  };
})(window);
