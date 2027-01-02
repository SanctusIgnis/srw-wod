/* =============================================================================
 * SRW WoD — MOTOR PRINCIPAL DE APLICACIÓN (OG1 & OG2 GBA)
 * Incluye: Navegación, Búsqueda global (JP/Romaji/EN/Alias), Expedientes de
 * Mechas y Pilotos, Enciclopedia de Combate, Historia Completa (Lore),
 * Secretos con Checklist, NG+, Platino/RetroAchievements, Herramientas
 * Tácticas (Comparadores, W-Gauge, Planificador PP), Media DB Pro (IndexedDB)
 * y Backup Total v3.
 * ============================================================================= */
(function (root) {
  'use strict';

  var NS = root.SRW_WOD || {};
  var GAMES_DB = NS.GAMES_DB || {};
  var COMBAT_DB = NS.COMBAT_DB || { parts: [], skills: [], spirits: [], specialWeaponEffects: [], wGaugeWeapons: [], combinedAttacks: { og1: [], og2: [] } };
  var LORE_DB = NS.LORE_DB || { storyActs: { og1: [], og2: [] }, keyCharacters: { og1: [], og2: [] }, factions: { og1: [], og2: [] }, chronology: { og1: [], og2: [] }, glossary: [], evolution: [] };
  var GUIDES_DB = NS.GUIDES_DB || {};
  var SECRETS_DB = NS.SECRETS_DB || { og1: [], og2: [] };
  var SECRETS_ROUTES = NS.SECRETS_ROUTES || {};
  var UNIT_REC = NS.UNIT_RECOMMENDATIONS || {};
  var PILOT_REC = NS.PILOT_RECOMMENDATIONS || {};
  var UNIT_HISTORY = NS.UNIT_HISTORY || {};
  var PILOT_HISTORY = NS.PILOT_HISTORY || {};
  var OG1_UNIT_DOSSIER = NS.OG1_UNIT_DOSSIER || {};
  var OG1_PILOT_DOSSIER = NS.OG1_PILOT_DOSSIER || {};
  var OG2_UNIT_DOSSIER = NS.OG2_UNIT_DOSSIER || {};
  var OG2_PILOT_DOSSIER = NS.OG2_PILOT_DOSSIER || {};
  var OG_OFFICIAL_ARCHIVES = NS.OG_OFFICIAL_ARCHIVES || [];
  var OG_PERFECT_FILE_PLATES = NS.OG_PERFECT_FILE_PLATES || { units: {}, pilots: {} };
  var OG_PERFECT_FILE_GALLERY = NS.OG_PERFECT_FILE_GALLERY || [];
  var COLLECTION_DB = NS.COLLECTION_DB || { consoles: [], games: [] };
  var MODEL_KITS_DB = NS.MODEL_KITS_DB || { meta: {}, kits: [] };
  var OG_ANIME_DB = NS.OG_ANIME_DB || { meta: {}, series: [], rarities: [] };
  var SERIES_MATRIX_DB = NS.SERIES_MATRIX_DB || { meta: {}, categories: [], series: [] };
  var FIGURES_DB = NS.FIGURES_DB || { meta: {}, figures: [] };
  var SOUND_ROOM_DB = NS.SOUND_ROOM_DB || { meta: {}, categories: [], tracks: [] };
  var MEDIA_VAULT_DB = NS.MEDIA_VAULT_DB || { meta: {}, mangas: [], artbooks: [], masters: [] };
  var LINEAGE_DB = NS.LINEAGE_DB || { meta: {}, mechaTrees: [], timelines: [] };
  var TRANSLATIONS_DB = NS.TRANSLATIONS_DB || { meta: {}, entries: [] };
  var ACE_QUIZ_DB = NS.ACE_QUIZ_DB || { meta: {}, questions: [], recommender: [] };
  var STATIC_ASSETS = NS.STATIC_ASSETS || {};
  var WEAPON_HOTSPOTS = NS.WEAPON_HOTSPOTS || {};
  var MODELS_3D_DB = NS.MODELS_3D_DB || {};
  var WEAPON_BADGES = NS.WEAPON_BADGES || {};
  var VERIFICATION_STATUS = NS.VERIFICATION_STATUS || {};
  var SOURCES_REGISTRY = NS.SOURCES_REGISTRY || {};
  var EXPECTED_COVERAGE = NS.EXPECTED_COVERAGE || {
    og1: { units: 36, pilots: 32, scenarios: 62, weapons: 65, parts: 35, secrets: 12, achievements: 20 },
    og2: { units: 48, pilots: 44, scenarios: 43, weapons: 80, parts: 42, secrets: 22, achievements: 20 }
  };
  var VERSION_DISCREPANCIES = NS.VERSION_DISCREPANCIES || [];

  // ---------------------------------------------------------------------------
  // 1. UTILIDADES SEGURAS (STORAGE, ESCAPADO, JSON)
  // ---------------------------------------------------------------------------
  function safeStorageGet(key, fallback) {
    try {
      var val = root.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeStorageSet(key, val) {
    try {
      root.localStorage.setItem(key, val);
    } catch (e) {
      // Ignorar errores de cuota o modo privado
    }
  }

  function safeParseJSON(raw, fallback) {
    if (!raw) return fallback;
    try {
      var parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function escHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escAttr(str) {
    return escHtml(str);
  }

  function escRich(str) {
    return escHtml(str).replace(/\*\*([^*]+)\*\*/g, '<strong class="text-[#f6e3b4] font-semibold">$1</strong>');
  }

  function showToast(msg) {
    var toast = document.getElementById('toast');
    var label = document.getElementById('toast-msg');
    if (!toast || !label) return;
    label.textContent = msg;
    toast.classList.remove('-translate-y-6', 'translate-y-20', 'opacity-0');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.add('-translate-y-6', 'opacity-0');
    }, 2600);
  }

  // ---------------------------------------------------------------------------
  // 2. INDEXEDDB PARA MEDIA DB PRO (CONSERVA ORIGINAL + METADATOS)
  // ---------------------------------------------------------------------------
  var DB_NAME = 'SRW_WoD_MediaDB_V1';
  var STORE_NAME = 'assets';
  var idbInstance = null;

  function openMediaDB() {
    return new Promise(function (resolve, reject) {
      if (idbInstance) return resolve(idbInstance);
      if (!root.indexedDB) return reject(new Error('IndexedDB no disponible'));
      var req = root.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      req.onsuccess = function (e) {
        idbInstance = e.target.result;
        resolve(idbInstance);
      };
      req.onerror = function (e) {
        reject(e.target.error || new Error('Error abriendo IndexedDB'));
      };
    });
  }

  function idbGetAllAssets() {
    return openMediaDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var store = tx.objectStore(STORE_NAME);
        var req = store.getAll();
        req.onsuccess = function () {
          var map = {};
          (req.result || []).forEach(function (item) {
            if (item && item.key) map[item.key] = item;
          });
          resolve(map);
        };
        req.onerror = function () { reject(req.error); };
      });
    }).catch(function () { return {}; });
  }

  function idbPutAsset(record) {
    return openMediaDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = function () { resolve(record); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function idbDeleteAsset(key) {
    return openMediaDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function computeDataUrlHash(dataUrl) {
    var str = String(dataUrl || '');
    var hash = 2166136261;
    for (var i = 0; i < str.length; i += 4) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  }

  // ---------------------------------------------------------------------------
  // 3. ESTADO GLOBAL DE LA APLICACIÓN
  // ---------------------------------------------------------------------------
  var initialGame = safeStorageGet('srw_wod_active_game', 'og1');
  if (!GAMES_DB[initialGame]) initialGame = 'og1';

  var state = {
    activeGame: initialGame,
    view: 'home',
    selectedId: null,
    desktopCollapsed: false,
    unitFilter: '',
    pilotFilter: '',
    pilotRoleFilter: 'all',
    scenarioArc: GAMES_DB[initialGame].arcs[0].id,
    bmChecked: safeParseJSON(safeStorageGet('srw_v2_bm', '{}'), {}),
    ngChecked: safeParseJSON(safeStorageGet('srw_v2_ng', '{}'), {}),
    achChecked: safeParseJSON(safeStorageGet('srw_v2_ach', '{}'), {}),
    secretsChecked: safeParseJSON(safeStorageGet('srw_v3_secrets', '{}'), {}),
    secretsFilter: 'all',
    secretsCat: 'Todos',
    secretsRoute: 'all',
    secretsViewMode: 'chapter',
    favorites: safeParseJSON(safeStorageGet('srw_v3_favs', '{}'), {}),
    ppPlanner: safeParseJSON(safeStorageGet('srw_v3_pp', '{}'), {}),
    loreTab: 'story',
    loreSearch: '',
    loreRoleFilter: 'Todos',
    homeMode: 'gateway',
    homeSagaBranch: 'all',
    homeEraFilter: 'all',
    homeSagaView: 'cartridges',
    guideTab: 'meta',
    guideChecked: safeParseJSON(safeStorageGet('srw_v3_guide_chk', '{}'), {}),
    combatTab: 'weapons',
    combatWeaponFilter: 'all',
    combatPartCat: 'Todos',
    combatSearch: '',
    compareTab: 'units',
    compareA: GAMES_DB[initialGame].units[0].id,
    compareB: GAMES_DB[initialGame].units[1] ? GAMES_DB[initialGame].units[1].id : GAMES_DB[initialGame].units[0].id,
    comparePilotA: GAMES_DB[initialGame].pilots[0].id,
    comparePilotB: GAMES_DB[initialGame].pilots[1] ? GAMES_DB[initialGame].pilots[1].id : GAMES_DB[initialGame].pilots[0].id,
    compareWeaponA: 0,
    compareWeaponB: 1,
    wGaugeUnitId: GAMES_DB[initialGame].units[0].id,
    wGaugeSelectedIds: [],
    ppPilotId: GAMES_DB[initialGame].pilots[0].id,
    upgradeBars: { hp: 0, en: 0, armor: 0, mob: 0, weapon: 0 },
    specialModeSim: false,
    bayScale: 2,
    bayBg: 'radar',
    assetsMap: {},
    assetFilter: 'all',
    assetSearch: '',
    mediaModalKey: null,
    mediaModalCustom: null,
    mediaModalZoom: 1,
    mediaModalPanX: 0,
    mediaModalPanY: 0,
    mediaModalBg: 'radar',
    collectionConsole: 'gba',
    collectionSearch: '',
    collectionLang: 'all',
    collectionStatus: 'all',
    collectionOwned: safeParseJSON(safeStorageGet('srw_v3_collection_owned', '{}'), {}),
    collectionActiveImg: {},
    plamoUniverse: 'banpresto',
    plamoSearch: '',
    plamoMfg: 'all',
    plamoLine: 'all',
    plamoStatus: 'all',
    plamoSort: 'featured',
    plamoOwned: safeParseJSON(safeStorageGet('srw_v3_plamo_owned', '{}'), {}),
    plamoActiveImg: {},
    animeSeries: 'divine-wars',
    animeSearch: '',
    animeTab: 'episodes',
    animeWatched: safeParseJSON(safeStorageGet('srw_v3_anime_watched', '{}'), {}),
    seriesMatrixCat: 'all',
    seriesMatrixSearch: '',
    seriesMatrixSort: 'count',
    figuresUni: 'all',
    figuresSearch: '',
    figuresOwned: safeParseJSON(safeStorageGet('srw_v3_figures_owned', '{}'), {}),
    figuresActiveImg: {},
    soundRoomCat: 'all',
    mediaVaultTab: 'mangas',
    lineageTab: 'trees',
    transFilter: 'all',
    quizTab: 'trivia',
    quizAnswers: {},
    quizRecId: 'rec-modern',
    raConfig: safeParseJSON(safeStorageGet('srw_v2_ra_cfg', '{}'), { username: '', apiKey: '', includeApiInBackup: false }),
    raData: safeParseJSON(safeStorageGet('srw_v2_ra_data', '{}'), {}),
    raLoading: false,
    raError: '',
    lastBackupReport: '',
    artMode: safeStorageGet('srw_wod_art_mode', 'official'),
    pilotArtMode: 'portrait',
    bgmCurrent: null,
    bgmExpanded: true,
    bgmLocalUrl: null,
    inspectOpen: false,
    inspectTab: 'hotspots',
    inspectHotspotId: null,
    inspectAutoRotate: true,
    localGlbUrls: {}
  };

  function toggleArtMode(nextMode) {
    state.artMode = (nextMode === 'official' || nextMode === 'real')
      ? nextMode
      : (state.artMode === 'real' ? 'official' : 'real');
    safeStorageSet('srw_wod_art_mode', state.artMode);
    showToast(state.artMode === 'real' ? 'Modo de arte: Real-Scale (Versión Alterna)' : 'Modo de arte: Oficial (Predeterminado)');
    render();
    if (state.mediaModalKey) renderMediaModal();
  }

  function togglePilotArtMode(nextMode) {
    state.pilotArtMode = (nextMode === 'portrait' || nextMode === 'full')
      ? nextMode
      : (state.pilotArtMode === 'full' ? 'portrait' : 'full');
    showToast(state.pilotArtMode === 'full' ? 'Vista de piloto: Arte Completo Oficial (Secundaria)' : 'Vista de piloto: Retrato HD GBA (Principal)');
    render();
    if (state.mediaModalKey) renderMediaModal();
  }

  var OG_GAME_IDS = ['mk1', 'og1', 'og2', 'ogs', 'ogg', 'ef', 'mk2', '2og', 'mk3', 'ogdp', 'mkf', 'ogmd'];
  var CX_GAME_IDS = [
    'srw1', 'srw2', 'srw3', 'srwex', 'srw4', 'srwshin', 'srwf', 'srw64',
    'srwcompact', 'srwcompact2', 'srwcompact3', 'srwalpha', 'srwag',
    'srwa', 'srwap', 'srwr', 'srwd', 'srwj',
    'srwimpact', 'srwalpha2', 'srwsc', 'srwmx', 'srwgc', 'srwalpha3',
    'srww', 'srwk', 'srwl', 'srwneo', 'srwgakuen',
    'srwz', 'srwz2', 'srwoe', 'srwux', 'srwz3', 'srwbx',
    'srwxo', 'srwv', 'srwx', 'srwt', 'srwdd', 'srw30', 'srwy'
  ];
  function isOgGame(id) {
    return OG_GAME_IDS.indexOf(id) !== -1;
  }

  function getGame() {
    return GAMES_DB[state.activeGame] || GAMES_DB.og1;
  }

  function getGameFeatures(g) {
    g = g || getGame();
    var isOg = isOgGame(g.id);
    var defaults = {
      wGauge: g.id === 'og1' || g.id === 'og2' || g.id === 'ogs' || g.id === 'ogg' || g.id === '2og' || g.id === 'ogdp' || g.id === 'ogmd',
      parts: isOg || g.id === 'srw3' || g.id === 'srwex' || g.id === 'srw4' || g.id === 'srwf' || g.id === 'srwalpha' || g.id === 'srwag' || g.id === 'srwa' || g.id === 'srwr' || g.id === 'srwd' || g.id === 'srwj' || g.id === 'srwalpha2' || g.id === 'srwalpha3' || g.id === 'srwz' || g.id === 'srww' || g.id === 'srwz2' || g.id === 'srwux' || g.id === 'srwv' || g.id === 'srwx' || g.id === 'srwt' || g.id === 'srw30' || g.id === 'srwy',
      pp: isOg || g.id === 'srwalpha2' || g.id === 'srwalpha3' || g.id === 'srwz' || g.id === 'srwz2' || g.id === 'srwv' || g.id === 'srwx' || g.id === 'srwt' || g.id === 'srw30' || g.id === 'srwy',
      bm: isOg || g.id === 'srwalpha' || g.id === 'srwag' || g.id === 'srwalpha2' || g.id === 'srwalpha3' || g.id === 'srwz' || g.id === 'srwz2' || g.id === 'srwv' || g.id === 'srwx' || g.id === 'srwt',
      combos: isOg || g.id === 'srwalpha' || g.id === 'srwag' || g.id === 'srwa' || g.id === 'srwr' || g.id === 'srwd' || g.id === 'srwj' || g.id === 'srwalpha2' || g.id === 'srwalpha3' || g.id === 'srwz' || g.id === 'srww' || g.id === 'srwz2' || g.id === 'srwux' || g.id === 'srwv' || g.id === 'srwx' || g.id === 'srwt' || g.id === 'srw30' || g.id === 'srwy',
      ngPlus: true,
      humanPilots: g.id !== 'srw1'
    };
    return Object.assign(defaults, g.features || {});
  }

  function getGameAccent(g) {
    g = g || getGame();
    var map = {
      sky: { badge: 'bg-[#d4b46a]/12 border-[#d4b46a]/55 text-[#e8ce8a]', nav: 'bg-[#141926] text-[#f6e3b4] border-[#d4b46a]/30 border-l-2 border-l-[#d4b46a]' },
      violet: { badge: 'bg-violet-500/12 border-violet-400/50 text-violet-300', nav: 'bg-[#141926] text-[#f6e3b4] border-[#d4b46a]/30 border-l-2 border-l-[#d4b46a]' },
      amber: { badge: 'bg-[#d4b46a]/15 border-[#d4b46a]/60 text-[#f6e3b4]', nav: 'bg-[#141926] text-[#f6e3b4] border-[#d4b46a]/30 border-l-2 border-l-[#d4b46a]' },
      emerald: { badge: 'bg-emerald-500/12 border-emerald-400/50 text-emerald-300', nav: 'bg-[#141926] text-[#f6e3b4] border-[#d4b46a]/30 border-l-2 border-l-[#d4b46a]' },
      rose: { badge: 'bg-rose-500/12 border-rose-400/50 text-rose-300', nav: 'bg-[#141926] text-[#f6e3b4] border-[#d4b46a]/30 border-l-2 border-l-[#d4b46a]' }
    };
    return map[g.accent] || map.sky;
  }

  function getAssetRecord(gameId, type, id) {
    var key = gameId + ':' + type + ':' + id;
    var rec = state.assetsMap[key] || STATIC_ASSETS[key] || null;
    if (!rec) return null;
    if (rec.altRealUrl) {
      var useReal = state.artMode === 'real';
      return Object.assign({}, rec, {
        hasAltReal: true,
        officialUrl: rec.dataUrl,
        officialSource: rec.source,
        dataUrl: useReal ? rec.altRealUrl : rec.dataUrl,
        source: useReal ? (rec.altRealSource || 'SRW WoD Real-Scale Render') : rec.source,
        realScale: useReal
      });
    }
    if (rec.secondaryUrl) {
      var allowSecondary = state.view === 'pilot-detail' || !!state.mediaModalKey;
      var useSecondary = allowSecondary && state.pilotArtMode === 'full';
      return Object.assign({}, rec, {
        hasSecondaryArt: true,
        primaryUrl: rec.dataUrl,
        primarySource: rec.source,
        secondaryUrl: rec.secondaryUrl,
        secondarySource: rec.secondarySource || 'SRW Wiki (Arte Completo Oficial)',
        dataUrl: useSecondary ? rec.secondaryUrl : rec.dataUrl,
        source: useSecondary ? (rec.secondarySource || 'SRW Wiki (Arte Completo Oficial)') : rec.source,
        showingSecondary: useSecondary
      });
    }
    return rec;
  }

  var BGM_QUOTES = Object.assign({
    'alteisen': { bgm: 'Steel Beowulf', quote: 'Si el blindaje enemigo es demasiado grueso, solo hay que perforarlo de frente.' },
    'alteisen-riese': { bgm: 'Steel Beowulf', quote: 'Una apuesta arriesgada… pero nunca pierdo cuando protejo a Excellen.' },
    'kyosuke': { bgm: 'Steel Beowulf', quote: 'No importa cuán bajas sean las probabilidades, voy a atravesar esa línea.' },
    'kyosuke-og2': { bgm: 'Steel Beowulf', quote: 'Riese… hagamos que esta apuesta valga la pena.' },
    'weissritter': { bgm: 'White Knight / Flapper Girl', quote: '¡Apunta, dispara y sonríe! Así trabaja el ATX Team.' },
    'rein-weissritter': { bgm: 'White Knight (OG2)', quote: 'Aunque mi cuerpo cambie, mi corazón sigue volando junto a Kyosuke.' },
    'excellen': { bgm: 'Flapper Girl', quote: '¡Vamos, Kyosuke, que el espectáculo apenas comienza!' },
    'excellen-og2': { bgm: 'Flapper Girl', quote: 'Regresé para quedarme… ¡nadie separa al dúo Rampage Ghost!' },
    'r-1': { bgm: 'Psychic Energy / Every Battle', quote: '¡El alma de un Super Robot arde en mis manos! ¡T-Link Knuckle!' },
    'srx': { bgm: 'Variable Formation', quote: '¡VARIABLE FORMATION! ¡El arma definitiva de la humanidad ha despertado!' },
    'srx-og2': { bgm: 'Variable Formation', quote: '¡Todos los sistemas al límite! ¡Hyper Tronium Buster Cannon!' },
    'ryusei': { bgm: 'Every Battle / Variable Formation', quote: '¡Si esto es un sueño otaku, no me despierten nunca!' },
    'ryusei-og2': { bgm: 'Every Battle / Variable Formation', quote: '¡Con Rai y Aya a mi lado no hay enemigo invencible!' },
    'r-2-powered': { bgm: 'Ice Man', quote: 'Precisión absoluta. Disparo Tronium autorizado.' },
    'rai': { bgm: 'Ice Man', quote: 'La emoción nubla la puntería; confía en los números y el gatillo.' },
    'cybuster': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Viento de La Gias, barre el campo de batalla! ¡Cyflash!' },
    'cybuster-og2': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Que el viento elemental ilumine los cielos! ¡Cosmo Nova!' },
    'masaki': { bgm: 'Neppu! Shippu! Cybuster', quote: 'No estoy perdido… ¡simplemente tomé un atajo dimensional!' },
    'masaki-og2': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Mientras Shu siga ahí fuera, Cybuster no descansará!' },
    'valsione': { bgm: 'Flapper Girl', quote: '¡Mi padre construyó esta máquina para proteger la Tierra, no para destruirla!' },
    'lune': { bgm: 'Flapper Girl', quote: '¡No subestimes al Valsione solo por su aspecto!' },
    'grungust': { bgm: 'Time to Come', quote: '¡Espada de la Calamidad, corta las tinieblas! ¡Keito Raikoken!' },
    'irm': { bgm: 'Time to Come', quote: 'Tranquilos todos, el veterano se encarga del frente.' },
    'grungust-type0': { bgm: 'The Sword That Cleaves Evil', quote: '¡Mi Zankantou no conoce nada que no pueda cortar!' },
    'dygenguar': { bgm: 'The Sword That Cleaves Evil', quote: '¡Soy Sanger, la Espada que Corta el Mal! ¡Zankantou Unyo no Tachi!' },
    'sanger': { bgm: 'The Sword That Cleaves Evil', quote: '¡No existe maldad en el cielo ni en la tierra que resista mi hoja!' },
    'aussenseiter': { bgm: 'Trombe!', quote: '¡Cabalga sobre el viento, Dygenguar! ¡Tatsumaki Zankantou!' },
    'huckebein-mk2-trombe': { bgm: 'Trombe!', quote: 'Mi música y mi velocidad jamás ceden el paso a nadie.' },
    'guarlion-trombe': { bgm: 'Trombe!', quote: 'Un verdadero Branstein combate con honor y elegancia.' },
    'elzam': { bgm: 'Trombe!', quote: 'El viento negro de Trombe siempre sopla a favor de la justicia.' },
    'ratsel': { bgm: 'Trombe!', quote: 'Llámame Rätsel… un humilde viajero en busca de un buen café y un duelo digno.' },
    'angelg': { bgm: 'Ash to Ash', quote: 'Sistemas de W-17 anulados. Elijo luchar por quienes me enseñaron a vivir.' },
    'ashsaviour': { bgm: 'Ash to Ash', quote: '¡Despliegue de Sword Breakers! Objetivo fijado.' },
    'vysaga': { bgm: 'Ash to Ash', quote: 'Silencio, velocidad y un solo corte definitivo.' },
    'lamia': { bgm: 'Ash to Ash', quote: 'Soy Lamia Loveless del ATX Team… ya no soy una marioneta de Shadow-Mirror.' },
    'wildwurger': { bgm: 'Wild Flug', quote: '¡A toda velocidad! ¡Aunque no tenga las mejores notas, nunca retrocedo!' },
    'wildfalken': { bgm: 'Wild Flug', quote: '¡Alas gemelas en formación! ¡Twin Bird Strike!' },
    'arado': { bgm: 'Wild Flug', quote: '¡La suerte y el valor siempre encuentran un camino!' },
    'seolla': { bgm: 'Wild Flug', quote: '¡Arado, esta vez volamos juntos hasta el final!' },
    'fairlion-s': { bgm: 'Fairy Dang-Sing', quote: '¡Princesa Shine, sincronización lista para Royal Heart Breaker!' },
    'fairlion-g': { bgm: 'Fairy Dang-Sing', quote: '¡Juntas somos invencibles, Latooni!' },
    'latooni': { bgm: 'Fairy Dang-Sing', quote: 'Gracias a todos… ahora tengo un lugar al que proteger.' },
    'latooni-og2': { bgm: 'Fairy Dang-Sing', quote: 'No dejaré que The School vuelva a arrebatarle el futuro a nadie.' },
    'shine': { bgm: 'Fairy Dang-Sing', quote: 'Mi precognición ve nuestra victoria… ¡adelante!' },
    'ryukooh': { bgm: 'Ware ni Teki Nashi', quote: '¡Dragón y Tigre unidos en un solo espíritu! ¡Ryuo Haouken!' },
    'koryuoh': { bgm: 'Ware ni Teki Nashi', quote: '¡Velocidad del tigre, golpea como el relámpago!' },
    'kusuha': { bgm: 'Ware ni Teki Nashi', quote: 'Si puedo proteger a mis amigos, enfrentaré cualquier miedo.' },
    'kusuha-og2': { bgm: 'Ware ni Teki Nashi', quote: '¡Escucha nuestro llamado, Ryukooh!' },
    'astelion': { bgm: 'Shooting Star', quote: '¡Más rápido que una estrella fugaz! ¡Maneuver GRaMXs!' },
    'altairion': { bgm: 'Shooting Star', quote: '¡Dr. Filio, mírenos ahora: vamos a alcanzar las estrellas!' },
    'ibis': { bgm: 'Shooting Star', quote: '¡No dejaré de acelerar hasta tocar el infinito!' },
    'huckebein-008l': { bgm: 'Vanishing Trooper', quote: 'El poder de un agujero negro al servicio de la humanidad.' },
    'huckebein-mk2': { bgm: 'Vanishing Trooper', quote: '¡G-Impact Cannon cargado! Fuego a discreción.' },
    'viletta': { bgm: 'Woman the Cool Spy', quote: 'Yo elijo mi propio destino. Apunta con precisión quirúrgica.' },
    'ingram': { bgm: 'Time Diver', quote: 'Superen al maestro, equipo SRX… solo así serán libres.' },
    'r-gun-rivale': { bgm: 'Time Diver', quote: '¡Muéstrenme el verdadero poder que sembré en ustedes!' },
    'granzon': { bgm: 'Dark Prison', quote: 'La gravedad y el vacío deciden quién merece sobrevivir. ¡Black Hole Cluster!' },
    'shu': { bgm: 'Dark Prison', quote: 'Fascinante… veamos si la humanidad está lista para desafiar al Granzon.' },
    'valsion': { bgm: 'Armageddon', quote: 'Si no pueden derrotarme a mí, jamás sobrevivirán a lo que viene del espacio.' },
    'bian': { bgm: 'Armageddon', quote: 'Que esta guerra sea el crisol que salve a la especie humana.' },
    'soulgain': { bgm: 'Dark Knight', quote: '¡Muestra tu verdadero rostro, Beowulf! ¡Code Kirin!' },
    'axel': { bgm: 'Dark Knight', quote: 'En cualquier dimensión, mi puño siempre buscará a Kyosuke Nanbu.' },
    'thrudgelmir': { bgm: 'The Sword That Cleaves Evil (Wodan)', quote: '¡Sanger Zonvolt! ¡Solo uno de nosotros puede empuñar la Zankantou!' },
    'wodan': { bgm: 'The Sword That Cleaves Evil (Wodan)', quote: 'Soy la espada de Magus… ¡y hoy conocerás el filo del honor!' },
    'persoenlichkeit': { bgm: 'Marionette Messiah', quote: '¿Qué se siente tener un corazón que late por alguien más?' },
    'alfimi': { bgm: 'Marionette Messiah', quote: 'Todo vuelve al silencio… a menos que elijas seguir viviendo.' },
    'hagane': { bgm: 'Steel Behemoth', quote: '¡Toda la flota, mantengan formación! ¡Tronium Buster Cannon, fuego!' },
    'hiryu-custom': { bgm: 'Ace Attacker', quote: '¡Hiryu Custom adelante! ¡Cobertura total para nuestros pilotos!' },
    // Clásicos SRW 1, SRW 2 y SRW 3
    'rx-78-2': { bgm: 'Tobe! Gundam', quote: '¡Amuro, Gundam en posición de despegue!' },
    'rx-78-2-srw2': { bgm: 'Tobe! Gundam', quote: '¡El Diablo Blanco de la Federación entra en combate!' },
    'amuro-srw2': { bgm: 'Tobe! Gundam', quote: 'Incluso un Gundam necesita un piloto que crea en el mañana.' },
    'amuro-srw3': { bgm: 'Tobe! Gundam', quote: '¡El Nu Gundam no es solo para exhibición!' },
    'nu-gundam': { bgm: 'Tobe! Gundam', quote: '¡Fin Funnels desplegados! Toda la fuerza Newtype concentrada.' },
    'nu-srw2': { bgm: 'Tobe! Gundam', quote: '¡Fin Funnels en posición de ataque!' },
    'nu-srw3': { bgm: 'Tobe! Gundam', quote: '¡El Nu Gundam atraviesa el frente de los Inspectores!' },
    'getter-1': { bgm: 'Getter Robo!', quote: '¡Change Getter-1! ¡Getter Beam a máxima potencia!' },
    'getter-1-srw2': { bgm: 'Getter Robo!', quote: '¡Getter Tomahawk listo para abrir paso!' },
    'getter-dragon': { bgm: 'Getter Robo!', quote: '¡Shine Spark! ¡Arde el poder de los Rayos Getter!' },
    'getter-dragon-srw2': { bgm: 'Getter Robo!', quote: '¡Getter Dragon en el campo de batalla!' },
    'getter-dragon-srw3': { bgm: 'Getter Robo!', quote: '¡Ningún invasor resiste un Shine Spark directo!' },
    'ryoma-srw2': { bgm: 'Getter Robo!', quote: '¡Mientras arda el corazón Getter, nunca nos rendiremos!' },
    'ryoma-srw3': { bgm: 'Getter Robo!', quote: '¡Vamos Hayato, Benkei! ¡Change Getter Dragon!' },
    'cybuster-srw2': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Cybuster debuta en la superficie terrestre! ¡Cyflash!' },
    'cybuster-srw3': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡El Señor Elemental del Viento regresa a la batalla!' },
    'masaki-srw2': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Shu Shirakawa, esta vez no escaparás!' },
    'masaki-srw3': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Cybuster y yo barreremos a los Inspectores!' },
    'valsione-srw3': { bgm: 'Flapper Girl', quote: '¡Valsione entra en acción con su Cross Smasher!' },
    'lune-srw3': { bgm: 'Flapper Girl', quote: '¡El orgullo de la familia Zoldark no caerá hoy!' },
    'granzon-srw2': { bgm: 'Dark Prison', quote: '¡Contemplen el poder absoluto del Gravitron Cannon!' },
    'neo-granzon': { bgm: 'Dark Prison', quote: '¡Shukutaihou! ¡La singularidad definitiva del Ragnarok!' },
    'shu-srw2': { bgm: 'Dark Prison', quote: 'La ciencia sin límites no conoce aliados eternos.' },
    'shu-srw3': { bgm: 'Dark Prison', quote: 'Si llegaron hasta Ragnarok, merecen enfrentar al Neo Granzon.' },
    'valsion-srw2': { bgm: 'Armageddon', quote: '¡Bian Zoldark pone a prueba la voluntad de toda la Tierra!' },
    'bian-srw2': { bgm: 'Armageddon', quote: 'Solo quienes superen al Valsion podrán enfrentar el mañana.' },
    'combattler-v': { bgm: 'Combattler V', quote: '¡Let’s Combine! ¡Choudenji Spin!' },
    'hyouma-srw3': { bgm: 'Combattler V', quote: '¡Los cinco corazones unidos hacen invencible a Combattler V!' },
    'daitarn-3': { bgm: 'Come Here! Daitarn 3', quote: '¡Si no temen a la luz del sol, vengan por Daitarn 3! ¡Sun Attack!' },
    'banjo-srw3': { bgm: 'Come Here! Daitarn 3', quote: '¡Por la paz del mundo y la gloria de Haran Banjo!' },
    // SRW EX (SNES 1994)
    'cybuster-srwex': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡La Gias nos llama! ¡Cybuster corta el cielo subterráneo!' },
    'granveil-srwex': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Llama de la justicia, purifica a los tiranos! ¡Caloric Smash!' },
    'gaddes-srwex': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Que el espíritu del agua Gad congele el campo de batalla!' },
    'zamzeed-srwex': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡El poder de la tierra de La Gias responde a Zamzeed!' },
    'valsione-r-srwex': { bgm: 'Flapper Girl', quote: '¡Lune Zoldark al mando del renovado Valsione R!' },
    'granzon-srwex': { bgm: 'Dark Prison', quote: 'La voluntad de Volkruss no dicta mi destino. ¡Black Hole Cluster!' },
    'neo-granzon-srwex': { bgm: 'Dark Prison', quote: 'Por primera vez en la historia, el poder de la singularidad es tuyo.' },
    'masaki-srwex': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Incluso en La Gias, mi brújula siempre apunta hacia Shu!' },
    'lune-srwex': { bgm: 'Flapper Girl', quote: '¡Mi propio capítulo comienza aquí en las profundidades de La Gias!' },
    'shu-srwex': { bgm: 'Dark Prison', quote: 'Si buscan comprender el verdadero equilibrio, síganme en el Capítulo de Shu.' },
    'billbine-srwex': { bgm: 'Come Here! Daitarn 3', quote: '¡El Aura Battler definitivo atraviesa Byston Well y La Gias!' },
    'dunbine-srwex': { bgm: 'Come Here! Daitarn 3', quote: '¡La fuerza del Aura arde en la espada de Shou Zama!' },
    'goshogun-srwex': { bgm: 'Combattler V', quote: '¡GoFlasher a máxima potencia! ¡El trío de Good Thunder en acción!' },
    // 4th SRW (SNES 1995)
    'grungust-srw4': { bgm: 'Time to Come', quote: '¡Debut histórico del Super Robot original! ¡Keito Raikoken!' },
    'gespenst-srw4': { bgm: 'Time to Come', quote: '¡El Personal Trooper pionero de los héroes originales de SRW!' },
    'huckebein-srw4': { bgm: 'Vanishing Trooper', quote: '¡Motor de Agujero Negro en línea! ¡Black Hole Cannon, fuego!' },
    'irm-srw4': { bgm: 'Time to Come', quote: 'De protagonista en 4th SRW a leyenda eterna de los Originales.' },
    'ring-srw4': { bgm: 'Vanishing Trooper', quote: 'Precisión quirúrgica con el Huckebein y el Gespenst de Mao Industries.' },
    'dancouga-srw4': { bgm: 'Combattler V', quote: '¡Yatte yaruze! ¡Dancouken, parte a los Guests en dos!' },
    'shinobu-srw4': { bgm: 'Combattler V', quote: '¡Cyber Beast Force reunida! ¡Nadie detiene a Dancouga!' },
    'daimos-srw4': { bgm: 'Combattler V', quote: '¡Hissatsu Reppu Seikenzuki! ¡Por la paz entre la Tierra y Baam!' },
    'kazuya-srw4': { bgm: 'Combattler V', quote: '¡Mis puños de karate llevan el alma de Daimos!' },
    'lgaim-mk2-srw4': { bgm: 'Tobe! Gundam', quote: '¡Buster Launcher a potencia total! ¡La rebelión de Pentagona avanza!' },
    'zambot-3-srw4': { bgm: 'Come Here! Daitarn 3', quote: '¡Moon Attack cargado! ¡La familia Jin no retrocederá jamás!' },
    'cybuster-srw4': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡El Señor del Viento regresa para cerrar la Guerra DC!' },
    'daitarn-3-srw4': { bgm: 'Come Here! Daitarn 3', quote: '¡Sun Attack listo! ¡Haran Banjo acude al rescate!' },
    'combattler-v-srw4': { bgm: 'Combattler V', quote: '¡Choudenji Spin contra las fuerzas del Imperio Guest!' },
    // SRW Advance / A (GBA 2001)
    'soulgain-srwa': { bgm: 'Dark Knight', quote: '¡Kirin! ¡El puño original de Shadow-Mirror debuta en Game Boy Advance!' },
    'axel-srwa': { bgm: 'Dark Knight', quote: 'Sin recuerdos, solo con el instinto de combate ardiendo en la sangre.' },
    'angelg-srwa': { bgm: 'Ash to Ash', quote: '¡Phantom Phoenix! ¡Las alas de Lamia Loveless cruzan el campo de batalla!' },
    'vysaga-srwa': { bgm: 'Ash to Ash', quote: '¡Sable de sombra y velocidad absoluta: el ninja mecánico de SRW A!' },
    'ashsaviour-srwa': { bgm: 'Ash to Ash', quote: '¡Sword Breakers desplegados! Superioridad aérea total.' },
    'lamia-srwa': { bgm: 'Ash to Ash', quote: 'Unidad W-17 operativa. Iniciando misión en el mundo espejo.' },
    'zweizergain-srwa': { bgm: 'Armageddon', quote: '¡Un mundo sin guerra se pudre! ¡Contemplen el poder de Zweizergain!' },
    'vindel-srwa': { bgm: 'Armageddon', quote: 'Shadow-Mirror moldeará una humanidad forjada en el conflicto eterno.' },
    'god-gundam-srwa': { bgm: 'Come Here! Daitarn 3', quote: '¡Esta mano mía arde con un rojo incandescente! ¡Bakunetsu God Finger!' },
    'domon-srwa': { bgm: 'Come Here! Daitarn 3', quote: '¡El Rey de Corazones de la Shuffle Alliance entra en combate!' },
    'master-gundam-srwa': { bgm: 'Dark Prison', quote: '¡El invicto del Este desata el Sekiha Tenkyoken!' },
    'master-asia-srwa': { bgm: 'Dark Prison', quote: '¡Mira! ¡El Este arde en rojo carmesí!' },
    'wing-zero-srwa': { bgm: 'Tobe! Gundam', quote: 'El Sistema ZERO ya calculó tu derrota. ¡Twin Buster Rifle, disparo!' },
    'heero-srwa': { bgm: 'Tobe! Gundam', quote: 'Misión aceptada. Objetivo fijado.' },
    'deathscythe-srwa': { bgm: 'Tobe! Gundam', quote: '¡Aquí viene el Dios de la Muerte! ¡Active Cloak desactivado!' },
    'duo-srwa': { bgm: 'Tobe! Gundam', quote: '¿Listos para bailar con el Deathscythe Hell?' },
    'nadesico-srwa': { bgm: 'Ace Attacker', quote: '¡Distortion Field activo! ¡Gravity Blast listo para disparar!' },
    'grendizer-srwa': { bgm: 'Combattler V', quote: '¡Space Thunder! ¡El Príncipe de Fleed protege la Tierra!' },
    'voltes-v-srwa': { bgm: 'Combattler V', quote: '¡Tenkuuken V-no-Ji Giri! ¡Por la libertad de Boazan y la Tierra!' },
    'daimos-srwa': { bgm: 'Combattler V', quote: '¡Reppu Seikenzuki Kai a máxima moral!' },
    // SRW F / F Final (Sega Saturn, 1997-98)
    'eva-01-srwf': { bgm: 'Armageddon', quote: 'No debo huir… ¡no debo huir! ¡AT Field a máxima potencia!' },
    'shinji-srwf': { bgm: 'Armageddon', quote: 'Si pilotar el EVA-01 protege a todos en Tokio-3, lucharé.' },
    'eva-02-srwf': { bgm: 'Flapper Girl', quote: '¡Quítense del camino! ¡El EVA-02 se encargará de este Ángel!' },
    'gunbuster-srwf': { bgm: 'Come Here! Daitarn 3', quote: '¡Con esfuerzo y coraje lo lograremos! ¡SUPER INAZUMA KICK!' },
    'noriko-srwf': { bgm: 'Come Here! Daitarn 3', quote: '¡Kazumi, dispara los reactores de degeneración! ¡Gunbuster adelante!' },
    'ideon-srwf': { bgm: 'Dark Prison', quote: '¡El Ideon Gauge está al límite! ¡Dispara el Ideon Gun antes de que sea tarde!' },
    'mazinkaiser-srwf': { bgm: 'Time to Come', quote: '¡Con este poder puedes ser un dios o un demonio! ¡Fire Blaster!' },
    'shin-getter-srwf': { bgm: 'Getter Robo!', quote: '¡Abre los cielos, Shin Getter! ¡STONER SUNSHINE!' },
    'god-gundam-srwf': { bgm: 'Come Here! Daitarn 3', quote: '¡Bakunetsu God Finger debuta en Sega Saturn!' },
    'wing-zero-ew-srwf': { bgm: 'Tobe! Gundam', quote: 'El futuro que mostró el Sistema ZERO termina aquí. ¡Twin Buster Rifle!' },
    'huckebein-srwf': { bgm: 'Vanishing Trooper', quote: '¡Black Hole Cannon cargado en 32-bit! Fuego autorizado.' },
    'grungust-srwf': { bgm: 'Time to Come', quote: '¡Keito Raikoken a toda voz en Sega Saturn!' },
    'cybuster-srwf': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Cybuster y Masaki regresan para cerrar la Guerra DC!' },
    // SRW Alpha (PS1, 2000)
    'srx-alpha': { bgm: 'Variable Formation', quote: '¡VARIABLE FORMATION! ¡El Proyecto SRX cobra vida en PlayStation!' },
    'ryusei-alpha': { bgm: 'Every Battle / Variable Formation', quote: '¡Todos juntos, Rai, Aya! ¡Hyper Tronium Buster Cannon!' },
    'ryukooh-alpha': { bgm: 'Ware ni Teki Nashi', quote: '¡Dragón y Tigre despiertan en SRW Alpha! ¡Ryuo Haouken!' },
    'kusuha-alpha': { bgm: 'Ware ni Teki Nashi', quote: '¡Bullet, escucha el rugido de Ryukooh!' },
    'huckebein-mk2-alpha': { bgm: 'Vanishing Trooper', quote: '¡G-Impact Cannon en posición! El nuevo estándar Real Robot.' },
    'grungust-type2-alpha': { bgm: 'Time to Come', quote: '¡Grungust Type-2 desplegado! ¡Keito Raikoken!' },
    'astranagant-alpha': { bgm: 'Time Diver', quote: 'El tiempo y el vacío me pertenecen… ¡Infinity Cylinder!' },
    'ingram-alpha': { bgm: 'Time Diver', quote: 'Superen al Astranagant si desean cambiar el destino de esta galaxia.' },
    'vf1s-alpha': { bgm: 'Ace Attacker', quote: '¡Escuadrón Skull listo! ¡Macross entra en combate por primera vez!' },
    'hikaru-alpha': { bgm: 'Ace Attacker', quote: '¡Minmay, el cielo de la Tierra sigue siendo nuestro!' },
    'vf19-alpha': { bgm: 'Shooting Star', quote: '¡Nadie alcanza al YF-19! ¡Pinpoint Barrier Punch!' },
    'giant-robo-alpha': { bgm: 'Combattler V', quote: '¡Giant Robo, toda tu fuerza en un solo golpe! ¡Zenryoku Punch!' },
    'hi-nu-alpha': { bgm: 'Tobe! Gundam', quote: '¡Fin Funnels y Hyper Mega Bazooka listos! El as definitivo de Amuro.' },
    'eva-01-alpha': { bgm: 'Armageddon', quote: '¡Asuka, sincroniza conmigo! ¡Unison Kick!' },
    'gunbuster-alpha': { bgm: 'Come Here! Daitarn 3', quote: '¡Buster Home Run y Super Inazuma Kick animados en PS1!' },
    'mazinkaiser-alpha': { bgm: 'Time to Come', quote: '¡Kaiser Nova a máxima potencia!' },
    'shin-getter-alpha': { bgm: 'Getter Robo!', quote: '¡Stoner Sunshine ilumina el espacio de Alpha!' },
    // SRW Alpha Gaiden (PS1, 2001)
    'turn-a-srwag': { bgm: 'Tobe! Gundam', quote: '¡El Muñeco Blanco protegerá la paz de este mundo! ¡Moonlight Butterfly!' },
    'loran-srwag': { bgm: 'Tobe! Gundam', quote: '¡No dejaremos que la Historia Oscura vuelva a repetirse!' },
    'gundam-dx-srwag': { bgm: 'Tobe! Gundam', quote: '¿La Luna está afuera? ¡TWIN SATELLITE CANNON, FUEGO!' },
    'garrod-srwag': { bgm: 'Tobe! Gundam', quote: '¡Por Tiffa y la Freeden, atraviesa el cielo, Double X!' },
    'xabungle-srwag': { bgm: 'Come Here! Daitarn 3', quote: '¡No existe ley de tres días que detenga a Jiron Amos!' },
    'turn-x-srwag': { bgm: 'Dark Prison', quote: '¡Este es el verdadero poder del hermano mayor de Turn A! ¡Bloody Siege!' },
    'braiger-srwag': { bgm: 'Combattler V', quote: '¡Cosmo Rangers J9 en escena! ¡Brai-Cannon!' },
    'grungust-type3-srwag': { bgm: 'The Sword That Cleaves Evil', quote: '¡Soy Sanger Zonvolt, la Espada que Corta el Mal! ¡Zankantou!' },
    'thrude-srwag': { bgm: 'The Sword That Cleaves Evil (Wodan)', quote: '¡No existe nada que mi Zankantou Hoshinagi no pueda tajar!' },
    'sanger-srwag': { bgm: 'The Sword That Cleaves Evil', quote: '¡En Alpha Gaiden nació la leyenda eterna de la Zankantou!' },
    'cybuster-srwag': { bgm: 'Neppu! Shippu! Cybuster', quote: '¡Incluso en el futuro devastado, el viento de Cybuster no se apaga!' },
    'valsione-r-srwag': { bgm: 'Flapper Girl', quote: '¡Engetsu Sappou! ¡Lune Zoldark abre camino!' },
    'granzon-srwag': { bgm: 'Dark Prison', quote: 'El flujo del tiempo es solo una variable más para el Granzon.' },
    'mazinkaiser-srwag': { bgm: 'Time to Come', quote: '¡Kaiser Nova contra el trono de Magus!' },
    'shin-getter-srwag': { bgm: 'Getter Robo!', quote: '¡El poder de los Rayos Getter rompe el futuro apocalíptico!' },
    // SRW Reversal / R (GBA, 2002)
    'excellence-srwr': { bgm: 'Ace Attacker', quote: '¡Time Flow Engine activo! ¡Cambiamos el futuro con el Frame Eternal!' },
    'raul-srwr': { bgm: 'Ace Attacker', quote: 'Si retrocedimos 5 años, es para salvar a todos los que perdimos.' },
    'excellence-fiona-srwr': { bgm: 'Flapper Girl', quote: '¡Frame Lightning sincronizado! ¡Reactor Smasher, fuego!' },
    'dendoh-srwr': { bgm: 'Combattler V', quote: '¡Data Weapon instalada! ¡Final Attack: Akatsuki no Oodachi!' },
    'hokuto-srwr': { bgm: 'Combattler V', quote: '¡Vamos Ginga! ¡Dendoh protegerá la Tierra del Imperio Garufa!' },
    'black-sarena-srwr': { bgm: 'Dark Knight', quote: 'El Fantasma Negro no perdona… ¡Distortion Attack a quemarropa!' },
    'akito-srwr': { bgm: 'Dark Knight', quote: 'Solo queda avanzar entre las sombras hasta rescatar a Yurika.' },
    'nadesico-b-srwr': { bgm: 'Ace Attacker', quote: 'Capitana Ruri Hoshino al mando. ¡Phase Transition Cannon, disparo!' },
    // SRW Destiny / D (GBA, 2003)
    'aile-chevalier-srwd': { bgm: 'Steel Beowulf', quote: '¡Aile Chevalier despega! ¡No dejaré que los Ruin sellen nuestro futuro!' },
    'joshua-srwd': { bgm: 'Steel Beowulf', quote: 'Rim… prometo que recuperaremos la Tierra y el legado de nuestro padre.' },
    'ganador-srwd': { bgm: 'Time to Come', quote: '¡Forte Gigas en línea! ¡Riot Buster contra Perfectio!' },
    'blanche-neige-srwd': { bgm: 'Flapper Girl', quote: '¡Blanche Neige apuntando! Ningún Ruin romperá nuestra línea.' },
    'fire-valkyrie-srwd': { bgm: 'Shooting Star', quote: '¡DEJEN DE PELEAR Y ESCUCHEN MI CANCIÓN! ¡Totsugeki Love Heart!' },
    'basara-srwd': { bgm: 'Shooting Star', quote: '¡Mi guitarra moverá hasta las montañas y despertará el alma del universo!' },
    'big-o-srwd': { bgm: 'Armageddon', quote: 'Cast in the name of God, ye not guilty… ¡BIG O, SHOWTIME!' },
    'roger-srwd': { bgm: 'Armageddon', quote: 'Un buen negociador siempre lleva un Megadeus de 30 metros bajo la manga.' },
    'v2-gundam-srwd': { bgm: 'Tobe! Gundam', quote: '¡Alas de Luz desplegadas! ¡V2 Assault Buster rompe el asedio!' },
    'black-getter-srwd': { bgm: 'Getter Robo!', quote: '¡Regresé del infierno para arrasar con los Invaders!' },
    'daltanious-srwd': { bgm: 'Combattler V', quote: '¡Cross In! ¡Espada Flamígera Kaenken, corta la oscuridad!' },
    'garland-srwd': { bgm: 'Ace Attacker', quote: '¡Transformación a Maneuver Slave! Shogo Yahagi acelera a fondo.' },
    // SRW Judgement / J (GBA, 2005)
    'granteed-srwj': { bgm: 'Time to Come', quote: '¡Orgone Cloud desplegado! ¡Infinity Calibur contra el imperio Fury!' },
    'touya-srwj': { bgm: 'Time to Come', quote: 'No pedí esta guerra, pero protegeré este planeta con Granteed.' },
    'bellzelute-srwj': { bgm: 'Woman the Cool Spy', quote: 'Objetivo en la mira a máxima distancia. ¡Orgone Buster Cannon!' },
    'calvina-srwj': { bgm: 'Woman the Cool Spy', quote: '¡Al-Van Lanks! Hoy responderás por mis compañeros caídos.' },
    'coustwell-srwj': { bgm: 'Dark Knight', quote: '¡Velocidad supersónica y puños Orgone! ¡Brachium Finish!' },
    'raftclans-srwj': { bgm: 'The Sword That Cleaves Evil', quote: '¡El Caballero Fury desata su Orgone Sword con honor absoluto!' },
    'freedom-srwj': { bgm: 'Tobe! Gundam', quote: '¡HiMAT Full Burst fijando todos los objetivos! ¡Freedom avanza!' },
    'kira-srwj': { bgm: 'Tobe! Gundam', quote: '¡Incluso si el mundo entero se opone, protegeré a quienes amo!' },
    'justice-srwj': { bgm: 'Tobe! Gundam', quote: '¡Fatum-00 desplegado! ¡Kira, vamos con el Combination Assault!' },
    'arbalest-srwj': { bgm: 'Ace Attacker', quote: '¡Lambda Driver activado! ¡Sargento Sousuke Sagara en posición!' },
    'zeorymer-srwj': { bgm: 'Dark Prison', quote: '¡Contemplen el poder absoluto del Rey de los Cielos! ¡MEIOU ATTACK!' },
    'masato-srwj': { bgm: 'Dark Prison', quote: 'Ningún enemigo sobrevive al Dimensional Coupler del Great Zeorymer.' },
    'tekkaman-blade-srwj': { bgm: 'Dark Knight', quote: '¡TEK SETTER! ¡VOLTEKKA A MÁXIMA POTENCIA!' },
    'mazinkaiser-srwj': { bgm: 'Time to Come', quote: '¡Final Kaiser Blade desenvainada en la cumbre visual de GBA!' }
  }, NS.BGM_QUOTES_EXTRA || {});

  // Catálogo verificado de pistas OST oficiales de SRW (87 temas canónicos)
  var BGM_YOUTUBE_MAP = {
    'Steel Beowulf': { ytId: 'oBKhqPwbxCg', label: 'SRW OGs — Steel Beowulf' },
    'Flapper Girl': { ytId: 'L4Edjta_CDo', label: 'SRW OGs — Flapper Girl' },
    'White Knight / Flapper Girl': { ytId: 'Ab5N9VTHRKs', label: 'SRW OG — White Knight (Excellen)' },
    'White Knight (OG2)': { ytId: 'Ab5N9VTHRKs', label: 'SRW OG2 — White Knight' },
    'Psychic Energy / Every Battle': { ytId: 'tDk-yvYYnG0', label: 'SRW OGs — Psychic Energy' },
    'Every Battle / Variable Formation': { ytId: 'tDk-yvYYnG0', label: 'SRW OGs — Psychic Energy (SRX Team)' },
    'Variable Formation': { ytId: 'VRVppGqlmos', label: 'SRW OG — Variable Formation (SRX)' },
    'Ice Man': { ytId: '57ILmA25gcY', label: 'SRW OGs — Ice Man (Rai)' },
    'Neppu! Shippu! Cybuster': { ytId: '4BtEDipm6ok', label: 'SRW OG (GBA) — Neppu! Shippu! Cybuster!' },
    'Time to Come': { ytId: '6yabm7i-O4g', label: 'SRW OGs — Time to Come (Grungust)' },
    'The Sword That Cleaves Evil': { ytId: '1VSA7CvnBAU', label: 'SRW OGs — The Sword That Cleaves Evil' },
    'The Sword That Cleaves Evil (Wodan)': { ytId: '1VSA7CvnBAU', label: 'SRW OGs — The Sword That Cleaves Evil' },
    'Trombe!': { ytId: 'yCmTJVew_tY', label: 'SRW OGs — Trombe!' },
    'Ash to Ash': { ytId: 'UN00p8MNajg', label: 'SRW OGs — Ash to Ash (Lamia)' },
    'Wild Flug': { ytId: 'dJ87t6nok7E', label: 'SRW OGs — Wild Flug' },
    'Fairy Dang-Sing': { ytId: 'ImDsnCS1CSw', label: 'SRW OG — Fairy Dang-Sing' },
    'Ware ni Teki Nashi': { ytId: '2Cgh1VvJi1w', label: 'SRW OG — Ware ni Teki Nashi' },
    'Shooting Star': { ytId: '-Hj5rfnEono', label: 'SRW OGs — Shooting Star, Cut Through the Night' },
    'Vanishing Trooper': { ytId: 'KkMSEMzZ-nE', label: 'SRW OGs — Vanishing Trooper' },
    'Woman the Cool Spy': { ytId: '9OSZ16v7XdM', label: 'SRW OGs — Woman the Cool Spy' },
    'Time Diver': { ytId: 'iXrJgMGMOIo', label: 'SRW OGs — Time Diver' },
    'Dark Prison': { ytId: 'r3HcfmPAxCY', label: 'SRW OGs — Dark Prison (Granzon)' },
    'Armageddon': { ytId: '_cavoKZbGew', label: 'SRW OGs — Armageddon (Valsion)' },
    'Dark Knight': { ytId: 'mf8iQrWXlDM', label: 'SRW OGs — Dark Knight (Axel)' },
    'Marionette Messiah': { ytId: 'SxD1DiqjcJA', label: 'SRW OG2 (GBA) — Marionette Messiah' },
    'Steel Behemoth': { ytId: 'XfWRAM8khDE', label: 'SRW OG — Ace Attacker / Hagane Theme' },
    'Ace Attacker': { ytId: 'XfWRAM8khDE', label: 'SRW OG — Ace Attacker (Ver.W)' },
    'Tobe! Gundam': { ytId: 'ENa_NutxB48', label: 'SRW — Tobe! Gundam (RX-78-2)' },
    'Z Toki wo Koete': { ytId: 'Gc5gs2Y4ypo', label: 'SRW — Zeta Gundam: Toki wo Koete' },
    'Anime ja Nai': { ytId: 'DiiK5YABzmU', label: 'SRW — ZZ Gundam: Anime ja Nai' },
    'Beyond the Time': { ytId: 'oKJ-10d1Ufk', label: 'SRW — Char’s Counterattack: Beyond the Time' },
    'Stand Up to the Victory': { ytId: 'x3vufUXH5Wg', label: 'SRW — Victory Gundam: Stand Up to the Victory' },
    'Crossbone Gundam': { ytId: '9ppBqWcZICI', label: 'SRW — Crossbone Gundam Theme' },
    'Unicorn Gundam': { ytId: 'JFpSqAwckyY', label: 'SRW V — Mobile Suit Gundam Unicorn' },
    'Flying in the Sky': { ytId: 'nbzbL4pA-6g', label: 'SRW — G Gundam: Flying in the Sky' },
    'Rhythm Emotion': { ytId: 'HqeEcIYPBPY', label: 'SRW — Gundam Wing: Rhythm Emotion' },
    'White Reflection': { ytId: 'fm4dIjk-Yek', label: 'SRW — Gundam Wing EW: White Reflection' },
    'Dreams (Gundam X)': { ytId: 'Uo57rcvFexc', label: 'SRW — Gundam X: Dreams' },
    'Turn A Turn': { ytId: 'PtcriZZUCbE', label: 'SRW — Turn A Gundam: Turn A Turn' },
    'Invoke / Meteor (SEED)': { ytId: 'oZNUHEBflhE', label: 'SRW — Gundam SEED: Meteor / Invoke' },
    'Trans-Am Raiser (Gundam 00)': { ytId: 'Bvb4XEOLC4w', label: 'SRW — Gundam 00: Trans-Am Raiser' },
    'Shukufuku (G-Witch)': { ytId: 'KqDnwAGZOEU', label: 'SRW Y — G-Witch: Shukufuku (The Blessing)' },
    'Mazinger Z': { ytId: 'XV80_FPQMWk', label: 'SRW — Mazinger Z Theme' },
    'Ore wa Great Mazinger': { ytId: 'jWA_WUjMBro', label: 'SRW — Ore wa Great Mazinger' },
    'Mazinkaiser': { ytId: 'mJ1d7drC6xQ', label: 'SRW — Mazinkaiser (Fire Wars)' },
    'Getter Robo!': { ytId: 'K-PgAaxi-fI', label: 'SRW — Getter Robo! Theme' },
    'Heats (Shin Getter)': { ytId: '6nsEEAAxlcY', label: 'SRW — Shin Getter Robo: HEATS' },
    'Bloodlines (Getter Arc)': { ytId: '8SS2NIxmy1A', label: 'SRW Y — Getter Robo Arc: Bloodlines' },
    'Combattler V': { ytId: 'WzRTeO9SsCQ', label: 'SRW — Combattler V no Theme' },
    'Voltes V no Uta': { ytId: 'KXb-X_tCvhQ', label: 'SRW — Voltes V no Uta' },
    'Tate! Toushou Daimos': { ytId: '5MaBK2kWZps', label: 'SRW — Tate! Toushou Daimos' },
    'Tobe! Grendizer': { ytId: '0MHnpDCFp-U', label: 'SRW — Tobe! Grendizer' },
    'Come Here! Daitarn 3': { ytId: 'PpWe089urRQ', label: 'SRW — Come Here! Daitarn 3' },
    'Reideen': { ytId: 'rccAVV7ehco', label: 'SRW — Yuusha Raideen Theme' },
    'Zambot 3': { ytId: 'IsD6OFyQrBs', label: 'SRW — Muteki Choujin Zambot 3' },
    'Ai yo Faraway (Dancouga)': { ytId: 'K9KoPLajUQQ', label: 'SRW — Dancouga: Ai yo Faraway' },
    'Dunbine Tobu': { ytId: 'IOnLJGMc-8c', label: 'SRW — Aura Battler Dunbine: Dunbine Tobu' },
    'L-Gaim (Time for L-Gaim)': { ytId: 'o1L9uOhaTxc', label: 'SRW — Heavy Metal L-Gaim: Time for L-Gaim' },
    'Cruel Angel Thesis': { ytId: '9B-471975os', label: 'SRW — Evangelion: A Cruel Angel’s Thesis' },
    'Top wo Nerae! (Gunbuster)': { ytId: 'dx98DtOns2I', label: 'SRW — Gunbuster: Top wo Nerae! ~Fly High~' },
    'Ai Oboete Imasu ka': { ytId: '1CTsSfMfx7M', label: 'SRW — Macross: Ai Oboete Imasu ka' },
    'Totsugeki Love Heart': { ytId: 'L_rdVaM57bI', label: 'SRW — Macross 7: Totsugeki Love Heart' },
    'Lion (Macross F)': { ytId: 'wcFEuMExZlE', label: 'SRW — Macross Frontier: Lion' },
    'Ikenai Borderline': { ytId: '9XZW3qqeiU4', label: 'SRW Y — Macross Delta: Ikenai Borderline' },
    'Yuusha-Oh Tanjou!': { ytId: 'TAg1k413GYs', label: 'SRW — GaoGaiGar: Yuusha-Oh Tanjou!' },
    'The Big O!': { ytId: 'AstT7p0x5oI', label: 'SRW D — The Big O! Showtime' },
    'Tomorrow (FMP!)': { ytId: '9WUtB7LkGqw', label: 'SRW — Full Metal Panic!: Tomorrow' },
    'Reason (Tekkaman Blade)': { ytId: 'kp1B1uTELbo', label: 'SRW — Tekkaman Blade: Reason' },
    'Kakusei Zeorymer': { ytId: 'dvruc820lu4', label: 'SRW J — Hades Project Zeorymer: Kakusei' },
    'Sousei no Aquarion': { ytId: 'RCi7yKtqIDU', label: 'SRW Z — Sousei no Aquarion' },
    'Days (Eureka Seven)': { ytId: 'Dh9L5s2yVTw', label: 'SRW Z — Eureka Seven: Days' },
    'Sorairo Days': { ytId: 'QhrJqOCtU30', label: 'SRW Z2 — Gurren Lagann: Sorairo Days' },
    'Colors (Code Geass)': { ytId: 'gUEK7Wbf5Fg', label: 'SRW — Code Geass: COLORS' },
    'Shangri-La (Fafner)': { ytId: 'Z8-jzIBiXRk', label: 'SRW UX — Fafner in the Azure: Shangri-La' },
    'Uchuu Senkan Yamato': { ytId: 'euRa_DOcFXY', label: 'SRW V — Uchuu Senkan Yamato 2199' },
    'Kindan no Resistance (Cross Ange)': { ytId: 'h6TzdNf3vok', label: 'SRW V — Cross Ange: Kindan no Resistance' },
    'Mashin Hero Wataru': { ytId: 'Po3j1syO10g', label: 'SRW X — Mashin Hero Wataru: STEP' },
    'Tank! (Cowboy Bebop)': { ytId: 'skocsWTaTNY', label: 'SRW T — Cowboy Bebop: Tank!' },
    'Yuzurenai Negai': { ytId: 'zSUn1Nbbgns', label: 'SRW T — Magic Knight Rayearth: Yuzurenai Negai' },
    'UNION (Gridman)': { ytId: 'qvrVacan11s', label: 'SRW 30 — SSSS.GRIDMAN: UNION' },
    'Ikaruga (Knights & Magic)': { ytId: 'lKXOK1Di0lM', label: 'SRW 30 — Knight’s & Magic: Hello! My World!!' },
    'Majestic Prince (Red Five)': { ytId: 'O2RfaeHfO0g', label: 'SRW 30 — Majestic Prince: Watashi wa Souzousuru' },
    'Imperfect (Dynazenon)': { ytId: 'zQb1OCvUn20', label: 'SRW Y — SSSS.DYNAZENON: Imperfect' },
    'Valzacard (SRW W)': { ytId: 'ZfUmY75c9qs', label: 'SRW W — Valzacard / Valstork Family Theme' },
    'Gunleon (SRW Z)': { ytId: 'bBYqjzymo1I', label: 'SRW Z — Land Crasher (Gunleon)' },
    'Brasta (SRW Z2)': { ytId: 'DQzaLOZwnMI', label: 'SRW Z2 — Brasta (Crowe Broust)' },
    'Huckebein 30 (SRW 30)': { ytId: 'fIpHg-oCBEs', label: 'SRW 30 — Huckebein 30 Theme' }
  };

  function resolveEntityBgm(entityId, entityName) {
    var low = String(entityId + ' ' + (entityName || '')).toLowerCase();
    var direct = BGM_QUOTES[entityId];
    // 1. Originales SRW / OG exactos (siempre prioritarios)
    if (low.indexOf('cybuster') !== -1 || low.indexOf('masaki') !== -1 || low.indexOf('granveil') !== -1 || low.indexOf('gaddes') !== -1 || low.indexOf('zamzeed') !== -1) {
      return { bgm: 'Neppu! Shippu! Cybuster', quote: (direct && direct.quote) || '¡Viento de La Gias, barre el campo de batalla! ¡Cyflash!' };
    }
    if (low.indexOf('dygenguar') !== -1 || low.indexOf('sanger') !== -1 || low.indexOf('grungust-type0') !== -1 || low.indexOf('grungust-type3') !== -1 || low.indexOf('thrud') !== -1 || low.indexOf('wodan') !== -1) {
      return { bgm: 'The Sword That Cleaves Evil', quote: (direct && direct.quote) || '¡Soy Sanger Zonvolt, la Espada que Corta el Mal! ¡Zankantou!' };
    }
    if (low.indexOf('aussenseiter') !== -1 || low.indexOf('trombe') !== -1 || low.indexOf('elzam') !== -1 || low.indexOf('ratsel') !== -1) {
      return { bgm: 'Trombe!', quote: (direct && direct.quote) || '¡Mi música y mi velocidad jamás ceden el paso a nadie!' };
    }
    if (low.indexOf('alteisen') !== -1 || low.indexOf('kyosuke') !== -1) {
      return { bgm: 'Steel Beowulf', quote: (direct && direct.quote) || 'Si el blindaje enemigo es demasiado grueso, solo hay que perforarlo de frente.' };
    }
    if (low.indexOf('weissritter') !== -1 || low.indexOf('excellen') !== -1 || low.indexOf('valsione') !== -1 || low.indexOf('lune') !== -1) {
      return { bgm: 'Flapper Girl', quote: (direct && direct.quote) || '¡Apunta, dispara y sonríe! ¡Nadie detiene este ritmo!' };
    }
    if (low.indexOf('srx') !== -1 || low.indexOf('ryusei') !== -1 || low.indexOf('r-1') !== -1) {
      return { bgm: 'Variable Formation', quote: (direct && direct.quote) || '¡VARIABLE FORMATION! ¡El arma definitiva de la humanidad ha despertado!' };
    }
    if (low.indexOf('ryukooh') !== -1 || low.indexOf('koryuoh') !== -1 || low.indexOf('kusuha') !== -1) {
      return { bgm: 'Ware ni Teki Nashi', quote: (direct && direct.quote) || '¡Dragón y Tigre unidos en un solo espíritu! ¡Ryuo Haouken!' };
    }
    if (low.indexOf('granzon') !== -1 || low.indexOf('shu') !== -1) {
      return { bgm: 'Dark Prison', quote: (direct && direct.quote) || 'La gravedad y el vacío deciden quién merece sobrevivir. ¡Black Hole Cluster!' };
    }
    if (low.indexOf('astranagant') !== -1 || low.indexOf('cobray') !== -1 || low.indexOf('ingram') !== -1 || low.indexOf('r-gun-rivale') !== -1) {
      return { bgm: 'Time Diver', quote: (direct && direct.quote) || 'El tiempo y el vacío convergen en un solo punto. ¡Infinity Cylinder!' };
    }
    if (low.indexOf('valzacard') !== -1 || low.indexOf('kazuma') !== -1) {
      return { bgm: 'Valzacard (SRW W)', quote: '¡La familia Ardygun unida en seis corazones! ¡Exa Nova Shoot!' };
    }
    if (low.indexOf('gunleon') !== -1 || low.indexOf('rand') !== -1 || low.indexOf('balgora') !== -1 || low.indexOf('setsuko') !== -1) {
      return { bgm: 'Gunleon (SRW Z)', quote: '¡Magna Mode activado! ¡No hay herida ni esfera que doblegue a ZEUTH!' };
    }
    if (low.indexOf('brasta') !== -1 || low.indexOf('crowe') !== -1) {
      return { bgm: 'Brasta (SRW Z2)', quote: '¡Por mi deuda y por ZEXIS! ¡Clutch Sniper a máxima potencia!' };
    }
    if (low.indexOf('huckebein-30') !== -1 || low.indexOf('dreistrager') !== -1 || low.indexOf('edge-30') !== -1 || low.indexOf('mitsuba') !== -1) {
      return { bgm: 'Huckebein 30 (SRW 30)', quote: '¡Treinta años de legado en un solo disparo! ¡Black Hole Cannon!' };
    }
    if (low.indexOf('lunedrache') !== -1 || low.indexOf('aadvent') !== -1 || low.indexOf('cross-y') !== -1 || low.indexOf('echika') !== -1) {
      return { bgm: 'Huckebein 30 (SRW 30)', quote: '¡A.Advent y Lunedrache en formación! ¡La nueva generación avanza!' };
    }
    // 2. Franquicias Anime Canónicas (100% precisas por serie)
    if (low.indexOf('aerial') !== -1 || low.indexOf('suletta') !== -1) {
      return { bgm: 'Shukufuku (G-Witch)', quote: 'Si huyes, ganas uno; si avanzas, ganas dos. ¡GUND-BITs desplegados!' };
    }
    if (low.indexOf('dynazenon') !== -1 || low.indexOf('yomogi') !== -1) {
      return { bgm: 'Imperfect (Dynazenon)', quote: '¡Combinación de batalla, DYNAZENON! ¡Rex Roar!' };
    }
    if (low.indexOf('gridman') !== -1 || low.indexOf('yuta') !== -1) {
      return { bgm: 'UNION (Gridman)', quote: '¡ACCESS FLASH! ¡Full Powered Gridman ilumina la batalla!' };
    }
    if (low.indexOf('ikaruga') !== -1 || low.indexOf('ernesti') !== -1) {
      return { bgm: 'Ikaruga (Knights & Magic)', quote: '¡Mi obra maestra Ikaruga desplegada! ¡La pasión por los robots no tiene límites!' };
    }
    if (low.indexOf('red-five') !== -1 || low.indexOf('izuru') !== -1) {
      return { bgm: 'Majestic Prince (Red Five)', quote: '¡Modo Full Burst activado! ¡El Equipo Rabbits no retrocederá!' };
    }
    if (low.indexOf('getter-arc') !== -1 || low.indexOf('takuma') !== -1) {
      return { bgm: 'Bloodlines (Getter Arc)', quote: '¡La sangre de los Rayos Getter arde en una nueva era! ¡Thunder Bomber!' };
    }
    if (low.indexOf('shin-getter') !== -1 || low.indexOf('black-getter') !== -1) {
      return { bgm: 'Heats (Shin Getter)', quote: (direct && direct.quote) || '¡Abre los cielos, Shin Getter! ¡STONER SUNSHINE!' };
    }
    if (low.indexOf('getter') !== -1 || low.indexOf('ryoma') !== -1 || low.indexOf('texas') !== -1) {
      return { bgm: 'Getter Robo!', quote: (direct && direct.quote) || '¡Change Getter-1! ¡Getter Beam a máxima potencia!' };
    }
    if (low.indexOf('mazinkaiser') !== -1 || low.indexOf('mazinger-zero') !== -1 || low.indexOf('emperor-g') !== -1 || low.indexOf('mazinger-inf') !== -1) {
      return { bgm: 'Mazinkaiser', quote: (direct && direct.quote) || '¡Con este poder puedes ser un dios o un demonio! ¡Fire Blaster!' };
    }
    if (low.indexOf('great-mazinger') !== -1 || low.indexOf('tetsuya') !== -1) {
      return { bgm: 'Ore wa Great Mazinger', quote: (direct && direct.quote) || '¡Soy Great Mazinger, el héroe de la batalla! ¡Thunder Break!' };
    }
    if (low.indexOf('mazinger') !== -1 || low.indexOf('koji') !== -1 || low.indexOf('aphrodite') !== -1 || low.indexOf('minerva') !== -1 || low.indexOf('boss') !== -1) {
      return { bgm: 'Mazinger Z', quote: (direct && direct.quote) || '¡Pilder On! ¡Rocket Punch y Breast Fire a máxima potencia!' };
    }
    if (low.indexOf('grendizer') !== -1 || low.indexOf('duke') !== -1) {
      return { bgm: 'Tobe! Grendizer', quote: (direct && direct.quote) || '¡Space Thunder! ¡El Príncipe de Fleed protege la Tierra!' };
    }
    if (low.indexOf('god-gundam') !== -1 || low.indexOf('master-gundam') !== -1 || low.indexOf('domon') !== -1 || low.indexOf('master-asia') !== -1) {
      return { bgm: 'Flying in the Sky', quote: (direct && direct.quote) || '¡Esta mano mía arde con un rojo incandescente! ¡Bakunetsu God Finger!' };
    }
    if (low.indexOf('wing-zero-ew') !== -1) {
      return { bgm: 'White Reflection', quote: (direct && direct.quote) || 'El Sistema ZERO apunta hacia la paz. ¡Twin Buster Rifle, disparo!' };
    }
    if (low.indexOf('wing-zero') !== -1 || low.indexOf('deathscythe') !== -1 || low.indexOf('heero') !== -1 || low.indexOf('duo') !== -1) {
      return { bgm: 'Rhythm Emotion', quote: (direct && direct.quote) || 'Misión aceptada. Objetivo fijado por el Sistema ZERO.' };
    }
    if (low.indexOf('gundam-dx') !== -1 || low.indexOf('garrod') !== -1) {
      return { bgm: 'Dreams (Gundam X)', quote: (direct && direct.quote) || '¿La Luna está afuera? ¡TWIN SATELLITE CANNON, FUEGO!' };
    }
    if (low.indexOf('turn-a') !== -1 || low.indexOf('turn-x') !== -1 || low.indexOf('loran') !== -1 || low.indexOf('gym') !== -1) {
      return { bgm: 'Turn A Turn', quote: (direct && direct.quote) || '¡El Muñeco Blanco protegerá la paz de este mundo! ¡Moonlight Butterfly!' };
    }
    if (low.indexOf('freedom') !== -1 || low.indexOf('justice') !== -1 || low.indexOf('destiny') !== -1 || low.indexOf('astray') !== -1 || low.indexOf('kira') !== -1 || low.indexOf('athrun') !== -1 || low.indexOf('shinn') !== -1 || low.indexOf('lowe') !== -1) {
      return { bgm: 'Invoke / Meteor (SEED)', quote: (direct && direct.quote) || '¡Modo SEED activo! ¡HiMAT Full Burst fijando todos los objetivos!' };
    }
    if (low.indexOf('oo-raiser') !== -1 || low.indexOf('oo-qant') !== -1 || low.indexOf('setsuna') !== -1) {
      return { bgm: 'Trans-Am Raiser (Gundam 00)', quote: '¡Trans-Am Raiser! ¡Abriendo camino hacia el diálogo del mañana!' };
    }
    if (low.indexOf('unicorn') !== -1 || low.indexOf('banagher') !== -1 || low.indexOf('narrative') !== -1 || low.indexOf('jona') !== -1) {
      return { bgm: 'Unicorn Gundam', quote: '¡Modo NT-D activado! ¡La luz de la posibilidad brilla en el Psycoframe!' };
    }
    if (low.indexOf('crossbone') !== -1 || low.indexOf('kincade') !== -1) {
      return { bgm: 'Crossbone Gundam', quote: '¡Crossbone Vanguard al abordaje! ¡Peacock Smasher listo!' };
    }
    if (low.indexOf('v2-') !== -1 || low.indexOf('uso') !== -1) {
      return { bgm: 'Stand Up to the Victory', quote: (direct && direct.quote) || '¡Alas de Luz desplegadas! ¡V2 Assault Buster rompe el asedio!' };
    }
    if (low.indexOf('zeta') !== -1 || low.indexOf('kamille') !== -1 || low.indexOf('hyaku') !== -1 || low.indexOf('quattro') !== -1 || low.indexOf('four') !== -1) {
      return { bgm: 'Z Toki wo Koete', quote: (direct && direct.quote) || '¡Zeta Gundam atravesando las estrellas con el Waverider Crash!' };
    }
    if (low.indexOf('zz') !== -1 || low.indexOf('judau') !== -1) {
      return { bgm: 'Anime ja Nai', quote: (direct && direct.quote) || '¡Esto no es un anime! ¡High Mega Cannon a potencia total!' };
    }
    if (low.indexOf('nu-') !== -1 || low.indexOf('hi-nu') !== -1 || low.indexOf('sazabi') !== -1 || low.indexOf('amuro') !== -1) {
      return { bgm: 'Beyond the Time', quote: (direct && direct.quote) || '¡El Nu Gundam no es solo para exhibición! ¡Fin Funnels desplegados!' };
    }
    if (low.indexOf('gundam') !== -1 || low.indexOf('gp03') !== -1 || low.indexOf('f91') !== -1 || low.indexOf('zeong') !== -1 || low.indexOf('white-base') !== -1 || low.indexOf('kou') !== -1 || low.indexOf('seabook') !== -1 || low.indexOf('bright') !== -1) {
      return { bgm: 'Tobe! Gundam', quote: (direct && direct.quote) || '¡Despegue autorizado! ¡La leyenda Universal Century entra en combate!' };
    }
    if (low.indexOf('gaogaigar') !== -1 || low.indexOf('guy') !== -1 || low.indexOf('j-decker') !== -1 || low.indexOf('deckerd') !== -1 || low.indexOf('might-gaine') !== -1 || low.indexOf('maito') !== -1) {
      return { bgm: 'Yuusha-Oh Tanjou!', quote: '¡FINAL FUSION APROBADA! ¡Que el coraje ilumine la victoria! ¡Goldion Hammer!' };
    }
    if (low.indexOf('eva-') !== -1 || low.indexOf('shinji') !== -1 || low.indexOf('asuka') !== -1 || low.indexOf('rei') !== -1) {
      return { bgm: 'Cruel Angel Thesis', quote: (direct && direct.quote) || '¡Sincronización al máximo! ¡A-T Field desplegado!' };
    }
    if (low.indexOf('gunbuster') !== -1 || low.indexOf('noriko') !== -1) {
      return { bgm: 'Top wo Nerae! (Gunbuster)', quote: (direct && direct.quote) || '¡Con esfuerzo y coraje lo lograremos! ¡SUPER INAZUMA KICK!' };
    }
    if (low.indexOf('vf31') !== -1 || low.indexOf('hayate') !== -1) {
      return { bgm: 'Ikenai Borderline', quote: '¡Walküre en el aire! ¡VF-31J Siegfried danzando entre el fuego!' };
    }
    if (low.indexOf('vf25') !== -1 || low.indexOf('alto') !== -1) {
      return { bgm: 'Lion (Macross F)', quote: '¡VF-25F Super Messiah en formación! ¡Escuchen la canción de Frontier!' };
    }
    if (low.indexOf('fire-valkyrie') !== -1 || low.indexOf('basara') !== -1) {
      return { bgm: 'Totsugeki Love Heart', quote: (direct && direct.quote) || '¡DEJEN DE PELEAR Y ESCUCHEN MI CANCIÓN! ¡Totsugeki Love Heart!' };
    }
    if (low.indexOf('vf1') !== -1 || low.indexOf('vf19') !== -1 || low.indexOf('hikaru') !== -1 || low.indexOf('isamu') !== -1) {
      return { bgm: 'Ai Oboete Imasu ka', quote: (direct && direct.quote) || '¡Escuadrón Skull despegando! ¡El cielo pertenece a los Valkyries!' };
    }
    if (low.indexOf('gurren') !== -1 || low.indexOf('simon') !== -1) {
      return { bgm: 'Sorairo Days', quote: '¡Mi taladro es el taladro que perforará los cielos! ¡Giga Drill Break!' };
    }
    if (low.indexOf('shinkiro') !== -1 || low.indexOf('lancelot') !== -1 || low.indexOf('guren') !== -1 || low.indexOf('lelouch') !== -1 || low.indexOf('kallen') !== -1 || low.indexOf('suzaku') !== -1) {
      return { bgm: 'Colors (Code Geass)', quote: '¡Orden Táctica de Zero activada! ¡Jaque mate al enemigo!' };
    }
    if (low.indexOf('yamato') !== -1 || low.indexOf('okita') !== -1) {
      return { bgm: 'Uchuu Senkan Yamato', quote: '¡Toda la tripulación en puestos de combate! ¡Wave Motion Gun, FUEGO!' };
    }
    if (low.indexOf('villkiss') !== -1 || low.indexOf('ange') !== -1) {
      return { bgm: 'Kindan no Resistance (Cross Ange)', quote: '¡No voy a morir ni a rendirme! ¡Villkiss, Dischord Phaser!' };
    }
    if (low.indexOf('ryujinmaru') !== -1 || low.indexOf('wataru') !== -1) {
      return { bgm: 'Mashin Hero Wataru', quote: '¡Hissatsu Touryuuken! ¡Wataru y Ryujinmaru salvan Al-Warth!' };
    }
    if (low.indexOf('swordfish') !== -1 || low.indexOf('spike') !== -1) {
      return { bgm: 'Tank! (Cowboy Bebop)', quote: '3, 2, 1… Let’s jam. Un cazarrecompensas nunca falla su tiro.' };
    }
    if (low.indexOf('rayearth') !== -1 || low.indexOf('hikaru-t') !== -1) {
      return { bgm: 'Yuzurenai Negai', quote: '¡Por un deseo al que jamás renunciaremos! ¡Rayearth, Espada de Fuego!' };
    }
    if (low.indexOf('mark-sein') !== -1 || low.indexOf('kazuki-ux') !== -1) {
      return { bgm: 'Shangri-La (Fafner)', quote: '¿Estás ahí? ¡Mark Sein neutraliza la asimilación Festum!' };
    }
    if (low.indexOf('aquarion') !== -1 || low.indexOf('apollo') !== -1) {
      return { bgm: 'Sousei no Aquarion', quote: '¡Desde hace doce mil años! ¡MUGEN PUNCH!' };
    }
    if (low.indexOf('nirvash') !== -1 || low.indexOf('renton') !== -1) {
      return { bgm: 'Days (Eureka Seven)', quote: '¡Surfeando las ondas Trapar junto a Eureka! ¡Seven Swell!' };
    }
    if (low.indexOf('arbalest') !== -1 || low.indexOf('laevatein') !== -1 || low.indexOf('sousuke') !== -1) {
      return { bgm: 'Tomorrow (FMP!)', quote: (direct && direct.quote) || '¡Lambda Driver activado! ¡Sargento Sousuke Sagara en posición!' };
    }
    if (low.indexOf('tekkaman') !== -1 || low.indexOf('dboy') !== -1) {
      return { bgm: 'Reason (Tekkaman Blade)', quote: (direct && direct.quote) || '¡TEK SETTER! ¡VOLTEKKA A MÁXIMA POTENCIA!' };
    }
    if (low.indexOf('zeorymer') !== -1 || low.indexOf('masato') !== -1) {
      return { bgm: 'Kakusei Zeorymer', quote: (direct && direct.quote) || '¡Contemplen el poder absoluto del Rey de los Cielos! ¡MEIOU ATTACK!' };
    }
    if (low.indexOf('big-o') !== -1 || low.indexOf('roger') !== -1) {
      return { bgm: 'The Big O!', quote: (direct && direct.quote) || 'Cast in the name of God, ye not guilty… ¡BIG O, SHOWTIME!' };
    }
    if (low.indexOf('dunbine') !== -1 || low.indexOf('billbine') !== -1 || low.indexOf('shou') !== -1) {
      return { bgm: 'Dunbine Tobu', quote: (direct && direct.quote) || '¡El poder del Aura arde en la espada de Byston Well! ¡Hyper Aura Slash!' };
    }
    if (low.indexOf('dancouga') !== -1 || low.indexOf('shinobu') !== -1) {
      return { bgm: 'Ai yo Faraway (Dancouga)', quote: (direct && direct.quote) || '¡Yatte yaruze! ¡Dankuuken parte al enemigo en dos!' };
    }
    if (low.indexOf('daimos') !== -1 || low.indexOf('kazuya') !== -1) {
      return { bgm: 'Tate! Toushou Daimos', quote: (direct && direct.quote) || '¡Hissatsu Reppuu Seikenzuki! ¡Por la paz entre la Tierra y Baam!' };
    }
    if (low.indexOf('voltes') !== -1) {
      return { bgm: 'Voltes V no Uta', quote: (direct && direct.quote) || '¡Let’s Volt In! ¡Tenkuuken V-no-Ji Giri!' };
    }
    if (low.indexOf('combattler') !== -1 || low.indexOf('hyouma') !== -1) {
      return { bgm: 'Combattler V', quote: (direct && direct.quote) || '¡Let’s Combine! ¡Choudenji Spin!' };
    }
    if (low.indexOf('reideen') !== -1 || low.indexOf('akira-srw3') !== -1) {
      return { bgm: 'Reideen', quote: '¡Fade In! ¡God Bird a máxima velocidad!' };
    }
    if (low.indexOf('zambot') !== -1 || low.indexOf('kappei') !== -1) {
      return { bgm: 'Zambot 3', quote: (direct && direct.quote) || '¡Moon Attack cargado! ¡La familia Jin no retrocederá jamás!' };
    }
    if (low.indexOf('lgaim') !== -1 || low.indexOf('daba') !== -1) {
      return { bgm: 'L-Gaim (Time for L-Gaim)', quote: (direct && direct.quote) || '¡Buster Launcher a potencia total! ¡La rebelión de Pentagona avanza!' };
    }
    if (low.indexOf('daitarn') !== -1 || low.indexOf('banjo') !== -1) {
      return { bgm: 'Come Here! Daitarn 3', quote: (direct && direct.quote) || '¡Si no temen a la luz del sol, vengan por Daitarn 3! ¡Sun Attack!' };
    }
    if (direct) return direct;
    return { bgm: 'Ace Attacker', quote: 'Tema táctico de combate — Archivo Musical Super Robot Wars.' };
  }

  function playBgmTrack(trackName, entityLabel) {
    var meta = BGM_YOUTUBE_MAP[trackName] || BGM_YOUTUBE_MAP['Ace Attacker'];
    state.bgmLocalUrl = null;
    state.bgmCurrent = {
      trackName: trackName,
      entityLabel: entityLabel || 'SRW Sound Test',
      ytId: meta.ytId,
      label: meta.label
    };
    renderBgmDock();
    render();
    showToast('♪ Reproduciendo: ' + trackName);
  }

  function stopBgmPlayer() {
    state.bgmCurrent = null;
    if (state.bgmLocalUrl) {
      try { URL.revokeObjectURL(state.bgmLocalUrl); } catch (e) {}
      state.bgmLocalUrl = null;
    }
    renderBgmDock();
    render();
  }

  function toggleBgmDockExpand() {
    state.bgmExpanded = !state.bgmExpanded;
    renderBgmDock();
  }

  function handleLocalBgmUpload(input) {
    var file = input && input.files && input.files[0];
    if (!file) return;
    if (state.bgmLocalUrl) {
      try { URL.revokeObjectURL(state.bgmLocalUrl); } catch (e) {}
    }
    state.bgmLocalUrl = URL.createObjectURL(file);
    state.bgmCurrent = {
      trackName: file.name.replace(/\.[^.]+$/, ''),
      entityLabel: 'Archivo Local MP3/OGG',
      ytId: null,
      label: file.name
    };
    renderBgmDock();
    showToast('♪ Audio local cargado: ' + file.name);
  }

  function renderBgmDock() {
    var dock = document.getElementById('bgm-player-dock');
    if (!dock) return;
    if (!state.bgmCurrent) {
      dock.classList.add('hidden');
      dock.innerHTML = '';
      return;
    }
    var cur = state.bgmCurrent;
    dock.classList.remove('hidden');
    var ytWatchUrl = cur.ytId ? ('https://www.youtube.com/watch?v=' + cur.ytId) : '';
    var playerBody = '';
    if (state.bgmLocalUrl) {
      playerBody =
        '<div class="p-3 bg-[#070a12]">' +
          '<audio controls autoplay loop src="' + escAttr(state.bgmLocalUrl) + '" class="w-full h-9"></audio>' +
        '</div>';
    } else if (cur.ytId) {
      var frameH = state.bgmExpanded ? 'h-44' : 'h-16';
      playerBody =
        '<div class="bg-black border-t border-hangar-border overflow-hidden transition-all">' +
          '<iframe id="bgm-yt-iframe" class="w-full ' + frameH + '" src="https://www.youtube.com/embed/' + escAttr(cur.ytId) + '?autoplay=1&rel=0" title="' + escAttr(cur.label) + '" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>' +
        '</div>';
    }
    dock.innerHTML =
      '<div class="bg-[#0b101d]/95 backdrop-blur-md border-2 border-[#d4b46a]/80 shadow-2xl overflow-hidden">' +
        '<div class="px-3 py-2 flex items-center justify-between gap-2 bg-gradient-to-r from-[#d4b46a]/25 via-[#131a2c] to-[#0b101d]">' +
          '<div class="flex items-center gap-2.5 min-w-0">' +
            '<div class="flex items-end gap-0.5 h-3.5 shrink-0">' +
              '<span class="bgm-eq-bar bg-[#d4b46a]" style="animation-delay:0s"></span>' +
              '<span class="bgm-eq-bar bg-sky-400" style="animation-delay:0.2s"></span>' +
              '<span class="bgm-eq-bar bg-[#d4b46a]" style="animation-delay:0.4s"></span>' +
            '</div>' +
            '<div class="min-w-0">' +
              '<div class="font-mono text-[11px] font-bold text-[#d4b46a] truncate">♪ ' + escHtml(cur.trackName) + '</div>' +
              '<div class="font-mono text-[9px] text-slate-400 truncate">' + escHtml(cur.entityLabel) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-1 shrink-0 font-mono text-[10px]">' +
            (cur.ytId ? '<button onclick="toggleBgmDockExpand()" title="Minimizar / Expandir reproductor" class="px-1.5 py-1 bg-[#161f33] hover:bg-sky-400 text-slate-300 hover:text-[#05121f] border border-hangar-border transition">' + (state.bgmExpanded ? '—' : '▲') + '</button>' : '') +
            '<button onclick="stopBgmPlayer()" title="Detener música" class="px-2 py-1 bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006] font-bold transition">■</button>' +
          '</div>' +
        '</div>' +
        playerBody +
        '<div class="px-3 py-1.5 bg-[#070a12] border-t border-hangar-border/70 flex items-center justify-between gap-2 font-mono text-[10px]">' +
          '<label class="text-slate-400 hover:text-sky-300 cursor-pointer transition"><span>+ MP3 LOCAL</span><input type="file" accept="audio/*" onchange="handleLocalBgmUpload(this)" class="hidden"/></label>' +
          (ytWatchUrl ? '<a href="' + escAttr(ytWatchUrl) + '" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-white transition">ABRIR EN YOUTUBE ↗</a>' : '<span class="text-emerald-400">AUDIO LOCAL ACTIVO</span>') +
        '</div>' +
      '</div>';
  }

  function findMuseumGameForDebut(debut) {
    if (!debut) return null;
    var d = debut.toLowerCase();
    if (d.indexOf('(gb, 1991)') !== -1) return 'srw-1-gb';
    if (d.indexOf('compact 2') !== -1) return 'srw-compact2-ws';
    if (d.indexOf('impact') !== -1) return 'srw-impact-ps2';
    if (d.indexOf('alpha 2') !== -1) return 'srw-alpha2-ps2';
    if (d.indexOf('alpha gaiden') !== -1) return 'srw-alpha-gaiden';
    if (d.indexOf('alpha') !== -1) return 'srw-alpha-ps1';
    if (d.indexOf('advance') !== -1 || d.indexOf('srw a') !== -1) return 'srw-a-gba';
    if (d.indexOf('srw r') !== -1 || d.indexOf('wars r') !== -1 || d.indexOf('reversal') !== -1) return 'srw-r-gba';
    if (d.indexOf('srw d') !== -1 || d.indexOf('wars d') !== -1 || d.indexOf('destiny') !== -1) return 'srw-d-gba';
    if (d.indexOf('srw j') !== -1 || d.indexOf('wars j') !== -1 || d.indexOf('judgement') !== -1 || d.indexOf('judgment') !== -1) return 'srw-j-gba';
    if (d.indexOf('og2') !== -1) return 'srw-og2-gba';
    if (d.indexOf('og1') !== -1) return 'srw-og1-gba';
    if (d.indexOf('wars 4') !== -1 || d.indexOf('srw 4') !== -1 || d.indexOf('4th') !== -1) return 'srw-4-snes';
    if (d.indexOf('masou kishin') !== -1) return 'srw-mk1-snes';
    if (d.indexOf('wars 3') !== -1 || d.indexOf('srw 3') !== -1 || d.indexOf('3rd') !== -1) return 'srw-3-snes';
    if (d.indexOf('wars 2') !== -1 || d.indexOf('srw 2') !== -1 || d.indexOf('2nd') !== -1) return 'srw-2-nes';
    if (d.indexOf('f final') !== -1) return 'srw-ffinal-saturn';
    if (d.indexOf('srw f') !== -1 || d.indexOf('wars f') !== -1) return 'srw-f-saturn';
    return null;
  }

  function renderDebutBadge(debut) {
    if (!debut) return '';
    var museumId = findMuseumGameForDebut(debut);
    if (museumId) {
      return '<button onclick="navigate(\'collection-detail\', \'' + museumId + '\')" title="Ver este juego en el Museo de Coleccionismo" class="font-mono text-[11px] px-2.5 py-1 rounded bg-violet-500/15 hover:bg-violet-500/30 border border-violet-400/50 text-violet-200 transition">DEBUT SAGA: ' + escHtml(debut) + ' →</button>';
    }
    return '<span class="font-mono text-[11px] px-2.5 py-1 rounded bg-violet-500/15 border border-violet-400/40 text-violet-200">DEBUT SAGA: ' + escHtml(debut) + '</span>';
  }

  function renderBgmBox(entityId, entityName) {
    var info = resolveEntityBgm(entityId, entityName);
    if (!info) return '';
    var isPlayingThis = !!(state.bgmCurrent && state.bgmCurrent.trackName === info.bgm);
    var safeTrack = escAttr(info.bgm).replace(/'/g, "\\'");
    var safeLabel = escAttr(entityName || entityId).replace(/'/g, "\\'");
    return (
      '<div class="bg-[#090d14] border ' + (isPlayingThis ? 'border-[#d4b46a] shadow-lg shadow-rose-600/15' : 'border-violet-500/35') + ' rounded-lg px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">' +
        '<div class="flex flex-wrap items-center gap-2.5 min-w-0">' +
          '<button onclick="' + (isPlayingThis ? 'stopBgmPlayer()' : ('playBgmTrack(\'' + safeTrack + '\', \'' + safeLabel + '\')')) + '" class="px-3 py-1 rounded font-mono text-[11px] font-bold tracking-wider transition shrink-0 ' + (isPlayingThis ? 'bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006]' : 'bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006]') + '">' + (isPlayingThis ? '■ DETENER BGM' : '▶ ESCUCHAR BGM') + '</button>' +
          '<div class="flex items-center gap-1.5 font-mono text-xs text-violet-200 shrink-0"><span class="text-amber-300">♪</span><strong>' + escHtml(info.bgm) + '</strong></div>' +
        '</div>' +
        '<div class="text-xs italic text-slate-300 font-body">“' + escHtml(info.quote) + '”</div>' +
      '</div>'
    );
  }

  function isOgAuditGame(gid) {
    var id = gid || state.activeGame;
    return id === 'og1' || id === 'og2';
  }

  function getVerificationBadgeHtml(status, forceShow) {
    if (!forceShow && !isOgAuditGame()) return '';
    var info = VERIFICATION_STATUS[status] || VERIFICATION_STATUS.Unverified;
    return '<span class="inline-flex items-center px-1.5 py-0.5 rounded font-mono text-[10px] border ' + info.cls + '" title="' + escAttr(info.desc) + '">' + escHtml(info.label) + '</span>';
  }

  function renderSourcesBox(sourceIds, auditNote) {
    if (!isOgAuditGame()) {
      if (!auditNote) return '';
      var gCur = getGame();
      return (
        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-4">' +
          '<div class="text-xs font-body bg-[#090d14] border-l-2 border-sky-400 pl-3 py-2 text-slate-200"><strong class="font-mono text-sky-400">NOTA TÁCTICA (' + escHtml(gCur.shortCode) + '):</strong> ' + escHtml(auditNote) + '</div>' +
        '</section>'
      );
    }
    var list = (sourceIds || []).map(function (sid) {
      var s = SOURCES_REGISTRY[sid];
      if (!s) return '';
      return '<li class="text-xs text-slate-300 font-body"><span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#090d14] border border-hangar-border text-sky-300 mr-1.5">' + escHtml(s.scope) + '</span>' + escHtml(s.name) + '</li>';
    }).filter(Boolean).join('');

    return (
      '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5">' +
        '<div class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">VERIFICACIÓN Y FUENTES DOCUMENTALES (AUDITORÍA GBA)</div>' +
        '<ul class="space-y-1.5">' + (list || '<li class="text-xs text-slate-500 font-mono">Sin fuente asignada</li>') + '</ul>' +
        (auditNote ? '<div class="text-xs font-body bg-[#090d14] border-l-2 border-amber-400 pl-3 py-2 text-amber-100/90"><strong class="font-mono text-amber-400">NOTA DE AUDITORÍA:</strong> ' + escHtml(auditNote) + '</div>' : '') +
      '</section>'
    );
  }

  // ---------------------------------------------------------------------------
  // 4. NAVEGACIÓN, SIDEBAR Y SELECTOR OG1 / OG2
  // ---------------------------------------------------------------------------
  var NAV_ITEMS = [
    { id: 'home', label: 'Inicio / Terminal', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'units', label: 'Unidades / Mechas', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
    { id: 'pilots', label: 'Pilotos', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { id: 'combat', label: 'Armas y Partes', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'scenarios', label: 'Escenarios y BM', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
    { id: 'secrets', label: 'Secretos y Checklist', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
    { id: 'lore', label: 'Historia y Lore', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'walkthrough', label: 'Guía Maestra', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
    { id: 'ngplus', label: 'Nuevo Juego +', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
    { id: 'platinum', label: 'Platino y RA', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
    { id: 'compare', label: 'Herramientas Tácticas', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'assets', label: 'Media DB Pro', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'audit', label: 'Auditoría y Backup', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' }
  ];

  function buildHistorySnapshot() {
    return {
      srwWodNav: true,
      activeGame: state.activeGame,
      view: state.view,
      selectedId: state.selectedId || null,
      loreTab: state.loreTab,
      guideTab: state.guideTab,
      combatTab: state.combatTab,
      collectionConsole: state.collectionConsole,
      homeMode: state.homeMode,
      homeSagaBranch: state.homeSagaBranch
    };
  }

  function buildHashFromSnapshot(snap) {
    if (snap.view === 'home' && snap.homeMode === 'gateway') return '#gateway';
    if (snap.view === 'collection') return '#collection';
    if (snap.view === 'collection-detail' && snap.selectedId) return '#collection-detail/' + encodeURIComponent(snap.selectedId);
    if (snap.view === 'modelkits') return '#modelkits';
    if (snap.view === 'modelkit-detail' && snap.selectedId) return '#modelkit-detail/' + encodeURIComponent(snap.selectedId);
    if (snap.view === 'og-anime') return '#og-anime';
    if (snap.view === 'series-matrix') return '#series-matrix';
    if (snap.view === 'figures') return '#figures';
    if (snap.view === 'sound-room') return '#sound-room';
    if (snap.view === 'media-vault') return '#media-vault';
    if (snap.view === 'lineage') return '#lineage';
    if (snap.view === 'translations') return '#translations';
    if (snap.view === 'ace-quiz') return '#ace-quiz';
    var base = '#' + encodeURIComponent(snap.activeGame) + '/' + encodeURIComponent(snap.view || 'home');
    if (snap.selectedId) base += '/' + encodeURIComponent(snap.selectedId);
    return base;
  }

  function pushAppHistory(replace) {
    try {
      if (!root.history || typeof root.history.pushState !== 'function') return;
      var snap = buildHistorySnapshot();
      var hash = buildHashFromSnapshot(snap);
      if (replace) {
        root.history.replaceState(snap, '', hash);
      } else if (root.location.hash !== hash) {
        root.history.pushState(snap, '', hash);
      }
    } catch (e) {
      // Ignorar en entornos sin soporte de History API
    }
  }

  function syncGameDerivedState(g) {
    state.scenarioArc = g.arcs[0].id;
    state.compareA = g.units[0].id;
    state.compareB = g.units[1] ? g.units[1].id : g.units[0].id;
    state.comparePilotA = g.pilots[0].id;
    state.comparePilotB = g.pilots[1] ? g.pilots[1].id : g.pilots[0].id;
    state.wGaugeUnitId = g.units[0].id;
    state.wGaugeSelectedIds = [];
    state.ppPilotId = g.pilots[0].id;
    var feat = getGameFeatures(g);
    if (!feat.wGauge && state.combatTab === 'weapons') state.combatTab = feat.parts ? 'parts' : 'spirits';
    if (!feat.parts && state.combatTab === 'parts') state.combatTab = 'spirits';
    if (!feat.pp && state.combatTab === 'skills') state.combatTab = 'spirits';
    if (!feat.combos && state.combatTab === 'combined') state.combatTab = 'spirits';
    if (!feat.wGauge && state.compareTab === 'wgauge') state.compareTab = 'units';
    if (!feat.pp && state.compareTab === 'pp') state.compareTab = 'units';
  }

  function applyHistorySnapshot(snap) {
    if (!snap) return;
    if (state.mediaModalKey) closeMediaModal();
    if (snap.activeGame && GAMES_DB[snap.activeGame] && snap.activeGame !== state.activeGame) {
      state.activeGame = snap.activeGame;
      safeStorageSet('srw_wod_active_game', snap.activeGame);
      syncGameDerivedState(getGame());
    }
    state.view = snap.view || 'home';
    state.selectedId = snap.selectedId || null;
    if (snap.homeMode) state.homeMode = snap.homeMode;
    if (snap.homeSagaBranch) state.homeSagaBranch = snap.homeSagaBranch;
    if (snap.loreTab) state.loreTab = snap.loreTab;
    if (snap.guideTab) state.guideTab = snap.guideTab;
    if (snap.combatTab) state.combatTab = snap.combatTab;
    if (snap.collectionConsole) state.collectionConsole = snap.collectionConsole;
    state.inspectOpen = false;
    toggleMobileSidebar(false);
    render();
    root.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function parseInitialHash() {
    var raw = String((root.location && root.location.hash) || '').replace(/^#\/?/, '').trim();
    if (!raw || raw === 'gateway') return { view: 'home', selectedId: null, homeMode: 'gateway', homeSagaBranch: 'all' };
    var parts = raw.split('/').map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    if (parts[0] === 'collection') return { view: 'collection', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'collection-detail' && parts[1]) return { view: 'collection-detail', selectedId: parts[1], homeMode: 'hub' };
    if (parts[0] === 'modelkits') return { view: 'modelkits', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'modelkit-detail' && parts[1]) return { view: 'modelkit-detail', selectedId: parts[1], homeMode: 'hub' };
    if (parts[0] === 'og-anime') return { view: 'og-anime', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'series-matrix') return { view: 'series-matrix', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'figures') return { view: 'figures', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'sound-room') return { view: 'sound-room', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'media-vault') return { view: 'media-vault', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'lineage') return { view: 'lineage', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'translations') return { view: 'translations', selectedId: null, homeMode: 'hub' };
    if (parts[0] === 'ace-quiz') return { view: 'ace-quiz', selectedId: null, homeMode: 'hub' };
    if (GAMES_DB[parts[0]]) {
      var br = isOgGame(parts[0]) ? 'og' : 'crossover';
      return { activeGame: parts[0], view: parts[1] || 'home', selectedId: parts[2] || null, homeMode: 'hub', homeSagaBranch: br };
    }
    return null;
  }

  function navigate(view, selectedId, opts) {
    state.view = view;
    state.selectedId = selectedId || null;
    if (view === 'unit-detail' && selectedId) {
      state.upgradeBars = { hp: 0, en: 0, armor: 0, mob: 0, weapon: 0 };
      state.inspectHotspotId = null;
    }
    if (view === 'pilot-detail') {
      state.pilotArtMode = 'portrait';
    }
    if (!opts || !opts.skipHistory) pushAppHistory(false);
    toggleMobileSidebar(false);
    render();
    root.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSagaGateway() {
    state.view = 'home';
    state.selectedId = null;
    state.homeMode = 'gateway';
    pushAppHistory(false);
    toggleMobileSidebar(false);
    render();
    root.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectSagaBranch(branch, enterHub) {
    if (branch !== 'all' && branch !== 'og' && branch !== 'crossover') branch = 'all';
    state.homeSagaBranch = branch;
    state.homeEraFilter = 'all';
    state.view = 'home';
    state.selectedId = null;
    if (enterHub !== false) state.homeMode = 'hub';
    if (branch === 'og' && !isOgGame(state.activeGame)) {
      state.activeGame = 'og1';
      safeStorageSet('srw_wod_active_game', 'og1');
      syncGameDerivedState(getGame());
    } else if (branch === 'crossover' && isOgGame(state.activeGame)) {
      state.activeGame = 'srw30';
      safeStorageSet('srw_wod_active_game', 'srw30');
      syncGameDerivedState(getGame());
    }
    pushAppHistory(false);
    render();
    root.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchGame(gameId, opts) {
    if (!GAMES_DB[gameId]) return;
    var wasSame = state.activeGame === gameId;
    state.activeGame = gameId;
    state.homeMode = 'hub';
    state.homeSagaBranch = isOgGame(gameId) ? 'og' : 'crossover';
    if (wasSame && state.view === 'home') { render(); return; }
    state.secretsRoute = 'all';
    state.pilotRoleFilter = 'all';
    safeStorageSet('srw_wod_active_game', gameId);
    var g = getGame();
    syncGameDerivedState(g);
    if (state.view === 'unit-detail' || state.view === 'pilot-detail') {
      state.view = 'home';
      state.selectedId = null;
    }
    if (!opts || !opts.skipHistory) pushAppHistory(false);
    showToast('Juego activo: ' + g.shortCode + ' (' + g.platform + ', ' + g.year + ')');
    render();
  }

  function toggleMobileSidebar(open) {
    if (root.innerWidth >= 1024) return;
    var sb = document.getElementById('sidebar');
    var ov = document.getElementById('mobile-overlay');
    if (!sb || !ov) return;
    if (open) {
      sb.classList.remove('-translate-x-full');
      ov.classList.remove('hidden');
    } else {
      sb.classList.add('-translate-x-full');
      ov.classList.add('hidden');
    }
  }

  function toggleDesktopCollapse() {
    state.desktopCollapsed = !state.desktopCollapsed;
    var sb = document.getElementById('sidebar');
    var icon = document.getElementById('collapse-icon');
    var labels = document.querySelectorAll('.sidebar-label');
    if (!sb) return;
    if (state.desktopCollapsed) {
      sb.classList.remove('w-64');
      sb.classList.add('w-16');
      if (icon) icon.classList.add('rotate-180');
      labels.forEach(function (el) { el.classList.add('hidden'); });
    } else {
      sb.classList.remove('w-16');
      sb.classList.add('w-64');
      if (icon) icon.classList.remove('rotate-180');
      labels.forEach(function (el) { el.classList.remove('hidden'); });
    }
  }

  function updateSidebarChrome() {
    var g = getGame();
    var feat = getGameFeatures(g);
    var acc = getGameAccent(g);
    var badge = document.getElementById('brand-badge');
    var switcher = document.getElementById('game-switcher');
    var platMeta = document.getElementById('game-platform-meta');

    var isGateway = (state.view === 'home' && state.homeMode === 'gateway');
    if (document.body) {
      if (isGateway) document.body.classList.add('gateway-fullbleed');
      else document.body.classList.remove('gateway-fullbleed');
    }

    if (badge) {
      badge.textContent = g.shortCode;
      badge.className = 'w-8 h-8 rounded border flex items-center justify-center font-mono font-bold text-[10px] shrink-0 ' + acc.badge;
    }
    if (switcher) {
      var ogIds = OG_GAME_IDS.filter(function (k) { return !!GAMES_DB[k]; });
      var cxIds = CX_GAME_IDS.filter(function (k) { return !!GAMES_DB[k]; });
      var mkOpt = function (gid) {
        var gm = GAMES_DB[gid];
        return '<option value="' + gid + '"' + (gid === g.id ? ' selected' : '') + '>' + escHtml(gm.shortCode + ' — ' + gm.platform + ' (' + gm.year + ')') + '</option>';
      };
      switcher.innerHTML =
        '<optgroup label="◆ SAGA ORIGINAL GENERATION &amp; MASOU KISHIN (' + ogIds.length + ')">' + ogIds.map(mkOpt).join('') + '</optgroup>' +
        '<optgroup label="◆ SAGA CROSSOVER &amp; LETRAS (' + cxIds.length + ')">' + cxIds.map(mkOpt).join('') + '</optgroup>';
    }
    if (platMeta) {
      platMeta.textContent = g.title;
    }

    // Navegador editorial de volumen en la barra superior (Official Perfect File)
    var topPills = document.getElementById('topbar-game-pills');
    if (topPills) {
      if (isGateway) {
        topPills.className = 'flex items-center gap-3';
        topPills.innerHTML =
          '<div class="flex items-center gap-2.5">' +
            '<span class="w-7 h-7 rounded-sm bg-[#d4b46a]/15 border border-[#d4b46a]/60 flex items-center justify-center font-editorial font-bold text-xs text-[#f3dfad]">SRW</span>' +
            '<div>' +
              '<div class="font-editorial text-sm font-bold tracking-[0.16em] text-slate-50 leading-none">SRW WoD <span class="text-[#d4b46a]">·</span> WORLD OF DATA</div>' +
              '<div class="font-mono text-[9px] text-[#d4b46a]/80 tracking-[0.18em] mt-0.5">OFFICIAL PERFECT FILE · DUAL-UNIVERSE ARCHIVE</div>' +
            '</div>' +
          '</div>' +
          '<button onclick="navigate(\'collection\')" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#d4b46a]/12 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">◆ MUSEO FÍSICO (' + COLLECTION_DB.games.length + ')</button>' +
          '<button onclick="navigate(\'modelkits\')" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-sky-500/12 hover:bg-sky-400 text-sky-200 hover:text-[#04111f] border border-sky-400/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">❖ ROBOTS ARMABLES (' + (MODEL_KITS_DB.kits || []).length + ')</button>' +
          '<button onclick="navigate(\'og-anime\')" class="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-rose-500/12 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-400/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">▶ ANIME OG (55)</button>';
      } else {
        var isOgNow = isOgGame(g.id);
        var pillOrder = isOgNow
          ? OG_GAME_IDS.filter(function (id) { return !!GAMES_DB[id]; })
          : CX_GAME_IDS.filter(function (id) { return !!GAMES_DB[id]; });
        var curIdx = pillOrder.indexOf(g.id);
        if (curIdx < 0) curIdx = 0;
        var prevId = pillOrder[(curIdx - 1 + pillOrder.length) % pillOrder.length];
        var nextId = pillOrder[(curIdx + 1) % pillOrder.length];
        var volStr = String(curIdx + 1).padStart(2, '0');
        topPills.className = 'hidden md:flex items-center gap-2';
        topPills.innerHTML =
          '<button onclick="openSagaGateway()" title="Volver a la Portada Dual (OG vs Crossover)" class="px-2.5 py-1 rounded-sm bg-[#101522] hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">❖ PORTAL DUAL</button>' +
          '<button onclick="switchGame(\'' + prevId + '\')" title="Volumen anterior" class="w-7 h-7 flex items-center justify-center rounded-sm bg-[#0e121b] border border-slate-700/80 hover:border-[#d4b46a] text-slate-300 hover:text-[#d4b46a] font-mono text-xs transition">‹</button>' +
          '<div class="flex items-center gap-2.5 px-3 py-1 rounded-sm bg-[#0e121b] border ' + (isOgNow ? 'border-[#d4b46a]/45' : 'border-sky-400/40') + '">' +
            '<span class="font-mono text-[10px] font-bold ' + (isOgNow ? 'text-[#d4b46a]' : 'text-sky-300') + ' tracking-[0.18em] tabular-nums">' + (isOgNow ? 'OG ' : 'CX ') + volStr + '/' + pillOrder.length + '</span>' +
            '<span class="text-slate-600">·</span>' +
            '<span class="font-editorial text-xs font-semibold text-slate-100 tracking-wide truncate max-w-[190px] lg:max-w-[260px]">' + escHtml(g.shortCode + ' — ' + g.platform + ' (' + g.year + ')') + '</span>' +
          '</div>' +
          '<button onclick="switchGame(\'' + nextId + '\')" title="Volumen siguiente" class="w-7 h-7 flex items-center justify-center rounded-sm bg-[#0e121b] border border-slate-700/80 hover:border-[#d4b46a] text-slate-300 hover:text-[#d4b46a] font-mono text-xs transition">›</button>';
      }
    }

    var globalColBtn = document.getElementById('nav-global-collection');
    if (globalColBtn) {
      var isColActive = state.view === 'collection' || state.view === 'collection-detail';
      globalColBtn.className = 'w-full flex items-center ' + (state.desktopCollapsed ? 'justify-center px-1.5' : 'gap-2.5 px-2.5') + ' py-2 rounded border text-left transition ' + (isColActive ? 'bg-amber-500/25 text-amber-200 border-amber-400/80 shadow-sm' : 'text-amber-300/85 border-amber-500/25 bg-amber-500/5 hover:bg-amber-500/15 hover:text-amber-200');
    }
    var globalPlamoBtn = document.getElementById('nav-global-modelkits');
    if (globalPlamoBtn) {
      var isPlamoActive = state.view === 'modelkits' || state.view === 'modelkit-detail';
      globalPlamoBtn.className = 'w-full flex items-center ' + (state.desktopCollapsed ? 'justify-center px-1.5' : 'gap-2.5 px-2.5') + ' py-2 rounded border text-left transition ' + (isPlamoActive ? 'bg-sky-500/25 text-sky-100 border-sky-400/80 shadow-sm' : 'text-sky-300/85 border-sky-500/25 bg-sky-500/5 hover:bg-sky-500/15 hover:text-sky-100');
    }
    var globalAnimeBtn = document.getElementById('nav-global-og-anime');
    if (globalAnimeBtn) {
      var isAnimeActive = state.view === 'og-anime';
      globalAnimeBtn.className = 'w-full flex items-center ' + (state.desktopCollapsed ? 'justify-center px-1.5' : 'gap-2.5 px-2.5') + ' py-2 rounded border text-left transition ' + (isAnimeActive ? 'bg-rose-500/25 text-rose-100 border-rose-400/80 shadow-sm' : 'text-rose-300/85 border-rose-500/25 bg-rose-500/5 hover:bg-rose-500/15 hover:text-rose-100');
    }
    var globalMatrixBtn = document.getElementById('nav-global-series-matrix');
    if (globalMatrixBtn) {
      globalMatrixBtn.className = 'px-2 py-1.5 rounded border text-left font-mono text-[10px] font-bold truncate transition ' + (state.view === 'series-matrix' ? 'bg-indigo-500 text-white border-indigo-300' : 'text-indigo-200 border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20');
    }
    var globalFigBtn = document.getElementById('nav-global-figures');
    if (globalFigBtn) {
      globalFigBtn.className = 'w-full flex items-center ' + (state.desktopCollapsed ? 'justify-center px-1.5' : 'gap-2.5 px-2.5') + ' py-2 rounded border text-left transition ' + (state.view === 'figures' ? 'bg-[#d4b46a]/25 text-[#f3dfad] border-[#d4b46a] shadow-sm' : 'text-amber-100/90 border-[#d4b46a]/35 bg-[#d4b46a]/10 hover:bg-[#d4b46a]/20');
    }
    [['nav-global-sound-room', 'sound-room', 'amber'], ['nav-global-media-vault', 'media-vault', 'violet'], ['nav-global-lineage', 'lineage', 'cyan'], ['nav-global-translations', 'translations', 'emerald'], ['nav-global-ace-quiz', 'ace-quiz', 'rose']].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      var act = state.view === pair[1];
      el.className = 'px-2 py-1.5 rounded border text-left font-mono text-[10px] font-bold truncate transition ' + (act ? ('bg-' + pair[2] + '-500 text-white border-' + pair[2] + '-300') : ('text-' + pair[2] + '-200 border-' + pair[2] + '-500/30 bg-' + pair[2] + '-500/10 hover:bg-' + pair[2] + '-500/20'));
    });

    var nav = document.getElementById('sidebar-nav');
    if (nav) {
      var dynamicLabels = {
        pilots: feat.humanPilots ? 'Pilotos' : 'Robots Conscientes',
        scenarios: feat.bm ? 'Escenarios y BM' : 'Escenarios (Mapas)',
        ngplus: isOgGame(g.id) ? 'Nuevo Juego +' : 'Rejugabilidad y Remakes',
        combat: feat.wGauge ? 'Enciclopedia Combate' : 'Sistemas y Spirits'
      };
      nav.innerHTML = NAV_ITEMS.map(function (item) {
        var label = dynamicLabels[item.id] || item.label;
        var active = state.view === item.id ||
          (item.id === 'units' && state.view === 'unit-detail') ||
          (item.id === 'pilots' && state.view === 'pilot-detail');
        var cls = active ? acc.nav : 'text-slate-400 border-transparent hover:text-slate-100 hover:bg-hangar-card';
        return (
          '<button onclick="navigate(\'' + item.id + '\')" title="' + escAttr(label) + '" class="w-full flex items-center ' + (state.desktopCollapsed ? 'justify-center px-1.5' : 'gap-2.5 px-2.5') + ' py-2 rounded border text-left transition ' + cls + '">' +
            '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="' + item.icon + '"/></svg>' +
            '<span class="sidebar-label text-xs font-mono font-semibold truncate ' + (state.desktopCollapsed ? 'hidden' : '') + '">' + escHtml(label) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    var totalSlots = g.units.length + g.pilots.length;
    var loadedSlots = 0;
    g.units.forEach(function (u) { if (getAssetRecord(g.id, 'unit', u.id)) loadedSlots++; });
    g.pilots.forEach(function (p) { if (getAssetRecord(g.id, 'pilot', p.id)) loadedSlots++; });

    var secretsList = SECRETS_DB[g.id] || [];
    var secretsDone = secretsList.filter(function (s) { return !!state.secretsChecked[g.id + ':' + s.id]; }).length;
    var achDone = g.achievements.filter(function (a) { return !!state.achChecked[g.id + ':' + a.id]; }).length;

    var artBtn = document.getElementById('art-mode-toggle');
    if (artBtn) {
      var hasAnyReal = Object.keys(STATIC_ASSETS).some(function (k) { return !!(STATIC_ASSETS[k] && STATIC_ASSETS[k].altRealUrl); });
      if (!hasAnyReal) {
        artBtn.className = 'hidden';
      } else {
        var isRealMode = state.artMode === 'real';
        artBtn.className = 'hidden sm:inline-flex items-center px-3 py-1.5 border rounded-sm font-mono text-[10px] font-semibold tracking-[0.14em] transition shrink-0 ' + (isRealMode ? 'bg-[#d4b46a]/15 text-[#e8ce8a] border-[#d4b46a]/70' : 'bg-[#0e121b] hover:border-[#d4b46a] text-slate-200 hover:text-[#d4b46a] border-slate-700/80');
        artBtn.innerHTML = '<span>' + (isRealMode ? 'ARTE: REAL-SCALE' : 'ARTE: OFICIAL') + '</span>';
      }
    }

    var elAsset = document.getElementById('sidebar-asset-count');
    var elSec = document.getElementById('sidebar-secret-count');
    var elPlat = document.getElementById('sidebar-plat-count');
    if (elAsset) elAsset.textContent = loadedSlots + '/' + totalSlots;
    if (elSec) elSec.textContent = secretsDone + '/' + secretsList.length;
    if (elPlat) elPlat.textContent = achDone + '/' + g.achievements.length;

    var bc = document.getElementById('breadcrumb');
    if (bc) {
      var featBc = getGameFeatures(g);
      var labels = {
        home: 'PORTADA', units: 'HANGAR', 'unit-detail': 'LAMINA_MECHA',
        pilots: featBc.humanPilots ? 'PILOTOS' : 'ROBOTS_CONSCIENTES', 'pilot-detail': featBc.humanPilots ? 'DOSSIER_PILOTO' : 'PERFIL_UNIDAD',
        combat: featBc.wGauge ? 'COMBATE_GBA' : 'SISTEMAS_COMBATE',
        scenarios: featBc.bm ? 'ESCENARIOS_BM' : 'ESCENARIOS', secrets: 'SECRETOS', lore: 'HISTORIA_LORE',
        walkthrough: 'GUIA_MAESTRA',
        ngplus: featBc.wGauge ? 'NG_PLUS' : 'REJUGABILIDAD', platinum: 'PLATINO_RA', compare: 'HERRAMIENTAS',
        collection: 'MUSEO_COLECCION', 'collection-detail': 'EDICION_COLECCIONISTA',
        assets: 'MEDIA_DB_PRO', audit: 'AUDITORIA_BACKUP'
      };
      if (state.view === 'collection' || state.view === 'collection-detail') {
        bc.innerHTML =
          '<button onclick="navigate(\'collection\')" class="text-amber-400 hover:underline transition">SRW_GLOBAL</button>' +
          '<span>/</span>' +
          '<span class="text-slate-200">' + (labels[state.view] || state.view.toUpperCase()) + '</span>';
      } else {
        bc.innerHTML =
          '<button onclick="navigate(\'home\')" class="hover:text-sky-400 transition">' + g.shortCode + '</button>' +
          '<span>/</span>' +
          '<span class="text-slate-200">' + (labels[state.view] || state.view.toUpperCase()) + '</span>';
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 5. BUSCADOR GLOBAL (NOMBRE, JP, ROMAJI, ALIAS, SECRETOS, LORE)
  // ---------------------------------------------------------------------------
  function setupGlobalSearch() {
    var input = document.getElementById('global-search');
    var resultsBox = document.getElementById('search-results');
    var clearBtn = document.getElementById('clear-search-btn');
    var kbd = document.getElementById('search-kbd');
    if (!input || !resultsBox) return;

    function runSearch() {
      var q = input.value.trim().toLowerCase();
      if (clearBtn) clearBtn.classList.toggle('hidden', !q);
      if (kbd) kbd.classList.toggle('hidden', !!q);
      if (!q) {
        resultsBox.classList.add('hidden');
        resultsBox.innerHTML = '';
        return;
      }

      var g = getGame();
      var hits = [];

      g.units.forEach(function (u) {
        var hay = (u.name + ' ' + u.code + ' ' + (u.jp || '') + ' ' + (u.romaji || '') + ' ' + (u.aliases || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ tag: 'MECHA', cls: 'text-sky-400', title: u.name, sub: u.code + ' · ' + (u.jp || ''), fn: function () { navigate('unit-detail', u.id); } });
        }
      });

      g.pilots.forEach(function (p) {
        var hay = (p.name + ' ' + (p.jp || '') + ' ' + (p.romaji || '') + ' ' + (p.aliases || []).join(' ') + ' ' + p.faction).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ tag: 'PILOTO', cls: 'text-emerald-400', title: p.name, sub: p.faction, fn: function () { navigate('pilot-detail', p.id); } });
        }
      });

      (SECRETS_DB[g.id] || []).forEach(function (s) {
        if ((s.name + ' ' + s.conditions + ' ' + s.route).toLowerCase().indexOf(q) !== -1) {
          hits.push({ tag: 'SECRETO', cls: 'text-amber-400', title: s.name, sub: s.route, fn: function () { navigate('secrets'); } });
        }
      });

      (LORE_DB.storyActs[g.id] || []).forEach(function (act) {
        if ((act.title + ' ' + act.summary).toLowerCase().indexOf(q) !== -1) {
          hits.push({ tag: 'HISTORIA', cls: 'text-violet-300', title: act.title, sub: act.act, fn: function () { state.loreTab = 'story'; navigate('lore'); } });
        }
      });

      (LORE_DB.glossary || []).forEach(function (gl) {
        if ((!gl.games || gl.games.indexOf(g.id) !== -1 || gl.games.indexOf('all') !== -1) && (gl.term + ' ' + gl.def).toLowerCase().indexOf(q) !== -1) {
          hits.push({ tag: 'GLOSARIO', cls: 'text-[#d4b46a]', title: gl.term, sub: gl.category || 'Glosario SRW', fn: function () { state.loreTab = 'glossary'; state.loreSearch = gl.term; navigate('lore'); } });
        }
      });

      var curGuide = GUIDES_DB[g.id];
      if (curGuide) {
        (curGuide.squadTierS || []).forEach(function (sq) {
          if ((sq.unit + ' ' + sq.why + ' ' + sq.build).toLowerCase().indexOf(q) !== -1) {
            hits.push({ tag: 'GUÍA TIER S', cls: 'text-[#e8ce8a]', title: sq.unit, sub: (sq.tier || 'TIER S') + ' · ' + (sq.role || ''), fn: function () { state.guideTab = 'squad'; navigate('walkthrough'); } });
          }
        });
        (curGuide.missables || []).forEach(function (ms) {
          if ((ms.title + ' ' + ms.detail).toLowerCase().indexOf(q) !== -1) {
            hits.push({ tag: 'GUÍA', cls: 'text-rose-300', title: ms.title, sub: ms.when || 'Anti-Errores', fn: function () { state.guideTab = 'missables'; navigate('walkthrough'); } });
          }
        });
      }

      (COLLECTION_DB.games || []).forEach(function (gm) {
        var shortAlias = gm.title.replace(/super robot wars/i, 'srw');
        var hay = (gm.title + ' ' + shortAlias + ' ' + gm.id + ' ' + (gm.jpTitle || '') + ' ' + gm.console + ' ' + gm.year + ' ' + (gm.catalogCodes || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ tag: 'MUSEO', cls: 'text-amber-300', title: gm.title, sub: gm.console + ' (' + gm.year + ')', fn: function () { navigate('collection-detail', gm.id); } });
        }
      });

      Object.keys(GAMES_DB).forEach(function (gid) {
        var gm = GAMES_DB[gid];
        if (!gm) return;
        var hay = (gm.title + ' ' + gm.shortCode + ' ' + (gm.jpTitle || '') + ' ' + gm.platform + ' ' + gm.year).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ tag: 'JUEGO', cls: 'text-sky-300', title: gm.title, sub: gm.platform + ' (' + gm.year + ')', fn: function () { switchGame(gid); } });
        }
      });

      ((MODEL_KITS_DB && MODEL_KITS_DB.kits) || []).forEach(function (kit) {
        var hay = (kit.name + ' ' + (kit.jpName || '') + ' ' + kit.series + ' ' + kit.manufacturer + ' ' + kit.line + ' ' + kit.scale).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          hits.push({ tag: 'PLAMO', cls: 'text-[#f3dfad]', title: kit.name, sub: kit.manufacturer + ' · ' + kit.line + ' (' + kit.marketPriceUsd + ')', fn: function () { navigate('modelkit-detail', kit.id); } });
        }
      });

      ((OG_ANIME_DB && OG_ANIME_DB.series) || []).forEach(function (ser) {
        var sHay = (ser.title + ' ' + (ser.jpTitle || '') + ' ' + ser.studio + ' ' + ser.director + ' anime og').toLowerCase();
        if (sHay.indexOf(q) !== -1) {
          hits.push({ tag: 'ANIME OG', cls: 'text-rose-300', title: ser.title, sub: ser.format + ' · ' + ser.studio, fn: function () { state.animeSeries = ser.id; state.animeTab = 'episodes'; state.animeSearch = ''; navigate('og-anime'); } });
        }
        (ser.episodes || []).forEach(function (ep) {
          var eHay = (ep.title + ' ' + ep.origTitle + ' ' + ep.arc + ' ' + (ep.mechas || []).join(' ') + ' ' + ep.summary).toLowerCase();
          if (eHay.indexOf(q) !== -1) {
            hits.push({ tag: 'ANIME EP', cls: 'text-rose-300', title: ser.code + ' Ep. ' + ep.num + ' — ' + ep.title, sub: ep.origTitle + ' · ' + ep.airDate, fn: function () { state.animeSeries = ser.id; state.animeTab = 'episodes'; state.animeSearch = ep.title; navigate('og-anime'); } });
          }
        });
      });

      ((SERIES_MATRIX_DB && SERIES_MATRIX_DB.series) || []).forEach(function (fr) {
        var fHay = (fr.name + ' ' + (fr.jpName || '') + ' ' + fr.studio + ' ' + (fr.mechas || []).join(' ') + ' ' + fr.debut).toLowerCase();
        if (fHay.indexOf(q) !== -1) {
          hits.push({ tag: 'FRANQUICIA', cls: 'text-indigo-300', title: fr.name + ' (' + fr.year + ')', sub: (fr.games || []).length + ' juegos SRW · Debut: ' + fr.debut, fn: function () { state.seriesMatrixCat = 'all'; state.seriesMatrixSearch = fr.name; navigate('series-matrix'); } });
        }
      });

      ((FIGURES_DB && FIGURES_DB.figures) || []).forEach(function (fig) {
        var fHay = (fig.name + ' ' + (fig.jpName || '') + ' ' + fig.manufacturer + ' ' + fig.line + ' ' + fig.series + ' chogokin die-cast').toLowerCase();
        if (fHay.indexOf(q) !== -1) {
          hits.push({ tag: 'DIE-CAST', cls: 'text-[#f3dfad]', title: fig.name, sub: fig.manufacturer + ' · ' + fig.line + ' (' + fig.msrpUsd + ')', fn: function () { state.figuresUni = 'all'; state.figuresSearch = fig.name; navigate('figures'); } });
        }
      });

      ((SOUND_ROOM_DB && SOUND_ROOM_DB.tracks) || []).forEach(function (tr) {
        var tHay = (tr.title + ' ' + tr.artist + ' ' + tr.composer + ' ' + tr.debut + ' sound room bgm').toLowerCase();
        if (tHay.indexOf(q) !== -1) {
          hits.push({ tag: 'SOUND ROOM', cls: 'text-amber-300', title: tr.title, sub: tr.artist + ' · ' + tr.debut, fn: function () { state.soundRoomCat = 'all'; navigate('sound-room'); } });
        }
      });

      COMBAT_DB.parts.forEach(function (pt) {
        if (pt.games.indexOf(g.id) !== -1 && (pt.name + ' ' + pt.effect).toLowerCase().indexOf(q) !== -1) {
          hits.push({ tag: 'PARTE', cls: 'text-cyan-300', title: pt.name, sub: pt.cat, fn: function () { state.combatTab = 'parts'; navigate('combat'); } });
        }
      });

      if (!hits.length) {
        resultsBox.innerHTML = '<div class="p-3 text-xs font-mono text-slate-500">Sin resultados para "' + escHtml(q) + '"</div>';
      } else {
        resultsBox.innerHTML = hits.slice(0, 12).map(function (h, idx) {
          return '<button data-hit="' + idx + '" class="w-full px-3.5 py-2.5 text-left hover:bg-hangar-card border-b border-hangar-border/60 last:border-0 flex items-center justify-between gap-3 transition">' +
            '<div class="min-w-0"><div class="text-sm font-bold text-slate-100 truncate">' + escHtml(h.title) + '</div><div class="text-[11px] font-mono text-slate-400 truncate">' + escHtml(h.sub) + '</div></div>' +
            '<span class="font-mono text-[10px] font-bold shrink-0 ' + h.cls + '">' + h.tag + '</span>' +
          '</button>';
        }).join('');
        Array.prototype.forEach.call(resultsBox.querySelectorAll('[data-hit]'), function (btn) {
          btn.addEventListener('click', function () {
            var h = hits[Number(btn.getAttribute('data-hit'))];
            resultsBox.classList.add('hidden');
            if (h && h.fn) h.fn();
          });
        });
      }
      resultsBox.classList.remove('hidden');
    }

    input.addEventListener('input', runSearch);
    input.addEventListener('focus', function () { if (input.value.trim()) runSearch(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#global-search') && !e.target.closest('#search-results')) {
        resultsBox.classList.add('hidden');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.mediaModalKey) { closeMediaModal(); return; }
        if (state.inspectOpen) { state.inspectOpen = false; render(); return; }
        if (!resultsBox.classList.contains('hidden')) { resultsBox.classList.add('hidden'); return; }
      }
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/i.test((document.activeElement && document.activeElement.tagName) || '')) {
        e.preventDefault();
        input.focus();
        input.select();
        return;
      }
      if (e.key === '/' && document.activeElement !== input) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  function clearGlobalSearch() {
    var input = document.getElementById('global-search');
    var box = document.getElementById('search-results');
    var clearBtn = document.getElementById('clear-search-btn');
    var kbd = document.getElementById('search-kbd');
    if (input) input.value = '';
    if (box) {
      box.classList.add('hidden');
      box.innerHTML = '';
    }
    if (clearBtn) clearBtn.classList.add('hidden');
    if (kbd) kbd.classList.remove('hidden');
    updateSidebarChrome();
  }

  // ---------------------------------------------------------------------------
  // 6. VISTAS PRINCIPALES
  // ---------------------------------------------------------------------------
  function renderHome() {
    var g = getGame();
    var feat = getGameFeatures(g);
    var totalScen = g.arcs.reduce(function (acc, a) { return acc + a.scenarios.length; }, 0);
    var bmDone = 0;
    g.arcs.forEach(function (a) {
      a.scenarios.forEach(function (s) { if (state.bmChecked[g.id + ':' + s.id]) bmDone++; });
    });

    var secretsList = SECRETS_DB[g.id] || [];
    var secretsDone = secretsList.filter(function (s) { return !!state.secretsChecked[g.id + ':' + s.id]; }).length;
    var secretsPct = secretsList.length ? Math.round((secretsDone / secretsList.length) * 100) : 0;
    var pendingSecrets = secretsList.filter(function (s) { return !state.secretsChecked[g.id + ':' + s.id]; }).slice(0, 3);

    var totalSlots = g.units.length + g.pilots.length;
    var loadedSlots = 0;
    g.units.forEach(function (u) { if (getAssetRecord(g.id, 'unit', u.id)) loadedSlots++; });
    g.pilots.forEach(function (p) { if (getAssetRecord(g.id, 'pilot', p.id)) loadedSlots++; });

    var featuredUnits = (g.featuredUnitIds || []).map(function (id) {
      return g.units.find(function (u) { return u.id === id; });
    }).filter(Boolean);
    if (!featuredUnits.length) featuredUnits = g.units.slice(0, 4);

    // Unidad Hero + Piloto Cut-In + BGM
    var heroUnit = featuredUnits[0] || g.units[0];
    var heroAsset = heroUnit ? getAssetRecord(g.id, 'unit', heroUnit.id) : null;
    var heroPilot = (heroUnit && heroUnit.pilotId) ? g.pilots.find(function (p) { return p.id === heroUnit.pilotId; }) : g.pilots[0];
    var heroPilotAsset = heroPilot ? getAssetRecord(g.id, 'pilot', heroPilot.id) : null;
    var heroBgm = heroUnit ? (BGM_QUOTES[heroUnit.id] || (heroPilot && BGM_QUOTES[heroPilot.id]) || null) : null;
    var heroIsReal = !!(heroAsset && heroAsset.realScale);

    var heroImgHtml = heroAsset
      ? '<img src="' + escAttr(heroAsset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(heroUnit.name) + '" class="' + (heroIsReal ? 'w-full h-full object-cover object-top' : 'max-h-[420px] w-auto object-contain drop-shadow-[0_18px_36px_rgba(56,189,248,0.35)] p-6') + ' transition-transform duration-500 group-hover:scale-105"/>'
      : '<span class="font-mono text-xs text-slate-500">MECHA EN HANGAR</span>';

    // Separación Dual de Universos: SAGA OG & MASOU KISHIN (12 Enciclopedias 100% Banpresto Originals) vs SAGA CROSSOVER (23 Volúmenes)
    var ogEraGroups = [
      {
        num: 'OG-I', label: 'Saga OG · Era GBA & Remakes PS2', years: '2002–2007', branch: 'og',
        items: [
          { id: 'og1', year: '2002 · GBA', code: 'SRW OG 1', sub: 'SRX & ATX · Guerra DC / L5' },
          { id: 'og2', year: '2005 · GBA', code: 'SRW OG 2', sub: 'Shadow-Mirror, Inspectores & Einst' },
          { id: 'ogs', year: '2007 · PS2', code: 'SRW OGs', sub: 'Remake HD OG1+OG2+OG2.5 · ART-1' },
          { id: 'ogg', year: '2007 · PS2', code: 'OG Gaiden', sub: 'Shura, Compatible Kaiser & Neo Granzon' }
        ]
      },
      {
        num: 'MK', label: 'Saga Masou Kishin · Cybuster & La Gias', years: '1996–2014', branch: 'og',
        items: [
          { id: 'mk1', year: '1996 · SNES/DS/PSP', code: 'Masou Kishin I', sub: 'Cybuster · Lord of Elemental' },
          { id: 'mk2', year: '2012 · PSP', code: 'Masou Kishin II', sub: 'Antiras Squad & Zelvoid' },
          { id: 'mk3', year: '2013 · PS3/Vita', code: 'Masou Kishin III', sub: 'Possession & 3 Rutas de La Gias' },
          { id: 'mkf', year: '2014 · PS3', code: 'Masou Kishin F', sub: 'Sakito, Rayblade & Cierre de La Gias' }
        ]
      },
      {
        num: 'OG-II', label: 'Saga OG · Era HD & Spin-offs Cross Gate', years: '2008–2016', branch: 'og',
        items: [
          { id: 'ef',   year: '2008–10 · NDS', code: 'Endless Frontier', sub: 'Haken, Kaguya, Aschen & EXCEED' },
          { id: '2og',  year: '2012 · PS3',    code: '2nd SRW OG', sub: 'ExExbein, Ruina, Guest & La Gias HD' },
          { id: 'ogdp', year: '2013 · PS3',    code: 'Dark Prison', sub: 'Campaña de Shu Shirakawa & Granzon' },
          { id: 'ogmd', year: '2016 · PS4/PS3', code: 'Moon Dwellers', sub: 'Granteed, Bellzelute, Fury & Haken' }
        ]
      }
    ];

    var crossoverEraGroups = [
      {
        num: 'I', label: 'Era Clásica · 8 & 16-Bit', years: '1991–1995', branch: 'crossover',
        items: [
          { id: 'srw1', year: '1991 · GB', code: 'SRW 1', sub: 'El Origen' },
          { id: 'srw2', year: '1991 · NES', code: 'SRW 2', sub: 'Pilotos & Cybuster' },
          { id: 'srw3', year: '1993 · SNES', code: 'SRW 3', sub: 'Neo Granzon' },
          { id: 'srwex', year: '1994 · SNES', code: 'SRW EX', sub: 'La Gias · 3 Rutas' },
          { id: 'srw4', year: '1995 · SNES', code: '4th SRW', sub: 'Fin Guerra DC' }
        ]
      },
      {
        num: 'II', label: 'Era 32/64-Bit & WonderSwan (Shin / F / 64 / Compact / Alpha)', years: '1996–2003', branch: 'crossover',
        items: [
          { id: 'srwshin', year: '1996 · PS1', code: 'Shin SRW', sub: '3D Real & Debut SRX' },
          { id: 'srwf', year: '1997–98 · SAT', code: 'SRW F / Final', sub: 'Eva & Mazinkaiser' },
          { id: 'srw64', year: '1999 · N64', code: 'SRW 64', sub: 'Giant Robo & 4 Rutas' },
          { id: 'srwcompact', year: '1999 · WS/C', code: 'Compact 1', sub: 'Scene Select' },
          { id: 'srwcompact2', year: '2000–01 · WS', code: 'Compact 2', sub: 'Debut Alteisen & Einst' },
          { id: 'srwcompact3', year: '2003 · WSC', code: 'Compact 3', sub: 'Ialdabaoth & Escaflowne' },
          { id: 'srwalpha', year: '2000 · PS1', code: 'SRW Alpha', sub: 'Macross & SRX' },
          { id: 'srwag', year: '2001 · PS1', code: 'Alpha Gaiden', sub: 'Turn A & Sanger' }
        ]
      },
      {
        num: 'III', label: 'Era GBA & PSP Portátil (A / A Portable / R / D / J)', years: '2001–2008', branch: 'crossover',
        items: [
          { id: 'srwa', year: '2001 · GBA', code: 'SRW A', sub: 'Shadow-Mirror & G Gundam' },
          { id: 'srwap', year: '2008 · PSP', code: 'SRW A Portable', sub: 'Remake Voces & EWAC' },
          { id: 'srwr', year: '2002 · GBA', code: 'SRW R', sub: 'Excellence & Dendoh' },
          { id: 'srwd', year: '2003 · GBA', code: 'SRW D', sub: 'Macross 7 & Big O' },
          { id: 'srwj', year: '2005 · GBA', code: 'SRW J', sub: 'SEED, Zeorymer & FMP' }
        ]
      },
      {
        num: 'IV', label: 'Era Dorada PS2 / GC / Wii (Impact / Alpha 2–3 / MX / GC / NEO)', years: '2002–2009', branch: 'crossover',
        items: [
          { id: 'srwimpact', year: '2002 · PS2', code: 'SRW Impact', sub: '101 Mapas & Riese' },
          { id: 'srwalpha2', year: '2003 · PS2', code: '2nd Alpha', sub: 'Dygenguar & GGG' },
          { id: 'srwsc', year: '2003–07 · PS2', code: 'Scramble Cmd', sub: 'RTS 3D & Macross Zero' },
          { id: 'srwmx', year: '2004–05 · PS2/PSP', code: 'SRW MX / MXP', sub: 'RahXephon & Zeorymer' },
          { id: 'srwgc', year: '2004–06 · GC/360', code: 'SRW GC / XO', sub: 'Part-Targeting & J9' },
          { id: 'srwalpha3', year: '2005 · PS2', code: '3rd Alpha', sub: 'Dis Astranagant' },
          { id: 'srwneo', year: '2009 · Wii', code: 'SRW NEO', sub: '3D Sin Cuadrícula & Eldran' }
        ]
      },
      {
        num: 'V', label: 'Era NDS / PSP / 3DS & Saga Z (W / K / L / Z–Z3 / OE / UX / BX)', years: '2007–2015', branch: 'crossover',
        items: [
          { id: 'srww', year: '2007 · NDS', code: 'SRW W', sub: 'Valzacard & Golion' },
          { id: 'srwk', year: '2009 · NDS', code: 'SRW K', sub: 'Gun x Sword & Fafner' },
          { id: 'srwgakuen', year: '2009 · NDS/GBC', code: 'Gakuen / LB', sub: 'Torneos 200+ Mechas' },
          { id: 'srwl', year: '2010 · NDS', code: 'SRW L', sub: 'Eva 1.0 & Linebarrels' },
          { id: 'srwz', year: '2008 · PS2', code: 'SRW Z', sub: 'Tri-Battle & ZEUTH' },
          { id: 'srwz2', year: '2011–12 · PSP', code: '2nd SRW Z', sub: 'Gurren, Geass & 00' },
          { id: 'srwoe', year: '2013 · PSP PSN', code: 'SRW OE', sub: '8 Caps · Exert, Zoids & Patlabor' },
          { id: 'srwux', year: '2013 · 3DS', code: 'SRW UX', sub: 'Fafner & Demonbane' },
          { id: 'srwz3', year: '2014–15 · PS3/Vita', code: '3rd SRW Z', sub: 'Jigoku / Rengoku / Tengoku' },
          { id: 'srwbx', year: '2015 · 3DS', code: 'SRW BX', sub: 'Knight Gundam & AGE' }
        ]
      },
      {
        num: 'VI', label: 'Era HD Internacional, Móvil & Nueva Gen (V / X / T / X-Ω / DD / 30 / Y)', years: '2015–2025', branch: 'crossover',
        items: [
          { id: 'srwxo', year: '2015–21 · Móvil', code: 'SRW X-Ω', sub: '100+ Crossovers' },
          { id: 'srwv', year: '2017 · HD', code: 'SRW V', sub: 'Yamato & ZERO' },
          { id: 'srwx', year: '2018 · HD', code: 'SRW X', sub: 'Al-Warth & Wataru' },
          { id: 'srwt', year: '2019 · HD', code: 'SRW T', sub: 'Bebop & Rayearth' },
          { id: 'srwdd', year: '2019+ · Móvil', code: 'SRW DD', sub: 'Didarion & Cross-Pilot' },
          { id: 'srw30', year: '2021 · 30º ANIV.', code: 'SRW 30', sub: 'Gridman & Huckebein' },
          { id: 'srwy', year: '2025 · NUEVA ERA', code: 'SRW Y', sub: 'G-Witch & Godzilla' }
        ]
      }
    ];

    var branch = state.homeSagaBranch || 'all';
    var eraGroups = branch === 'og'
      ? ogEraGroups
      : (branch === 'crossover' ? crossoverEraGroups : ogEraGroups.concat(crossoverEraGroups));

    // Todas las variantes físicas de la Saga OG en el Museo
    var OG_MUSEUM_IDS = ['srw-og1-gba', 'srw-og2-gba', 'srw-ogs-ps2', 'srw-ogg-ps2', 'srw-2og-ps3', 'srw-ogdp-ps3', 'srw-ogmd-ps4', 'srw-ef-ds', 'srw-ef-exceed-ds', 'srw-mk1-snes', 'srw-mk2-psp', 'srw-mk3-ps3', 'srw-mkf-ps3'];
    var ogMuseumGames = OG_MUSEUM_IDS.map(function (cid) {
      return (COLLECTION_DB.games || []).find(function (cg) { return cg.id === cid; });
    }).filter(Boolean);

    var allChronoIds = OG_GAME_IDS.concat(CX_GAME_IDS);
    var activeVolNum = String(Math.max(1, allChronoIds.indexOf(g.id) + 1)).padStart(2, '0');

    // Mapa físico oficial (Portada real + formato físico + vínculo al Museo) para todos los Volúmenes
    var VOLUME_MEDIA_MAP = {
      srw1:      { colId: 'srw-1-gb',         media: 'CARTUCHO GB' },
      srw2:      { colId: 'srw-2-nes',        media: 'CARTUCHO NES' },
      srw3:      { colId: 'srw-3-snes',       media: 'CARTUCHO SNES' },
      srwex:     { colId: 'srw-ex-snes',      media: 'CARTUCHO SNES' },
      srw4:      { colId: 'srw-4-snes',       media: 'CARTUCHO SNES' },
      srwshin:   { colId: 'srw-shin-ps1',     media: 'CD-ROM PS1' },
      srw64:     { colId: 'srw-64-n64',       media: 'CARTUCHO N64' },
      srwcompact:  { colId: 'srw-compact1-ws',  media: 'WONDERSWAN / WSC' },
      srwcompact2: { colId: 'srw-compact2-ws',  media: '3 CARTUCHOS WS' },
      srwcompact3: { colId: 'srw-compact3-wsc', media: 'WONDERSWAN COLOR' },
      mk1:       { colId: 'srw-mk1-snes',     media: 'SNES / DS / PSP' },
      srwf:      { colId: 'srw-f-saturn',     media: 'DISCO SATURN' },
      srwalpha:  { colId: 'srw-alpha-ps1',    media: 'CD-ROM PS1' },
      srwag:     { colId: 'srw-alpha-gaiden', media: 'CD-ROM PS1' },
      srwa:      { colId: 'srw-a-gba',        media: 'CARTUCHO GBA' },
      srwap:     { colId: 'srw-ap-psp',       media: 'UMD PSP' },
      srwr:      { colId: 'srw-r-gba',        media: 'CARTUCHO GBA' },
      og1:       { colId: 'srw-og1-gba',      media: 'CARTUCHO GBA' },
      srwd:      { colId: 'srw-d-gba',        media: 'CARTUCHO GBA' },
      og2:       { colId: 'srw-og2-gba',      media: 'CARTUCHO GBA' },
      srwj:      { colId: 'srw-j-gba',        media: 'CARTUCHO GBA' },
      ogs:       { colId: 'srw-ogs-ps2',      media: 'DVD-ROM PS2' },
      ogg:       { colId: 'srw-ogg-ps2',      media: 'DVD-ROM PS2' },
      ef:        { colId: 'srw-ef-ds',        media: 'TARJETA NDS' },
      mk2:       { colId: 'srw-mk2-psp',      media: 'UMD PSP' },
      '2og':     { colId: 'srw-2og-ps3',      media: 'BLU-RAY PS3' },
      mk3:       { colId: 'srw-mk3-ps3',      media: 'PS3 / PS VITA' },
      ogdp:      { colId: 'srw-ogdp-ps3',     media: 'PS3 DIGITAL/ED.' },
      mkf:       { colId: 'srw-mkf-ps3',      media: 'BLU-RAY PS3' },
      ogmd:      { colId: 'srw-ogmd-ps4',     media: 'BLU-RAY PS4/PS3' },
      srwimpact: { colId: 'srw-impact-ps2',   media: 'DVD-ROM PS2' },
      srwalpha2: { colId: 'srw-alpha2-ps2',   media: 'DVD-ROM PS2' },
      srwsc:     { colId: 'srw-sc12-ps2',     media: 'DVD-ROM PS2' },
      srwmx:     { colId: 'srw-mx-ps2',       media: 'PS2 / UMD PSP' },
      srwgc:     { colId: 'srw-gc-cube',      media: 'GC / XBOX 360' },
      srwalpha3: { colId: 'srw-alpha3-ps2',   media: 'DVD-ROM PS2' },
      srww:      { colId: 'srw-w-ds',         media: 'TARJETA NDS' },
      srwk:      { colId: 'srw-k-ds',         media: 'TARJETA NDS' },
      srwl:      { colId: 'srw-l-ds',         media: 'TARJETA NDS' },
      srwneo:    { colId: 'srw-neo-wii',      media: 'DISCO WII' },
      srwgakuen: { colId: 'srw-gakuen-ds',    media: 'NDS / GBC' },
      srwz:      { colId: 'srw-z-ps2',        media: 'DVD-ROM PS2' },
      srwz2:     { colId: 'srw-z2-psp',       media: 'UMD PSP' },
      srwoe:     { colId: 'srw-oe-psp',       media: 'PSP PSN (8 CAPS)' },
      srwux:     { colId: 'srw-ux-3ds',       media: 'CARTUCHO 3DS' },
      srwz3:     { colId: 'srw-z3-tengoku-ps3', media: 'PS3 / PS VITA' },
      srwbx:     { colId: 'srw-bx-3ds',       media: 'CARTUCHO 3DS' },
      srwxo:     { colId: 'srw-xomega-mobile', media: 'iOS / ANDROID' },
      srwv:      { colId: 'srw-v-ps4',        media: 'EDICIÓN HD' },
      srwx:      { colId: 'srw-x-ps4',        media: 'EDICIÓN HD' },
      srwt:      { colId: 'srw-t-ps4',        media: 'EDICIÓN HD' },
      srwdd:     { colId: 'srw-dd-mobile',    media: 'iOS / ANDROID' },
      srw30:     { colId: 'srw-30-modern',    media: 'EDICIÓN 30º ANIV.' },
      srwy:      { colId: 'srw-y-modern',     media: 'EDICIÓN PS5 / SW' }
    };

    var colById = {};
    (COLLECTION_DB.games || []).forEach(function (cg) { colById[cg.id] = cg; });

    var ogActiveCount = OG_GAME_IDS.filter(function (id) { return !!GAMES_DB[id]; }).length;
    var cxActiveCount = CX_GAME_IDS.filter(function (id) { return !!GAMES_DB[id]; }).length;
    var totalActiveGames = Object.keys(GAMES_DB).length;
    var cxMuseumCount = Math.max(0, (COLLECTION_DB.games || []).length - ogMuseumGames.length);

    var eraFilterBtns = [{ num: 'all', label: branch === 'og' ? ('Toda Saga OG (' + ogActiveCount + ')') : (branch === 'crossover' ? ('Todas Crossover (' + cxActiveCount + ')') : ('Todas (' + totalActiveGames + ')')) }].concat(eraGroups.map(function (e) {
      return { num: e.num, label: (e.num + ' · ' + e.label.split(' · ')[0]) };
    })).map(function (b) {
      var isAct = state.homeEraFilter === b.num;
      return '<button onclick="state.homeEraFilter=\'' + b.num + '\'; render();" class="px-3 py-1.5 rounded-sm font-mono text-[10px] tracking-[0.12em] uppercase border transition ' + (isAct ? 'bg-[#d4b46a]/15 text-[#f3dfad] border-[#d4b46a]/70 font-bold' : 'bg-transparent text-slate-400 border-slate-800 hover:border-slate-600 hover:text-slate-200') + '">' + escHtml(b.label) + '</button>';
    }).join('');

    // Vitrina extendida de todas las variantes físicas OG (visible cuando se selecciona la Rama OG)
    var ogVariantsShelfHtml = (branch === 'og' && ogMuseumGames.length) ? (
      '<div class="pt-4 border-t border-[#d4b46a]/20 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<div class="font-mono text-[10px] text-[#d4b46a] uppercase tracking-[0.18em] font-bold">LINAJE COMPLETO ORIGINAL GENERATION &amp; MASOU KISHIN</div>' +
            '<h3 class="font-editorial text-lg font-bold text-[#f3dfad] mt-0.5">Todas las Variantes y Entregas de la Saga OG (' + ogMuseumGames.length + ' Títulos Físicos)</h3>' +
          '</div>' +
          '<button onclick="navigate(\'collection\')" class="font-mono text-[10px] text-[#d4b46a] hover:underline">VER EN MUSEO →</button>' +
        '</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">' +
          ogMuseumGames.map(function (cg) {
            var cv = (cg.images && cg.images[0]) ? cg.images[0].url : '';
            return (
              '<button onclick="navigate(\'collection-detail\', \'' + cg.id + '\')" class="mecha-card-hover bg-[#090c14] border border-[#d4b46a]/25 hover:border-[#d4b46a] p-2.5 rounded-sm text-left flex flex-col justify-between gap-2">' +
                '<div class="h-32 bg-[#05070c] flex items-center justify-center p-2 border border-slate-800/80 overflow-hidden">' +
                  (cv ? '<img src="' + escAttr(cv) + '" referrerpolicy="no-referrer" alt="' + escAttr(cg.title) + '" class="max-h-28 w-auto object-contain"/>' : '<span class="font-mono text-[9px] text-slate-500">OG</span>') +
                '</div>' +
                '<div>' +
                  '<div class="font-mono text-[9px] text-[#d4b46a]/90 tracking-wider">' + escHtml(cg.console) + ' · ' + cg.year + '</div>' +
                  '<div class="text-xs font-semibold text-slate-100 leading-snug mt-0.5 line-clamp-2">' + escHtml(cg.title) + '</div>' +
                '</div>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    ) : '';

    // =========================================================================
    // MODO PORTADA DUAL (FULL-VIEWPORT SPLIT GATEWAY — AAA OFFICIAL PORTAL)
    // =========================================================================
    if (state.homeMode === 'gateway') {
      var ogMiniBoxes = ['srw-og1-gba', 'srw-og2-gba', 'srw-ogs-ps2', 'srw-2og-ps3', 'srw-ogmd-ps4', 'srw-mk1-snes']
        .map(function (id) { return colById[id]; }).filter(Boolean);
      var cxMiniBoxes = ['srw-1-gb', 'srw-3-snes', 'srw-alpha-ps1', 'srw-j-gba', 'srw-30-modern', 'srw-y-modern']
        .map(function (id) { return colById[id]; }).filter(Boolean);

      var renderMiniStrip = function (list, borderCls) {
        return list.map(function (cg) {
          var cv = (cg.images && cg.images[0]) ? cg.images[0].url : '';
          return (
            '<div title="' + escAttr(cg.title + ' (' + cg.year + ')') + '" class="w-11 h-14 sm:w-12 sm:h-16 bg-[#05070c]/90 border ' + borderCls + ' rounded-[2px] p-0.5 flex items-center justify-center shrink-0 shadow-lg">' +
              (cv ? '<img src="' + escAttr(cv) + '" referrerpolicy="no-referrer" alt="' + escAttr(cg.title) + '" class="max-h-full max-w-full object-contain"/>' : '') +
            '</div>'
          );
        }).join('');
      };

      var totalUnitsAll = Object.keys(GAMES_DB).reduce(function (acc, k) { return acc + (GAMES_DB[k].units || []).length; }, 0);
      var totalPilotsAll = Object.keys(GAMES_DB).reduce(function (acc, k) { return acc + (GAMES_DB[k].pilots || []).length; }, 0);

      return (
        '<div class="space-y-6">' +
          // Encabezado Editorial Imperial
          '<section class="text-center space-y-2.5 pt-1 pb-2">' +
            '<div class="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-[#d4b46a] uppercase">' +
              '<span class="w-8 h-[1px] bg-[#d4b46a]/60"></span>' +
              '<span>GUARDIANES DEL CONOCIMIENTO · ARCHIVO HISTÓRICO 1991–2025</span>' +
              '<span class="w-8 h-[1px] bg-[#d4b46a]/60"></span>' +
            '</div>' +
            '<h1 class="font-editorial text-3xl sm:text-5xl font-bold text-slate-50 tracking-[0.06em] leading-tight">SUPER ROBOT WARS <span class="text-[#d4b46a]">—</span> WORLD OF DATA</h1>' +
            '<p class="text-xs sm:text-sm text-slate-400 font-body max-w-2xl mx-auto leading-relaxed">Elige tu puerta de entrada entre los <strong class="text-slate-200">dos grandes universos de la franquicia</strong>: el canon 100% original de Banpresto o la legendaria línea crossover con licencias del anime mecha.</p>' +
          '</section>' +

          // EL GRAN DÍPTICO CINEMATOGRÁFICO INTERACTIVO (SPLIT-VIEWPORT CURTAIN)
          '<section class="srw-dual-curtain">' +
            // Medallón Arquitectónico Central (Desktop)
            '<div aria-hidden="true" class="srw-center-medallion hidden lg:flex flex-col items-center justify-center">' +
              '<div class="w-16 h-16 rotate-45 bg-[#070a12]/95 border border-[#d4b46a]/70 shadow-[0_0_40px_rgba(0,0,0,0.95),0_0_24px_rgba(212,180,106,0.28)] flex items-center justify-center">' +
                '<div class="-rotate-45 text-center leading-none">' +
                  '<div class="font-editorial text-[11px] font-bold text-[#f3dfad] tracking-[0.16em]">SRW</div>' +
                  '<div class="font-mono text-[8px] text-sky-300 tracking-[0.18em] mt-0.5">DUAL</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            // ===============================================================
            // PORTAL I: UNIVERSO ORIGINAL GENERATION (OG & MASOU KISHIN)
            // ===============================================================
            '<button onclick="selectSagaBranch(\'og\', true)" class="srw-curtain-pane srw-pane-og p-6 sm:p-9 lg:p-10 group focus:outline-none">' +
              '<img src="./assets/landing/og-kaida-dygenguar.jpg" alt="Dygenguard & Aussenseiter — Pintura Yuji Kaida" class="srw-pane-bg"/>' +
              '<div class="srw-pane-vignette-og"></div>' +

              // Fila Superior: Etiqueta de Universo + Tríptico Yuji Kaida en Abanico 3D
              '<div class="relative z-20 space-y-5">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="font-mono text-[10px] font-bold tracking-[0.22em] px-3 py-1 bg-[#0a080e]/85 border border-[#d4b46a]/65 text-[#f3dfad] uppercase">UNIVERSO I · 100% BANPRESTO ORIGINALS</span>' +
                  '<span class="font-mono text-[10px] text-[#d4b46a]/90 tracking-[0.14em] tabular-nums bg-black/60 px-2.5 py-1 border border-[#d4b46a]/25">SIN LICENCIAS EXTERNAS</span>' +
                '</div>' +

                // Tríptico de Pinturas Maestras OG (Alteisen, SRX, Cybuster por Yuji Kaida)
                '<div class="grid grid-cols-3 gap-3 max-w-md pt-2">' +
                  '<div class="srw-triptych-card aspect-[3/4] border border-[#d4b46a]/45 bg-[#08070c]">' +
                    '<img src="./assets/landing/og-kaida-srx.jpg" alt="SRX-00" class="w-full h-full object-cover object-top"/>' +
                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-2 py-1.5 font-mono text-[9px] font-bold text-[#f3dfad] tracking-wider">SRX-00</div>' +
                  '</div>' +
                  '<div class="srw-triptych-card aspect-[3/4] border-2 border-[#d4b46a]/85 bg-[#08070c] -mt-2">' +
                    '<img src="./assets/landing/og-kaida-alteisen.jpg" alt="PTX-003C Alteisen" class="w-full h-full object-cover object-top"/>' +
                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent px-2 py-1.5 font-mono text-[9px] font-bold text-white tracking-wider">ALTEISEN</div>' +
                  '</div>' +
                  '<div class="srw-triptych-card aspect-[3/4] border border-[#d4b46a]/45 bg-[#08070c]">' +
                    '<img src="./assets/landing/og-kaida-cybuster.jpg" alt="Cybuster" class="w-full h-full object-cover object-top"/>' +
                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-2 py-1.5 font-mono text-[9px] font-bold text-[#f3dfad] tracking-wider">CYBASTER</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              // Fila Inferior: Tipografía Monumental + Tira de Variantes OG + CTA Joya
              '<div class="relative z-20 space-y-4 pt-8">' +
                '<div class="space-y-1.5">' +
                  '<div class="font-mono text-[10px] text-[#d4b46a] tracking-[0.2em] uppercase">スーパーロボット大戦 ORIGINAL GENERATION &amp; 魔装機神</div>' +
                  '<h2 class="font-editorial text-3xl sm:text-[42px] font-bold text-[#f9ebd0] tracking-[0.04em] leading-[1.04] drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">ORIGINAL GENERATION</h2>' +
                  '<p class="text-xs sm:text-[13px] text-slate-200/90 font-body max-w-[52ch] leading-relaxed">El universo puro de Banpresto: <strong class="text-white">OG1, OG2, OGs PS2, OG Gaiden, 2nd OG, Moon Dwellers, Endless Frontier y Masou Kishin</strong>. Incluye dossiers maestros y 121 láminas traducidas del <em>Official Perfect File</em>.</p>' +
                '</div>' +

                '<div class="flex items-center gap-2 overflow-x-auto pb-1">' +
                  renderMiniStrip(ogMiniBoxes, 'border-[#d4b46a]/45') +
                  '<span class="font-mono text-[10px] text-[#d4b46a] pl-1 whitespace-nowrap font-bold">+' + Math.max(0, ogMuseumGames.length - ogMiniBoxes.length) + ' VARIANTES OG</span>' +
                '</div>' +

                '<div class="pt-1 flex flex-wrap items-center justify-between gap-3">' +
                  '<span class="srw-cta-sheen inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-[#d4b46a] via-[#e8cd8b] to-[#c9a34e] text-[#140e04] rounded-[2px] font-mono text-[11px] font-extrabold tracking-[0.18em] shadow-[0_14px_30px_-10px_rgba(212,180,106,0.65)]">INGRESAR AL UNIVERSO OG <span class="text-sm">→</span></span>' +
                  '<span class="font-mono text-[10px] text-slate-300/90 tabular-nums">' + ogActiveCount + ' Enciclopedias · ' + ogMuseumGames.length + ' Ediciones Físicas</span>' +
                '</div>' +
              '</div>' +
            '</button>' +

            // ===============================================================
            // PORTAL II: UNIVERSO CROSSOVER & LICENCIAS DE ANIME (LETRAS)
            // ===============================================================
            '<button onclick="selectSagaBranch(\'crossover\', true)" class="srw-curtain-pane srw-pane-cx p-6 sm:p-9 lg:p-10 group focus:outline-none">' +
              '<img src="./assets/landing/cx-srw30-cluster.jpg" alt="Super Robot Wars Crossover — Mazinger Z, Nu Gundam, Shin Getter, GaoGaiGar, Gridman" class="srw-pane-bg"/>' +
              '<div class="srw-pane-vignette-cx"></div>' +

              // Fila Superior: Etiqueta de Universo + Tríptico Crossover HD en Abanico 3D
              '<div class="relative z-20 space-y-5">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="font-mono text-[10px] font-bold tracking-[0.22em] px-3 py-1 bg-[#060b16]/85 border border-sky-400/65 text-sky-200 uppercase">UNIVERSO II · LICENCIAS DE ANIME &amp; LETRAS</span>' +
                  '<span class="font-mono text-[10px] text-sky-300/90 tracking-[0.14em] tabular-nums bg-black/60 px-2.5 py-1 border border-sky-400/25">1991 → 2025 · ' + cxActiveCount + ' VOLÚMENES</span>' +
                '</div>' +

                // Tríptico de Leyendas Crossover (SRW Y Cluster + SRW Alpha + SRW Z)
                '<div class="grid grid-cols-3 gap-3 max-w-md pt-2">' +
                  '<div class="srw-triptych-card aspect-[3/4] border border-sky-400/45 bg-[#050913]">' +
                    '<img src="' + escAttr((colById['srw-alpha-ps1'] && colById['srw-alpha-ps1'].images[0]) ? colById['srw-alpha-ps1'].images[0].url : '') + '" referrerpolicy="no-referrer" alt="SRW Alpha" class="w-full h-full object-cover"/>' +
                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent px-2 py-1.5 font-mono text-[9px] font-bold text-sky-200 tracking-wider">SAGA ALPHA</div>' +
                  '</div>' +
                  '<div class="srw-triptych-card aspect-[3/4] border-2 border-sky-400/85 bg-[#050913] -mt-2">' +
                    '<img src="./assets/landing/cx-srwy-cluster.jpg" alt="SRW Y Crossover — Gundam Aerial, Mazinkaiser, Getter Arc" class="w-full h-full object-cover object-center"/>' +
                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent px-2 py-1.5 font-mono text-[9px] font-bold text-white tracking-wider">ERA HD · 30 &amp; Y</div>' +
                  '</div>' +
                  '<div class="srw-triptych-card aspect-[3/4] border border-sky-400/45 bg-[#050913]">' +
                    '<img src="' + escAttr((colById['srw-z-ps2'] && colById['srw-z-ps2'].images[0]) ? colById['srw-z-ps2'].images[0].url : '') + '" referrerpolicy="no-referrer" alt="SRW Z" class="w-full h-full object-cover"/>' +
                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent px-2 py-1.5 font-mono text-[9px] font-bold text-sky-200 tracking-wider">SAGA Z &amp; LETRAS</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              // Fila Inferior: Tipografía Monumental + Tira de Cajas Crossover + CTA Joya
              '<div class="relative z-20 space-y-4 pt-8">' +
                '<div class="space-y-1.5">' +
                  '<div class="font-mono text-[10px] text-sky-300 tracking-[0.2em] uppercase">GUNDAM · MAZINGER · GETTER · EVA · CODE GEASS · GURREN LAGANN</div>' +
                  '<h2 class="font-editorial text-3xl sm:text-[42px] font-bold text-white tracking-[0.04em] leading-[1.04] drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">CROSSOVER &amp; LETRAS</h2>' +
                  '<p class="text-xs sm:text-[13px] text-slate-200/90 font-body max-w-[52ch] leading-relaxed">El gran encuentro de las leyendas del anime mecha: <strong class="text-white">Clásica (1–4, F), Alpha (α–α3), Portátiles con Letra (A, R, D, J, W, UX), Saga Z y Era HD (V, X, T, 30, Y)</strong>.</p>' +
                '</div>' +

                '<div class="flex items-center gap-2 overflow-x-auto pb-1">' +
                  renderMiniStrip(cxMiniBoxes, 'border-sky-400/45') +
                  '<span class="font-mono text-[10px] text-sky-300 pl-1 whitespace-nowrap font-bold">+' + Math.max(0, cxMuseumCount - cxMiniBoxes.length) + ' EDICIONES</span>' +
                '</div>' +

                '<div class="pt-1 flex flex-wrap items-center justify-between gap-3">' +
                  '<span class="srw-cta-sheen inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-500 text-[#04111f] rounded-[2px] font-mono text-[11px] font-extrabold tracking-[0.18em] shadow-[0_14px_30px_-10px_rgba(56,189,248,0.65)]">INGRESAR AL UNIVERSO CROSSOVER <span class="text-sm">→</span></span>' +
                  '<span class="font-mono text-[10px] text-slate-300/90 tabular-nums">' + cxActiveCount + ' Volúmenes · ' + cxMuseumCount + ' Ediciones Físicas</span>' +
                '</div>' +
              '</div>' +
            '</button>' +
          '</section>' +

          // Banda Inferior Sobria: Telemetría del Archivo Global + Acceso al Museo + Taller Plamo
          '<section class="bg-[#090d16]/90 border border-[#d4b46a]/22 rounded-sm px-6 py-4 flex flex-wrap items-center justify-between gap-4">' +
            '<div class="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tabular-nums text-slate-300">' +
              '<span><strong class="text-[#f3dfad] text-sm">' + totalActiveGames + '</strong> <span class="text-[10px] text-slate-500">VOLÚMENES AKURASU</span></span>' +
              '<span class="text-slate-800">|</span>' +
              '<span><strong class="text-white text-sm">' + totalUnitsAll + '</strong> <span class="text-[10px] text-slate-500">MECHAS</span></span>' +
              '<span class="text-slate-800">|</span>' +
              '<span><strong class="text-white text-sm">' + totalPilotsAll + '</strong> <span class="text-[10px] text-slate-500">PILOTOS</span></span>' +
              '<span class="text-slate-800">|</span>' +
              '<span><strong class="text-amber-300 text-sm">' + COLLECTION_DB.games.length + '</strong> <span class="text-[10px] text-slate-500">MUSEO</span></span>' +
              '<span class="text-slate-800">|</span>' +
              '<span><strong class="text-sky-300 text-sm">' + (MODEL_KITS_DB.kits || []).length + '</strong> <span class="text-[10px] text-slate-500">MODEL KITS</span></span>' +
              '<span class="text-slate-800">|</span>' +
              '<span><strong class="text-rose-300 text-sm">55</strong> <span class="text-[10px] text-slate-500">ANIME OG EPS</span></span>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2.5">' +
              '<button onclick="navigate(\'figures\')" class="px-4 py-2 rounded-sm bg-[#d4b46a]/15 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">◆ CHOGOKIN &amp; DIE-CAST (' + ((FIGURES_DB && FIGURES_DB.figures) || []).length + ') →</button>' +
              '<button onclick="navigate(\'series-matrix\')" class="px-4 py-2 rounded-sm bg-indigo-500/15 hover:bg-indigo-500 text-indigo-200 hover:text-white border border-indigo-400/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">⊞ FRANQUICIAS (' + ((SERIES_MATRIX_DB && SERIES_MATRIX_DB.series) || []).length + ') →</button>' +
              '<button onclick="navigate(\'sound-room\')" class="px-4 py-2 rounded-sm bg-amber-500/15 hover:bg-amber-400 text-amber-200 hover:text-[#141006] border border-amber-400/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">♫ SOUND ROOM →</button>' +
              '<button onclick="navigate(\'translations\')" class="px-4 py-2 rounded-sm bg-emerald-500/15 hover:bg-emerald-400 text-emerald-200 hover:text-[#04111f] border border-emerald-400/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">🌐 PARCHES →</button>' +
              '<button onclick="navigate(\'ace-quiz\')" class="px-4 py-2 rounded-sm bg-rose-500/15 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-400/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">★ ACE TRIVIA →</button>' +
              '<button onclick="navigate(\'og-anime\')" class="px-4 py-2 rounded-sm bg-rose-500/15 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-400/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">▶ ANIME OG (55) →</button>' +
              '<button onclick="navigate(\'modelkits\')" class="px-4 py-2 rounded-sm bg-sky-500/15 hover:bg-sky-400 text-sky-200 hover:text-[#04111f] border border-sky-400/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">❖ ROBOTS ARMABLES (OG &amp; SERIES) →</button>' +
              '<button onclick="navigate(\'collection\')" class="px-4 py-2 rounded-sm bg-[#d4b46a]/15 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/50 font-mono text-[10px] font-bold tracking-[0.16em] transition">◆ MUSEO DEL COLECCIONISTA (' + COLLECTION_DB.games.length + ') →</button>' +
            '</div>' +
          '</section>' +
        '</div>'
      );
    }

    // Cinta de Navegación de Universo Activo (Modo Hub — limpio, sin tarjetas redundantes)
    var sagaPortalsHtml = (
      '<section class="bg-[#090d16] border ' + (branch === 'og' ? 'border-[#d4b46a]/40' : 'border-sky-400/35') + ' rounded-sm px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">' +
        '<div class="flex flex-wrap items-center gap-2.5">' +
          '<button onclick="openSagaGateway()" class="px-3 py-1.5 rounded-sm bg-[#101626] hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">❖ PORTADA DUAL</button>' +
          '<span class="text-slate-700 hidden sm:inline">/</span>' +
          '<span class="font-mono text-[10px] font-bold tracking-[0.18em] uppercase ' + (branch === 'og' ? 'text-[#f3dfad]' : 'text-sky-300') + '">' + (branch === 'og' ? '◆ UNIVERSO ACTIVO: SAGA ORIGINAL GENERATION (OG)' : (branch === 'crossover' ? '◆ UNIVERSO ACTIVO: SAGA CROSSOVER &amp; LETRAS' : '◆ VISTA GLOBAL: AMBAS SAGAS')) + '</span>' +
        '</div>' +
        '<div class="inline-flex rounded-sm border border-slate-800 bg-[#060911] p-0.5 font-mono text-[10px]">' +
          '<button onclick="selectSagaBranch(\'og\', true)" class="px-3 py-1 rounded-sm transition ' + (branch === 'og' ? 'bg-[#d4b46a] text-[#141006] font-bold' : 'text-slate-400 hover:text-[#f3dfad]') + '">SAGA OG</button>' +
          '<button onclick="selectSagaBranch(\'crossover\', true)" class="px-3 py-1 rounded-sm transition ' + (branch === 'crossover' ? 'bg-sky-400 text-[#05121f] font-bold' : 'text-slate-400 hover:text-sky-200') + '">CROSSOVER (' + cxActiveCount + ')</button>' +
        '</div>' +
      '</section>'
    );

    var visibleEras = state.homeEraFilter === 'all'
      ? eraGroups
      : eraGroups.filter(function (e) { return e.num === state.homeEraFilter; });

    var isCartridgeView = state.homeSagaView !== 'compact';
    var erasHtml = visibleEras.map(function (era) {
      return (
        '<div class="space-y-4">' +
          '<div class="flex items-center justify-between gap-2 border-b border-[#d4b46a]/20 pb-2">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="font-editorial text-sm font-bold text-[#d4b46a]">' + era.num + '.</span>' +
              '<span class="font-mono text-xs font-semibold text-slate-100 uppercase tracking-[0.16em]">' + era.label + '</span>' +
            '</div>' +
            '<span class="font-mono text-[10px] text-slate-500 tabular-nums">' + era.years + '</span>' +
          '</div>' +
          (isCartridgeView
            ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">' +
                era.items.map(function (t) {
                  var active = g.id === t.id;
                  var volNum = String(Math.max(1, allChronoIds.indexOf(t.id) + 1)).padStart(2, '0');
                  var meta = VOLUME_MEDIA_MAP[t.id] || { colId: null, media: 'ARCHIVO SRW' };
                  var colObj = meta.colId ? colById[meta.colId] : null;
                  var coverUrl = (colObj && colObj.images && colObj.images[0]) ? colObj.images[0].url : (meta.fallbackCover || '');
                  var gmRef = GAMES_DB[t.id];
                  var unitCnt = gmRef ? gmRef.units.length : 0;
                  var pilotCnt = gmRef ? gmRef.pilots.length : 0;
                  return (
                    '<article class="opf-cartridge-card rounded-sm overflow-hidden flex flex-col justify-between ' + (active ? 'is-active-vol' : '') + '">' +
                      '<button onclick="switchGame(\'' + t.id + '\')" class="text-left flex-1 flex flex-col focus:outline-none group">' +
                        '<div class="px-3.5 py-2 flex items-center justify-between gap-2 border-b border-slate-800/80 bg-[#070a11]/90">' +
                          '<span class="font-mono text-[10px] font-bold tracking-[0.16em] tabular-nums ' + (active ? 'text-[#f3dfad]' : 'text-[#d4b46a]/85') + '">VOL. ' + volNum + (active ? ' ◆ ACTIVO' : '') + '</span>' +
                          '<span class="font-mono text-[9px] tracking-[0.12em] px-1.5 py-0.5 bg-[#0e131f] border border-slate-700/80 text-slate-300">' + escHtml(meta.media) + '</span>' +
                        '</div>' +
                        '<div class="h-56 w-full opf-cartridge-stage flex items-center justify-center p-4 relative overflow-hidden">' +
                          (coverUrl
                            ? '<img src="' + escAttr(coverUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(t.code) + '" class="opf-cartridge-img max-h-48 max-w-[88%] object-contain"/>'
                            : '<span class="font-editorial text-lg text-[#d4b46a]">' + escHtml(t.code) + '</span>') +
                          '<div class="absolute bottom-2.5 w-36 h-3 opf-pedestal-shadow pointer-events-none"></div>' +
                        '</div>' +
                        '<div class="p-4 space-y-1 flex-1">' +
                          '<div class="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400 tabular-nums">' +
                            '<span>' + escHtml(t.year) + '</span>' +
                            '<span class="text-slate-500">' + unitCnt + 'U · ' + pilotCnt + 'P</span>' +
                          '</div>' +
                          '<div class="font-editorial text-lg font-bold leading-snug ' + (active ? 'text-[#f3dfad]' : 'text-slate-100 group-hover:text-[#f3dfad]') + ' transition">' + escHtml(t.code) + '</div>' +
                          '<div class="text-xs text-slate-400 font-body line-clamp-1">' + escHtml(t.sub) + '</div>' +
                        '</div>' +
                      '</button>' +
                      '<div class="px-3.5 pb-3.5 pt-1 flex items-center gap-2">' +
                        '<button onclick="switchGame(\'' + t.id + '\')" class="flex-1 py-2 rounded-sm font-mono text-[10px] font-bold tracking-[0.14em] transition ' + (active ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#121826] hover:bg-[#d4b46a] text-slate-200 hover:text-[#141006] border border-slate-700/80 hover:border-[#d4b46a]') + '">' + (active ? 'EN PANTALLA ◆' : 'CARGAR VOLUMEN →') + '</button>' +
                        (colObj ? '<button onclick="navigate(\'collection-detail\', \'' + colObj.id + '\')" title="Ver ficha física y ediciones en el Museo" class="px-2.5 py-2 rounded-sm bg-[#090d16] hover:border-[#d4b46a] border border-slate-800 text-[#d4b46a] font-mono text-[10px] font-semibold transition">CAJA</button>' : '') +
                      '</div>' +
                    '</article>'
                  );
                }).join('') +
              '</div>'
            : '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">' +
                era.items.map(function (t) {
                  var active = g.id === t.id;
                  var cls = active
                    ? 'bg-[#141a28] border-[#d4b46a] shadow-[0_0_24px_-12px_rgba(212,180,106,0.55)]'
                    : 'bg-[#090c14] border-slate-800/80 hover:border-[#d4b46a]/55 hover:bg-[#101522]';
                  return (
                    '<button onclick="switchGame(\'' + t.id + '\')" class="text-left px-3 py-2.5 border rounded-sm transition flex flex-col gap-0.5 ' + cls + '">' +
                      '<span class="font-mono text-[9px] font-medium tabular-nums tracking-wider ' + (active ? 'text-[#d4b46a]' : 'text-slate-500') + '">' + t.year + '</span>' +
                      '<span class="text-sm font-bold leading-tight ' + (active ? 'text-[#f3dfad]' : 'text-slate-100') + '">' + t.code + (active ? ' ◆' : '') + '</span>' +
                      '<span class="text-[11px] text-slate-400 font-body truncate">' + t.sub + '</span>' +
                    '</button>'
                  );
                }).join('') +
              '</div>'
          ) +
        '</div>'
      );
    }).join('');

    // Láminas Mecha (Official Perfect File Master Edition Plates 01-04)
    var featuredHtml = featuredUnits.slice(0, 4).map(function (u, idx) {
      var asset = getAssetRecord(g.id, 'unit', u.id);
      var isReal = !!(asset && asset.realScale);
      var imgHtml = asset
        ? '<img src="' + escAttr(asset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(u.name) + '" class="' + (isReal ? 'w-full h-full object-cover object-top' : 'max-h-60 w-auto object-contain p-4 drop-shadow-[0_18px_28px_rgba(0,0,0,0.9)]') + '"/>'
        : '<span class="font-mono text-[10px] text-slate-500">LÁMINA PENDIENTE</span>';
      return (
        '<button onclick="navigate(\'unit-detail\', \'' + u.id + '\')" class="mecha-card-hover group bg-[#0b0f18] border border-slate-800/80 rounded-sm overflow-hidden text-left flex flex-col">' +
          '<div class="h-72 w-full opf-gallery-pedestal flex items-center justify-center overflow-hidden relative border-b border-slate-800/70">' +
            imgHtml +
            '<div class="absolute bottom-3 w-32 h-3 opf-pedestal-shadow pointer-events-none"></div>' +
            '<span class="absolute top-3 left-3 font-mono text-[9px] tracking-[0.2em] px-2 py-0.5 bg-[#06080d]/85 border border-[#d4b46a]/30 text-[#d4b46a]">PLATE 0' + (idx + 1) + '</span>' +
            (isReal ? '<span class="absolute top-3 right-3 font-mono text-[9px] font-semibold px-2 py-0.5 bg-[#d4b46a] text-[#141006] tracking-wider">REAL-SCALE</span>' : (asset && asset.hasAltReal ? '<span class="absolute top-3 right-3 font-mono text-[9px] px-2 py-0.5 bg-[#06080d]/85 border border-[#d4b46a]/45 text-[#f3dfad] tracking-wider">REAL-SCALE</span>' : '')) +
          '</div>' +
          '<div class="p-4 space-y-1.5">' +
            '<div class="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider">' +
              '<span class="text-[#d4b46a]/90 truncate">' + escHtml(u.code) + '</span>' +
              '<span class="text-slate-500 tabular-nums">HP ' + u.stats.hp + '</span>' +
            '</div>' +
            '<div class="text-lg font-bold text-slate-100 leading-tight truncate group-hover:text-[#f3dfad] transition">' + escHtml(u.name) + '</div>' +
            '<div class="text-[11px] text-slate-400 font-body truncate">' + escHtml(u.faction || u.type) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    // Secretos Pendientes (Estilo Editorial)
    var pendingHtml = pendingSecrets.length ? pendingSecrets.map(function (s) {
      return (
        '<div class="bg-[#080b12] border border-slate-800/80 border-l-2 border-l-[#d4b46a] px-3.5 py-2.5 flex items-center justify-between gap-2 rounded-sm">' +
          '<div class="min-w-0">' +
            '<div class="text-sm font-semibold text-slate-100 truncate">' + escHtml(s.name) + '</div>' +
            '<div class="text-[10px] font-mono text-[#d4b46a]/85">' + escHtml(s.triggerStage) + ' → ' + escHtml(s.obtainStage) + '</div>' +
          '</div>' +
          '<button onclick="navigate(\'secrets\')" class="font-mono text-[10px] text-slate-400 hover:text-[#d4b46a] shrink-0 transition">VER →</button>' +
        '</div>'
      );
    }).join('') : '<div class="text-xs font-mono text-emerald-400">Todos los secretos de ' + g.shortCode + ' completados.</div>';

    // Vitrina Física del Museo (4 cajas / Ediciones Coleccionistas)
    var spotlightIds = ['srw-og1-gba', 'srw-og2-gba', 'srw-30-modern', 'srw-y-modern'];
    var museumSpotlights = spotlightIds.map(function (mid) {
      return COLLECTION_DB.games.find(function (cg) { return cg.id === mid; });
    }).filter(Boolean);
    if (museumSpotlights.length < 4) museumSpotlights = COLLECTION_DB.games.slice(0, 4);

    var museumCardsHtml = museumSpotlights.map(function (cg) {
      var cover = (cg.images && cg.images[0]) ? cg.images[0].url : '';
      var hasCe = !!(cg.collectorEdition && cg.collectorEdition.exists);
      return (
        '<button onclick="navigate(\'collection-detail\', \'' + cg.id + '\')" class="mecha-card-hover bg-[#090c14] border border-[#d4b46a]/25 hover:border-[#d4b46a] p-3 rounded-sm text-left flex flex-col justify-between gap-2.5">' +
          '<div class="h-40 bg-[#05070c] flex items-center justify-center p-2.5 border border-slate-800/80 overflow-hidden relative">' +
            (cover ? '<img src="' + escAttr(cover) + '" referrerpolicy="no-referrer" alt="' + escAttr(cg.title) + '" class="max-h-36 w-auto object-contain shadow-xl"/>' : '<span class="font-mono text-[10px] text-slate-500">BOX ART</span>') +
            (hasCe ? '<span class="absolute top-1.5 right-1.5 font-mono text-[8px] font-bold tracking-wider px-1.5 py-0.5 bg-[#d4b46a] text-[#141006]">COLLECTOR</span>' : '') +
          '</div>' +
          '<div>' +
            '<div class="font-mono text-[10px] text-[#d4b46a]/90 tracking-wider">' + escHtml(cg.platform) + ' · ' + cg.year + '</div>' +
            '<div class="text-sm font-semibold text-slate-100 leading-snug mt-0.5 line-clamp-2">' + escHtml(cg.title) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var loreActsCount = (LORE_DB.storyActs[g.id] || []).length;
    var guideObj = GUIDES_DB[g.id];
    var guideTierCount = guideObj ? (guideObj.squadTierS || []).length : 0;

    // Bloque editorial de Series Participantes, Versiones y Fuente Akurasu (si el volumen los declara)
    var seriesStripHtml = (g.seriesList && g.seriesList.length) ? (
      '<section class="bg-[#090d16] border border-sky-500/25 rounded-sm p-5 space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<div class="font-mono text-[10px] text-sky-300 uppercase tracking-[0.2em] font-bold">ELENCO OFICIAL DE SERIES &amp; VERSIONES // ' + escHtml(g.shortCode) + '</div>' +
            '<div class="font-mono text-[11px] text-slate-400 mt-0.5">' + escHtml((g.versions || [g.platform]).join(' · ')) + '</div>' +
          '</div>' +
          (g.akurasuUrl ? '<a href="' + escAttr(g.akurasuUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-sm bg-sky-500/10 hover:bg-sky-400 text-sky-200 hover:text-[#04111f] border border-sky-400/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">FUENTE AKURASU WIKI ↗</a>' : '') +
        '</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
          g.seriesList.map(function (sr) {
            return '<span class="px-2.5 py-1 rounded-sm bg-[#0d1322] border border-slate-800 font-mono text-[10px] text-slate-200">' + escHtml(sr) + '</span>';
          }).join('') +
        '</div>' +
      '</section>'
    ) : '';

    return (
      '<div class="space-y-10">' +
        // 0. PORTALES DUALES DE UNIVERSO — SAGA OG vs SAGA CROSSOVER (LICENCIAS DE ANIME)
        sagaPortalsHtml +

        // 1. PORTADA DE DOBLE PÁGINA — OFFICIAL PERFECT FILE MASTER EDITION
        '<section class="relative opf-hero-stage rounded-sm overflow-hidden">' +
          '<div aria-hidden="true" class="absolute right-8 top-5 opf-watermark text-7xl sm:text-9xl font-bold leading-none select-none">' + activeVolNum + '</div>' +
          '<div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[480px]">' +
            // Columna Izquierda — Editorial & Epígrafe (6 cols)
            '<div class="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-between gap-7 border-b lg:border-b-0 lg:border-r border-[#d4b46a]/15">' +
              '<div class="space-y-4">' +
                '<div class="flex flex-wrap items-center gap-3">' +
                  '<span class="font-mono text-[10px] font-bold tracking-[0.24em] text-[#d4b46a] uppercase">OFFICIAL PERFECT FILE · VOL. ' + activeVolNum + '</span>' +
                  '<span class="text-slate-700">/</span>' +
                  '<span class="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">' + escHtml(g.platform) + ' · ' + g.year + '</span>' +
                '</div>' +
                '<div class="opf-divider"></div>' +
                '<h1 class="font-editorial text-3xl sm:text-[44px] font-bold text-slate-50 tracking-wide leading-[1.08]">' + escHtml(g.title) + '</h1>' +
                '<p class="text-sm sm:text-[15px] text-slate-300/90 font-body max-w-[54ch] leading-[1.68]">' + escHtml(g.heroDesc) + '</p>' +
              '</div>' +

              // Nota de Edición & Reproductor BGM
              (function () {
                var hb = heroUnit ? resolveEntityBgm(heroUnit.id, heroUnit.name) : { bgm: 'Ace Attacker', quote: g.heroTagline };
                var playingHero = !!(state.bgmCurrent && state.bgmCurrent.trackName === hb.bgm);
                var safeHeroTrack = escAttr(hb.bgm).replace(/'/g, "\\'");
                var safeHeroLabel = escAttr(heroUnit ? heroUnit.name : g.shortCode).replace(/'/g, "\\'");
                return (
                  '<div class="border-y border-[#d4b46a]/20 py-3.5 flex items-center gap-4">' +
                    (heroPilotAsset
                      ? '<img src="' + escAttr(heroPilotAsset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(heroPilot ? heroPilot.name : 'Piloto') + '" class="w-14 h-14 object-cover object-top shrink-0 border border-[#d4b46a]/40 bg-[#05070c]"/>'
                      : '') +
                    '<div class="min-w-0 flex-1">' +
                      '<div class="flex flex-wrap items-center justify-between gap-2">' +
                        '<div class="flex items-center gap-2 font-mono text-[10px] font-semibold text-[#d4b46a] uppercase tracking-[0.16em]">' +
                          '<span>♪ THEME</span><span class="text-slate-200">' + escHtml(hb.bgm) + '</span>' +
                        '</div>' +
                        '<button onclick="' + (playingHero ? 'stopBgmPlayer()' : ('playBgmTrack(\'' + safeHeroTrack + '\', \'' + safeHeroLabel + '\')')) + '" class="px-2.5 py-1 rounded-sm font-mono text-[10px] font-bold tracking-wider transition ' + (playingHero ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#d4b46a]/12 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/45') + '">' + (playingHero ? '■ DETENER' : '▶ ESCUCHAR') + '</button>' +
                      '</div>' +
                      '<p class="text-xs sm:text-sm italic text-slate-300 font-body mt-1 line-clamp-2">“' + escHtml(hb.quote) + '”</p>' +
                    '</div>' +
                  '</div>'
                );
              })() +

              // Acciones Editoriales Limpias
              '<div class="flex flex-wrap items-center gap-3">' +
                '<button onclick="navigate(\'units\')" class="px-6 py-2.5 bg-[#d4b46a] hover:bg-[#e7cc88] text-[#141006] rounded-sm font-mono text-[11px] font-bold tracking-[0.16em] transition">EXPLORAR LÁMINAS (' + g.units.length + ')</button>' +
                '<button onclick="navigate(\'walkthrough\')" class="px-4 py-2.5 bg-[#111623] hover:border-[#d4b46a] text-slate-100 hover:text-[#f3dfad] border border-slate-700/80 rounded-sm font-mono text-[11px] font-semibold tracking-[0.14em] transition">GUÍA MAESTRA</button>' +
                '<button onclick="state.loreTab=\'story\'; navigate(\'lore\');" class="px-4 py-2.5 bg-transparent hover:bg-[#111623] text-slate-300 hover:text-white border border-slate-800 rounded-sm font-mono text-[11px] font-semibold tracking-[0.14em] transition">HISTORIA &amp; LORE</button>' +
              '</div>' +
            '</div>' +

            // Columna Derecha — Vitrina de Ilustración en Gran Formato (6 cols)
            '<div class="lg:col-span-6 relative opf-gallery-pedestal overflow-hidden min-h-[400px] lg:min-h-[490px] flex items-center justify-center group">' +
              '<div onclick="' + (heroUnit ? 'navigate(\'unit-detail\', \'' + heroUnit.id + '\')' : '') + '" class="w-full h-full flex items-center justify-center cursor-pointer p-5 relative z-10">' +
                heroImgHtml +
              '</div>' +
              '<div class="absolute bottom-16 w-64 h-6 opf-pedestal-shadow pointer-events-none"></div>' +
              '<div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06080d] via-[#06080d]/65 to-transparent pointer-events-none z-10"></div>' +
              '<div class="absolute top-4 right-4 flex items-center gap-2 z-20">' +
                (heroAsset && heroAsset.hasAltReal ? '<button onclick="toggleArtMode(\'' + (heroIsReal ? 'official' : 'real') + '\')" class="font-mono text-[10px] font-semibold px-3 py-1 rounded-sm ' + (heroIsReal ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#06080d]/85 hover:border-[#d4b46a] text-[#f3dfad] border border-[#d4b46a]/50') + ' tracking-wider transition">' + (heroIsReal ? 'ARTE OFICIAL' : '◆ REAL-SCALE') + '</button>' : '') +
                (heroAsset ? '<button onclick="openMediaModal(\'' + g.id + ':unit:' + heroUnit.id + '\')" class="font-mono text-[10px] font-semibold px-3 py-1 rounded-sm bg-[#06080d]/85 hover:border-[#d4b46a] text-slate-200 hover:text-[#d4b46a] border border-slate-700/80 tracking-wider transition">AMPLIAR</button>' : '') +
              '</div>' +
              // Pie de Lámina Editorial Limpio (sin cajas recargadas)
              '<div class="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3 z-20">' +
                '<div class="border-l-2 border-[#d4b46a] pl-3">' +
                  '<div class="font-mono text-[10px] text-[#d4b46a] tracking-[0.18em]">' + escHtml(heroUnit ? heroUnit.code : g.shortCode) + ' // KEY PLATE</div>' +
                  '<div class="font-editorial text-xl font-bold text-white leading-tight">' + escHtml(heroUnit ? heroUnit.name : g.shortCode) + '</div>' +
                '</div>' +
                '<div class="flex items-center gap-4 font-mono text-[11px] tabular-nums text-slate-300">' +
                  '<span><strong class="text-white">' + g.units.length + '</strong> <span class="text-[9px] text-slate-500">MECHAS</span></span>' +
                  '<span class="text-slate-700">·</span>' +
                  '<span><strong class="text-white">' + g.pilots.length + '</strong> <span class="text-[9px] text-slate-500">' + (feat.humanPilots ? 'PILOTOS' : 'ROBOTS') + '</span></span>' +
                  '<span class="text-slate-700">·</span>' +
                  '<span><strong class="text-[#f3dfad]">' + secretsDone + '/' + secretsList.length + '</strong> <span class="text-[9px] text-[#d4b46a]/80">SECRETOS</span></span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        seriesStripHtml +

        // 2. ÍNDICE RÁPIDO DEL VOLUMEN (4 CAPÍTULOS EDITORIALES)
        '<section class="grid grid-cols-2 lg:grid-cols-4 gap-3.5">' +
          '<button onclick="navigate(\'units\')" class="opf-index-tile text-left bg-[#0b0f18] border border-slate-800/80 rounded-sm p-4 space-y-1">' +
            '<div class="flex items-center justify-between font-mono text-[10px] text-[#d4b46a] tracking-[0.2em]"><span>01 // HANGAR</span><span>→</span></div>' +
            '<div class="font-editorial text-base font-bold text-slate-100">Láminas de Mechas</div>' +
            '<div class="font-mono text-[11px] text-slate-400 tabular-nums">' + g.units.length + ' unidades · Visor 3D &amp; Zoom</div>' +
          '</button>' +
          '<button onclick="navigate(\'pilots\')" class="opf-index-tile text-left bg-[#0b0f18] border border-slate-800/80 rounded-sm p-4 space-y-1">' +
            '<div class="flex items-center justify-between font-mono text-[10px] text-[#d4b46a] tracking-[0.2em]"><span>02 // DOSSIER</span><span>→</span></div>' +
            '<div class="font-editorial text-base font-bold text-slate-100">' + (feat.humanPilots ? 'Pilotos &amp; Spirits' : 'Unidades Conscientes') + '</div>' +
            '<div class="font-mono text-[11px] text-slate-400 tabular-nums">' + g.pilots.length + ' perfiles canónicos</div>' +
          '</button>' +
          '<button onclick="navigate(\'walkthrough\')" class="opf-index-tile text-left bg-[#0b0f18] border border-slate-800/80 rounded-sm p-4 space-y-1">' +
            '<div class="flex items-center justify-between font-mono text-[10px] text-[#d4b46a] tracking-[0.2em]"><span>03 // WALKTHROUGH</span><span>→</span></div>' +
            '<div class="font-editorial text-base font-bold text-slate-100">Guía Maestra</div>' +
            '<div class="font-mono text-[11px] text-slate-400 tabular-nums">' + guideTierCount + ' builds Tier S · Rutas y Meta</div>' +
          '</button>' +
          '<button onclick="state.loreTab=\'story\'; navigate(\'lore\');" class="opf-index-tile text-left bg-[#0b0f18] border border-slate-800/80 rounded-sm p-4 space-y-1">' +
            '<div class="flex items-center justify-between font-mono text-[10px] text-[#d4b46a] tracking-[0.2em]"><span>04 // ARCHIVO</span><span>→</span></div>' +
            '<div class="font-editorial text-base font-bold text-slate-100">Historia &amp; Glosario</div>' +
            '<div class="font-mono text-[11px] text-slate-400 tabular-nums">' + loreActsCount + ' actos · Facciones y Cronología</div>' +
          '</button>' +
        '</section>' +

        // 3. VITRINA DE LÁMINAS MECHA (PROTAGONISMO TOTAL AL ARTE)
        '<section class="space-y-5">' +
          '<div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-800/80 pb-3">' +
            '<div>' +
              '<div class="font-mono text-[10px] font-semibold text-[#d4b46a] uppercase tracking-[0.22em]">GALERÍA DE LÁMINAS // ' + escHtml(g.shortCode) + (g.id === 'og1' ? ' · EDICIÓN REAL-SCALE DISPONIBLE' : '') + '</div>' +
              '<h2 class="font-editorial text-2xl font-bold text-slate-50 mt-0.5">Unidades Destacadas</h2>' +
            '</div>' +
            '<button onclick="navigate(\'units\')" class="px-4 py-1.5 bg-[#0c1018] hover:border-[#d4b46a] text-slate-200 hover:text-[#d4b46a] border border-slate-700/80 rounded-sm font-mono text-[11px] font-semibold tracking-[0.14em] transition">CATÁLOGO COMPLETO (' + g.units.length + ') →</button>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">' + featuredHtml + '</div>' +
        '</section>' +

        // 4. ÍNDICE CRONOLÓGICO POR ERAS CON FILTRO INTERACTIVO (SEPARADO POR SAGA OG vs CROSSOVER)
        '<section id="saga-catalog-section" class="bg-[#0a0d15] border border-[#d4b46a]/20 rounded-sm p-6 sm:p-8 space-y-6 scroll-mt-6">' +
          '<div class="flex flex-wrap items-end justify-between gap-4 border-b border-[#d4b46a]/20 pb-4">' +
            '<div>' +
              '<div class="font-mono text-[10px] font-semibold text-[#d4b46a] uppercase tracking-[0.22em]">' + (branch === 'og' ? 'UNIVERSO ORIGINAL GENERATION · 100% BANPRESTO ORIGINALS' : (branch === 'crossover' ? 'UNIVERSO CROSSOVER · LICENCIAS DE ANIME & LETRAS (1991 → 2025)' : 'ARCHIVO CRONOLÓGICO COMPLETO · 1991 → 2025')) + '</div>' +
              '<h2 class="font-editorial text-2xl font-bold text-slate-50 mt-0.5">' + (branch === 'og' ? 'Saga Original Generation (2 Vol. + ' + ogMuseumGames.length + ' Ediciones)' : (branch === 'crossover' ? 'Saga Crossover & Letras (23 Volúmenes)' : 'Índice de la Saga (25 Volúmenes)')) + '</h2>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<div class="inline-flex rounded-sm border border-slate-800 bg-[#070a11] p-0.5 font-mono text-[10px]">' +
                '<button onclick="selectSagaBranch(\'all\', false)" class="px-2.5 py-1 rounded-sm transition ' + (branch === 'all' ? 'bg-[#d4b46a] text-[#141006] font-bold' : 'text-slate-400 hover:text-slate-100') + '">TODOS (25)</button>' +
                '<button onclick="selectSagaBranch(\'og\', false)" class="px-2.5 py-1 rounded-sm transition ' + (branch === 'og' ? 'bg-[#d4b46a] text-[#141006] font-bold' : 'text-slate-400 hover:text-[#f3dfad]') + '">SAGA OG</button>' +
                '<button onclick="selectSagaBranch(\'crossover\', false)" class="px-2.5 py-1 rounded-sm transition ' + (branch === 'crossover' ? 'bg-sky-400 text-[#05121f] font-bold' : 'text-slate-400 hover:text-sky-200') + '">CROSSOVER (23)</button>' +
              '</div>' +
              '<button onclick="navigate(\'collection\')" class="px-3.5 py-1.5 bg-[#d4b46a]/15 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/50 rounded-sm font-mono text-[11px] font-bold tracking-[0.14em] transition">◆ MUSEO (' + COLLECTION_DB.games.length + ')</button>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex flex-wrap items-center gap-2">' + eraFilterBtns + '</div>' +
            '<div class="inline-flex rounded-sm border border-slate-800 bg-[#070a11] p-0.5 font-mono text-[10px]">' +
              '<button onclick="state.homeSagaView=\'cartridges\'; render();" class="px-2.5 py-1 rounded-sm transition ' + (isCartridgeView ? 'bg-[#d4b46a] text-[#141006] font-bold' : 'text-slate-400 hover:text-slate-100') + '">CARTUCHOS</button>' +
              '<button onclick="state.homeSagaView=\'compact\'; render();" class="px-2.5 py-1 rounded-sm transition ' + (!isCartridgeView ? 'bg-[#d4b46a] text-[#141006] font-bold' : 'text-slate-400 hover:text-slate-100') + '">COMPACTA</button>' +
            '</div>' +
          '</div>' +
          '<div class="space-y-6">' + erasHtml + '</div>' +
          ogVariantsShelfHtml +
        '</section>' +

        // 4. MUSEO DE COLECCIONISMO (VITRINA FÍSICA) + SECRETOS PENDIENTES
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">' +
          '<section class="lg:col-span-8 museum-gold-stage border rounded-sm p-6 space-y-4">' +
            '<div class="flex flex-wrap items-end justify-between gap-2 border-b border-[#d4b46a]/20 pb-3">' +
              '<div>' +
                '<div class="font-mono text-[10px] font-semibold text-[#d4b46a] uppercase tracking-[0.22em]">MUSEO DE COLECCIONISMO // ARCHIVO GLOBAL</div>' +
                '<h2 class="font-editorial text-xl font-bold text-slate-50 mt-0.5">Ediciones Físicas &amp; Cajas Limitadas (' + COLLECTION_DB.games.length + ' Títulos)</h2>' +
              '</div>' +
              '<button onclick="navigate(\'collection\')" class="px-4 py-1.5 bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006] rounded-sm font-mono text-[11px] font-bold tracking-[0.14em] transition">ABRIR VITRINA →</button>' +
            '</div>' +
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">' + museumCardsHtml + '</div>' +
          '</section>' +

          '<section class="lg:col-span-4 bg-[#0b0e16] border border-slate-800/90 rounded-sm p-6 flex flex-col justify-between gap-4">' +
            '<div class="space-y-3.5">' +
              '<div class="flex items-end justify-between gap-2 border-b border-slate-800/80 pb-3">' +
                '<div>' +
                  '<div class="font-mono text-[10px] font-semibold text-[#d4b46a] uppercase tracking-[0.2em]">ARCHIVO DE SECRETOS</div>' +
                  '<h2 class="font-editorial text-xl font-bold text-slate-50 mt-0.5">' + escHtml(g.shortCode) + '</h2>' +
                '</div>' +
                '<span class="font-mono text-xs font-bold text-[#d4b46a] tabular-nums">' + secretsDone + '/' + secretsList.length + '</span>' +
              '</div>' +
              '<div class="w-full h-1 bg-[#05070c] overflow-hidden"><div class="h-full bg-[#d4b46a]" style="width:' + secretsPct + '%"></div></div>' +
              '<div class="space-y-2.5">' + pendingHtml + '</div>' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-2">' +
              '<button onclick="navigate(\'secrets\')" class="py-2 bg-[#121724] hover:border-[#d4b46a] text-[#e8ce8a] border border-[#d4b46a]/40 rounded-sm font-mono text-[10px] font-bold tracking-wider transition">SECRETOS →</button>' +
              '<button onclick="navigate(\'walkthrough\')" class="py-2 bg-[#0e121b] hover:border-slate-500 text-slate-200 border border-slate-700 rounded-sm font-mono text-[10px] font-bold tracking-wider transition">GUÍA →</button>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>'
    );
  }

  function renderUnitsCatalog() {
    var g = getGame();
    var q = state.unitFilter.trim().toLowerCase();
    var list = g.units.filter(function (u) {
      return !q || (u.name + ' ' + u.code + ' ' + u.type + ' ' + (u.jp || '') + ' ' + (u.aliases || []).join(' ')).toLowerCase().indexOf(q) !== -1;
    });

    var cards = list.map(function (u) {
      var asset = getAssetRecord(g.id, 'unit', u.id);
      var fav = !!state.favorites[g.id + ':unit:' + u.id];
    var isRealU = !!(asset && asset.realScale);
      var has3dU = !!(MODELS_3D_DB[g.id + ':unit:' + u.id] || state.localGlbUrls[g.id + ':unit:' + u.id]);
      var visual = asset
        ? '<img src="' + escAttr(asset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(u.name) + '" class="' + (isRealU ? 'w-full h-full object-cover object-top' : 'max-h-36 object-contain p-2') + '"/>'
        : '<span class="font-mono text-[10px] text-slate-500 border border-dashed border-hangar-border px-2 py-1 rounded">PLACEHOLDER</span>';
      return (
        '<article class="mecha-card-hover bg-[#101625] border border-hangar-border border-b-2 hover:border-b-[#d4b46a] hover:border-sky-400/60 p-4 flex flex-col justify-between gap-3">' +
          '<div>' +
            '<div class="flex items-center justify-between gap-2 mb-2">' +
              '<span class="font-mono text-[10px] text-sky-400">' + escHtml(u.code) + '</span>' +
              '<div class="flex items-center gap-1.5">' + (has3dU ? '<span class="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-sky-500/20 border border-sky-400/70 text-sky-300">3D 360°</span>' : '') + (isRealU ? '<span class="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-[#d4b46a] text-[#141006]">REAL-SCALE</span>' : (asset && asset.hasAltReal ? '<span class="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-[#070b14] border border-[#d4b46a]/70 text-[#e8ce8a]">+ REAL-SCALE</span>' : getVerificationBadgeHtml(u.status))) + (fav ? '<span class="text-amber-400 text-xs">★</span>' : '') + '</div>' +
            '</div>' +
            '<div class="h-40 bg-radar-bay border border-hangar-border/70 flex items-center justify-center mb-3 overflow-hidden">' + visual + '</div>' +
            '<h3 class="text-lg font-bold text-slate-100">' + escHtml(u.name) + '</h3>' +
            '<div class="text-xs text-slate-400 font-body">' + escHtml(u.type) + ' · ' + escHtml(u.faction) + '</div>' +
          '</div>' +
          '<div class="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px] bg-[#090d14] p-2 rounded border border-hangar-border/70 tabular-nums">' +
            '<div><span class="text-slate-500 block">HP</span>' + u.stats.hp + '</div>' +
            '<div><span class="text-slate-500 block">EN</span>' + u.stats.en + '</div>' +
            '<div><span class="text-slate-500 block">MOV</span>' + u.stats.move + '</div>' +
          '</div>' +
          '<button onclick="navigate(\'unit-detail\', \'' + u.id + '\')" class="w-full py-1.5 rounded bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-300 font-mono text-xs font-bold transition">ABRIR EXPEDIENTE →</button>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
          '<div><div class="font-mono text-[11px] text-sky-400">' + g.shortCode + ' ' + escHtml(g.platform).toUpperCase() + ' // HANGAR</div><h2 class="text-2xl font-bold">Unidades y Mechas (' + list.length + ')</h2></div>' +
          '<input type="text" value="' + escAttr(state.unitFilter) + '" oninput="state.unitFilter=this.value; render();" placeholder="Filtrar mecha, código, JP..." class="bg-hangar-panel border border-hangar-border focus:border-sky-400 rounded px-3 py-1.5 text-sm text-slate-100 outline-none w-full sm:w-64"/>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' + (cards || '<div class="text-xs font-mono text-slate-500">Sin coincidencias</div>') + '</div>' +
      '</div>'
    );
  }

  function getUnitHotspots(u) {
    var baseId = u.id.replace(/-(srw2|srw3|og2)$/i, '');
    if (WEAPON_HOTSPOTS[u.id]) return WEAPON_HOTSPOTS[u.id];
    if (WEAPON_HOTSPOTS[baseId]) return WEAPON_HOTSPOTS[baseId];
    // Fallback inteligente desde las armas reales de la unidad
    var defaultCoords = [
      { x: 48, y: 18, zone: 'Unidad Craneal / Sensores' },
      { x: 24, y: 42, zone: 'Armamento Derecho' },
      { x: 74, y: 42, zone: 'Armamento Izquierdo' },
      { x: 50, y: 34, zone: 'Núcleo Torácico / Energía' },
      { x: 50, y: 62, zone: 'Propulsores / Tren Inferior' }
    ];
    return (u.weapons || []).slice(0, 5).map(function (w, idx) {
      var c = defaultCoords[idx % defaultCoords.length];
      return {
        id: 'auto-wp-' + idx,
        weaponMatch: w.name,
        partName: w.name,
        x: c.x, y: c.y, zoom: 2.0,
        zone: c.zone,
        engineering: 'Sistema ofensivo integrado en ' + u.name + '. Consulta sus parámetros tácticos verificados en el panel de telemetría.'
      };
    });
  }

  function matchWeaponForHotspot(u, hs) {
    if (!u || !u.weapons || !u.weapons.length || !hs) return null;
    var m = (hs.weaponMatch || hs.partName || '').toLowerCase();
    var exact = u.weapons.find(function (w) { return w.name.toLowerCase().indexOf(m) !== -1; });
    if (exact) return exact;
    var firstWord = m.split(/\s+/)[0];
    if (firstWord && firstWord.length > 2) {
      var partial = u.weapons.find(function (w) { return w.name.toLowerCase().indexOf(firstWord) !== -1; });
      if (partial) return partial;
    }
    return u.weapons[0];
  }

  function toggleInspectDeck(tab) {
    if (tab && (!state.inspectOpen || state.inspectTab !== tab)) {
      state.inspectOpen = true;
      state.inspectTab = tab;
    } else {
      state.inspectOpen = !state.inspectOpen;
    }
    if (!state.inspectOpen) state.inspectHotspotId = null;
    render();
  }

  function setInspectTab(tab) {
    state.inspectTab = tab;
    render();
  }

  function selectInspectHotspot(hid) {
    state.inspectHotspotId = (state.inspectHotspotId === hid) ? null : hid;
    render();
  }

  function handleLocalGlbUpload(favKey, input) {
    var file = input && input.files && input.files[0];
    if (!file) return;
    if (state.localGlbUrls[favKey]) {
      try { URL.revokeObjectURL(state.localGlbUrls[favKey]); } catch (e) {}
    }
    state.localGlbUrls[favKey] = URL.createObjectURL(file);
    state.inspectOpen = true;
    state.inspectTab = '3d';
    showToast('Modelo 3D cargado: ' + file.name);
    render();
  }

  function clearLocalGlb(favKey) {
    if (state.localGlbUrls[favKey]) {
      try { URL.revokeObjectURL(state.localGlbUrls[favKey]); } catch (e) {}
      delete state.localGlbUrls[favKey];
    }
    render();
  }

  function toggle3dAutoRotate() {
    state.inspectAutoRotate = !state.inspectAutoRotate;
    render();
  }

  function renderUnitInspectDeck(g, u, asset, favKey, wpMult) {
    if (!state.inspectOpen) return '';
    var hotspots = getUnitHotspots(u);
    var activeHs = hotspots.find(function (h) { return h.id === state.inspectHotspotId; }) || null;
    var matchedWeapon = activeHs ? matchWeaponForHotspot(u, activeHs) : null;
    var modelMeta = MODELS_3D_DB[favKey] || {};
    var glbUrl = state.localGlbUrls[favKey] || modelMeta.glbUrl || null;
    var sketchfabId = modelMeta.sketchfabId || null;
    var has3dReady = !!(glbUrl || sketchfabId);

    // En modo inspección preferimos el arte Real-Scale si está disponible (o el activo)
    var inspectImgUrl = asset ? (asset.hasAltReal && state.artMode === 'real' ? asset.altRealUrl : (asset.hasAltReal ? asset.altRealUrl : asset.dataUrl)) : '';
    var usingRealInInspect = !!(asset && asset.hasAltReal && inspectImgUrl === asset.altRealUrl);
    if (asset && state.artMode === 'official' && !usingRealInInspect) {
      inspectImgUrl = asset.dataUrl;
    }

    // Cálculo de transformación suave de cámara al hacer clic en un hotspot
    var camScale = activeHs ? (activeHs.zoom || 2.15) : 1;
    var camTx = activeHs ? (50 - activeHs.x) * (camScale - 1) * 0.72 : 0;
    var camTy = activeHs ? (50 - activeHs.y) * (camScale - 1) * 0.72 : 0;

    var pinsHtml = hotspots.map(function (h, i) {
      var isAct = activeHs && activeHs.id === h.id;
      var num = (i + 1) < 10 ? ('0' + (i + 1)) : String(i + 1);
      return (
        '<button onclick="selectInspectHotspot(\'' + h.id + '\')" title="' + escAttr(h.partName) + '" style="left:' + h.x + '%; top:' + h.y + '%; transform:translate(-50%,-50%);" class="absolute z-20 group focus:outline-none">' +
          '<span class="weapon-hotspot-ring absolute inset-0 w-7 h-7 rounded-full border ' + (isAct ? 'border-[#d4b46a]' : 'border-sky-400') + ' pointer-events-none" style="left:50%; top:50%;"></span>' +
          '<span class="relative flex items-center justify-center w-7 h-7 rounded-full font-mono text-[10px] font-extrabold border-2 shadow-lg transition ' + (isAct ? 'bg-[#d4b46a] border-white text-white scale-110' : 'bg-[#070b14]/90 border-sky-400 text-sky-300 group-hover:bg-sky-400 group-hover:text-[#05121f]') + '">' + num + '</span>' +
        '</button>'
      );
    }).join('');

    var viewportHtml = '';
    if (state.inspectTab === '3d') {
      if (glbUrl) {
        var hs3dMap = modelMeta.hotspots3d || {};
        var active3d = activeHs && hs3dMap[activeHs.id] ? hs3dMap[activeHs.id] : null;
        var mvOrbit = active3d ? active3d.orbit : '-24deg 78deg 7.4m';
        var mvTarget = active3d ? active3d.target : '0m 1.65m 0m';
        var hs3dSlots = hotspots.map(function (h, i) {
          var cfg = hs3dMap[h.id];
          if (!cfg) return '';
          var isAct = activeHs && activeHs.id === h.id;
          var num = (i + 1) < 10 ? ('0' + (i + 1)) : String(i + 1);
          return (
            '<button slot="hotspot-' + h.id + '" data-position="' + cfg.pos + '" data-normal="' + cfg.normal + '" onclick="selectInspectHotspot(\'' + h.id + '\')" title="' + escAttr(h.partName) + '" class="px-1.5 py-0.5 rounded-full font-mono text-[10px] font-extrabold border-2 shadow-lg transition cursor-pointer ' + (isAct ? 'bg-[#d4b46a] border-white text-white scale-110' : 'bg-[#070b14]/90 border-sky-400 text-sky-300 hover:bg-sky-400 hover:text-[#05121f]') + '">' + num + '</button>'
          );
        }).join('');
        viewportHtml =
          '<div class="h-[460px] lg:h-[520px] bg-[#060912] border border-sky-400/50 relative overflow-hidden">' +
            '<model-viewer id="srw-model-viewer" src="' + escAttr(glbUrl) + '" alt="' + escAttr(u.name) + ' 3D" camera-controls ' + (state.inspectAutoRotate && !active3d ? 'auto-rotate ' : '') + 'camera-orbit="' + mvOrbit + '" camera-target="' + mvTarget + '" shadow-intensity="1.1" exposure="1.25" interaction-prompt="auto">' + hs3dSlots + '</model-viewer>' +
            '<div class="absolute top-3 left-3 flex flex-wrap items-center gap-2 font-mono text-[10px] z-10">' +
              '<span class="px-2 py-1 bg-[#d4b46a] text-[#141006] font-bold">MODELO 3D PBR · ' + escHtml(modelMeta.author || 'LOCAL .GLB') + '</span>' +
              '<button onclick="toggle3dAutoRotate()" class="px-2 py-1 bg-[#070b14]/90 border border-sky-400/50 text-sky-300 hover:text-white transition">AUTO-GIRO: ' + (state.inspectAutoRotate ? 'ON' : 'OFF') + '</button>' +
              (active3d ? '<button onclick="selectInspectHotspot(null)" class="px-2.5 py-1 bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006] font-extrabold transition">VISTA GENERAL 3D</button>' : '') +
            '</div>' +
            '<div class="absolute bottom-3 left-3 font-mono text-[10px] text-slate-400 bg-[#070b14]/80 px-2 py-1 border border-hangar-border/70 z-10 hidden sm:block">Arrastra: rotar 360° · Rueda: zoom · Clic en número: enfocar arma</div>' +
            '<div class="absolute bottom-3 right-3 flex items-center gap-2 font-mono text-[10px] z-10">' +
              '<label class="px-2.5 py-1 bg-[#131a2b] hover:bg-sky-400 text-sky-300 hover:text-[#05121f] border border-sky-400/60 cursor-pointer font-bold transition">CAMBIAR .GLB<input type="file" accept=".glb,.gltf" onchange="handleLocalGlbUpload(\'' + favKey + '\', this)" class="hidden"/></label>' +
              (state.localGlbUrls[favKey] ? '<button onclick="clearLocalGlb(\'' + favKey + '\')" class="px-2.5 py-1 bg-[#070b14]/90 border border-rose-500/50 text-rose-300 hover:text-white">QUITAR</button>' : '') +
            '</div>' +
          '</div>';
      } else if (sketchfabId) {
        viewportHtml =
          '<div class="h-[460px] lg:h-[520px] bg-[#060912] border border-sky-400/50 flex flex-col overflow-hidden">' +
            '<div class="flex-1 relative bg-black">' +
              '<iframe id="srw-sketchfab-iframe" title="' + escAttr(modelMeta.title || u.name) + ' — Modelo 3D" class="w-full h-full" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" src="https://sketchfab.com/models/' + escAttr(sketchfabId) + '/embed?autostart=1&ui_theme=dark&ui_hint=2&dnt=1"></iframe>' +
            '</div>' +
            '<div class="px-3 py-2 bg-[#0b101d] border-t border-hangar-border flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">' +
              '<div class="text-slate-300 truncate"><span class="text-sky-400 font-bold">3D 360°:</span> ' + escHtml(modelMeta.title || u.name) + ' · por <span class="text-[#d4b46a]">' + escHtml(modelMeta.author || 'Sketchfab') + '</span></div>' +
              '<div class="flex items-center gap-2 shrink-0">' +
                '<a href="' + escAttr(modelMeta.url || ('https://sketchfab.com/3d-models/' + sketchfabId)) + '" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-white">SKETCHFAB ↗</a>' +
                '<label class="px-2 py-0.5 bg-[#161f33] hover:bg-[#d4b46a] text-slate-200 hover:text-white border border-hangar-border cursor-pointer font-bold transition">+ .GLB LOCAL<input type="file" accept=".glb,.gltf" onchange="handleLocalGlbUpload(\'' + favKey + '\', this)" class="hidden"/></label>' +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        viewportHtml =
          '<div class="h-[460px] lg:h-[520px] bg-radar-bay border border-dashed border-sky-400/50 flex flex-col items-center justify-center p-6 text-center space-y-4">' +
            '<div class="w-16 h-16 rounded-full bg-sky-500/10 border-2 border-sky-400/60 flex items-center justify-center font-mono text-xl font-extrabold text-sky-300">3D</div>' +
            '<div class="space-y-1.5 max-w-md">' +
              '<div class="font-mono text-xs font-bold text-[#d4b46a] uppercase tracking-widest">HANGAR 3D LISTO PARA MODELOS .GLB (FASE 1)</div>' +
              '<h4 class="text-xl font-extrabold text-white">Inspección 360° de ' + escHtml(u.name) + '</h4>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">Aún no hay un archivo <code class="text-sky-300">.glb</code> asignado a esta unidad. Puedes cargar ahora mismo cualquier modelo 3D (<code class="text-sky-300">.glb / .gltf</code>) generado con Meshy, Tripo3D, Hunyuan3D o Blender para rotarlo 360° con iluminación PBR de hangar.</p>' +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
              '<label class="px-4 py-2 bg-[#d4b46a] hover:bg-sky-400 text-white hover:text-[#05121f] rounded-sm font-mono text-xs font-extrabold cursor-pointer transition"><span class="block ">+ CARGAR MODELO .GLB</span><input type="file" accept=".glb,.gltf" onchange="handleLocalGlbUpload(\'' + favKey + '\', this)" class="hidden"/></label>' +
              '<button onclick="setInspectTab(\'hotspots\')" class="px-4 py-2 bg-[#161f33] hover:bg-sky-400 text-sky-300 hover:text-[#05121f] border border-sky-400/60 rounded-sm font-mono text-xs font-bold transition"><span class="block ">USAR INSPECCIÓN DE ARMAS →</span></button>' +
            '</div>' +
            '<div class="font-mono text-[10px] text-slate-400 pt-2">Ruta local soportada: <span class="text-sky-300">assets/models/' + escHtml(u.id) + '.glb</span> · Fase 2: Integración Sketchfab 3D</div>' +
          '</div>';
      }
    } else {
      viewportHtml =
        '<div class="h-[460px] lg:h-[520px] bg-[#060912] border border-sky-400/40 relative overflow-hidden flex items-center justify-center">' +
          '<div class="relative h-full aspect-[3/4] max-w-full flex items-center justify-center transition-transform duration-500 ease-out" style="transform: translate(' + camTx.toFixed(1) + '%, ' + camTy.toFixed(1) + '%) scale(' + camScale.toFixed(2) + ');">' +
            (inspectImgUrl ? '<img src="' + escAttr(inspectImgUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(u.name) + '" class="w-full h-full object-contain select-none pointer-events-none"/>' : '<span class="font-mono text-xs text-slate-500">SIN IMAGEN</span>') +
            pinsHtml +
          '</div>' +
          '<div class="absolute top-3 left-3 flex flex-wrap items-center gap-2 z-30 font-mono text-[10px]">' +
            '<span class="px-2 py-1 bg-[#070b14]/90 border border-sky-400/60 text-sky-300 font-bold">HOTSPOTS INTERACTIVOS (' + hotspots.length + ')</span>' +
            (activeHs ? '<button onclick="selectInspectHotspot(null)" class="px-2.5 py-1 bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006] font-extrabold transition">VISTA GENERAL (1x)</button>' : '<span class="px-2 py-1 bg-[#070b14]/80 text-slate-400">Haz clic en un número para hacer zoom al arma</span>') +
          '</div>' +
        '</div>';
    }

    var weaponStatsHtml = matchedWeapon ? (
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs tabular-nums pt-2">' +
        '<div class="bg-[#070b14] border border-hangar-border p-2"><span class="block text-[9px] text-slate-500">ATK (SIM)</span><strong class="text-amber-300 text-sm">' + Math.round(matchedWeapon.atk * wpMult) + '</strong></div>' +
        '<div class="bg-[#070b14] border border-hangar-border p-2"><span class="block text-[9px] text-slate-500">RANGO</span><strong class="text-sky-300 text-sm">' + escHtml(matchedWeapon.range) + '</strong></div>' +
        '<div class="bg-[#070b14] border border-hangar-border p-2"><span class="block text-[9px] text-slate-500">COSTE</span><strong class="text-slate-200 text-sm">' + escHtml(matchedWeapon.cost) + '</strong></div>' +
        '<div class="bg-[#070b14] border border-hangar-border p-2"><span class="block text-[9px] text-slate-500">MORAL</span><strong class="text-violet-300 text-sm">' + escHtml(matchedWeapon.will) + '</strong></div>' +
      '</div>' +
      '<div class="flex flex-wrap gap-1.5 pt-1">' +
        (matchedWeapon.tags || []).map(function (t) {
          var b = WEAPON_BADGES[t] || { label: t, cls: 'bg-slate-800 text-slate-300 border-slate-600' };
          return '<span class="px-1.5 py-0.5 rounded font-mono text-[10px] border ' + b.cls + '">' + escHtml(b.label) + ' · ' + escHtml(b.name || t) + '</span>';
        }).join('') +
      '</div>'
    ) : '';

    var detailCardHtml = activeHs ? (
      '<div class="bg-[#0b101d] border-l-4 border-[#d4b46a] p-4 space-y-2.5">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="font-mono text-[10px] font-bold text-[#e8ce8a] uppercase tracking-wider">' + escHtml(activeHs.zone) + '</span>' +
          '<span class="font-mono text-[10px] text-sky-300">ZOOM ' + (activeHs.zoom || 2.1).toFixed(1) + 'x</span>' +
        '</div>' +
        '<h4 class="text-lg font-extrabold text-white leading-tight">' + escHtml(activeHs.partName) + '</h4>' +
        '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(activeHs.engineering) + '</p>' +
        weaponStatsHtml +
      '</div>'
    ) : (
      '<div class="bg-[#0b101d] border-l-4 border-sky-400 p-4 space-y-1.5">' +
        '<div class="font-mono text-[10px] font-bold text-sky-300 uppercase tracking-wider">MODO INSPECCIÓN ACTIVO</div>' +
        '<h4 class="text-base font-bold text-white">Selecciona un componente o arma</h4>' +
        '<p class="text-xs text-slate-400 font-body">Haz clic en cualquier punto numerado sobre el mecha o en la lista inferior para acercar la cámara e inspeccionar su ingeniería y estadísticas reales de combate.</p>' +
      '</div>'
    );

    var listHtml = hotspots.map(function (h, i) {
      var isAct = activeHs && activeHs.id === h.id;
      var num = (i + 1) < 10 ? ('0' + (i + 1)) : String(i + 1);
      return (
        '<button onclick="selectInspectHotspot(\'' + h.id + '\')" class="w-full text-left px-3 py-2 border transition flex items-center justify-between gap-2 ' + (isAct ? 'bg-[#d4b46a]/20 border-[#d4b46a] text-white' : 'bg-[#0b101d] border-hangar-border hover:border-sky-400/60 text-slate-300') + '">' +
          '<div class="flex items-center gap-2.5 min-w-0">' +
            '<span class="font-mono text-[10px] font-extrabold px-1.5 py-0.5 ' + (isAct ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#161f33] text-sky-300') + '">' + num + '</span>' +
            '<div class="min-w-0"><div class="text-xs font-bold truncate">' + escHtml(h.partName) + '</div><div class="font-mono text-[9px] text-slate-400 truncate">' + escHtml(h.zone) + '</div></div>' +
          '</div>' +
          '<span class="font-mono text-[10px] ' + (isAct ? 'text-[#d4b46a]' : 'text-slate-500') + '">' + (isAct ? 'ACTIVO' : 'VER →') + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<section class="bg-[#090d16] border-2 border-sky-400/50 p-5 space-y-4 shadow-2xl">' +
        '<div class="flex flex-wrap items-center justify-between gap-3 border-b border-hangar-border pb-3">' +
          '<div>' +
            '<div class="font-mono text-[10px] font-bold text-[#d4b46a] uppercase tracking-widest">SUITE DE INSPECCIÓN TÁCTICA // ' + escHtml(u.code) + '</div>' +
            '<h3 class="text-xl font-extrabold text-white">Inspección de Armamento y Visor 3D — ' + escHtml(u.name) + '</h3>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2 font-mono text-xs">' +
            '<button onclick="setInspectTab(\'hotspots\')" class="px-3 py-1.5 border rounded-sm font-bold transition ' + (state.inspectTab === 'hotspots' ? 'bg-sky-400 text-[#05121f] border-sky-300' : 'bg-[#131a2b] text-slate-300 border-hangar-border hover:border-sky-400') + '"><span class="block ">ARMAS (HOTSPOTS)</span></button>' +
            '<button onclick="setInspectTab(\'3d\')" class="px-3 py-1.5 border rounded-sm font-bold transition ' + (state.inspectTab === '3d' ? 'bg-[#d4b46a] text-[#141006] border-[#e5c983]' : 'bg-[#131a2b] text-slate-300 border-hangar-border hover:border-[#d4b46a]') + '"><span class="block ">' + (has3dReady ? '● VISOR 3D (360°)' : 'VISOR 3D (.GLB)') + '</span></button>' +
            '<button onclick="toggleInspectDeck()" class="px-2.5 py-1.5 bg-hangar-card border border-hangar-border text-slate-300 hover:text-white">CERRAR ✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">' +
          '<div class="lg:col-span-7">' + viewportHtml + '</div>' +
          '<div class="lg:col-span-5 flex flex-col justify-between gap-3">' +
            detailCardHtml +
            '<div class="space-y-1.5 flex-1 overflow-y-auto max-h-[260px] pr-1">' +
              '<div class="font-mono text-[10px] text-slate-400 uppercase tracking-wider">PUNTOS DE INSPECCIÓN (' + hotspots.length + ')</div>' +
              listHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderUnitDetail(unitId) {
    var g = getGame();
    var u = g.units.find(function (x) { return x.id === unitId; }) || g.units[0];
    var asset = getAssetRecord(g.id, 'unit', u.id);
    var favKey = g.id + ':unit:' + u.id;
    var fav = !!state.favorites[favKey];

    var maxBars = state.specialModeSim && g.hasSpecialMode ? 15 : g.maxUpgradeBars;
    var hpSim = Math.round(u.stats.hp * (1 + state.upgradeBars.hp * 0.08));
    var enSim = Math.round(u.stats.en * (1 + state.upgradeBars.en * 0.08));
    var armSim = Math.round(u.stats.armor * (1 + state.upgradeBars.armor * 0.08));
    var mobSim = Math.round(u.stats.mob * (1 + state.upgradeBars.mob * 0.06));
    var wpMult = 1 + state.upgradeBars.weapon * 0.10;

    var bayBgCls = state.bayBg === 'dark' ? 'bay-bg-dark' : (state.bayBg === 'checker' ? 'bay-bg-checker' : 'bg-radar-bay');
    var isSpriteOnly = asset && asset.kind && asset.kind.indexOf('sprite') !== -1;
    var isRealDet = !!(asset && asset.realScale);
    var spriteEl = asset
      ? '<img src="' + escAttr(asset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(u.name) + '" onclick="openMediaModal(\'' + favKey + '\')" title="Clic para ampliar" class="' + (isRealDet ? 'w-full h-full max-h-[430px] object-cover object-top rounded cursor-zoom-in transition-transform duration-300 hover:scale-[1.03]' : (isSpriteOnly ? 'pixel-art cursor-zoom-in object-contain' : 'max-h-[390px] max-w-full cursor-zoom-in transition-transform duration-200 hover:scale-[1.03] object-contain')) + '"' + (isSpriteOnly ? ' style="height:' + (state.bayScale * 96) + 'px"' : '') + '/>'
      : '<div class="text-center space-y-1"><div class="font-mono text-xs text-amber-300 border border-dashed border-amber-400/50 px-3 py-1.5 rounded">PLACEHOLDER WIREFRAME</div><div class="font-mono text-[10px] text-slate-500">Carga sprite en Media DB Pro</div></div>';

    function terrainBadge(lbl, rank) {
      var r = rank || '-';
      var cls = r === 'S' ? 'text-amber-300 border-amber-400/50 bg-amber-500/15'
        : (r === 'A' ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
        : (r === 'B' ? 'text-sky-300 border-sky-500/40 bg-sky-500/10'
        : 'text-slate-400 border-hangar-border bg-[#090d14]'));
      return '<div class="px-2 py-1 rounded border text-center font-mono ' + cls + '"><span class="block text-[9px] opacity-75">' + lbl + '</span><strong class="text-xs">' + escHtml(r) + '</strong></div>';
    }

    var assignedPilot = u.pilotId ? g.pilots.find(function (px) { return px.id === u.pilotId; }) : null;
    var hist = u.history || UNIT_HISTORY[g.id + ':' + u.id] || null;
    var historyHtml =
      '<section class="bg-hangar-panel border border-sky-500/35 rounded-lg p-6 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
          '<div>' +
            '<div class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">ARCHIVO HISTÓRICO Y LEGADO // GUARDIANES DEL CONOCIMIENTO</div>' +
            '<h3 class="text-xl font-bold text-slate-100">Historia y Desarrollo de ' + escHtml(u.name) + '</h3>' +
          '</div>' +
          (hist && hist.debut ? renderDebutBadge(hist.debut) : '') +
        '</div>' +
        renderBgmBox(u.id, u.name) +
        '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(u.lore) + '</p>' +
        (hist ? (
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">' +
            '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-sky-400 uppercase font-bold tracking-wider">ORIGEN Y DESARROLLO TÉCNICO</div>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(hist.development) + '</p>' +
            '</div>' +
            '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-amber-300 uppercase font-bold tracking-wider">PAPEL EN LA CAMPAÑA ' + g.shortCode + '</div>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(hist.campaignRole) + '</p>' +
            '</div>' +
            '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-violet-300 uppercase font-bold tracking-wider">LEGADO EN SUPER ROBOT WARS</div>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(hist.sagaLegacy) + '</p>' +
            '</div>' +
          '</div>'
        ) : '') +
      '</section>';

    var wepRows = u.weapons.map(function (w) {
      var tagsHtml = (w.tags || []).map(function (t) {
        var b = WEAPON_BADGES[t] || { label: t, cls: 'bg-slate-800 text-slate-300 border-slate-600' };
        return '<span class="px-1 py-0.5 rounded font-mono text-[9px] border ' + b.cls + '">' + escHtml(b.label) + '</span>';
      }).join(' ');
      return (
        '<tr class="border-b border-hangar-border/60 text-xs font-mono tabular-nums">' +
          '<td class="py-2 pr-3 font-sans font-bold text-slate-100">' + escHtml(w.name) + '</td>' +
          '<td class="py-2 px-2">' + tagsHtml + '</td>' +
          '<td class="py-2 px-2 text-amber-300 font-bold">' + Math.round(w.atk * wpMult) + '</td>' +
          '<td class="py-2 px-2 text-sky-300">' + escHtml(w.range) + '</td>' +
          '<td class="py-2 px-2 text-slate-300">' + escHtml(w.cost) + '</td>' +
          '<td class="py-2 pl-2 text-slate-400">' + escHtml(w.will) + '</td>' +
        '</tr>'
      );
    }).join('');

    var rec = UNIT_REC[g.id + ':' + u.id];
    var recHtml = rec ? (
      '<section class="bg-hangar-panel border border-emerald-500/40 rounded-lg p-5 space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div><div class="font-mono text-[10px] text-emerald-400 uppercase">RECOMENDACIÓN VETERANA GBA</div><h3 class="text-lg font-bold">Qué Mejorar y Por Qué</h3></div>' +
          '<span class="font-mono text-xs px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold">' + escHtml(rec.priority) + '</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
          rec.upgrades.map(function (up) {
            return '<div class="bg-[#0b101b] border border-hangar-border rounded p-3"><div class="font-mono text-xs font-bold text-amber-300">' + escHtml(up.stat) + '</div><p class="text-xs text-slate-300 font-body mt-1">' + escHtml(up.why) + '</p></div>';
          }).join('') +
        '</div>' +
        '<div class="text-xs font-body text-sky-200 bg-[#090d14] border-l-2 border-sky-400 pl-3 py-2"><strong>Partes / W-Gauge:</strong> ' + escHtml(rec.parts) + '</div>' +
        '<div class="text-xs font-body text-emerald-200"><strong>Veredicto:</strong> ' + escHtml(rec.verdict) + '</div>' +
      '</section>'
    ) : '';

    var pilotLink = u.pilotId
      ? '<button onclick="navigate(\'pilot-detail\', \'' + u.pilotId + '\')" class="px-3 py-1.5 rounded bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-xs font-bold">PILOTO ASIGNADO →</button>'
      : '';

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<button onclick="navigate(\'units\')" class="font-mono text-xs text-sky-400 hover:underline">← VOLVER AL HANGAR</button>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<button onclick="toggleInspectDeck(\'' + ((MODELS_3D_DB[favKey] || state.localGlbUrls[favKey]) ? '3d' : 'hotspots') + '\')" class="px-3.5 py-1.5 rounded-sm font-mono text-xs font-extrabold transition ' + (state.inspectOpen ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006]') + '"><span class="block ">' + ((MODELS_3D_DB[favKey] || state.localGlbUrls[favKey]) ? '⚡ VER EN 3D 360° / ARMAS' : '⚡ INSPECCIÓN 3D / ARMAS') + '</span></button>' +
            pilotLink +
            '<button onclick="toggleFavorite(\'' + favKey + '\')" class="px-3 py-1.5 rounded border font-mono text-xs ' + (fav ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-hangar-panel border-hangar-border text-slate-300') + '">' + (fav ? '★ FAVORITO' : '☆ FAVORITO') + '</button>' +
          '</div>' +
        '</div>' +

        renderUnitInspectDeck(g, u, asset, favKey, wpMult) +

        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-6 dossier-header-stripe grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">' +
          '<div class="lg:col-span-7 space-y-4 flex flex-col justify-between">' +
            '<div class="space-y-3">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="font-mono text-xs px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">' + escHtml(u.code) + '</span>' +
                getVerificationBadgeHtml(u.status) +
                (u.jp ? '<span class="font-mono text-[11px] text-slate-400">' + escHtml(u.jp) + '</span>' : '') +
              '</div>' +
              '<div>' +
                '<h1 class="text-3xl sm:text-4xl font-bold text-slate-100 leading-tight">' + escHtml(u.name) + '</h1>' +
                ((u.romaji || (u.aliases && u.aliases.length)) ? '<div class="text-xs font-mono text-slate-400 mt-0.5">' + escHtml([u.romaji].concat(u.aliases || []).filter(Boolean).join(' · ')) + '</div>' : '') +
              '</div>' +

              '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-[#0b101b] border border-hangar-border rounded-lg p-3">' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">CLASIFICACIÓN</span><span class="font-semibold text-slate-200">' + escHtml(u.type) + '</span></div>' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">FACCIÓN</span><span class="font-semibold text-sky-300">' + escHtml(u.faction) + '</span></div>' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">DIMENSIONES</span><span class="font-mono text-slate-200">' + escHtml(u.height || '-') + ' / ' + escHtml(u.weight || '-') + '</span></div>' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">TAMAÑO / PILOTO</span><span class="font-mono text-emerald-300">' + escHtml(u.stats.size || 'M') + (assignedPilot ? ' · ' + escHtml(assignedPilot.name.split(' ')[0]) : '') + '</span></div>' +
              '</div>' +

              '<div class="grid grid-cols-4 gap-2">' +
                terrainBadge('AIRE', u.terrain && u.terrain.air) +
                terrainBadge('TIERRA', u.terrain && u.terrain.gnd) +
                terrainBadge('AGUA', u.terrain && u.terrain.wtr) +
                terrainBadge('ESPACIO', u.terrain && u.terrain.spc) +
              '</div>' +

              ((u.specials && u.specials.length) ? '<div class="flex flex-wrap gap-1.5">' + u.specials.map(function (sp) {
                return '<span class="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 font-mono text-[10px] text-sky-200">' + escHtml(sp) + '</span>';
              }).join('') + '</div>' : '') +
            '</div>' +

            '<div class="space-y-3 pt-1">' +
              '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs tabular-nums">' +
                '<div class="bg-[#090d14] border border-hangar-border rounded p-2.5"><span class="text-slate-500 block text-[10px]">HP</span><strong class="text-base text-sky-300">' + hpSim + '</strong></div>' +
                '<div class="bg-[#090d14] border border-hangar-border rounded p-2.5"><span class="text-slate-500 block text-[10px]">EN</span><strong class="text-base text-emerald-300">' + enSim + '</strong></div>' +
                '<div class="bg-[#090d14] border border-hangar-border rounded p-2.5"><span class="text-slate-500 block text-[10px]">ARM</span><strong class="text-base text-amber-300">' + armSim + '</strong></div>' +
                '<div class="bg-[#090d14] border border-hangar-border rounded p-2.5"><span class="text-slate-500 block text-[10px]">MOVIL</span><strong class="text-base text-violet-300">' + mobSim + '</strong></div>' +
                '<div class="bg-[#090d14] border border-hangar-border rounded p-2.5"><span class="text-slate-500 block text-[10px]">' + (getGameFeatures(g).wGauge ? 'MOV / W' : 'MOV') + '</span><strong class="text-base text-slate-100">' + (getGameFeatures(g).wGauge ? (u.stats.move + ' / ' + u.stats.wSpace) : u.stats.move) + '</strong></div>' +
              '</div>' +

              '<div class="bg-[#0b101b] border border-hangar-border rounded p-3 space-y-2">' +
                '<div class="flex items-center justify-between font-mono text-[10px] text-amber-300"><span>SIMULADOR DE MEJORAS (MAX ' + maxBars + ' BARRAS)</span><button onclick="state.upgradeBars={hp:0,en:0,armor:0,mob:0,weapon:0}; render();" class="text-slate-400 hover:text-white">RESET</button></div>' +
                '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px] font-mono">' +
                  ['hp', 'en', 'armor', 'mob', 'weapon'].map(function (k) {
                    return '<label class="block">' + k.toUpperCase() + ' (' + state.upgradeBars[k] + ')<input type="range" min="0" max="' + maxBars + '" value="' + state.upgradeBars[k] + '" oninput="state.upgradeBars.' + k + '=Number(this.value); render();" class="w-full"/></label>';
                  }).join('') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="lg:col-span-5 flex flex-col gap-2.5">' +
            '<div class="flex-1 min-h-[340px] lg:min-h-[420px] ' + bayBgCls + ' rounded-lg border border-sky-500/30 flex items-center justify-center p-4 overflow-hidden relative">' +
              spriteEl +
              (asset && asset.source ? '<span class="absolute bottom-2 left-2.5 font-mono text-[9px] text-slate-400/90 bg-[#090d14]/80 px-2 py-0.5 rounded border border-hangar-border/70">' + escHtml(asset.source) + '</span>' : '') +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">' +
              '<div class="flex gap-1">' +
                '<button onclick="state.bayBg=\'radar\'; render();" class="px-2 py-1 rounded border ' + (state.bayBg === 'radar' ? 'border-sky-400 text-sky-300 bg-sky-500/15' : 'border-hangar-border text-slate-400') + '">RADAR</button>' +
                '<button onclick="state.bayBg=\'dark\'; render();" class="px-2 py-1 rounded border ' + (state.bayBg === 'dark' ? 'border-sky-400 text-sky-300 bg-sky-500/15' : 'border-hangar-border text-slate-400') + '">OSCURO</button>' +
                '<button onclick="state.bayBg=\'checker\'; render();" class="px-2 py-1 rounded border ' + (state.bayBg === 'checker' ? 'border-sky-400 text-sky-300 bg-sky-500/15' : 'border-hangar-border text-slate-400') + '">ALPHA</button>' +
              '</div>' +
              '<div class="flex items-center gap-1.5">' +
                (asset && asset.hasAltReal ? (
                  '<div class="inline-flex rounded border border-[#d4b46a]/60 overflow-hidden">' +
                    '<button onclick="toggleArtMode(\'official\')" class="px-2 py-1 font-bold transition ' + (!isRealDet ? 'bg-sky-400 text-[#05121f]' : 'bg-[#0b101b] text-slate-300 hover:text-white') + '">OFICIAL</button>' +
                    '<button onclick="toggleArtMode(\'real\')" class="px-2 py-1 font-bold transition ' + (isRealDet ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#0b101b] text-[#e8ce8a] hover:text-white') + '">REAL-SCALE</button>' +
                  '</div>'
                ) : '') +
                (asset ? '<button onclick="openMediaModal(\'' + favKey + '\')" class="px-2.5 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-300 font-bold">AMPLIAR [ZOOM]</button>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        historyHtml +
        ((g.id === 'og1' ? OG1_UNIT_DOSSIER[u.id] : (g.id === 'og2' ? OG2_UNIT_DOSSIER[u.id] : null)) ? (function (d) {
          var ogCode = g.id === 'og2' ? 'OG2' : 'OG1';
          var combatLabel = g.id === 'og2' ? 'HISTORIAL DE COMBATE (INSPECTORES / SHADOW-MIRROR / EINST)' : 'HISTORIAL DE COMBATE (GUERRA DC / L5)';
          return (
            '<section class="bg-hangar-panel border border-[#d4b46a]/45 rounded-lg p-6 space-y-4">' +
              '<div class="border-b border-hangar-border/70 pb-3">' +
                '<div class="font-mono text-[10px] text-[#d4b46a] uppercase tracking-widest">EXPEDIENTE TÉCNICO MAESTRO // OFFICIAL PERFECT FILE (' + ogCode + ')</div>' +
                '<h3 class="text-xl font-bold text-[#f6e3b4]">Ingeniería, Especificaciones e Historia Completa</h3>' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded p-3"><span class="block font-mono text-[9px] text-[#d4b46a] uppercase font-bold">FABRICANTE</span><span class="text-slate-200 font-body mt-1 block">' + escHtml(d.manufacturer) + '</span></div>' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded p-3"><span class="block font-mono text-[9px] text-sky-400 uppercase font-bold">PLANTA MOTRIZ / REACTOR</span><span class="text-slate-200 font-body mt-1 block">' + escHtml(d.powerSource) + '</span></div>' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded p-3"><span class="block font-mono text-[9px] text-emerald-400 uppercase font-bold">BLINDAJE / ALEACIÓN</span><span class="text-slate-200 font-body mt-1 block">' + escHtml(d.armor) + '</span></div>' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded p-3"><span class="block font-mono text-[9px] text-violet-300 uppercase font-bold">SISTEMA DE CABINA</span><span class="text-slate-200 font-body mt-1 block">' + escHtml(d.cockpit) + '</span></div>' +
              '</div>' +
              '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs font-body">' +
                '<div class="bg-[#090d14] border border-hangar-border rounded-lg p-4 space-y-1.5"><div class="font-mono text-[10px] text-sky-300 uppercase font-bold">FILOSOFÍA DE DISEÑO E INGENIERÍA</div><p class="text-slate-200 leading-relaxed">' + escHtml(d.engineering) + '</p></div>' +
                '<div class="bg-[#090d14] border border-hangar-border rounded-lg p-4 space-y-1.5"><div class="font-mono text-[10px] text-amber-300 uppercase font-bold">' + combatLabel + '</div><p class="text-slate-200 leading-relaxed">' + escHtml(d.combatRecord) + '</p></div>' +
              '</div>' +
              '<div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-body">' +
                '<div class="bg-[#0b101b] border-l-2 border-[#d4b46a] pl-3 py-2 text-slate-200"><strong class="font-mono text-[10px] text-[#d4b46a] uppercase">ETIMOLOGÍA DEL NOMBRE:</strong> ' + escHtml(d.etymology) + '</div>' +
                '<div class="bg-[#0b101b] border-l-2 border-emerald-400 pl-3 py-2 text-slate-200"><strong class="font-mono text-[10px] text-emerald-400 uppercase">CURIOSIDADES Y EVOLUCIÓN:</strong> ' + escHtml(d.trivia) + '</div>' +
              '</div>' +
            '</section>'
          );
        })(g.id === 'og1' ? OG1_UNIT_DOSSIER[u.id] : OG2_UNIT_DOSSIER[u.id]) : '') +

        (isOgAuditGame() && OG_PERFECT_FILE_PLATES.units[u.id] ? (function (pl) {
          return (
            '<section class="bg-hangar-panel border border-[#d4b46a]/55 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">' +
              '<img src="' + escAttr(pl.img) + '" alt="' + escAttr(pl.label) + '" onclick="openCollectionImageModal(\'' + escAttr(pl.img) + '\', \'' + escAttr(pl.label) + '\', \'SRW OG Official Perfect File (2007) · ' + escAttr(pl.page) + '\')" class="w-36 sm:w-44 rounded border border-[#d4b46a]/55 cursor-zoom-in hover:scale-[1.03] transition shadow-lg shrink-0"/>' +
              '<div class="space-y-2.5 text-xs font-body flex-1">' +
                '<div class="font-mono text-[10px] text-[#d4b46a] uppercase font-bold tracking-wider">LÁMINA DE ARTE Y PLANOS · OFFICIAL PERFECT FILE (2007 · ' + escHtml(pl.page) + ')</div>' +
                '<div class="text-sm font-bold text-[#f6e3b4]">' + escHtml(pl.label) + '</div>' +
                (pl.specs ? '<div class="font-mono text-[10px] px-2.5 py-1 rounded bg-[#0b101b] border border-[#d4b46a]/40 text-sky-300 inline-block">' + escHtml(pl.specs) + '</div>' : '') +
                (pl.jpTranslation ? (
                  '<div class="bg-[#090d14] border-l-2 border-[#d4b46a] rounded-r p-3 space-y-1.5">' +
                    '<div class="flex flex-wrap items-center justify-between gap-1.5">' +
                      '<span class="font-mono text-[9px] text-[#d4b46a] uppercase font-bold tracking-wider">TRADUCCIÓN DE LA LÁMINA JAPONESA (JP → ES)</span>' +
                      (pl.jpName ? '<span class="font-mono text-[10px] text-slate-400">' + escHtml(pl.jpName) + '</span>' : '') +
                    '</div>' +
                    '<p class="text-slate-200 leading-relaxed">' + escHtml(pl.jpTranslation) + '</p>' +
                  '</div>'
                ) : '<p class="text-slate-300 leading-relaxed">Lámina original extraída del libro oficial japonés de Banpresto (2007) con vistas frontal/trasera, bocetos técnicos y especificaciones originales.</p>') +
                '<button onclick="openCollectionImageModal(\'' + escAttr(pl.img) + '\', \'' + escAttr(pl.label) + '\', \'SRW OG Official Perfect File (2007) · ' + escAttr(pl.page) + '\')" class="px-3 py-1.5 rounded bg-[#d4b46a]/20 hover:bg-[#d4b46a]/30 border border-[#d4b46a]/65 text-[#f3dfad] font-mono text-[10px] font-bold transition">INSPECCIONAR LÁMINA EN ZOOM →</button>' +
              '</div>' +
            '</section>'
          );
        })(OG_PERFECT_FILE_PLATES.units[u.id]) : '') +

        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 overflow-x-auto">' +
          '<h3 class="text-lg font-bold mb-3">Armamento Fijo</h3>' +
          '<table class="w-full text-left border-collapse min-w-[520px]">' +
            '<thead><tr class="border-b border-hangar-border font-mono text-[10px] text-slate-400"><th class="pb-2">ARMA</th><th class="pb-2">TAGS</th><th class="pb-2">ATK</th><th class="pb-2">RANGO</th><th class="pb-2">COSTE</th><th class="pb-2">MORAL</th></tr></thead>' +
            '<tbody>' + wepRows + '</tbody>' +
          '</table>' +
        '</section>' +

        recHtml +
        renderSourcesBox(u.sources, u.auditNote) +
      '</div>'
    );
  }

  function getPilotRoleType(p) {
    if (!p) return 'playable';
    if (p.roleType === 'playable' || p.roleType === 'enemy' || p.roleType === 'npc') return p.roleType;
    if (p.spirits && p.spirits.some(function (sp) { return sp && (sp.sp === 'IA' || sp.sp === 0); })) return 'enemy';
    var meta = ((p.faction || '') + ' ' + (p.rank || '') + ' ' + (p.name || '')).toLowerCase();
    if (/\b(jefe|enemigo|antagonista|boss|rival|aerogater)\b/.test(meta) && meta.indexOf('→ srx') === -1) return 'enemy';
    if (/\b(npc|ingeniero|ingeniera|operador|operadora|director|doctora)\b/.test(meta)) return 'npc';
    return 'playable';
  }

  function getPilotRoleBadgeHtml(roleType) {
    if (roleType === 'enemy') {
      return '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-rose-500/15 border border-rose-400/50 text-rose-300 font-bold">ENEMIGO / JEFE</span>';
    }
    if (roleType === 'npc') {
      return '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#d4b46a]/18 border border-[#d4b46a]/55 text-[#f3dfad] font-bold">NPC / TRAMA</span>';
    }
    return '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/45 text-emerald-300 font-bold">JUGABLE</span>';
  }

  function renderPilotsCatalog() {
    var g = getGame();
    var q = state.pilotFilter.trim().toLowerCase();
    var roleCounts = { all: g.pilots.length, playable: 0, enemy: 0, npc: 0 };
    g.pilots.forEach(function (p) {
      var rt = getPilotRoleType(p);
      roleCounts[rt] = (roleCounts[rt] || 0) + 1;
    });

    var list = g.pilots.filter(function (p) {
      var rt = getPilotRoleType(p);
      if (state.pilotRoleFilter !== 'all' && rt !== state.pilotRoleFilter) return false;
      return !q || (p.name + ' ' + p.faction + ' ' + (p.jp || '') + ' ' + (p.aliases || []).join(' ')).toLowerCase().indexOf(q) !== -1;
    });

    var cards = list.map(function (p) {
      var asset = getAssetRecord(g.id, 'pilot', p.id);
      var rt = getPilotRoleType(p);
      var borderHover = rt === 'enemy' ? 'hover:border-rose-400/60' : (rt === 'npc' ? 'hover:border-[#d4b46a]/65' : 'hover:border-emerald-400/60');
      var factionClr = rt === 'enemy' ? 'text-rose-300' : (rt === 'npc' ? 'text-[#f3dfad]' : 'text-emerald-300');
      var btnCls = rt === 'enemy'
        ? 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/50 text-rose-300'
        : (rt === 'npc' ? 'bg-[#d4b46a]/15 hover:bg-[#d4b46a]/25 border-[#d4b46a]/55 text-[#f3dfad]' : 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/50 text-emerald-300');
      var visual = asset
        ? '<img src="' + escAttr(asset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(p.name) + '" class="w-16 h-16 ' + (asset.kind && asset.kind.indexOf('oficial') !== -1 ? '' : 'pixel-art ') + 'object-cover object-top rounded border border-hangar-border bg-[#090d14]"/>'
        : '<div class="w-16 h-16 rounded bg-[#090d14] border border-dashed border-hangar-border flex items-center justify-center font-mono text-[9px] text-slate-500">RETRATO</div>';
      return (
        '<article class="bg-hangar-panel border border-hangar-border ' + borderHover + ' rounded-lg p-4 flex flex-col justify-between gap-3 transition">' +
          '<div class="flex items-start gap-3">' +
            visual +
            '<div class="min-w-0 flex-1">' +
              '<div class="flex flex-wrap items-center justify-between gap-1">' +
                '<div class="flex flex-wrap items-center gap-1">' + getPilotRoleBadgeHtml(rt) + getVerificationBadgeHtml(p.status) + '</div>' +
                (p.age ? '<span class="font-mono text-[10px] text-slate-400">' + escHtml(p.age) + 'a</span>' : '') +
              '</div>' +
              '<h3 class="text-lg font-bold text-slate-100 truncate mt-1">' + escHtml(p.name) + '</h3>' +
              '<div class="text-xs ' + factionClr + ' font-mono truncate">' + escHtml(p.faction) + '</div>' +
            '</div>' +
          '</div>' +
          '<p class="text-xs text-slate-300 font-body line-clamp-2">' + escHtml(p.bio) + '</p>' +
          '<button onclick="navigate(\'pilot-detail\', \'' + p.id + '\')" class="w-full py-1.5 rounded border font-mono text-xs font-bold transition ' + btnCls + '">ABRIR DOSSIER →</button>' +
        '</article>'
      );
    }).join('');

    var roleTabs = [
      { id: 'all', label: 'Todos (' + roleCounts.all + ')' },
      { id: 'playable', label: 'Jugables (' + roleCounts.playable + ')' },
      { id: 'enemy', label: 'Enemigos / Jefes (' + roleCounts.enemy + ')' },
      { id: 'npc', label: 'NPC / Trama (' + roleCounts.npc + ')' }
    ];

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
          '<div><div class="font-mono text-[11px] text-[#d4b46a] tracking-widest uppercase">' + g.shortCode + ' ' + escHtml(g.platform).toUpperCase() + ' // ROSTER DE PERSONAJES</div><h2 class="text-2xl font-bold">' + (getGameFeatures(g).humanPilots ? 'Pilotos y Personajes' : 'Robots Conscientes') + ' (' + list.length + ')</h2></div>' +
          '<input type="text" value="' + escAttr(state.pilotFilter) + '" oninput="state.pilotFilter=this.value; render();" placeholder="Filtrar personaje, facción..." class="bg-hangar-panel border border-hangar-border focus:border-[#d4b46a] rounded px-3 py-1.5 text-sm text-slate-100 outline-none w-full sm:w-64"/>' +
        '</div>' +
        '<div class="flex flex-wrap gap-2">' + roleTabs.map(function (t) {
          var active = state.pilotRoleFilter === t.id;
          var cls = active
            ? (t.id === 'enemy' ? 'bg-rose-500/20 text-rose-300 border-rose-400/60 font-bold' : (t.id === 'npc' ? 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]/70 font-bold' : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/60 font-bold'))
            : 'bg-hangar-panel text-slate-400 border-hangar-border hover:text-slate-200';
          return '<button onclick="state.pilotRoleFilter=\'' + t.id + '\'; render();" class="px-3 py-1.5 rounded font-mono text-xs border transition ' + cls + '">' + escHtml(t.label) + '</button>';
        }).join('') + '</div>' +
        (cards ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' + cards + '</div>' : '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-6 text-xs font-mono text-slate-400">No hay personajes registrados en esta categoría para ' + escHtml(g.shortCode) + '.</div>') +
      '</div>'
    );
  }

  function renderPilotDetail(pilotId) {
    var g = getGame();
    var p = g.pilots.find(function (x) { return x.id === pilotId; }) || g.pilots[0];
    var asset = getAssetRecord(g.id, 'pilot', p.id);
    var favKey = g.id + ':pilot:' + p.id;
    var fav = !!state.favorites[favKey];

    var spiritsRows = (p.spirits || []).map(function (sp) {
      if (typeof sp === 'string') {
        return '<tr class="border-b border-hangar-border/60 font-mono text-xs"><td class="py-1.5 text-sky-300 font-bold">' + escHtml(sp) + '</td><td class="py-1.5 text-amber-300">—</td><td class="py-1.5 text-slate-400">—</td></tr>';
      }
      var costLbl = (sp.sp === 0 || sp.sp === 'IA') ? 'IA Jefe' : (sp.sp + ' SP');
      var lvLbl = sp.lv ? ('Nv. ' + sp.lv) : 'Inicial';
      return '<tr class="border-b border-hangar-border/60 font-mono text-xs"><td class="py-1.5 text-sky-300 font-bold">' + escHtml(sp.name) + '</td><td class="py-1.5 text-amber-300">' + escHtml(costLbl) + '</td><td class="py-1.5 text-slate-400">' + escHtml(lvLbl) + '</td></tr>';
    }).join('');

    var rec = PILOT_REC[g.id + ':' + p.id];
    var recHtml = rec ? (
      '<section class="bg-hangar-panel border border-emerald-500/40 rounded-lg p-5 space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div><div class="font-mono text-[10px] text-emerald-400 uppercase">ENTRENAMIENTO PP Y ROL</div><h3 class="text-lg font-bold">Recomendaciones Tácticas</h3></div>' +
          '<span class="font-mono text-xs px-2.5 py-1 rounded bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">' + escHtml(rec.role) + '</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
          rec.skills.map(function (sk) {
            return '<div class="bg-[#0b101b] border border-hangar-border rounded p-3"><div class="font-mono text-xs font-bold text-emerald-300">' + escHtml(sk.skill) + '</div><p class="text-xs text-slate-300 font-body mt-1">' + escHtml(sk.why) + '</p></div>';
          }).join('') +
        '</div>' +
        '<div class="text-xs font-body text-sky-200 bg-[#090d14] border-l-2 border-sky-400 pl-3 py-2"><strong>Stats PP:</strong> ' + escHtml(rec.stats) + '</div>' +
        (rec.secretTip ? '<div class="text-xs font-body text-amber-200 bg-amber-950/20 border-l-2 border-amber-400 pl-3 py-2"><strong>Alerta de Secreto:</strong> ' + escHtml(rec.secretTip) + '</div>' : '') +
      '</section>'
    ) : '';

    var unitBtn = p.mainUnitId && g.units.some(function (u) { return u.id === p.mainUnitId; })
      ? '<button onclick="navigate(\'unit-detail\', \'' + p.mainUnitId + '\')" class="px-3 py-1.5 rounded bg-sky-500/15 border border-sky-400/50 text-sky-300 font-mono text-xs font-bold">MECHA PRINCIPAL →</button>'
      : '';

    var pHist = p.history || PILOT_HISTORY[g.id + ':' + p.id] || null;
    var pilotHistoryHtml =
      '<section class="bg-hangar-panel border border-emerald-500/35 rounded-lg p-6 space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
          '<div>' +
            '<div class="font-mono text-[10px] text-emerald-400 uppercase tracking-widest">ARCHIVO BIOGRÁFICO Y LEGADO // GUARDIANES DEL CONOCIMIENTO</div>' +
            '<h3 class="text-xl font-bold text-slate-100">Historia y Perfil de ' + escHtml(p.name) + '</h3>' +
          '</div>' +
          (pHist && pHist.debut ? renderDebutBadge(pHist.debut) : '') +
        '</div>' +
        renderBgmBox(p.id, p.name) +
        '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(p.bio) + '</p>' +
        (pHist ? (
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">' +
            '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-emerald-400 uppercase font-bold tracking-wider">TRASFONDO Y PERSONALIDAD</div>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(pHist.background) + '</p>' +
            '</div>' +
            '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-amber-300 uppercase font-bold tracking-wider">PAPEL EN LA CAMPAÑA ' + g.shortCode + '</div>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(pHist.campaignRole) + '</p>' +
            '</div>' +
            '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-violet-300 uppercase font-bold tracking-wider">LEGADO EN SUPER ROBOT WARS</div>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(pHist.sagaLegacy) + '</p>' +
            '</div>' +
          '</div>'
        ) : '') +
      '</section>';

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<button onclick="navigate(\'pilots\')" class="font-mono text-xs text-emerald-400 hover:underline">← VOLVER A PILOTOS</button>' +
          '<div class="flex items-center gap-2">' +
            unitBtn +
            '<button onclick="toggleFavorite(\'' + favKey + '\')" class="px-3 py-1.5 rounded border font-mono text-xs ' + (fav ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-hangar-panel border-hangar-border text-slate-300') + '">' + (fav ? '★ FAVORITO' : '☆ FAVORITO') + '</button>' +
          '</div>' +
        '</div>' +

        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-6 dossier-header-stripe grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">' +
          '<div class="lg:col-span-7 space-y-4 flex flex-col justify-between">' +
            '<div class="space-y-3">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                getPilotRoleBadgeHtml(getPilotRoleType(p)) +
                getVerificationBadgeHtml(p.status) +
                (p.rank ? '<span class="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">' + escHtml(p.rank) + '</span>' : '') +
                (p.jp ? '<span class="font-mono text-[11px] text-slate-400">' + escHtml(p.jp) + '</span>' : '') +
              '</div>' +
              '<div>' +
                '<h1 class="text-3xl sm:text-4xl font-bold text-slate-100 leading-tight">' + escHtml(p.name) + '</h1>' +
                ((p.romaji || (p.aliases && p.aliases.length)) ? '<div class="text-xs font-mono text-slate-400 mt-0.5">' + escHtml([p.romaji].concat(p.aliases || []).filter(Boolean).join(' · ')) + '</div>' : '') +
              '</div>' +
              '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs bg-[#0b101b] border border-hangar-border rounded-lg p-3">' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">FACCIÓN</span><span class="font-semibold text-emerald-300">' + escHtml(p.faction) + '</span></div>' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">EDAD</span><span class="font-mono text-slate-200">' + (p.age ? p.age + ' años' : (g.id === 'srw1' ? 'IA Consciente' : 'Desconocida')) + '</span></div>' +
                '<div><span class="block font-mono text-[9px] text-slate-500 uppercase">JUEGO / REF.</span><span class="font-mono text-slate-300">' + escHtml((p.stats && p.stats.refNote) || (g.shortCode + ' (' + g.year + ')')) + '</span></div>' +
              '</div>' +
              '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(p.bio) + '</p>' +
              (p.aceBonus ? '<div class="text-xs font-mono text-amber-300 bg-[#090d14] border border-amber-500/30 rounded px-3 py-2">' + escHtml(p.aceBonus) + '</div>' : '') +
            '</div>' +

            '<div class="space-y-2.5">' +
              '<div class="grid grid-cols-4 gap-2 font-mono text-xs">' +
                [['AIRE', p.terrain && p.terrain.air], ['TIERRA', p.terrain && p.terrain.gnd], ['AGUA', p.terrain && p.terrain.wtr], ['ESPACIO', p.terrain && p.terrain.spc]].map(function (t) {
                  var r = t[1] || '-';
                  var cls = r === 'S' ? 'text-amber-300 border-amber-400/50 bg-amber-500/15' : (r === 'A' ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' : 'text-slate-400 border-hangar-border bg-[#090d14]');
                  return '<div class="px-2 py-1 rounded border text-center ' + cls + '"><span class="block text-[9px] opacity-75">' + t[0] + '</span><strong>' + escHtml(r) + '</strong></div>';
                }).join('') +
              '</div>' +
              '<div class="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono text-xs tabular-nums">' +
                ['mel', 'rng', 'hit', 'evd', 'def', 'man'].map(function (k) {
                  return '<div class="bg-[#090d14] border border-hangar-border rounded p-2"><span class="text-slate-500 block text-[10px]">' + k.toUpperCase() + '</span><strong class="text-base text-slate-100">' + p.stats[k] + '</strong></div>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="lg:col-span-5 flex flex-col gap-2.5">' +
            '<div class="flex-1 min-h-[300px] lg:min-h-[380px] bg-radar-bay rounded-lg border border-emerald-500/30 flex items-center justify-center p-4 overflow-hidden relative">' +
              (asset
                ? '<img src="' + escAttr(asset.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(p.name) + '" onclick="openMediaModal(\'' + favKey + '\')" title="Clic para ampliar" class="max-h-[340px] max-w-full object-contain cursor-zoom-in transition-transform duration-200 hover:scale-[1.03]"/>'
                : '<div class="text-center space-y-1"><div class="font-mono text-xs text-emerald-300 border border-dashed border-emerald-500/40 px-3 py-1.5 rounded">RETRATO PENDIENTE</div><div class="font-mono text-[10px] text-slate-500">Sube PNG en Media DB Pro</div></div>') +
              (asset && asset.source ? '<span class="absolute bottom-2 left-2.5 font-mono text-[9px] text-slate-400/90 bg-[#090d14]/80 px-2 py-0.5 rounded border border-hangar-border/70">' + escHtml(asset.source) + '</span>' : '') +
            '</div>' +
            (asset ? (
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                (asset.hasSecondaryArt ? (
                  '<div class="inline-flex rounded border border-[#d4b46a]/65 overflow-hidden font-mono text-[10px]">' +
                    '<button onclick="togglePilotArtMode(\'portrait\')" class="px-2.5 py-1 font-bold transition ' + (!asset.showingSecondary ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#0b101b] text-[#e8ce8a] hover:text-white') + '">RETRATO HD</button>' +
                    '<button onclick="togglePilotArtMode(\'full\')" class="px-2.5 py-1 font-bold transition ' + (asset.showingSecondary ? 'bg-emerald-400 text-[#05121f]' : 'bg-[#0b101b] text-slate-300 hover:text-white') + '">ARTE COMPLETO</button>' +
                  '</div>'
                ) : '<span></span>') +
                '<button onclick="openMediaModal(\'' + favKey + '\')" class="px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/50 text-emerald-300 font-mono text-[10px] font-bold">AMPLIAR [ZOOM]</button>' +
              '</div>'
            ) : '') +
          '</div>' +
        '</section>' +

        pilotHistoryHtml +
        ((g.id === 'og1' ? OG1_PILOT_DOSSIER[p.id] : (g.id === 'og2' ? OG2_PILOT_DOSSIER[p.id] : null)) ? (function (d) {
          var ogCode = g.id === 'og2' ? 'OG2' : 'OG1';
          return (
            '<section class="bg-hangar-panel border border-[#d4b46a]/45 rounded-lg p-6 space-y-4">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
                '<div>' +
                  '<div class="font-mono text-[10px] text-[#d4b46a] uppercase tracking-widest">EXPEDIENTE BIOGRÁFICO MAESTRO // OFFICIAL PERFECT FILE (' + ogCode + ')</div>' +
                  '<h3 class="text-xl font-bold text-[#f6e3b4]">Perfil Completo, Seiyuu, Vínculos y Frases</h3>' +
                '</div>' +
                (d.seiyuu ? '<span class="font-mono text-xs px-2.5 py-1 rounded bg-[#0b101b] border border-[#d4b46a]/50 text-[#f3dfad]">VOZ (JP): ' + escHtml(d.seiyuu) + '</span>' : '') +
              '</div>' +
              '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-body">' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded p-3.5"><div class="font-mono text-[9px] text-[#d4b46a] uppercase font-bold">INDICATIVO / APODO</div><div class="text-slate-100 font-semibold mt-1">' + escHtml(d.callsign) + '</div></div>' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded p-3.5 md:col-span-2"><div class="font-mono text-[9px] text-sky-400 uppercase font-bold">ORIGEN Y TRAYECTORIA PREVIA</div><p class="text-slate-200 mt-1 leading-relaxed">' + escHtml(d.origin) + '</p></div>' +
              '</div>' +
              '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs font-body">' +
                '<div class="bg-[#090d14] border border-hangar-border rounded-lg p-4 space-y-1.5"><div class="font-mono text-[10px] text-emerald-400 uppercase font-bold">PSICOLOGÍA Y PERFIL PERSONAL</div><p class="text-slate-200 leading-relaxed">' + escHtml(d.psychology) + '</p></div>' +
                '<div class="bg-[#090d14] border border-hangar-border rounded-lg p-4 space-y-2"><div class="font-mono text-[10px] text-violet-300 uppercase font-bold">RED DE VÍNCULOS CLAVE</div><div class="flex flex-wrap gap-1.5">' +
                  (d.relationships || []).map(function (r) { return '<span class="px-2 py-1 rounded bg-[#141926] border border-hangar-border text-[11px] text-slate-200">' + escHtml(r) + '</span>'; }).join('') +
                '</div></div>' +
              '</div>' +
              (d.quotes && d.quotes.length ? (
                '<div class="bg-[#0b101b] border-l-2 border-[#d4b46a] pl-3.5 py-2.5 space-y-1">' +
                  '<div class="font-mono text-[9px] text-[#d4b46a] uppercase font-bold">FRASES ICÓNICAS EN BATALLA</div>' +
                  d.quotes.map(function (qt) { return '<div class="text-xs italic text-[#f6e3b4] font-body">' + escHtml(qt) + '</div>'; }).join('') +
                '</div>'
              ) : '') +
              (d.trivia ? '<div class="text-xs font-body bg-[#090d14] border-l-2 border-emerald-400 pl-3 py-2 text-slate-200"><strong class="font-mono text-[10px] text-emerald-400 uppercase">DATO DE COLECCIONISTA / LEGADO:</strong> ' + escHtml(d.trivia) + '</div>' : '') +
            '</section>'
          );
        })(g.id === 'og1' ? OG1_PILOT_DOSSIER[p.id] : OG2_PILOT_DOSSIER[p.id]) : '') +
        (isOgAuditGame() && OG_PERFECT_FILE_PLATES.pilots[p.id] ? (function (pl) {
          return (
            '<section class="bg-hangar-panel border border-[#d4b46a]/55 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">' +
              '<img src="' + escAttr(pl.img) + '" alt="' + escAttr(pl.label) + '" onclick="openCollectionImageModal(\'' + escAttr(pl.img) + '\', \'' + escAttr(pl.label) + '\', \'SRW OG Official Perfect File (2007) · ' + escAttr(pl.page) + '\')" class="w-36 sm:w-44 rounded border border-[#d4b46a]/55 cursor-zoom-in hover:scale-[1.03] transition shadow-lg shrink-0"/>' +
              '<div class="space-y-2.5 text-xs font-body flex-1">' +
                '<div class="font-mono text-[10px] text-[#d4b46a] uppercase font-bold tracking-wider">HOJA DE DISEÑO OFICIAL · PERFECT FILE (2007 · ' + escHtml(pl.page) + ')</div>' +
                '<div class="text-sm font-bold text-[#f6e3b4]">' + escHtml(pl.label) + '</div>' +
                (pl.jpTranslation ? (
                  '<div class="bg-[#090d14] border-l-2 border-[#d4b46a] rounded-r p-3 space-y-1.5">' +
                    '<div class="flex flex-wrap items-center justify-between gap-1.5">' +
                      '<span class="font-mono text-[9px] text-[#d4b46a] uppercase font-bold tracking-wider">TRADUCCIÓN DE LA HOJA JAPONESA (JP → ES)</span>' +
                      (pl.jpName ? '<span class="font-mono text-[10px] text-slate-400">' + escHtml(pl.jpName) + '</span>' : '') +
                    '</div>' +
                    '<p class="text-slate-200 leading-relaxed">' + escHtml(pl.jpTranslation) + '</p>' +
                  '</div>'
                ) : '<p class="text-slate-300 leading-relaxed">Lámina original de estudio extraída del libro oficial de Banpresto (2007) con expresiones, traje de piloto, vistas de referencia y notas originales.</p>') +
                '<button onclick="openCollectionImageModal(\'' + escAttr(pl.img) + '\', \'' + escAttr(pl.label) + '\', \'SRW OG Official Perfect File (2007) · ' + escAttr(pl.page) + '\')" class="px-3 py-1.5 rounded bg-[#d4b46a]/20 hover:bg-[#d4b46a]/30 border border-[#d4b46a]/65 text-[#f3dfad] font-mono text-[10px] font-bold transition">INSPECCIONAR LÁMINA EN ZOOM →</button>' +
              '</div>' +
            '</section>'
          );
        })(OG_PERFECT_FILE_PLATES.pilots[p.id]) : '') +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2">' +
            '<h3 class="text-lg font-bold">' + (g.id === 'srw1' ? 'Funciones de Unidad (SRW 1 GB)' : (g.id === 'srw2' ? 'Capacidades de Piloto (SRW 2 NES)' : 'Habilidades Innatas / Especiales')) + '</h3>' +
            ((p.skills && p.skills.length)
              ? '<div class="flex flex-wrap gap-2">' + p.skills.map(function (s) { return '<span class="px-2.5 py-1 rounded bg-[#090d14] border border-hangar-border font-mono text-xs text-emerald-300">' + escHtml(s) + '</span>'; }).join('') + '</div>'
              : '<p class="text-xs font-mono text-slate-400">Este piloto no posee habilidades especiales pasivas en ' + escHtml(g.shortCode) + '.</p>') +
          '</section>' +
          '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5">' +
            '<h3 class="text-lg font-bold mb-2">Spirit Commands (Seishin)</h3>' +
            (spiritsRows
              ? '<table class="w-full text-left"><thead><tr class="border-b border-hangar-border font-mono text-[10px] text-slate-500"><th class="pb-1">SEISHIN</th><th class="pb-1">COSTE</th><th class="pb-1">DESBLOQUEO</th></tr></thead><tbody>' + spiritsRows + '</tbody></table>'
              : '<p class="text-xs font-mono text-slate-400">Esta unidad no utiliza comandos Seishin en ' + escHtml(g.shortCode) + '.</p>') +
          '</section>' +
        '</div>' +

        recHtml +
        renderSourcesBox(p.sources, p.auditNote) +
      '</div>'
    );
  }

  function renderCombatEncyclopedia() {
    var g = getGame();
    var feat = getGameFeatures(g);
    var q = state.combatSearch.trim().toLowerCase();
    var tabs = [];
    if (feat.wGauge) tabs.push({ id: 'weapons', label: 'Armas W-Gauge (' + COMBAT_DB.wGaugeWeapons.filter(function (w) { return w.games.indexOf(g.id) !== -1; }).length + ')' });
    if (feat.parts) tabs.push({ id: 'parts', label: 'Partes Equipables (' + COMBAT_DB.parts.filter(function (p) { return p.games.indexOf(g.id) !== -1; }).length + ')' });
    if (feat.pp) tabs.push({ id: 'skills', label: 'Habilidades PP (' + COMBAT_DB.skills.length + ')' });
    tabs.push({ id: 'spirits', label: 'Spirit Commands (' + COMBAT_DB.spirits.length + ')' });
    if (feat.combos) tabs.push({ id: 'combined', label: 'Combos (' + (COMBAT_DB.combinedAttacks[g.id] || []).length + ')' });
    if (!tabs.some(function (t) { return t.id === state.combatTab; })) state.combatTab = tabs[0].id;

    var body = '';
    if (state.combatTab === 'weapons') {
      var list = COMBAT_DB.wGaugeWeapons.filter(function (w) {
        if (w.games.indexOf(g.id) === -1) return false;
        if (state.combatWeaponFilter === 'secret' && !w.secret) return false;
        if (state.combatWeaponFilter === 'standard' && w.secret) return false;
        return !q || (w.name + ' ' + w.source + ' ' + (w.tags || []).join(' ')).toLowerCase().indexOf(q) !== -1;
      });
      body =
        '<div class="flex flex-wrap items-center justify-between gap-2 bg-hangar-panel border border-hangar-border rounded-lg p-3">' +
          '<div class="flex flex-wrap gap-1.5">' +
            [['all', 'Todas'], ['standard', 'Estándar'], ['secret', 'Solo Secretas']].map(function (f) {
              var active = state.combatWeaponFilter === f[0];
              return '<button onclick="state.combatWeaponFilter=\'' + f[0] + '\'; render();" class="px-2.5 py-1 rounded font-mono text-xs border transition ' + (active ? 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]/70 font-bold' : 'bg-[#090d14] text-slate-400 border-hangar-border hover:text-slate-200') + '">' + f[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="font-mono text-[10px] text-slate-400">TAGS: <span class="text-sky-300">M</span> Melee · <span class="text-sky-300">R</span> Ranged · <span class="text-emerald-300">P</span> Post-Mov · <span class="text-amber-300">B</span> Rompe Barrera · <span class="text-rose-300">MAP</span> Área</div>' +
        '</div>' +
        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4 overflow-x-auto">' +
          '<table class="w-full text-left min-w-[680px] font-mono text-xs tabular-nums">' +
            '<thead><tr class="border-b border-hangar-border text-[10px] text-slate-400"><th class="pb-2">ARMA</th><th class="pb-2">TAGS</th><th class="pb-2">W-SIZE</th><th class="pb-2">ATK</th><th class="pb-2">RANGO</th><th class="pb-2">HIT / CRIT</th><th class="pb-2">COSTE</th><th class="pb-2">MORAL</th><th class="pb-2">ESTADO</th></tr></thead>' +
            '<tbody>' + list.map(function (w) {
              var tagHtml = (w.tags || []).map(function (t) {
                var cls = t === 'MAP' ? 'bg-rose-500/20 text-rose-300 border-rose-400/40' : (t === 'B' ? 'bg-amber-500/20 text-amber-300 border-amber-400/40' : (t === 'P' ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40' : 'bg-sky-500/15 text-sky-300 border-sky-400/40'));
                return '<span class="px-1 py-0.5 rounded border text-[9px] mr-1 ' + cls + '">' + escHtml(t) + '</span>';
              }).join('');
              return '<tr class="border-b border-hangar-border/50"><td class="py-2 font-sans font-bold text-slate-100">' + escHtml(w.name) + (w.secret ? ' <span class="text-amber-400 text-[10px]">[SECRETA]</span>' : '') + '</td><td class="py-2">' + tagHtml + '</td><td class="py-2 text-sky-300">' + w.wSize + '</td><td class="py-2 text-amber-300 font-bold">' + w.atk + '</td><td class="py-2">' + escHtml(w.range) + '</td><td class="py-2 text-slate-300">' + escHtml(w.hit || '-') + ' / ' + escHtml(w.crit || '-') + '</td><td class="py-2">' + escHtml(w.cost) + '</td><td class="py-2 text-slate-300">' + escHtml(w.will || '-') + '</td><td class="py-2">' + getVerificationBadgeHtml(w.status) + '</td></tr>';
            }).join('') + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">' +
          COMBAT_DB.specialWeaponEffects.map(function (e) {
            return '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-3.5"><div class="font-mono text-xs font-bold text-amber-300">' + escHtml(e.name) + '</div><p class="text-xs text-slate-300 font-body mt-1">' + escHtml(e.effect) + '</p></div>';
          }).join('') +
        '</div>';
    } else if (state.combatTab === 'parts') {
      var gameParts = COMBAT_DB.parts.filter(function (p) { return p.games.indexOf(g.id) !== -1; });
      var partCats = ['Todos'];
      gameParts.forEach(function (p) { if (partCats.indexOf(p.cat) === -1) partCats.push(p.cat); });
      if (partCats.indexOf(state.combatPartCat) === -1) state.combatPartCat = 'Todos';

      var pts = gameParts.filter(function (p) {
        if (state.combatPartCat !== 'Todos' && p.cat !== state.combatPartCat) return false;
        if (!q) return true;
        var hay = (p.name + ' ' + (p.jp || '') + ' ' + p.cat + ' ' + p.effect + ' ' + (p.details || '') + ' ' + (p.synergy || '') + ' ' + (p.obtain || '')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      var catBar =
        '<div class="flex flex-wrap items-center gap-1.5 bg-hangar-panel border border-hangar-border rounded-lg p-3">' +
          '<span class="font-mono text-[10px] text-slate-500 uppercase mr-1">CATEGORÍA:</span>' +
          partCats.map(function (c) {
            var active = state.combatPartCat === c;
            var cnt = c === 'Todos' ? gameParts.length : gameParts.filter(function (p) { return p.cat === c; }).length;
            return '<button onclick="state.combatPartCat=\'' + escAttr(c) + '\'; render();" class="px-2.5 py-1 rounded font-mono text-xs border transition ' + (active ? 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]/70 font-bold' : 'bg-[#090d14] text-slate-400 border-hangar-border hover:text-slate-200') + '">' + escHtml(c) + ' (' + cnt + ')</button>';
          }).join('') +
        '</div>';

      var partCards = pts.length ? pts.map(function (p) {
        var isCons = p.kind && p.kind.indexOf('Consumible') !== -1;
        var isElite = p.cat && p.cat.indexOf('Élite') !== -1;
        return (
          '<article class="bg-hangar-panel border ' + (isElite ? 'border-[#d4b46a]/50' : 'border-hangar-border') + ' rounded-lg p-4 sm:p-5 space-y-3 flex flex-col justify-between">' +
            '<div class="space-y-2.5">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">' + escHtml(p.cat) + '</span>' +
                  '<span class="font-mono text-[10px] px-2 py-0.5 rounded ' + (isCons ? 'bg-amber-500/15 border-amber-400/45 text-amber-300' : 'bg-emerald-500/12 border-emerald-400/35 text-emerald-300') + ' border">' + escHtml(p.kind || 'Pasiva') + '</span>' +
                  (p.stackable ? '<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[#090d14] border border-hangar-border text-slate-300">Apilable: ' + escHtml(p.stackable) + '</span>' : '') +
                '</div>' +
                getVerificationBadgeHtml(p.status) +
              '</div>' +
              '<div>' +
                '<h3 class="text-lg font-bold text-slate-100 leading-snug">' + escHtml(p.name) + '</h3>' +
                (p.jp ? '<div class="font-mono text-[11px] text-slate-400">' + escHtml(p.jp) + '</div>' : '') +
              '</div>' +
              '<div class="bg-[#0b101b] border-l-2 border-[#d4b46a] rounded-r px-3 py-2">' +
                '<div class="font-mono text-[9px] text-[#d4b46a] uppercase tracking-wider font-bold">EFECTO EXACTO</div>' +
                '<div class="text-sm font-semibold text-[#f6e3b4] mt-0.5">' + escHtml(p.effect) + '</div>' +
              '</div>' +
              (p.details ? '<p class="text-xs text-slate-200 font-body leading-relaxed">' + escHtml(p.details) + '</p>' : '') +
            '</div>' +
            '<div class="space-y-2 pt-1">' +
              ((p.obtain || p.synergy) ? (
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body">' +
                  (p.obtain ? '<div class="bg-[#090d14] border border-hangar-border/80 rounded p-2.5"><div class="font-mono text-[9px] text-sky-400 uppercase font-bold">OBTENCIÓN</div><div class="text-slate-300 mt-0.5">' + escHtml(p.obtain) + '</div></div>' : '') +
                  (p.synergy ? '<div class="bg-[#090d14] border border-hangar-border/80 rounded p-2.5"><div class="font-mono text-[9px] text-emerald-400 uppercase font-bold">SINERGIA RECOMENDADA</div><div class="text-slate-300 mt-0.5">' + escHtml(p.synergy) + '</div></div>' : '') +
                '</div>'
              ) : '') +
              (p.source ? '<div class="font-mono text-[10px] text-slate-500 text-right">Fuente: ' + escHtml(p.source) + '</div>' : '') +
            '</div>' +
          '</article>'
        );
      }).join('') : '<div class="text-xs font-mono text-slate-500 p-6 bg-hangar-panel border border-hangar-border rounded-lg">Sin partes equipables que coincidan con este filtro.</div>';

      body = '<div class="space-y-4">' + catBar + '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' + partCards + '</div></div>';
    } else if (state.combatTab === 'skills') {
      var sks = COMBAT_DB.skills.filter(function (s) { return !q || (s.name + ' ' + s.effect).toLowerCase().indexOf(q) !== -1; });
      body = '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + sks.map(function (s) {
        return '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4 space-y-1"><div class="flex justify-between"><span class="font-bold text-emerald-300">' + escHtml(s.name) + '</span><span class="font-mono text-[10px] text-slate-400">' + (s.learnable ? 'PP COMPRABLE' : 'INNATA') + '</span></div><p class="text-xs text-slate-300 font-body">' + escHtml(s.effect) + '</p></div>';
      }).join('') + '</div>';
    } else if (state.combatTab === 'spirits') {
      var sps = COMBAT_DB.spirits.filter(function (s) { return !q || (s.name + ' ' + s.effect).toLowerCase().indexOf(q) !== -1; });
      body = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' + sps.map(function (s) {
        return '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-3.5"><div class="flex justify-between"><span class="font-bold text-sky-300">' + escHtml(s.name) + '</span><span class="font-mono text-[10px] text-amber-300">' + escHtml(s.cat) + '</span></div><p class="text-xs text-slate-300 font-body mt-1">' + escHtml(s.effect) + '</p></div>';
      }).join('') + '</div>';
    } else {
      var combos = COMBAT_DB.combinedAttacks[g.id] || [];
      body = '<div class="space-y-3">' + combos.map(function (c) {
        return '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2"><div class="flex justify-between items-center"><h3 class="text-lg font-bold text-violet-300">' + escHtml(c.name) + '</h3><span class="font-mono text-xs text-amber-300">ATK ' + c.atk + ' · Moral ' + escHtml(c.will) + '</span></div><p class="text-xs text-slate-300 font-body">' + escHtml(c.desc) + '</p><div class="text-xs font-mono text-sky-300">REQ: ' + escHtml(c.req) + '</div></article>';
      }).join('') + '</div>';
    }

    return (
      '<div class="space-y-5">' +
        '<div><div class="font-mono text-[11px] text-[#d4b46a] tracking-widest uppercase">' + escHtml(g.shortCode + ' · ' + g.platform.toUpperCase()) + ' // ARMAS, PARTES EQUIPABLES Y SISTEMAS</div><h2 class="text-2xl font-bold">' + (feat.wGauge ? 'Armas W-Gauge, Partes Equipables y Sistemas' : (feat.parts ? 'Partes Equipables y Sistemas de Combate' : 'Sistemas y Spirit Commands')) + '</h2></div>' +
        (!feat.parts ? '<div class="bg-hangar-panel border border-[#d4b46a]/45 rounded-lg p-3.5 text-xs font-body text-slate-200"><strong class="font-mono text-[#d4b46a]">NOTA HISTÓRICA:</strong> ' + escHtml(g.shortCode) + ' (' + g.year + ') aún no contaba con sistema de Partes Equipables (Power Parts). Las partes equipables debutaron en <strong>SRW 3 (SNES, 1993)</strong>.</div>' : '') +
        '<div class="flex flex-wrap gap-2">' + tabs.map(function (t) {
          var cls = state.combatTab === t.id ? 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]/70' : 'bg-hangar-panel text-slate-400 border-hangar-border hover:text-slate-200';
          return '<button onclick="state.combatTab=\'' + t.id + '\'; render();" class="px-3 py-1.5 rounded font-mono text-xs font-bold border transition ' + cls + '">' + escHtml(t.label) + '</button>';
        }).join('') + '</div>' +
        '<input type="text" value="' + escAttr(state.combatSearch) + '" oninput="state.combatSearch=this.value; render();" placeholder="Buscar por nombre, efecto, JP, sinergia o categoría..." class="w-full bg-hangar-panel border border-hangar-border focus:border-[#d4b46a] rounded px-3 py-2 text-sm outline-none"/>' +
        body +
      '</div>'
    );
  }

  function renderScenarios() {
    var g = getGame();
    var arc = g.arcs.find(function (a) { return a.id === state.scenarioArc; }) || g.arcs[0];
    var total = g.arcs.reduce(function (acc, a) { return acc + a.scenarios.length; }, 0);
    var done = 0;
    g.arcs.forEach(function (a) { a.scenarios.forEach(function (s) { if (state.bmChecked[g.id + ':' + s.id]) done++; }); });

    var arcBtns = g.arcs.map(function (a) {
      var cls = a.id === arc.id ? 'bg-amber-500/20 text-amber-300 border-amber-400/60' : 'bg-hangar-panel text-slate-400 border-hangar-border';
      return '<button onclick="state.scenarioArc=\'' + a.id + '\'; render();" class="px-3 py-1.5 rounded font-mono text-xs font-bold border ' + cls + '">' + escHtml(a.label || a.name || a.id) + '</button>';
    }).join('');

    var feat = getGameFeatures(g);
    var rows = arc.scenarios.map(function (s) {
      var key = g.id + ':' + s.id;
      var chk = !!state.bmChecked[key];
      return (
        '<label class="bg-hangar-panel border ' + (chk ? 'border-amber-400/60 bg-amber-950/10' : 'border-hangar-border') + ' rounded-lg p-4 flex items-start gap-3 cursor-pointer">' +
          '<input type="checkbox" ' + (chk ? 'checked' : '') + ' onchange="toggleBm(\'' + key + '\')" class="mt-1 w-4 h-4 accent-amber-400"/>' +
          '<div class="min-w-0 flex-1"><div class="flex flex-wrap justify-between gap-2"><span class="font-mono text-xs text-sky-400 font-bold">' + escHtml(s.num) + ' — ' + escHtml(s.name) + '</span><span class="font-mono text-[11px] text-rose-300">Jefe: ' + escHtml(s.boss) + '</span></div><div class="text-xs text-slate-300 font-body mt-1">' + (feat.bm ? 'BM: ' : 'Objetivo: ') + escHtml(s.bm) + '</div></div>' +
        '</label>'
      );
    }).join('');

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2"><div><div class="font-mono text-[11px] text-amber-400">' + (feat.bm ? (g.shortCode + ' GBA // BATTLE MASTERY') : (g.shortCode + ' ' + escHtml(g.platform).toUpperCase() + ' // CAMPAÑA')) + '</div><h2 class="text-2xl font-bold">' + (feat.bm ? 'Escenarios y Battle Mastery' : 'Escenarios de Campaña') + ' (' + done + '/' + total + ')</h2></div></div>' +
        '<div class="flex flex-wrap gap-2">' + arcBtns + '</div>' +
        '<div class="space-y-2.5">' + rows + '</div>' +
      '</div>'
    );
  }

  function renderSecretsView() {
    var g = getGame();
    var list = (SECRETS_DB[g.id] || []).slice().sort(function (a, b) {
      return (a.chapterNum || 999) - (b.chapterNum || 999);
    });
    var routes = SECRETS_ROUTES[g.id] || [{ id: 'all', label: 'Todas las Rutas' }];
    if (!routes.some(function (r) { return r.id === state.secretsRoute; })) state.secretsRoute = 'all';

    var done = list.filter(function (s) { return !!state.secretsChecked[g.id + ':' + s.id]; }).length;
    var cats = ['Todos', 'Unidad', 'Piloto', 'Arma', 'Parte', 'Escenario', 'Modo Secreto'];

    function secretMatchesRoute(s, routeId) {
      if (routeId === 'all') return true;
      if (s.routeId === routeId) return true;
      if (s.routeId === 'common' && routeId !== 'postgame') return true;
      if (s.steps && s.steps.some(function (st) { return st.routeId === routeId; })) return true;
      return false;
    }

    var filtered = list.filter(function (s) {
      var isDone = !!state.secretsChecked[g.id + ':' + s.id];
      if (state.secretsFilter === 'pending' && isDone) return false;
      if (state.secretsFilter === 'done' && !isDone) return false;
      if (state.secretsCat !== 'Todos' && s.category !== state.secretsCat) return false;
      if (!secretMatchesRoute(s, state.secretsRoute)) return false;
      return true;
    });

    var contentHtml = '';
    if (state.secretsViewMode === 'chapter') {
      // Agrupar pasos cronológicamente por número de capítulo (estilo Akurasu por Ruta & Capítulo)
      var chapterMap = {};
      var chapterOrder = [];
      filtered.forEach(function (s) {
        var steps = (s.steps && s.steps.length) ? s.steps : [{
          cap: s.chapterNum || 99,
          capLabel: s.chapterLabel || s.triggerStage || 'Campaña',
          routeId: s.routeId || 'common',
          kind: 'trigger',
          action: s.conditions || s.req || 'Cumplir condición en campaña.'
        }];
        steps.forEach(function (st) {
          if (state.secretsRoute !== 'all' && st.routeId && st.routeId !== 'common' && st.routeId !== state.secretsRoute) return;
          var capNum = typeof st.cap === 'number' ? st.cap : (s.chapterNum || 99);
          var capKey = String(capNum);
          if (!chapterMap[capKey]) {
            chapterMap[capKey] = { capNum: capNum, label: st.capLabel || ('Cap. ' + capNum), items: [] };
            chapterOrder.push(capKey);
          }
          chapterMap[capKey].items.push({ secret: s, step: st });
        });
      });

      chapterOrder.sort(function (a, b) { return Number(a) - Number(b); });

      contentHtml = chapterOrder.length ? chapterOrder.map(function (capKey) {
        var grp = chapterMap[capKey];
        var headerTitle = grp.capNum >= 99 ? 'POST-GAME / NEW GAME+ / EXTRAS' : ('CAPÍTULO ' + String(grp.capNum).padStart(2, '0'));
        var rows = grp.items.map(function (entry) {
          var s = entry.secret;
          var st = entry.step;
          var key = g.id + ':' + s.id;
          var isDone = !!state.secretsChecked[key];
          var isObtain = st.kind === 'obtain';
          var kindBadge = isObtain
            ? '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-bold">OBTENCIÓN</span>'
            : '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/50 text-amber-300 font-bold">ACTIVACIÓN / HITO</span>';
          var unitBtn = (s.unitId && g.units.some(function (u) { return u.id === s.unitId; }))
            ? '<button onclick="navigate(\'unit-detail\', \'' + s.unitId + '\')" class="font-mono text-[10px] text-sky-400 hover:underline shrink-0">VER MECHA →</button>'
            : '';
          return (
            '<div class="bg-[#0b101b] border ' + (isDone ? 'border-emerald-500/45 opacity-80' : 'border-hangar-border') + ' rounded-md p-3.5 flex flex-col gap-2">' +
              '<div class="flex items-start justify-between gap-3">' +
                '<label class="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">' +
                  '<input type="checkbox" ' + (isDone ? 'checked' : '') + ' onchange="toggleSecret(\'' + key + '\')" class="mt-0.5 w-4 h-4 accent-emerald-400 shrink-0"/>' +
                  '<div class="min-w-0">' +
                    '<div class="flex flex-wrap items-center gap-1.5">' +
                      kindBadge +
                      '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#d4b46a]/15 border border-[#d4b46a]/45 text-[#f3dfad]">' + escHtml(st.capLabel || s.chapterLabel || '') + '</span>' +
                      '<span class="font-mono text-[9px] px-1.5 py-0.5 rounded bg-sky-500/12 border border-sky-400/35 text-sky-300">' + escHtml(s.route || 'Común') + '</span>' +
                      '<span class="font-mono text-[9px] text-slate-400">[' + escHtml(s.category || 'Secreto') + ']</span>' +
                    '</div>' +
                    '<div class="font-bold text-sm mt-1 ' + (isDone ? 'line-through text-slate-400' : 'text-slate-100') + '">' + escHtml(s.name) + '</div>' +
                  '</div>' +
                '</label>' +
                unitBtn +
              '</div>' +
              '<p class="text-xs font-body text-slate-200 leading-relaxed pl-6">' + escHtml(st.action) + '</p>' +
              (s.tacticalTips && !isObtain ? '<div class="text-[11px] font-body text-emerald-200/90 pl-6 border-l-2 border-emerald-500/50 ml-6 py-0.5"><strong class="font-mono text-[10px] text-emerald-400">TIP:</strong> ' + escHtml(s.tacticalTips) + '</div>' : '') +
            '</div>'
          );
        }).join('');

        return (
          '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-4 sm:p-5 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-2.5">' +
              '<div class="flex items-center gap-2.5">' +
                '<span class="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#d4b46a]/18 border border-[#d4b46a]/60 text-[#f3dfad]">' + headerTitle + '</span>' +
                '<span class="font-mono text-[11px] text-slate-400">' + grp.items.length + (grp.items.length === 1 ? ' hito secreto' : ' hitos secretos') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="space-y-2.5">' + rows + '</div>' +
          '</section>'
        );
      }).join('') : '<div class="text-xs font-mono text-slate-500 p-6 bg-hangar-panel border border-hangar-border rounded-lg">Sin hitos secretos para esta ruta y filtro.</div>';
    } else {
      // Vista completa por Secreto / Recompensa (con hoja de ruta paso a paso)
      contentHtml = filtered.length ? filtered.map(function (s) {
        var key = g.id + ':' + s.id;
        var isDone = !!state.secretsChecked[key];
        var condText = s.conditions || s.req || 'Cumplir evento en campaña.';
        var rewardOrMiss = s.missConsequence
          ? '<div><strong class="font-mono text-rose-400">SI FALLAS:</strong> ' + escHtml(s.missConsequence) + '</div>'
          : (s.reward ? '<div><strong class="font-mono text-emerald-400">RECOMPENSA:</strong> ' + escHtml(s.reward) + '</div>' : '');
        var stepsHtml = (s.steps && s.steps.length) ? (
          '<div class="bg-[#090d14] border border-hangar-border/80 rounded p-3 space-y-1.5">' +
            '<div class="font-mono text-[10px] text-[#d4b46a] uppercase tracking-wider font-bold">HOJA DE RUTA POR CAPÍTULO</div>' +
            s.steps.map(function (st, idx) {
              return '<div class="text-xs font-body text-slate-200 flex items-start gap-2"><span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#141926] border border-[#d4b46a]/40 text-[#f3dfad] shrink-0">' + (idx + 1) + '. ' + escHtml(st.capLabel) + '</span><span>' + escHtml(st.action) + '</span></div>';
            }).join('') +
          '</div>'
        ) : '';
        return (
          '<article class="bg-hangar-panel border ' + (isDone ? 'border-emerald-500/60 bg-emerald-950/10' : 'border-hangar-border') + ' rounded-lg p-5 space-y-3">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<label class="flex items-start gap-3 cursor-pointer flex-1">' +
                '<input type="checkbox" ' + (isDone ? 'checked' : '') + ' onchange="toggleSecret(\'' + key + '\')" class="mt-1 w-4 h-4 accent-emerald-400"/>' +
                '<div><div class="flex flex-wrap gap-1.5 items-center">' +
                  (s.chapterLabel ? '<span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#d4b46a]/18 border border-[#d4b46a]/55 text-[#f3dfad] font-bold">' + escHtml(s.chapterLabel) + '</span>' : '') +
                  '<span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300">' + escHtml(s.category || 'Secreto') + '</span>' +
                  (s.route ? '<span class="font-mono text-[10px] text-sky-300">' + escHtml(s.route) + '</span>' : '') +
                  getVerificationBadgeHtml(s.status) +
                '</div><h3 class="text-lg font-bold mt-1 ' + (isDone ? 'line-through text-slate-400' : 'text-slate-100') + '">' + escHtml(s.name) + '</h3></div>' +
              '</label>' +
              (s.unitId && g.units.some(function (u) { return u.id === s.unitId; }) ? '<button onclick="navigate(\'unit-detail\', \'' + s.unitId + '\')" class="font-mono text-xs text-sky-400 hover:underline shrink-0">MECHA →</button>' : '') +
            '</div>' +
            stepsHtml +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-body">' +
              '<div class="bg-[#0b101b] border border-hangar-border rounded p-3 space-y-1">' +
                (s.triggerStage ? '<div><strong class="font-mono text-sky-400">ACTIVACIÓN:</strong> ' + escHtml(s.triggerStage) + '</div>' : '') +
                (s.obtainStage ? '<div><strong class="font-mono text-emerald-400">OBTENCIÓN:</strong> ' + escHtml(s.obtainStage) + '</div>' : '') +
                (s.prereqs ? '<div><strong class="font-mono text-violet-300">PRE-REQ:</strong> ' + escHtml(s.prereqs) + '</div>' : '') +
              '</div>' +
              '<div class="bg-[#0b101b] border border-hangar-border rounded p-3 space-y-1"><div><strong class="font-mono text-amber-400">CONDICIONES:</strong> ' + escHtml(condText) + '</div>' + rewardOrMiss + '</div>' +
            '</div>' +
            (s.tacticalTips ? '<div class="text-xs font-body bg-emerald-950/20 border-l-2 border-emerald-400 pl-3 py-2 text-emerald-100"><strong class="font-mono text-emerald-400">CONSEJO TÁCTICO:</strong> ' + escHtml(s.tacticalTips) + '</div>' : '') +
            (s.gbaVsPs2Note ? '<div class="text-xs font-body bg-[#090d14] border-l-2 border-rose-400 pl-3 py-2 text-slate-300"><strong class="font-mono text-rose-300">' + (isOgAuditGame() ? 'GBA vs PS2:' : 'NOTA HISTÓRICA:') + '</strong> ' + escHtml(s.gbaVsPs2Note) + (s.source ? ' <span class="font-mono text-[10px] text-slate-500">(' + escHtml(s.source) + ')</span>' : '') + '</div>' : '') +
          '</article>'
        );
      }).join('') : '<div class="text-xs font-mono text-slate-500 p-6 bg-hangar-panel border border-hangar-border rounded-lg">Sin secretos en este filtro.</div>';
    }

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-wrap items-end justify-between gap-3">' +
          '<div>' +
            '<div class="font-mono text-[11px] text-[#d4b46a] tracking-widest uppercase">' + g.shortCode + ' ' + escHtml(g.platform).toUpperCase() + ' // ARCHIVO DE SECRETOS POR RUTA Y CAPÍTULO</div>' +
            '<h2 class="text-2xl font-bold">Secretos y Desbloqueables (' + done + '/' + list.length + ')</h2>' +
          '</div>' +
          '<div class="inline-flex rounded border border-[#d4b46a]/65 overflow-hidden font-mono text-[10px]">' +
            '<button onclick="state.secretsViewMode=\'chapter\'; render();" class="px-3 py-1.5 font-bold transition ' + (state.secretsViewMode === 'chapter' ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#0b101b] text-[#e8ce8a] hover:text-white') + '">POR CAPÍTULO (CRONOLÓGICO)</button>' +
            '<button onclick="state.secretsViewMode=\'secret\'; render();" class="px-3 py-1.5 font-bold transition ' + (state.secretsViewMode === 'secret' ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#0b101b] text-slate-300 hover:text-white') + '">POR SECRETO (FICHA)</button>' +
          '</div>' +
        '</div>' +

        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-3 space-y-3">' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            '<span class="font-mono text-[10px] text-slate-500 uppercase mr-1">RUTA:</span>' +
            routes.map(function (r) {
              var active = state.secretsRoute === r.id;
              return '<button onclick="state.secretsRoute=\'' + r.id + '\'; render();" class="px-2.5 py-1 rounded font-mono text-xs border transition ' + (active ? 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]/70 font-bold' : 'bg-[#090d14] text-slate-400 border-hangar-border hover:text-slate-200') + '">' + escHtml(r.label) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="flex flex-wrap justify-between gap-2 pt-2 border-t border-hangar-border/60">' +
            '<div class="flex flex-wrap gap-1.5">' + cats.map(function (c) {
              var cls = state.secretsCat === c ? 'bg-sky-500/20 text-sky-300 border-sky-400/60' : 'bg-[#090d14] text-slate-400 border-hangar-border';
              return '<button onclick="state.secretsCat=\'' + c + '\'; render();" class="px-2.5 py-1 rounded font-mono text-xs border ' + cls + '">' + c + '</button>';
            }).join('') + '</div>' +
            '<div class="flex gap-1.5">' + ['all', 'pending', 'done'].map(function (f) {
              var cls = state.secretsFilter === f ? 'bg-amber-500/20 text-amber-300 border-amber-400/60' : 'bg-[#090d14] text-slate-400 border-hangar-border';
              return '<button onclick="state.secretsFilter=\'' + f + '\'; render();" class="px-2.5 py-1 rounded font-mono text-xs border ' + cls + '">' + f.toUpperCase() + '</button>';
            }).join('') + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="space-y-3.5">' + contentHtml + '</div>' +
      '</div>'
    );
  }

  function renderLoreView() {
    var g = getGame();
    var q = state.loreSearch.trim().toLowerCase();
    var allActs = LORE_DB.storyActs[g.id] || [];
    var allChars = LORE_DB.keyCharacters[g.id] || [];
    var allFacs = LORE_DB.factions[g.id] || [];
    var allCh = LORE_DB.chronology[g.id] || [];
    var allGls = (LORE_DB.glossary || []).filter(function (x) {
      return !x.games || x.games.indexOf(g.id) !== -1 || x.games.indexOf('all') !== -1;
    });

    var tabs = [
      { id: 'story', label: 'Historia Completa (' + allActs.length + ')' },
      { id: 'characters', label: 'Personajes Clave (' + allChars.length + ')' },
      { id: 'factions', label: 'Facciones (' + allFacs.length + ')' },
      { id: 'chronology', label: 'Cronología (' + allCh.length + ')' },
      { id: 'glossary', label: 'Glosario (' + allGls.length + ')' }
    ];
    if (isOgAuditGame()) {
      tabs.push({ id: 'archives', label: 'Archivos Oficiales (' + OG_OFFICIAL_ARCHIVES.length + ')' });
      tabs.push({ id: 'evolution', label: 'Evolución OG1 ↔ OG2' });
    }
    if (!tabs.some(function (t) { return t.id === state.loreTab; })) state.loreTab = 'story';

    var body = '';
    if (state.loreTab === 'story') {
      var acts = allActs.filter(function (a) {
        return !q || (a.act + ' ' + a.title + ' ' + a.summary + ' ' + (a.highlights || []).join(' ')).toLowerCase().indexOf(q) !== -1;
      });
      body = '<div class="space-y-4">' + acts.map(function (a) {
        return (
          '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-between gap-2"><span class="font-mono text-xs text-sky-400 font-bold">' + escHtml(a.act + (a.chapters ? ' · ' + a.chapters : '')) + '</span>' + getVerificationBadgeHtml(a.status) + '</div>' +
            '<h3 class="text-xl font-bold text-slate-100">' + escHtml(a.title) + '</h3>' +
            '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escRich(a.summary) + '</p>' +
            ((a.highlights && a.highlights.length) ? '<ul class="space-y-1 text-xs text-slate-300 font-body list-disc pl-5">' + a.highlights.map(function (h) { return '<li>' + escRich(h) + '</li>'; }).join('') + '</ul>' : '') +
            (a.gbaNote ? '<div class="text-[11px] font-mono text-amber-300/90 border-t border-hangar-border/60 pt-2">' + escHtml(a.gbaNote) + '</div>' : '') +
          '</article>'
        );
      }).join('') + '</div>';
    } else if (state.loreTab === 'characters') {
      var chars = allChars.filter(function (c) {
        if (state.loreRoleFilter !== 'Todos' && c.role !== state.loreRoleFilter) return false;
        return !q || (c.name + ' ' + (c.importance || c.desc || '') + ' ' + (c.faction || '') + ' ' + (c.relations || '')).toLowerCase().indexOf(q) !== -1;
      });
      body =
        '<div class="flex flex-wrap gap-2 mb-3">' + ['Todos', 'Protagonista', 'Aliado Clave', 'Antagonista'].map(function (r) {
          var cls = state.loreRoleFilter === r ? 'bg-violet-500/20 text-violet-200 border-violet-400/60' : 'bg-hangar-panel text-slate-400 border-hangar-border';
          return '<button onclick="state.loreRoleFilter=\'' + r + '\'; render();" class="px-3 py-1 rounded font-mono text-xs border ' + cls + '">' + r + '</button>';
        }).join('') + '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + chars.map(function (c) {
          var link = c.pilotId && g.pilots.some(function (p) { return p.id === c.pilotId; })
            ? '<button onclick="navigate(\'pilot-detail\', \'' + c.pilotId + '\')" class="font-mono text-xs text-emerald-400 hover:underline">DOSSIER PILOTO →</button>'
            : '';
          return (
            '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2">' +
              '<div class="flex justify-between items-center"><span class="font-mono text-[10px] text-amber-300 uppercase">' + escHtml([c.role, c.faction].filter(Boolean).join(' · ')) + '</span>' + getVerificationBadgeHtml(c.status) + '</div>' +
              '<h3 class="text-lg font-bold text-slate-100">' + escHtml(c.name) + '</h3>' +
              '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(c.importance || c.desc || '') + '</p>' +
              (c.relations ? '<div class="text-xs text-sky-200/90 font-body"><strong>Relaciones:</strong> ' + escHtml(c.relations) + '</div>' : '') +
              (link ? '<div class="pt-1">' + link + '</div>' : '') +
            '</article>'
          );
        }).join('') + '</div>';
    } else if (state.loreTab === 'factions') {
      var facs = allFacs.filter(function (f) {
        return !q || (f.name + ' ' + (f.summary || f.desc || '') + ' ' + (f.type || '') + ' ' + (f.members || []).join(' ')).toLowerCase().indexOf(q) !== -1;
      });
      body = '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + facs.map(function (f) {
        var memHtml = (f.members && f.members.length)
          ? '<div class="flex flex-wrap gap-1.5 pt-1">' + f.members.map(function (m) {
              return '<span class="px-2 py-0.5 rounded bg-[#090d14] border border-hangar-border font-mono text-[10px] text-slate-300">' + escHtml(m) + '</span>';
            }).join('') + '</div>'
          : '';
        return '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5"><div class="flex justify-between"><span class="font-mono text-[10px] text-sky-400 uppercase">' + escHtml(f.type || 'FACCIÓN') + '</span>' + getVerificationBadgeHtml(f.status) + '</div><h3 class="text-lg font-bold text-slate-100">' + escHtml(f.name) + '</h3><p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(f.summary || f.desc || '') + '</p>' + memHtml + (f.note ? '<div class="text-[11px] font-mono text-amber-300/90 border-t border-hangar-border/60 pt-2">' + escHtml(f.note) + '</div>' : '') + '</article>';
      }).join('') + '</div>';
    } else if (state.loreTab === 'chronology') {
      var ch = allCh.filter(function (c) {
        return !q || ((c.era || c.year || '') + ' ' + (c.title || c.event || '') + ' ' + (c.desc || '')).toLowerCase().indexOf(q) !== -1;
      });
      body = '<div class="space-y-3 border-l-2 border-sky-500/40 pl-4 ml-2">' + ch.map(function (c) {
        return '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-4"><div class="font-mono text-xs text-amber-400 font-bold">' + escHtml(c.era || c.year || '') + '</div><h3 class="text-base font-bold text-slate-100 mt-0.5">' + escHtml(c.title || c.event || '') + '</h3>' + (c.desc ? '<p class="text-xs text-slate-300 font-body mt-1 leading-relaxed">' + escHtml(c.desc) + '</p>' : '') + '</article>';
      }).join('') + '</div>';
    } else if (state.loreTab === 'archives') {
      var archs = OG_OFFICIAL_ARCHIVES.filter(function (a) {
        if (!q) return true;
        var hay = (a.title + ' ' + a.summary + ' ' + a.source + ' ' + (a.sections || []).map(function (s) { return s.heading + ' ' + s.body; }).join(' ')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
      var galItems = OG_PERFECT_FILE_GALLERY.filter(function (gItem) {
        if (!q) return true;
        return (gItem.title + ' ' + gItem.credit + ' ' + gItem.desc).toLowerCase().indexOf(q) !== -1;
      });
      var galHtml = galItems.length ? (
        '<section class="bg-hangar-panel border border-[#d4b46a]/55 rounded-lg p-5 sm:p-6 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
            '<div>' +
              '<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[#d4b46a]/18 border border-[#d4b46a]/55 text-[#f3dfad] font-bold">GALERÍA DE ARTE OFICIAL · PERFECT FILE (2007)</span>' +
              '<h3 class="text-xl font-bold text-[#f6e3b4] mt-1.5">Ilustraciones Oficiales a Todo Color (' + galItems.length + ' láminas)</h3>' +
            '</div>' +
            '<span class="font-mono text-[10px] text-slate-400">Haz clic en cualquier lámina para inspeccionarla en Zoom HD</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
            galItems.map(function (it) {
              return (
                '<article class="bg-[#090d14] border border-hangar-border hover:border-[#d4b46a]/70 rounded-lg overflow-hidden flex flex-col transition group">' +
                  '<div class="relative bg-[#05080f] aspect-[3/4] overflow-hidden cursor-zoom-in" onclick="openCollectionImageModal(\'' + escAttr(it.img) + '\', \'' + escAttr(it.title) + '\', \'' + escAttr(it.credit + ' · ' + it.page) + '\')">' +
                    '<img src="' + escAttr(it.img) + '" alt="' + escAttr(it.title) + '" loading="lazy" class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition duration-300"/>' +
                    '<span class="absolute top-2 right-2 font-mono text-[9px] px-2 py-0.5 rounded bg-black/80 border border-[#d4b46a]/60 text-[#f3dfad] font-bold">' + escHtml(it.page) + '</span>' +
                  '</div>' +
                  '<div class="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">' +
                    '<div class="space-y-1">' +
                      '<h4 class="text-sm font-bold text-[#f6e3b4] leading-snug">' + escHtml(it.title) + '</h4>' +
                      '<div class="font-mono text-[10px] text-[#d4b46a]">' + escHtml(it.credit) + '</div>' +
                      '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(it.desc) + '</p>' +
                    '</div>' +
                    '<button onclick="openCollectionImageModal(\'' + escAttr(it.img) + '\', \'' + escAttr(it.title) + '\', \'' + escAttr(it.credit + ' · ' + it.page) + '\')" class="mt-2 w-full py-1.5 rounded bg-[#d4b46a]/15 hover:bg-[#d4b46a]/28 border border-[#d4b46a]/55 text-[#f3dfad] font-mono text-[10px] font-bold transition">VER EN ZOOM HD →</button>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      ) : '';
      body = '<div class="space-y-5">' + archs.map(function (a) {
        return (
          '<article class="bg-hangar-panel border border-[#d4b46a]/50 rounded-lg p-5 sm:p-6 space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
              '<div>' +
                '<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[#d4b46a]/18 border border-[#d4b46a]/55 text-[#f3dfad] font-bold">' + escHtml(a.code) + '</span>' +
                '<h3 class="text-xl font-bold text-[#f6e3b4] mt-1.5">' + escHtml(a.title) + '</h3>' +
              '</div>' +
              '<span class="font-mono text-[10px] text-slate-400">' + escHtml(a.source) + '</span>' +
            '</div>' +
            '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(a.summary) + '</p>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' +
              (a.sections || []).map(function (sec) {
                return (
                  '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
                    '<div class="font-mono text-xs text-[#d4b46a] font-bold">' + escHtml(sec.heading) + '</div>' +
                    '<p class="text-xs text-slate-200 font-body leading-relaxed">' + escHtml(sec.body) + '</p>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</article>'
        );
      }).join('') + galHtml + '</div>';
    } else if (state.loreTab === 'glossary') {
      var gls = allGls.filter(function (x) {
        return !q || (x.term + ' ' + x.def + ' ' + (x.category || '')).toLowerCase().indexOf(q) !== -1;
      });
      body = '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + gls.map(function (x) {
        return '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4 space-y-1.5"><div class="flex items-center justify-between gap-2"><h4 class="font-bold text-sky-300">' + escHtml(x.term) + '</h4>' + (x.category ? '<span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#090d14] border border-hangar-border text-amber-300">' + escHtml(x.category) + '</span>' : '') + '</div><p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(x.def) + '</p></div>';
      }).join('') + '</div>';
    } else {
      body = '<div class="space-y-3">' + LORE_DB.evolution.map(function (ev) {
        var b1 = ev.og1Id ? '<button onclick="jumpCross(\'og1\', \'' + (ev.type === 'unit' ? 'unit-detail' : 'pilot-detail') + '\', \'' + ev.og1Id + '\')" class="px-3 py-1.5 rounded bg-sky-500/15 border border-sky-400/50 text-sky-300 font-mono text-xs text-left">OG1: ' + escHtml(ev.og1Label) + ' →</button>' : '<span class="px-3 py-1.5 rounded bg-[#090d14] border border-hangar-border text-slate-500 font-mono text-xs">OG1: ' + escHtml(ev.og1Label) + '</span>';
        var b2 = ev.og2Id ? '<button onclick="jumpCross(\'og2\', \'' + (ev.type === 'unit' ? 'unit-detail' : 'pilot-detail') + '\', \'' + ev.og2Id + '\')" class="px-3 py-1.5 rounded bg-violet-500/15 border border-violet-400/50 text-violet-300 font-mono text-xs text-left">OG2: ' + escHtml(ev.og2Label) + ' →</button>' : '<span class="px-3 py-1.5 rounded bg-[#090d14] border border-hangar-border text-slate-500 font-mono text-xs">OG2: ' + escHtml(ev.og2Label) + '</span>';
        return '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5"><h3 class="text-lg font-bold">' + escHtml(ev.title) + '</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + b1 + b2 + '</div><p class="text-xs text-slate-300 font-body">' + escHtml(ev.gbaChanges) + '</p><p class="text-xs text-amber-300 font-body bg-[#090d14] border-l-2 border-amber-400 pl-3 py-1.5">' + escHtml(ev.ps2Warning) + '</p></article>';
      }).join('') + '</div>';
    }

    return (
      '<div class="space-y-6">' +
        '<div class="flex flex-wrap items-end justify-between gap-3 border-b border-[#d4b46a]/20 pb-4">' +
          '<div><div class="font-mono text-[10px] tracking-[0.22em] text-[#d4b46a] uppercase">' + g.shortCode + ' · ' + escHtml(g.platform).toUpperCase() + ' // LORE ARCHIVE COMPLETO</div><h2 class="font-editorial text-2xl sm:text-3xl font-bold text-slate-50 mt-1">' + (getGameFeatures(g).wGauge ? 'Historia Completa, Lore y Evolución OG1 ↔ OG2' : ('Historia Completa y Archivo Lore — ' + escHtml(g.shortCode))) + '</h2></div>' +
          '<button onclick="navigate(\'walkthrough\')" class="px-4 py-2 rounded-sm bg-[#d4b46a]/15 hover:bg-[#d4b46a] border border-[#d4b46a]/55 text-[#f3dfad] hover:text-[#141006] font-mono text-[11px] font-bold tracking-wider transition">GUÍA MAESTRA →</button>' +
        '</div>' +
        '<div class="flex flex-wrap gap-1 border-b border-slate-800/90">' + tabs.map(function (t) {
          var cls = state.loreTab === t.id ? 'text-[#f3dfad] border-b-2 border-[#d4b46a] bg-[#d4b46a]/5' : 'text-slate-400 border-b-2 border-transparent hover:text-slate-100';
          return '<button onclick="state.loreTab=\'' + t.id + '\'; render();" class="px-4 py-2.5 font-mono text-xs font-semibold tracking-wider transition ' + cls + '">' + escHtml(t.label) + '</button>';
        }).join('') + '</div>' +
        '<input type="text" value="' + escAttr(state.loreSearch) + '" oninput="state.loreSearch=this.value; render();" placeholder="Buscar en historia, personajes, facciones, cronología o glosario..." class="w-full bg-[#0b0f18] border border-slate-800 focus:border-[#d4b46a]/70 rounded-sm px-4 py-2.5 text-sm outline-none transition"/>' +
        body +
      '</div>'
    );
  }

  function toggleGuideCheck(key) {
    state.guideChecked[key] = !state.guideChecked[key];
    safeStorageSet('srw_v3_guide_chk', JSON.stringify(state.guideChecked));
    render();
  }

  function renderWalkthroughView() {
    var g = getGame();
    var gd = GUIDES_DB[g.id];
    if (!gd) {
      return '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-6 font-mono text-xs text-slate-400">Guía Maestra en preparación para ' + escHtml(g.title) + '.</div>';
    }
    var missList = gd.missables || [];
    var missDone = missList.filter(function (m, idx) { return !!state.guideChecked[g.id + ':miss:' + idx]; }).length;
    var tabs = [
      { id: 'meta', label: 'Meta y Sistemas' },
      { id: 'routes', label: 'Rutas y Campaña (' + (gd.routeGuide || []).length + ')' },
      { id: 'upgrades', label: 'Economía y Mejoras' },
      { id: 'squad', label: 'Escuadrón Tier S (' + (gd.squadTierS || []).length + ')' },
      { id: 'missables', label: 'Anti-Errores (' + missDone + '/' + missList.length + ')' }
    ];
    if (!tabs.some(function (t) { return t.id === state.guideTab; })) state.guideTab = 'meta';

    var body = '';
    if (state.guideTab === 'meta') {
      var m = gd.meta || {};
      body =
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
          '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4"><div class="font-mono text-[10px] text-sky-400 uppercase">DIFICULTAD / PERFIL</div><div class="text-base font-bold text-slate-100 mt-1">' + escHtml(m.difficulty || 'Estándar') + '</div></div>' +
          '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4"><div class="font-mono text-[10px] text-amber-400 uppercase">DURACIÓN ESTIMADA</div><div class="text-base font-bold text-slate-100 mt-1">' + escHtml(m.playtime || '40–60 horas') + '</div></div>' +
          '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4"><div class="font-mono text-[10px] text-emerald-400 uppercase">MECÁNICA DOMINANTE</div><div class="text-base font-bold text-slate-100 mt-1">' + escHtml(m.coreMechanic || '') + '</div></div>' +
        '</div>' +
        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-3">' +
          '<h3 class="text-lg font-bold text-sky-300">Análisis Estratégico (Cómo Romper el Juego)</h3>' +
          '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escRich(m.overview || '') + '</p>' +
          '<div class="bg-[#090d14] border-l-2 border-amber-400 p-3.5 rounded-r space-y-1.5">' +
            '<div class="font-mono text-[11px] font-bold text-amber-300 uppercase">REGLAS DE ORO (GAMEFAQS / GUÍA OFICIAL)</div>' +
            '<ul class="space-y-1.5 text-xs text-slate-200 font-body list-disc pl-5">' +
              (m.goldenRules || []).map(function (r) { return '<li>' + escRich(r) + '</li>'; }).join('') +
            '</ul>' +
          '</div>' +
        '</section>';
    } else if (state.guideTab === 'routes') {
      body = '<div class="space-y-4">' + (gd.routeGuide || []).map(function (rg) {
        return (
          '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="font-mono text-xs font-bold text-sky-400 uppercase">' + escHtml(rg.phase) + '</span>' +
              (rg.recommended ? '<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/50 font-mono text-[10px] text-emerald-300">' + escHtml(rg.recommended) + '</span>' : '') +
            '</div>' +
            '<h3 class="text-lg font-bold text-slate-100">' + escHtml(rg.title) + '</h3>' +
            '<p class="text-xs text-slate-200 font-body leading-relaxed">' + escHtml(rg.strategy) + '</p>' +
            (rg.warning ? '<div class="text-xs font-mono text-rose-300 bg-rose-950/20 border border-rose-500/30 rounded px-3 py-2">⚠ ' + escHtml(rg.warning) + '</div>' : '') +
          '</article>'
        );
      }).join('') + '</div>';
    } else if (state.guideTab === 'upgrades') {
      var up = gd.upgradePriority || {};
      body =
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5">' +
            '<div class="font-mono text-[10px] text-sky-400 uppercase">PRIORIDAD DE MEJORAS DE MECHA</div>' +
            '<h3 class="text-lg font-bold text-slate-100">Inversión de Dinero / Barras</h3>' +
            '<ul class="space-y-2 text-xs text-slate-200 font-body list-disc pl-5">' +
              (up.mechaOrder || []).map(function (x) { return '<li>' + escRich(x) + '</li>'; }).join('') +
            '</ul>' +
          '</section>' +
          '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5">' +
            '<div class="font-mono text-[10px] text-violet-300 uppercase">DESARROLLO DE PILOTOS &amp; RECURSOS</div>' +
            '<h3 class="text-lg font-bold text-slate-100">Habilidades, PP / TacP y Economía</h3>' +
            '<ul class="space-y-2 text-xs text-slate-200 font-body list-disc pl-5">' +
              (up.pilotOrder || []).map(function (x) { return '<li>' + escRich(x) + '</li>'; }).join('') +
            '</ul>' +
          '</section>' +
        '</div>' +
        (up.economyTip ? '<section class="bg-[#090d14] border border-emerald-500/40 rounded-lg p-4 text-xs text-emerald-200 font-body"><strong class="font-mono text-emerald-400">TRUCO DE ECONOMÍA: </strong>' + escHtml(up.economyTip) + '</section>' : '');
    } else if (state.guideTab === 'squad') {
      body = '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + (gd.squadTierS || []).map(function (sq) {
        var hasUnit = sq.unitId && g.units.some(function (u) { return u.id === sq.unitId; });
        return (
          '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/60 font-mono text-[10px] font-bold text-amber-300">' + escHtml(sq.tier || 'TIER S') + '</span>' +
              '<span class="font-mono text-[10px] text-sky-400 uppercase">' + escHtml(sq.role || '') + '</span>' +
            '</div>' +
            '<h3 class="text-lg font-bold text-slate-100">' + escHtml(sq.unit) + '</h3>' +
            '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(sq.why) + '</p>' +
            '<div class="bg-[#090d14] border border-hangar-border rounded p-2.5 text-[11px] font-mono text-sky-200">BUILD: ' + escHtml(sq.build) + '</div>' +
            (hasUnit ? '<button onclick="navigate(\'unit-detail\', \'' + sq.unitId + '\')" class="font-mono text-xs text-emerald-400 hover:underline">ABRIR FICHA DEL MECHA →</button>' : '') +
          '</article>'
        );
      }).join('') + '</div>';
    } else {
      body =
        '<div class="space-y-3">' +
          missList.map(function (ms, idx) {
            var key = g.id + ':miss:' + idx;
            var chk = !!state.guideChecked[key];
            return (
              '<label class="flex items-start gap-3 bg-hangar-panel border ' + (chk ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-hangar-border') + ' rounded-lg p-4 cursor-pointer">' +
                '<input type="checkbox" ' + (chk ? 'checked' : '') + ' onchange="toggleGuideCheck(\'' + key + '\')" class="mt-1 w-4 h-4 accent-emerald-400 shrink-0"/>' +
                '<div class="space-y-1 flex-1">' +
                  '<div class="flex flex-wrap items-center justify-between gap-2"><span class="font-bold text-sm text-slate-100">' + escHtml(ms.title) + '</span><span class="font-mono text-[10px] text-amber-300">' + escHtml(ms.when) + '</span></div>' +
                  '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(ms.detail) + '</p>' +
                '</div>' +
              '</label>'
            );
          }).join('') +
        '</div>';
    }

    var srcHtml = (gd.sources && gd.sources.length)
      ? '<section class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400"><span class="text-sky-400 font-bold">FUENTES DE GUÍA:</span>' + gd.sources.map(function (s) { return '<span class="px-2 py-0.5 rounded bg-hangar-panel border border-hangar-border text-slate-300">' + escHtml(s) + '</span>'; }).join('') + '</section>'
      : '';

    return (
      '<div class="space-y-6">' +
        '<div class="flex flex-wrap items-end justify-between gap-3 border-b border-[#d4b46a]/20 pb-4">' +
          '<div><div class="font-mono text-[10px] tracking-[0.22em] text-[#d4b46a] uppercase">' + escHtml(g.shortCode + ' · ' + g.platform.toUpperCase()) + ' // GUÍA MAESTRA &amp; WALKTHROUGH TÁCTICO</div><h2 class="font-editorial text-2xl sm:text-3xl font-bold text-slate-50 mt-1">Guía Completa de Optimización — ' + escHtml(g.title) + '</h2></div>' +
          '<div class="flex gap-2">' +
            '<button onclick="navigate(\'secrets\')" class="px-3.5 py-1.5 rounded-sm bg-[#0c1018] hover:border-[#d4b46a] border border-slate-700 text-slate-200 hover:text-[#f3dfad] font-mono text-[11px] font-semibold transition">SECRETOS →</button>' +
            '<button onclick="navigate(\'lore\')" class="px-3.5 py-1.5 rounded-sm bg-[#0c1018] hover:border-[#d4b46a] border border-slate-700 text-slate-200 hover:text-[#f3dfad] font-mono text-[11px] font-semibold transition">LORE →</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap gap-1 border-b border-slate-800/90">' + tabs.map(function (t) {
          var cls = state.guideTab === t.id ? 'text-[#f3dfad] border-b-2 border-[#d4b46a] bg-[#d4b46a]/5' : 'text-slate-400 border-b-2 border-transparent hover:text-slate-100';
          return '<button onclick="state.guideTab=\'' + t.id + '\'; render();" class="px-4 py-2.5 font-mono text-xs font-semibold tracking-wider transition ' + cls + '">' + escHtml(t.label) + '</button>';
        }).join('') + '</div>' +
        body +
        srcHtml +
      '</div>'
    );
  }

  function jumpCross(gameId, view, id) {
    if (!GAMES_DB[gameId]) return;
    state.activeGame = gameId;
    state.secretsRoute = 'all';
    state.pilotRoleFilter = 'all';
    safeStorageSet('srw_wod_active_game', gameId);
    navigate(view, id);
  }

  function renderNGPlus() {
    var g = getGame();
    var ng = g.ngPlus || { title: 'Nuevo Juego +', intro: '', carryOver: [], checklist: [] };
    var carryList = ng.carryOver || (ng.notes ? [ng.notes] : []);
    return (
      '<div class="space-y-5">' +
        '<div><div class="font-mono text-[11px] text-violet-300">' + escHtml(g.shortCode + ' · ' + g.platform.toUpperCase()) + ' // CLEAR DATA &amp; REJUGABILIDAD</div><h2 class="text-2xl font-bold">' + escHtml(ng.title) + '</h2></div>' +
        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-3">' +
          '<p class="text-sm text-slate-300 font-body">' + escHtml(ng.intro) + '</p>' +
          (carryList.length ? '<ul class="space-y-1.5 text-xs text-sky-200 font-body list-disc pl-5">' + carryList.map(function (c) { return '<li>' + escHtml(c) + '</li>'; }).join('') + '</ul>' : '') +
        '</section>' +
        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-2.5">' +
          '<h3 class="text-lg font-bold">Checklist de Vueltas</h3>' +
          ng.checklist.map(function (item) {
            var key = g.id + ':' + item.id;
            var chk = !!state.ngChecked[key];
            return '<label class="flex items-center gap-3 bg-[#0b101b] border border-hangar-border rounded p-3 cursor-pointer"><input type="checkbox" ' + (chk ? 'checked' : '') + ' onchange="toggleNg(\'' + key + '\')" class="w-4 h-4 accent-violet-400"/><span class="text-sm text-slate-200 font-body">' + escHtml(item.label) + '</span></label>';
          }).join('') +
        '</section>' +
      '</div>'
    );
  }

  function renderPlatinum() {
    var g = getGame();
    var done = g.achievements.filter(function (a) { return !!state.achChecked[g.id + ':' + a.id]; }).length;
    var cards = g.achievements.map(function (a) {
      var key = g.id + ':' + a.id;
      var chk = !!state.achChecked[key];
      return (
        '<label class="bg-hangar-panel border ' + (chk ? 'border-amber-400/60 bg-amber-950/10' : 'border-hangar-border') + ' rounded-lg p-4 flex items-start gap-3 cursor-pointer">' +
          '<input type="checkbox" ' + (chk ? 'checked' : '') + ' onchange="toggleAch(\'' + key + '\')" class="mt-1 w-4 h-4 accent-amber-400"/>' +
          '<div class="flex-1"><div class="flex justify-between gap-2"><span class="font-bold text-slate-100">' + escHtml(a.title || a.name) + '</span><span class="font-mono text-xs text-amber-300 shrink-0">' + escHtml((a.tier ? a.tier + ' · ' : '') + a.pts + ' PTS') + '</span></div><p class="text-xs text-slate-300 font-body mt-1">' + escHtml(a.desc) + '</p></div>' +
        '</label>'
      );
    }).join('');

    return (
      '<div class="space-y-5">' +
        '<div><div class="font-mono text-[11px] text-amber-400">' + escHtml(g.shortCode + ' · ' + g.platform.toUpperCase()) + ' // LOGROS' + (g.raGameId ? ' &amp; RA ID ' + g.raGameId : '') + '</div><h2 class="text-2xl font-bold">Salón de Platino (' + done + '/' + g.achievements.length + ')</h2></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + cards + '</div>' +
        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-3">' +
          '<h3 class="text-lg font-bold">RetroAchievements (Opcional · Local)</h3>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<input type="text" value="' + escAttr(state.raConfig.username || '') + '" onchange="state.raConfig.username=this.value; saveRaCfg();" placeholder="Usuario RA" class="bg-[#090d14] border border-hangar-border rounded px-3 py-2 text-sm"/>' +
            '<input type="password" value="' + escAttr(state.raConfig.apiKey || '') + '" onchange="state.raConfig.apiKey=this.value; saveRaCfg();" placeholder="Web API Key (no se exporta por defecto)" class="bg-[#090d14] border border-hangar-border rounded px-3 py-2 text-sm"/>' +
          '</div>' +
          '<label class="inline-flex items-center gap-2 text-xs font-mono text-amber-300 cursor-pointer"><input type="checkbox" ' + (state.raConfig.includeApiInBackup ? 'checked' : '') + ' onchange="state.raConfig.includeApiInBackup=this.checked; saveRaCfg();"/> Incluir API Key en el archivo de backup (bajo tu responsabilidad)</label>' +
        '</section>' +
      '</div>'
    );
  }

  function renderToolsView() {
    var g = getGame();
    var feat = getGameFeatures(g);
    var tabs = [
      { id: 'units', label: 'Comparador Mechas' },
      { id: 'pilots', label: feat.humanPilots ? 'Comparador Pilotos' : 'Comparador Unidades Conscientes' }
    ];
    if (feat.wGauge) tabs.push({ id: 'wgauge', label: 'Constructor W-Gauge' });
    if (feat.pp) tabs.push({ id: 'pp', label: 'Planificador PP' });
    if (!tabs.some(function (t) { return t.id === state.compareTab; })) state.compareTab = 'units';

    var body = '';
    if (state.compareTab === 'units') {
      var uA = g.units.find(function (u) { return u.id === state.compareA; }) || g.units[0];
      var uB = g.units.find(function (u) { return u.id === state.compareB; }) || g.units[0];
      var opts = g.units.map(function (u) { return '<option value="' + u.id + '">' + escHtml(u.name) + '</option>'; }).join('');
      body =
        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-4">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<select onchange="state.compareA=this.value; render();" class="bg-[#090d14] border border-hangar-border rounded p-2 font-mono text-sm">' + opts.replace('value="' + uA.id + '"', 'value="' + uA.id + '" selected') + '</select>' +
            '<select onchange="state.compareB=this.value; render();" class="bg-[#090d14] border border-hangar-border rounded p-2 font-mono text-sm">' + opts.replace('value="' + uB.id + '"', 'value="' + uB.id + '" selected') + '</select>' +
          '</div>' +
          '<table class="w-full font-mono text-xs tabular-nums">' +
            '<thead><tr class="border-b border-hangar-border text-slate-400"><th class="text-left py-2">STAT</th><th class="text-right py-2 text-sky-300">' + escHtml(uA.name) + '</th><th class="text-right py-2 text-violet-300">' + escHtml(uB.name) + '</th></tr></thead>' +
            '<tbody>' + (getGameFeatures(g).wGauge ? ['hp', 'en', 'armor', 'mob', 'move', 'wSpace'] : ['hp', 'en', 'armor', 'mob', 'move']).map(function (k) {
              return '<tr class="border-b border-hangar-border/50"><td class="py-2">' + k.toUpperCase() + '</td><td class="text-right py-2">' + uA.stats[k] + '</td><td class="text-right py-2">' + uB.stats[k] + '</td></tr>';
            }).join('') + '</tbody>' +
          '</table>' +
        '</div>';
    } else if (state.compareTab === 'pilots') {
      var pA = g.pilots.find(function (p) { return p.id === state.comparePilotA; }) || g.pilots[0];
      var pB = g.pilots.find(function (p) { return p.id === state.comparePilotB; }) || g.pilots[0];
      var popts = g.pilots.map(function (p) { return '<option value="' + p.id + '">' + escHtml(p.name) + '</option>'; }).join('');
      body =
        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-4">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<select onchange="state.comparePilotA=this.value; render();" class="bg-[#090d14] border border-hangar-border rounded p-2 font-mono text-sm">' + popts.replace('value="' + pA.id + '"', 'value="' + pA.id + '" selected') + '</select>' +
            '<select onchange="state.comparePilotB=this.value; render();" class="bg-[#090d14] border border-hangar-border rounded p-2 font-mono text-sm">' + popts.replace('value="' + pB.id + '"', 'value="' + pB.id + '" selected') + '</select>' +
          '</div>' +
          '<table class="w-full font-mono text-xs tabular-nums">' +
            '<thead><tr class="border-b border-hangar-border text-slate-400"><th class="text-left py-2">STAT</th><th class="text-right py-2 text-emerald-300">' + escHtml(pA.name) + '</th><th class="text-right py-2 text-amber-300">' + escHtml(pB.name) + '</th></tr></thead>' +
            '<tbody>' + ['mel', 'rng', 'hit', 'evd', 'def', 'man'].map(function (k) {
              return '<tr class="border-b border-hangar-border/50"><td class="py-2">' + k.toUpperCase() + '</td><td class="text-right py-2">' + pA.stats[k] + '</td><td class="text-right py-2">' + pB.stats[k] + '</td></tr>';
            }).join('') + '</tbody>' +
          '</table>' +
        '</div>';
    } else if (state.compareTab === 'wgauge') {
      var unit = g.units.find(function (u) { return u.id === state.wGaugeUnitId; }) || g.units[0];
      var cap = unit.stats.wSpace || 0;
      var avail = COMBAT_DB.wGaugeWeapons.filter(function (w) { return w.games.indexOf(g.id) !== -1; });
      var used = state.wGaugeSelectedIds.reduce(function (sum, wid) {
        var found = avail.find(function (w) { return w.id === wid; });
        return sum + (found ? found.wSize : 0);
      }, 0);
      var over = used > cap;
      body =
        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<select onchange="state.wGaugeUnitId=this.value; state.wGaugeSelectedIds=[]; render();" class="bg-[#090d14] border border-hangar-border rounded p-2 font-mono text-sm">' +
              g.units.map(function (u) { return '<option value="' + u.id + '"' + (u.id === unit.id ? ' selected' : '') + '>' + escHtml(u.name) + ' (W-Space ' + u.stats.wSpace + ')</option>'; }).join('') +
            '</select>' +
            '<span class="font-mono text-sm ' + (over ? 'text-rose-400 font-bold' : 'text-sky-300') + '">USADO: ' + used + ' / ' + cap + '</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
            avail.map(function (w) {
              var checked = state.wGaugeSelectedIds.indexOf(w.id) !== -1;
              return '<label class="flex items-center justify-between bg-[#0b101b] border border-hangar-border rounded p-3 cursor-pointer"><span class="flex items-center gap-2"><input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="toggleWGaugeWeapon(\'' + w.id + '\')" class="accent-sky-400"/><span class="font-bold text-sm">' + escHtml(w.name) + '</span></span><span class="font-mono text-xs text-amber-300">W-Size ' + w.wSize + ' · ATK ' + w.atk + '</span></label>';
            }).join('') +
          '</div>' +
        '</div>';
    } else {
      var pilot = g.pilots.find(function (p) { return p.id === state.ppPilotId; }) || g.pilots[0];
      var pKey = g.id + ':' + pilot.id;
      var plan = state.ppPlanner[pKey] || { budget: 150, picked: [] };
      var learnable = COMBAT_DB.skills.filter(function (s) { return s.learnable; });
      var cost = plan.picked.length * 60;
      body =
        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<select onchange="state.ppPilotId=this.value; render();" class="bg-[#090d14] border border-hangar-border rounded p-2 font-mono text-sm">' +
              g.pilots.map(function (p) { return '<option value="' + p.id + '"' + (p.id === pilot.id ? ' selected' : '') + '>' + escHtml(p.name) + '</option>'; }).join('') +
            '</select>' +
            '<span class="font-mono text-xs text-emerald-300">ESTIMADO: ' + cost + ' PP (' + plan.picked.length + ' skills · referencia GBA)</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
            learnable.map(function (s) {
              var checked = plan.picked.indexOf(s.id) !== -1;
              return '<label class="flex items-start gap-2.5 bg-[#0b101b] border border-hangar-border rounded p-3 cursor-pointer"><input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="togglePpSkill(\'' + pKey + '\', \'' + s.id + '\')" class="mt-1 accent-emerald-400"/><div><div class="font-mono text-xs font-bold text-emerald-300">' + escHtml(s.name) + '</div><div class="text-xs text-slate-300 font-body">' + escHtml(s.effect) + '</div></div></label>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="space-y-5">' +
        '<div><div class="font-mono text-[11px] text-violet-300">' + g.shortCode + ' ' + escHtml(g.platform).toUpperCase() + ' // TACTICAL SUITE</div><h2 class="text-2xl font-bold">Herramientas Tácticas</h2></div>' +
        '<div class="flex flex-wrap gap-2">' + tabs.map(function (t) {
          var cls = state.compareTab === t.id ? 'bg-violet-500/20 text-violet-200 border-violet-400/60' : 'bg-hangar-panel text-slate-400 border-hangar-border';
          return '<button onclick="state.compareTab=\'' + t.id + '\'; render();" class="px-3 py-1.5 rounded font-mono text-xs font-bold border ' + cls + '">' + escHtml(t.label) + '</button>';
        }).join('') + '</div>' +
        body +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 7. MEDIA DB PRO (INDEXEDDB + DUPLICADOS + ZOOM + METADATOS)
  // ---------------------------------------------------------------------------
  function renderAssetsManager() {
    var g = getGame();
    var q = state.assetSearch.trim().toLowerCase();
    var slots = [];
    g.units.forEach(function (u) { slots.push({ key: g.id + ':unit:' + u.id, gameId: g.id, type: 'unit', id: u.id, label: u.name, sub: u.code + ' · Mecha', aliases: [u.code].concat(u.aliases || []) }); });
    g.pilots.forEach(function (p) { slots.push({ key: g.id + ':pilot:' + p.id, gameId: g.id, type: 'pilot', id: p.id, label: p.name, sub: p.faction + ' · Retrato', aliases: p.aliases || [] }); });

    var filtered = slots.filter(function (s) {
      var rec = state.assetsMap[s.key] || STATIC_ASSETS[s.key];
      if (state.assetFilter === 'loaded' && !rec) return false;
      if (state.assetFilter === 'empty' && rec) return false;
      return !q || (s.label + ' ' + s.sub + ' ' + s.aliases.join(' ')).toLowerCase().indexOf(q) !== -1;
    });

    var cards = filtered.map(function (s) {
      var customRec = state.assetsMap[s.key];
      var rec = customRec || STATIC_ASSETS[s.key];
      var thumb = rec
        ? '<img src="' + escAttr(rec.dataUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(s.label) + '" class="max-h-20 ' + (rec.kind && rec.kind.indexOf('oficial') !== -1 ? '' : 'pixel-art ') + 'object-contain"/>'
        : '<span class="font-mono text-[10px] text-slate-500">VACÍO</span>';
      var meta = customRec
        ? '<div class="font-mono text-[10px] text-emerald-300">' + (customRec.width || '?') + 'x' + (customRec.height || '?') + ' · ' + escHtml(customRec.kind || 'sprite') + ' (IDB)</div>'
        : (rec
          ? '<div class="font-mono text-[10px] text-sky-300">' + (rec.width || '?') + 'x' + (rec.height || '?') + ' · ' + escHtml(rec.kind || 'asset local') + '</div>'
          : '<div class="font-mono text-[10px] text-slate-500">Sin archivo cargado</div>');
      return (
        '<article class="bg-hangar-panel border border-hangar-border rounded-lg p-3.5 space-y-2.5">' +
          '<div class="h-24 bg-radar-bay rounded border border-hangar-border/70 flex items-center justify-center">' + thumb + '</div>' +
          '<div><div class="font-bold text-sm text-slate-100 truncate">' + escHtml(s.label) + '</div><div class="font-mono text-[10px] text-slate-400 truncate">' + escHtml(s.sub) + '</div>' + meta + '</div>' +
          '<div class="flex gap-1.5">' +
            '<label class="flex-1 text-center py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-300 font-mono text-[10px] font-bold cursor-pointer">' + (customRec ? 'REEMPLAZAR' : 'SUBIR') + '<input type="file" accept="image/*" class="hidden" onchange="handleSingleAssetUpload(\'' + s.key + '\', \'' + g.id + '\', \'' + s.type + '\', \'' + s.id + '\', this.files[0])"/></label>' +
            (rec ? '<button onclick="openMediaModal(\'' + s.key + '\')" class="px-2.5 py-1 rounded bg-hangar-card border border-hangar-border font-mono text-[10px] text-slate-200">ZOOM</button>' : '') +
            (customRec ? '<button onclick="deleteAssetSlot(\'' + s.key + '\')" class="px-2 py-1 rounded bg-rose-500/15 border border-rose-500/40 font-mono text-[10px] text-rose-300">X</button>' : '') +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
          '<div><div class="font-mono text-[11px] text-sky-400">INDEXEDDB // CONSERVA ORIGINAL + METADATOS</div><h2 class="text-2xl font-bold">Media DB Pro (' + g.shortCode + ')</h2></div>' +
          '<label class="px-4 py-2 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/60 text-emerald-200 font-mono text-xs font-bold cursor-pointer">CARGA MASIVA + AUTO-MATCH<input type="file" accept="image/*" multiple class="hidden" onchange="handleBulkAssetUpload(this.files)"/></label>' +
        '</div>' +
        '<div class="flex flex-wrap gap-2 bg-hangar-panel border border-hangar-border rounded-lg p-3">' +
          '<input type="text" value="' + escAttr(state.assetSearch) + '" oninput="state.assetSearch=this.value; render();" placeholder="Buscar por nombre, código o alias..." class="flex-1 min-w-[200px] bg-[#090d14] border border-hangar-border rounded px-3 py-1.5 text-sm outline-none"/>' +
          ['all', 'loaded', 'empty'].map(function (f) {
            var cls = state.assetFilter === f ? 'bg-sky-500/20 text-sky-300 border-sky-400/60' : 'bg-[#090d14] text-slate-400 border-hangar-border';
            return '<button onclick="state.assetFilter=\'' + f + '\'; render();" class="px-3 py-1.5 rounded font-mono text-xs border ' + cls + '">' + f.toUpperCase() + '</button>';
          }).join('') +
        '</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">' + cards + '</div>' +
      '</div>'
    );
  }

  function handleSingleAssetUpload(key, gameId, type, id, file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var dataUrl = String(reader.result || '');
      var img = new Image();
      img.onload = function () {
        var hash = computeDataUrlHash(dataUrl);
        var dupKey = Object.keys(state.assetsMap).find(function (k) {
          return k !== key && state.assetsMap[k] && state.assetsMap[k].hash === hash;
        });
        var record = {
          key: key, gameId: gameId, type: type, entityId: id,
          kind: type === 'pilot' ? 'portrait' : 'sprite',
          normalizedName: file.name, originalFileName: file.name,
          mime: file.type || 'image/png', sizeBytes: file.size || 0,
          width: img.naturalWidth, height: img.naturalHeight,
          isDerivative: false, hash: hash, source: 'Carga local',
          credit: '', license: 'Usuario / Local', updatedAt: new Date().toISOString(),
          dataUrl: dataUrl
        };
        idbPutAsset(record).then(function () {
          state.assetsMap[key] = record;
          showToast(dupKey ? 'Guardado (aviso: duplicado detectado en ' + dupKey + ')' : 'Recurso guardado en IndexedDB');
          render();
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  function handleBulkAssetUpload(fileList) {
    if (!fileList || !fileList.length) return;
    var g = getGame();
    var matched = 0;
    Array.prototype.forEach.call(fileList, function (file) {
      var base = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
      var target = null;
      g.units.forEach(function (u) {
        var tokens = [u.id, u.name, u.code].concat(u.aliases || []).map(function (t) { return String(t).toLowerCase().replace(/[^a-z0-9]/g, ''); });
        if (tokens.some(function (tk) { return tk && (base.indexOf(tk) !== -1 || tk.indexOf(base) !== -1); })) {
          target = { key: g.id + ':unit:' + u.id, type: 'unit', id: u.id };
        }
      });
      if (!target) {
        g.pilots.forEach(function (p) {
          var tokens = [p.id, p.name].concat(p.aliases || []).map(function (t) { return String(t).toLowerCase().replace(/[^a-z0-9]/g, ''); });
          if (tokens.some(function (tk) { return tk && (base.indexOf(tk) !== -1 || tk.indexOf(base) !== -1); })) {
            target = { key: g.id + ':pilot:' + p.id, type: 'pilot', id: p.id };
          }
        });
      }
      if (target) {
        matched++;
        handleSingleAssetUpload(target.key, g.id, target.type, target.id, file);
      }
    });
    showToast('Emparejados ' + matched + ' de ' + fileList.length + ' archivos en ' + g.shortCode);
  }

  function deleteAssetSlot(key) {
    idbDeleteAsset(key).then(function () {
      delete state.assetsMap[key];
      showToast('Recurso eliminado de IndexedDB');
      render();
    });
  }

  function resolveModalRecord(key) {
    if (state.mediaModalCustom) return state.mediaModalCustom;
    if (!key) return null;
    var parts = String(key).split(':');
    if (parts.length === 3) {
      return getAssetRecord(parts[0], parts[1], parts[2]);
    }
    return state.assetsMap[key] || STATIC_ASSETS[key] || null;
  }

  function openMediaModal(key) {
    state.mediaModalCustom = null;
    state.mediaModalKey = key;
    state.mediaModalZoom = 1;
    state.mediaModalPanX = 0;
    state.mediaModalPanY = 0;
    state.mediaModalBg = state.bayBg || 'radar';
    renderMediaModal();
  }

  function openCollectionImageModal(url, title, meta) {
    state.mediaModalKey = 'collection:' + title;
    state.mediaModalCustom = { dataUrl: url, width: '', height: '', kind: 'artwork-oficial', source: meta || title };
    state.mediaModalZoom = 1;
    state.mediaModalPanX = 0;
    state.mediaModalPanY = 0;
    state.mediaModalBg = 'dark';
    renderMediaModal();
  }

  function applyMediaModalTransform() {
    var img = document.getElementById('media-modal-img');
    var lbl = document.getElementById('media-modal-zoom-label');
    if (img) {
      img.style.transform = 'translate3d(' + state.mediaModalPanX.toFixed(1) + 'px, ' + state.mediaModalPanY.toFixed(1) + 'px, 0) scale(' + state.mediaModalZoom.toFixed(3) + ')';
    }
    if (lbl) {
      lbl.textContent = Math.round(state.mediaModalZoom * 100) + '%';
    }
  }

  function setMediaModalZoom(z, resetPan) {
    var clamped = Math.max(0.5, Math.min(5, Number(z) || 1));
    state.mediaModalZoom = Math.round(clamped * 100) / 100;
    if (resetPan || state.mediaModalZoom <= 1) {
      state.mediaModalPanX = 0;
      state.mediaModalPanY = 0;
    }
    renderMediaModal();
  }

  function stepMediaModalZoom(delta) {
    setMediaModalZoom((state.mediaModalZoom || 1) + delta, false);
  }

  function resetMediaModalView() {
    state.mediaModalZoom = 1;
    state.mediaModalPanX = 0;
    state.mediaModalPanY = 0;
    renderMediaModal();
  }

  function setMediaModalBg(bg) {
    state.mediaModalBg = bg || 'radar';
    renderMediaModal();
  }

  var modalDragState = { active: false, startX: 0, startY: 0, origPanX: 0, origPanY: 0 };
  window.addEventListener('mousemove', function (e) {
    if (!modalDragState.active) return;
    state.mediaModalPanX = modalDragState.origPanX + (e.clientX - modalDragState.startX);
    state.mediaModalPanY = modalDragState.origPanY + (e.clientY - modalDragState.startY);
    applyMediaModalTransform();
  });
  window.addEventListener('mouseup', function () {
    if (!modalDragState.active) return;
    modalDragState.active = false;
    var st = document.getElementById('media-modal-stage');
    if (st) {
      st.classList.remove('cursor-grabbing');
      st.classList.add('cursor-grab');
    }
  });

  function bindMediaModalMouseControls() {
    var stage = document.getElementById('media-modal-stage');
    if (!stage || stage._bound) return;
    stage._bound = true;

    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var rect = stage.getBoundingClientRect();
      var cx = e.clientX - rect.left - rect.width / 2;
      var cy = e.clientY - rect.top - rect.height / 2;
      var oldZoom = state.mediaModalZoom || 1;
      var factor = e.deltaY < 0 ? 1.16 : 0.86;
      var newZoom = Math.max(0.5, Math.min(5, Math.round(oldZoom * factor * 100) / 100));
      if (newZoom === oldZoom) return;
      var ratio = newZoom / oldZoom;
      state.mediaModalPanX = cx - (cx - state.mediaModalPanX) * ratio;
      state.mediaModalPanY = cy - (cy - state.mediaModalPanY) * ratio;
      state.mediaModalZoom = newZoom;
      if (newZoom <= 1.01 && newZoom >= 0.99) {
        state.mediaModalZoom = 1;
        state.mediaModalPanX = 0;
        state.mediaModalPanY = 0;
      }
      applyMediaModalTransform();
    }, { passive: false });

    stage.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      modalDragState.active = true;
      modalDragState.startX = e.clientX;
      modalDragState.startY = e.clientY;
      modalDragState.origPanX = state.mediaModalPanX;
      modalDragState.origPanY = state.mediaModalPanY;
      stage.classList.add('cursor-grabbing');
      stage.classList.remove('cursor-grab');
    });

    stage.addEventListener('dblclick', function (e) {
      e.preventDefault();
      if (state.mediaModalZoom > 1.15) {
        state.mediaModalZoom = 1;
        state.mediaModalPanX = 0;
        state.mediaModalPanY = 0;
      } else {
        var rect = stage.getBoundingClientRect();
        var cx = e.clientX - rect.left - rect.width / 2;
        var cy = e.clientY - rect.top - rect.height / 2;
        var newZoom = 2.2;
        state.mediaModalPanX = -cx * (newZoom - 1) * 0.65;
        state.mediaModalPanY = -cy * (newZoom - 1) * 0.65;
        state.mediaModalZoom = newZoom;
      }
      applyMediaModalTransform();
    });
  }

  function renderMediaModal() {
    var key = state.mediaModalKey;
    if (!key) return;
    var rec = resolveModalRecord(key);
    var modal = document.getElementById('media-modal');
    var body = document.getElementById('media-modal-body');
    if (!rec || !modal || !body) return;
    var bgCls = state.mediaModalBg === 'dark' ? 'bay-bg-dark' : (state.mediaModalBg === 'checker' ? 'bay-bg-checker' : 'bg-radar-bay');
    var isSpriteOnly = rec.kind && rec.kind.indexOf('sprite') !== -1;
    var isReal = !!rec.realScale;
    var metaLabel = rec.source
      ? 'Fuente: ' + rec.source
      : ('Archivo: ' + (rec.originalFileName || rec.normalizedName || rec.kind || 'local'));
    var zoomPct = Math.round((state.mediaModalZoom || 1) * 100) + '%';

    body.innerHTML =
      '<div class="flex flex-wrap justify-between items-center border-b border-hangar-border pb-2.5 gap-3">' +
        '<div class="flex items-center gap-2.5 min-w-0">' +
          '<span class="font-mono text-xs text-sky-300 truncate">' + escHtml(key) + '</span>' +
          (rec.hasAltReal ? (
            '<div class="inline-flex rounded border border-[#d4b46a]/70 overflow-hidden font-mono text-[10px] shrink-0">' +
              '<button onclick="toggleArtMode(\'official\')" class="px-2 py-0.5 font-bold transition ' + (!isReal ? 'bg-sky-400 text-[#05121f]' : 'bg-[#0b101b] text-slate-300 hover:text-white') + '">OFICIAL</button>' +
              '<button onclick="toggleArtMode(\'real\')" class="px-2 py-0.5 font-bold transition ' + (isReal ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#0b101b] text-[#e8ce8a] hover:text-white') + '">REAL-SCALE</button>' +
            '</div>'
          ) : '') +
          (rec.hasSecondaryArt ? (
            '<div class="inline-flex rounded border border-[#d4b46a]/70 overflow-hidden font-mono text-[10px] shrink-0">' +
              '<button onclick="togglePilotArtMode(\'portrait\')" class="px-2 py-0.5 font-bold transition ' + (!rec.showingSecondary ? 'bg-[#d4b46a] text-[#141006]' : 'bg-[#0b101b] text-[#e8ce8a] hover:text-white') + '">RETRATO HD</button>' +
              '<button onclick="togglePilotArtMode(\'full\')" class="px-2 py-0.5 font-bold transition ' + (rec.showingSecondary ? 'bg-emerald-400 text-[#05121f]' : 'bg-[#0b101b] text-slate-300 hover:text-white') + '">ARTE COMPLETO</button>' +
            '</div>'
          ) : '') +
          '<span id="media-modal-zoom-label" class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#090d14] border border-hangar-border text-amber-300 tabular-nums shrink-0">' + zoomPct + '</span>' +
        '</div>' +
        '<div class="flex items-center gap-2 shrink-0">' +
          '<span class="hidden md:inline font-mono text-[10px] text-slate-500">Rueda: zoom · Arrastrar: mover · Doble clic: 2.2x</span>' +
          '<button onclick="closeMediaModal()" class="font-mono text-xs px-2.5 py-1 rounded bg-hangar-card border border-hangar-border text-slate-300 hover:text-white">CERRAR [ESC]</button>' +
        '</div>' +
      '</div>' +
      '<div id="media-modal-stage" class="h-[68vh] ' + bgCls + ' rounded-lg border border-hangar-border overflow-hidden select-none cursor-grab relative flex items-center justify-center">' +
        '<img id="media-modal-img" src="' + escAttr(rec.dataUrl) + '" referrerpolicy="no-referrer" draggable="false" class="' + (isSpriteOnly ? 'pixel-art ' : '') + 'max-h-[64vh] max-w-[92%] object-contain will-change-transform pointer-events-none" style="transform: translate3d(' + state.mediaModalPanX.toFixed(1) + 'px, ' + state.mediaModalPanY.toFixed(1) + 'px, 0) scale(' + (state.mediaModalZoom || 1).toFixed(3) + ');"/>' +
      '</div>' +
      '<div class="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">' +
        '<div class="flex flex-wrap items-center gap-1.5">' +
          '<button onclick="stepMediaModalZoom(-0.35)" title="Alejar" class="px-2.5 py-1 rounded border border-hangar-border text-slate-300 hover:text-white hover:border-sky-400">−</button>' +
          [1, 1.5, 2, 3].map(function (z) {
            var active = Math.abs((state.mediaModalZoom || 1) - z) < 0.05;
            return '<button onclick="setMediaModalZoom(' + z + ', ' + (z === 1 ? 'true' : 'false') + ')" class="px-2.5 py-1 rounded border transition ' + (active ? 'bg-sky-500/20 border-sky-400 text-sky-300 font-bold' : 'border-hangar-border text-slate-400 hover:text-white') + '">' + z + 'x</button>';
          }).join('') +
          '<button onclick="stepMediaModalZoom(0.35)" title="Acercar" class="px-2.5 py-1 rounded border border-hangar-border text-slate-300 hover:text-white hover:border-sky-400">+</button>' +
          '<button onclick="resetMediaModalView()" class="px-2.5 py-1 rounded border border-amber-400/50 text-amber-300 hover:bg-amber-500/15 ml-1">CENTRAR</button>' +
          '<span class="text-slate-600 mx-1">|</span>' +
          [['radar', 'RADAR'], ['dark', 'OSCURO'], ['checker', 'ALPHA']].map(function (b) {
            var active = state.mediaModalBg === b[0];
            return '<button onclick="setMediaModalBg(\'' + b[0] + '\')" class="px-2 py-1 rounded border transition ' + (active ? 'bg-sky-500/20 border-sky-400 text-sky-300 font-bold' : 'border-hangar-border text-slate-400 hover:text-white') + '">' + b[1] + '</button>';
          }).join('') +
        '</div>' +
        '<div class="text-slate-400 text-[11px] truncate">' + escHtml(metaLabel) + '</div>' +
      '</div>';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    bindMediaModalMouseControls();
  }

  function closeMediaModal() {
    state.mediaModalKey = null;
    state.mediaModalCustom = null;
    var modal = document.getElementById('media-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  // ---------------------------------------------------------------------------
  // 7B. MUSEO Y ARCHIVO DE COLECCIONISMO SRW (POR CONSOLA + EDICIONES)
  // ---------------------------------------------------------------------------
  function rarityBadgeCls(rarity) {
    var r = (rarity || '').toLowerCase();
    if (r.indexOf('grial') !== -1) return 'bg-amber-500/20 text-amber-300 border-amber-400/60';
    if (r.indexOf('raro') !== -1) return 'bg-violet-500/20 text-violet-300 border-violet-400/60';
    if (r.indexOf('infrecuente') !== -1) return 'bg-sky-500/15 text-sky-300 border-sky-400/50';
    return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
  }

  function toggleOwnedGame(gameId) {
    state.collectionOwned[gameId] = !state.collectionOwned[gameId];
    safeStorageSet('srw_v3_collection_owned', JSON.stringify(state.collectionOwned));
    showToast(state.collectionOwned[gameId] ? 'Añadido a Mi Colección' : 'Quitado de Mi Colección');
    render();
  }

  function setCollectionImg(gameId, idx) {
    state.collectionActiveImg[gameId] = Number(idx) || 0;
    render();
  }

  function renderCollectionView() {
    var consoles = COLLECTION_DB.consoles || [];
    var allGames = COLLECTION_DB.games || [];
    var ownedCount = allGames.filter(function (gm) { return !!state.collectionOwned[gm.id]; }).length;
    var grailCount = allGames.filter(function (gm) { return (gm.rarity || '').toLowerCase().indexOf('grial') !== -1; }).length;
    var q = state.collectionSearch.trim().toLowerCase();

    var activeConsoleObj = consoles.find(function (c) { return c.id === state.collectionConsole; }) || null;
    var filtered = allGames.filter(function (gm) {
      if (state.collectionConsole !== 'all' && gm.consoleId !== state.collectionConsole) return false;
      if (state.collectionLang !== 'all' && gm.language !== state.collectionLang) return false;
      if (state.collectionStatus === 'owned' && !state.collectionOwned[gm.id]) return false;
      if (state.collectionStatus === 'missing' && state.collectionOwned[gm.id]) return false;
      if (state.collectionStatus === 'grail' && (gm.rarity || '').toLowerCase().indexOf('grial') === -1) return false;
      if (state.collectionStatus === 'collector' && !(gm.specialEditions || []).length) return false;
      if (state.collectionStatus === 'editions' && !(gm.specialEditions || []).some(function (e) { return (e.images || []).length > 0; })) return false;
      if (!q) return true;
      var hay = [
        gm.title, gm.title.replace(/super robot wars/i, 'srw'), gm.id, gm.jpTitle, gm.console, String(gm.year), gm.rarity, gm.language || '',
        (gm.catalogCodes || []).join(' '),
        (gm.specialEditions || []).map(function (e) { return e.name + ' ' + e.detail; }).join(' '),
        (gm.versionDiffs || []).join(' ')
      ].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).sort(function (a, b) { return a.year - b.year; });

    var consoleTabs = [{ id: 'all', short: 'TODAS', count: allGames.length }].concat(
      consoles.map(function (c) {
        return {
          id: c.id,
          short: c.short,
          count: allGames.filter(function (gm) { return gm.consoleId === c.id; }).length
        };
      })
    ).map(function (t) {
      var active = state.collectionConsole === t.id;
      var cls = active
        ? 'bg-amber-500/20 text-amber-200 border-amber-400/70 font-bold'
        : 'bg-[#090d14] text-slate-400 border-hangar-border hover:text-white';
      return '<button onclick="state.collectionConsole=\'' + t.id + '\'; render();" class="px-3 py-1.5 rounded border font-mono text-xs transition ' + cls + '">' + escHtml(t.short) + ' <span class="opacity-70">(' + t.count + ')</span></button>';
    }).join('');

    var cards = filtered.map(function (gm) {
      var img = (gm.images && gm.images[0]) ? gm.images[0] : null;
      var owned = !!state.collectionOwned[gm.id];
      var edCount = (gm.specialEditions || []).length;
      return (
        '<article class="bg-hangar-panel border ' + (owned ? 'border-emerald-500/50' : 'border-hangar-border hover:border-amber-400/60') + ' rounded-lg overflow-hidden flex flex-col transition">' +
          '<button onclick="navigate(\'collection-detail\', \'' + gm.id + '\')" class="h-52 bg-radar-bay border-b border-hangar-border flex items-center justify-center p-3 relative group focus:outline-none">' +
            (img
              ? '<img src="' + escAttr(img.url) + '" referrerpolicy="no-referrer" alt="' + escAttr(gm.title) + '" class="max-h-44 max-w-full object-contain group-hover:scale-[1.03] transition-transform"/>'
              : '<span class="font-mono text-xs text-slate-500">SIN PORTADA</span>') +
            '<span class="absolute top-2 left-2 px-2 py-0.5 rounded font-mono text-[10px] border ' + rarityBadgeCls(gm.rarity) + '">' + escHtml(gm.rarity) + '</span>' +
            '<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#090d14]/90 border border-hangar-border font-mono text-[10px] text-slate-300">' + gm.year + ' · ' + (gm.images ? gm.images.length : 0) + ' img</span>' +
          '</button>' +
          '<div class="p-4 flex-1 flex flex-col justify-between gap-3">' +
            '<div class="space-y-1.5">' +
              '<div class="font-mono text-[10px] text-amber-300 uppercase">' + escHtml(gm.console) + '</div>' +
              '<button onclick="navigate(\'collection-detail\', \'' + gm.id + '\')" class="text-left text-base font-bold text-slate-100 hover:text-amber-300 transition leading-snug">' + escHtml(gm.title) + '</button>' +
              '<div class="font-mono text-[10px] text-slate-400 truncate">' + escHtml(gm.jpTitle) + '</div>' +
              '<div class="flex flex-wrap gap-1 pt-1">' +
                (gm.language ? '<span class="px-1.5 py-0.5 rounded font-mono text-[9px] border ' + (gm.language === 'Oficial Inglés' ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : (gm.language === 'Parche Fan EN' ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300' : 'bg-slate-800/70 border-slate-600 text-slate-300')) + '">' + escHtml(gm.language) + '</span>' : '') +
                (gm.catalogCodes || []).slice(0, 1).map(function (c) {
                  return '<span class="px-1.5 py-0.5 rounded bg-[#090d14] border border-hangar-border font-mono text-[9px] text-sky-300">' + escHtml(c) + '</span>';
                }).join('') +
                (edCount ? '<span class="px-1.5 py-0.5 rounded bg-violet-500/15 border border-violet-400/40 font-mono text-[9px] text-violet-200">' + edCount + ' Ed. Esp.</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2 pt-2 border-t border-hangar-border/60">' +
              '<button onclick="navigate(\'collection-detail\', \'' + gm.id + '\')" class="flex-1 py-1.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-200 font-mono text-[11px] font-bold transition">VER EXPEDIENTE →</button>' +
              '<button onclick="toggleOwnedGame(\'' + gm.id + '\')" title="Marcar en Mi Colección" class="px-2.5 py-1.5 rounded border font-mono text-[11px] font-bold transition ' + (owned ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-[#090d14] border-hangar-border text-slate-400 hover:text-white') + '">' + (owned ? '✓ TENGO' : '+ TENGO') + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="space-y-5">' +
        '<section class="bg-hangar-panel border border-amber-500/40 rounded-lg p-6 dossier-header-stripe space-y-4">' +
          '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4">' +
            '<div class="space-y-1.5">' +
              '<div class="font-mono text-[11px] text-[#d4b46a] tracking-[0.2em] uppercase">ARCHIVO HISTÓRICO DEL COLECCIONISTA // 1991–2025</div>' +
              '<h1 class="font-editorial text-3xl font-bold text-slate-100">Museo de Coleccionismo Super Robot Wars</h1>' +
              '<p class="text-sm text-slate-300 font-body max-w-2xl">Catálogo curado por consola con códigos de cartucho/disco, contenido CIB, ediciones limitadas, diferencias entre versiones y consejos anti-falsificación para preservar el legado físico de la saga.</p>' +
            '</div>' +
            '<div class="grid grid-cols-3 gap-2.5 font-mono text-center shrink-0">' +
              '<div class="bg-[#090d14] border border-hangar-border rounded p-3"><span class="block text-[10px] text-slate-500">CATALOGADOS</span><strong class="text-xl text-sky-300">' + allGames.length + '</strong></div>' +
              '<div class="bg-[#090d14] border border-amber-500/40 rounded p-3"><span class="block text-[10px] text-amber-400">SANTOS GRIALES</span><strong class="text-xl text-amber-300">' + grailCount + '</strong></div>' +
              '<div class="bg-[#090d14] border border-emerald-500/40 rounded p-3"><span class="block text-[10px] text-emerald-400">MI COLECCIÓN</span><strong class="text-xl text-emerald-300">' + ownedCount + '/' + allGames.length + '</strong></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="bg-hangar-panel border border-sky-500/30 rounded-lg p-4 space-y-2.5">' +
          '<div class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">¿NUEVO EN SUPER ROBOT WARS? // RUTAS RECOMENDADAS PARA EMPEZAR</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-left">' +
            '<button onclick="navigate(\'collection-detail\', \'srw-og1-gba\')" class="bg-[#0b101b] hover:border-sky-400 border border-hangar-border rounded p-3 transition"><div class="font-mono text-[10px] text-sky-300 font-bold">HISTORIA 100% ORIGINAL</div><div class="text-xs font-bold text-slate-100 mt-0.5">SRW OG1 (GBA)</div><div class="text-[11px] text-slate-400 font-body">En inglés, sin requisitos de anime previo.</div></button>' +
            '<button onclick="navigate(\'collection-detail\', \'srw-v-ps4\')" class="bg-[#0b101b] hover:border-emerald-400 border border-hangar-border rounded p-3 transition"><div class="font-mono text-[10px] text-emerald-300 font-bold">MODERNO ACCESIBLE</div><div class="text-xs font-bold text-slate-100 mt-0.5">SRW V (Switch/PS4/PC)</div><div class="text-[11px] text-slate-400 font-body">Oficial en inglés, gran historia con Yamato.</div></button>' +
            '<button onclick="navigate(\'collection-detail\', \'srw-30-modern\')" class="bg-[#0b101b] hover:border-amber-400 border border-hangar-border rounded p-3 transition"><div class="font-mono text-[10px] text-amber-300 font-bold">ANIVERSARIO / LIBERTAD</div><div class="text-xs font-bold text-slate-100 mt-0.5">SRW 30 o SRW Y</div><div class="text-[11px] text-slate-400 font-body">Lanzamiento mundial en Steam/Switch/PS5.</div></button>' +
            '<button onclick="navigate(\'collection-detail\', \'srw-j-gba\')" class="bg-[#0b101b] hover:border-violet-400 border border-hangar-border rounded p-3 transition"><div class="font-mono text-[10px] text-violet-300 font-bold">JOYA PIXEL ART</div><div class="text-xs font-bold text-slate-100 mt-0.5">SRW J (GBA) / W (DS)</div><div class="text-[11px] text-slate-400 font-body">Obras maestras portátiles con parche EN.</div></button>' +
          '</div>' +
        '</section>' +

        '<div class="bg-hangar-panel border border-hangar-border rounded-lg p-4 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex flex-wrap gap-1.5">' + consoleTabs + '</div>' +
            '<input type="text" value="' + escAttr(state.collectionSearch) + '" oninput="state.collectionSearch=this.value; render();" placeholder="Buscar juego, código AGB/SLPS, edición..." class="bg-[#090d14] border border-hangar-border focus:border-amber-400 rounded px-3 py-1.5 text-sm text-slate-100 outline-none w-full sm:w-72"/>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2 text-[11px] font-mono pt-1 border-t border-hangar-border/50">' +
            '<span class="text-slate-500">IDIOMA:</span>' +
            [['all', 'Todos'], ['Oficial Inglés', 'Oficial EN'], ['Parche Fan EN', 'Parche Fan EN'], ['Solo Japonés', 'Solo JP']].map(function (lg) {
              var act = state.collectionLang === lg[0];
              return '<button onclick="state.collectionLang=\'' + lg[0] + '\'; render();" class="px-2 py-0.5 rounded border ' + (act ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold' : 'bg-[#090d14] border-hangar-border text-slate-400 hover:text-white') + '">' + lg[1] + '</button>';
            }).join('') +
            '<span class="text-slate-600 mx-1">|</span>' +
            '<span class="text-slate-500">FILTRO:</span>' +
            [['all', 'Todos'], ['owned', 'En Mi Colección'], ['missing', 'Me Faltan'], ['grail', 'Santos Griales'], ['collector', 'Con Ed. Coleccionista'], ['editions', 'Con Fotos Ed. Esp.']].map(function (st) {
              var act = state.collectionStatus === st[0];
              return '<button onclick="state.collectionStatus=\'' + st[0] + '\'; render();" class="px-2 py-0.5 rounded border ' + (act ? 'bg-violet-500/20 border-violet-400 text-violet-200 font-bold' : 'bg-[#090d14] border-hangar-border text-slate-400 hover:text-white') + '">' + st[1] + '</button>';
            }).join('') +
          '</div>' +
          (activeConsoleObj ? '<div class="text-xs font-body text-slate-300 bg-[#090d14] border-l-2 border-amber-400 pl-3 py-2"><strong class="font-mono text-amber-300">' + escHtml(activeConsoleObj.name) + ' (' + escHtml(activeConsoleObj.years) + '):</strong> ' + escHtml(activeConsoleObj.desc) + '</div>' : '') +
        '</div>' +

        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' + (cards || '<div class="font-mono text-xs text-slate-500">Sin coincidencias en el museo.</div>') + '</div>' +
      '</div>'
    );
  }

  function renderCollectionDetail(gameId) {
    var allGames = COLLECTION_DB.games || [];
    var gm = allGames.find(function (x) { return x.id === gameId; }) || allGames[0];
    if (!gm) return renderCollectionView();
    var owned = !!state.collectionOwned[gm.id];
    var imgs = gm.images || [];
    var activeIdx = state.collectionActiveImg[gm.id] || 0;
    if (activeIdx >= imgs.length) activeIdx = 0;
    var mainImg = imgs[activeIdx] || null;

    var thumbsHtml = imgs.length > 1 ? (
      '<div class="space-y-1.5">' +
        '<div class="font-mono text-[10px] text-amber-300/90 uppercase">COMPARATIVA DE CAJAS Y EDICIONES (' + imgs.length + ')</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' +
          imgs.map(function (im, i) {
            var sel = i === activeIdx;
            return (
              '<button onclick="setCollectionImg(\'' + gm.id + '\', ' + i + ')" title="' + escAttr(im.caption) + '" class="bg-[#090d14] rounded border p-1.5 flex flex-col items-center justify-between gap-1 transition ' + (sel ? 'border-amber-400 bg-amber-500/10' : 'border-hangar-border hover:border-slate-500') + '">' +
                '<div class="h-14 flex items-center justify-center"><img src="' + escAttr(im.url) + '" referrerpolicy="no-referrer" alt="' + escAttr(im.caption) + '" class="max-h-full max-w-full object-contain"/></div>' +
                '<span class="font-mono text-[9px] text-slate-300 truncate w-full text-center">' + escHtml(im.caption) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    ) : '';

    var MUSEUM_TO_WIKI = {
      'srw-1-gb': 'srw1', 'srw-2-nes': 'srw2', 'srw-3-snes': 'srw3', 'srw-ex-snes': 'srwex', 'srw-4-snes': 'srw4',
      'srw-f-saturn': 'srwf', 'srw-f-final-saturn': 'srwf', 'srw-alpha-ps1': 'srwalpha', 'srw-alpha-gaiden': 'srwag',
      'srw-a-gba': 'srwa', 'srw-a-portable-psp': 'srwa', 'srw-r-gba': 'srwr', 'srw-og1-gba': 'og1',
      'srw-d-gba': 'srwd', 'srw-og2-gba': 'og2', 'srw-j-gba': 'srwj', 'srw-alpha2-ps2': 'srwalpha2',
      'srw-alpha3-ps2': 'srwalpha3', 'srw-w-ds': 'srww', 'srw-z-ps2': 'srwz', 'srw-z2-hakai-psp': 'srwz2',
      'srw-z2-saisei-psp': 'srwz2', 'srw-ux-3ds': 'srwux', 'srw-v-ps4': 'srwv', 'srw-x-ps4': 'srwx',
      'srw-t-ps4': 'srwt', 'srw-30-modern': 'srw30', 'srw-y-modern': 'srwy'
    };
    var linkedWikiId = MUSEUM_TO_WIKI[gm.id] && GAMES_DB[MUSEUM_TO_WIKI[gm.id]] ? MUSEUM_TO_WIKI[gm.id] : null;

    return (
      '<div class="space-y-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<button onclick="navigate(\'collection\')" class="font-mono text-xs text-[#d4b46a] hover:underline">← VOLVER AL MUSEO DE COLECCIONISMO</button>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            (linkedWikiId ? '<button onclick="jumpCross(\'' + linkedWikiId + '\', \'home\')" class="px-3.5 py-1.5 rounded-sm bg-[#d4b46a]/15 hover:bg-[#d4b46a] border border-[#d4b46a]/60 text-[#e8ce8a] hover:text-[#141006] font-mono text-xs font-bold transition">ENCICLOPEDIA ' + escHtml(GAMES_DB[linkedWikiId].shortCode) + ' →</button>' : '') +
            (linkedWikiId ? '<button onclick="jumpCross(\'' + linkedWikiId + '\', \'walkthrough\')" class="px-3 py-1.5 rounded-sm bg-[#0e121b] hover:border-[#d4b46a] border border-slate-700 text-slate-200 hover:text-[#d4b46a] font-mono text-xs font-semibold transition">GUÍA MAESTRA →</button>' : '') +
            '<button onclick="toggleOwnedGame(\'' + gm.id + '\')" class="px-3.5 py-1.5 rounded-sm border font-mono text-xs font-bold transition ' + (owned ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-hangar-panel border-hangar-border text-slate-300 hover:text-white') + '">' + (owned ? '✓ EN MI COLECCIÓN' : '+ AÑADIR A MI COLECCIÓN') + '</button>' +
          '</div>' +
        '</div>' +

        '<section class="bg-hangar-panel border border-amber-500/35 rounded-lg p-6 dossier-header-stripe grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">' +
          '<div class="lg:col-span-7 space-y-4 flex flex-col justify-between">' +
            '<div class="space-y-3">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/50 font-mono text-xs text-amber-300 font-bold">' + escHtml(gm.console) + '</span>' +
                '<span class="px-2 py-0.5 rounded font-mono text-xs border ' + rarityBadgeCls(gm.rarity) + '">' + escHtml(gm.rarity) + '</span>' +
                '<span class="font-mono text-xs text-slate-400">' + gm.year + '</span>' +
              '</div>' +
              '<div>' +
                '<h1 class="text-3xl font-bold text-slate-100 leading-tight">' + escHtml(gm.title) + '</h1>' +
                '<div class="font-mono text-xs text-slate-400 mt-1">' + escHtml(gm.jpTitle) + '</div>' +
              '</div>' +

              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-3.5 space-y-1.5">' +
                  '<div class="font-mono text-[10px] text-sky-400 uppercase font-bold">LANZAMIENTOS POR REGIÓN</div>' +
                  '<ul class="space-y-1 text-xs text-slate-200 font-body">' + (gm.regions || []).map(function (r) { return '<li>• ' + escHtml(r) + '</li>'; }).join('') + '</ul>' +
                '</div>' +
                '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-3.5 space-y-1.5">' +
                  '<div class="font-mono text-[10px] text-amber-300 uppercase font-bold">CÓDIGOS DE CATÁLOGO OFICIALES</div>' +
                  '<div class="flex flex-wrap gap-1.5">' + (gm.catalogCodes || []).map(function (c) { return '<span class="px-2 py-0.5 rounded bg-[#090d14] border border-hangar-border font-mono text-[11px] text-sky-300">' + escHtml(c) + '</span>'; }).join('') + '</div>' +
                '</div>' +
              '</div>' +

              '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5">' +
                '<div class="font-mono text-[10px] text-emerald-400 uppercase font-bold">CONTENIDO ESTÁNDAR CIB (COMPLETE IN BOX)</div>' +
                '<ul class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300 font-body">' + (gm.boxContents || []).map(function (b) { return '<li>✓ ' + escHtml(b) + '</li>'; }).join('') + '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="lg:col-span-5 flex flex-col gap-2.5">' +
            '<div class="flex-1 min-h-[320px] lg:min-h-[390px] bg-radar-bay rounded-lg border border-amber-500/30 flex items-center justify-center p-4 overflow-hidden relative">' +
              (mainImg
                ? '<img src="' + escAttr(mainImg.url) + '" referrerpolicy="no-referrer" alt="' + escAttr(gm.title) + '" onclick="openCollectionImageModal(\'' + escAttr(mainImg.url) + '\', \'' + escAttr(gm.title + ' — ' + mainImg.caption) + '\', \'SRW Wiki · ' + escAttr(mainImg.caption) + '\')" title="Clic para ampliar" class="max-h-[350px] max-w-full object-contain cursor-zoom-in transition-transform duration-200 hover:scale-[1.03]"/>'
                : '<span class="font-mono text-xs text-slate-500">SIN PORTADA</span>') +
              (mainImg ? '<span class="absolute bottom-2 left-2.5 font-mono text-[10px] text-slate-300 bg-[#090d14]/85 px-2 py-0.5 rounded border border-hangar-border">' + escHtml(mainImg.caption) + (mainImg.width ? ' · ' + mainImg.width + 'x' + mainImg.height : '') + '</span>' : '') +
            '</div>' +
            thumbsHtml +
            (mainImg ? '<div class="flex justify-end"><button onclick="openCollectionImageModal(\'' + escAttr(mainImg.url) + '\', \'' + escAttr(gm.title + ' — ' + mainImg.caption) + '\', \'SRW Wiki · ' + escAttr(mainImg.caption) + '\')" class="px-2.5 py-1 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-300 font-mono text-[10px] font-bold">AMPLIAR PORTADA [ZOOM]</button></div>' : '') +
          '</div>' +
        '</section>' +

        (gm.synopsis ? (
          '<section class="bg-hangar-panel border border-sky-500/35 rounded-lg p-6 space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
              '<div>' +
                '<div class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">GUÍA HISTÓRICA Y DE JUGABILIDAD // PARA NUEVOS JUGADORES Y VETERANOS</div>' +
                '<h2 class="text-xl font-bold text-slate-100">¿De qué trata ' + escHtml(gm.title) + '?</h2>' +
              '</div>' +
              '<span class="font-mono text-[11px] px-2.5 py-1 rounded bg-sky-500/15 border border-sky-400/40 text-sky-200">' + escHtml(gm.console) + ' · ' + gm.year + '</span>' +
            '</div>' +
            '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(gm.synopsis) + '</p>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">' +
              (gm.highlights ? '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5"><div class="font-mono text-[10px] text-emerald-400 uppercase font-bold tracking-wider">SISTEMAS Y CLAVES DE JUGABILIDAD</div><p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(gm.highlights) + '</p></div>' : '') +
              (gm.featuredSeries ? '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-1.5"><div class="font-mono text-[10px] text-amber-300 uppercase font-bold tracking-wider">ELENCO Y MECHAS EMBLEMÁTICOS</div><p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(gm.featuredSeries) + '</p></div>' : '') +
            '</div>' +
          '</section>'
        ) : '') +

        '<section class="bg-hangar-panel border border-violet-500/45 rounded-lg p-6 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hangar-border/70 pb-3">' +
            '<div>' +
              '<div class="font-mono text-[10px] text-violet-400 uppercase tracking-widest">VITRINA DE EDICIONES ESPECIALES, LIMITADAS Y BONOS</div>' +
              '<h2 class="text-xl font-bold text-slate-100">Ediciones Coleccionistas de ' + escHtml(gm.title) + '</h2>' +
            '</div>' +
            '<span class="font-mono text-[11px] px-2.5 py-1 rounded bg-violet-500/15 border border-violet-400/40 text-violet-200">' + (gm.specialEditions || []).length + ' EDICIÓN(ES) DOCUMENTADA(S)</span>' +
          '</div>' +
          '<div class="space-y-4">' + (gm.specialEditions || []).map(function (ed) {
            var edImgs = ed.images || [];
            var edGallery = edImgs.length ? (
              '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">' +
                edImgs.map(function (eim) {
                  return (
                    '<button onclick="openCollectionImageModal(\'' + escAttr(eim.url) + '\', \'' + escAttr(ed.name + ' — ' + eim.caption) + '\', \'Edición Coleccionista · ' + escAttr(eim.caption) + '\')" class="bg-[#090d14] border border-violet-500/30 hover:border-amber-400 rounded-lg p-2.5 flex flex-col items-center gap-2 transition group text-left">' +
                      '<div class="h-44 w-full flex items-center justify-center overflow-hidden rounded bg-radar-bay p-2">' +
                        '<img src="' + escAttr(eim.url) + '" referrerpolicy="no-referrer" alt="' + escAttr(eim.caption) + '" class="max-h-full max-w-full object-contain group-hover:scale-[1.03] transition-transform"/>' +
                      '</div>' +
                      '<span class="font-mono text-[10px] text-violet-200 w-full truncate">' + escHtml(eim.caption) + '</span>' +
                    '</button>'
                  );
                }).join('') +
              '</div>'
            ) : '';
            return (
              '<div class="bg-[#0b101b] border border-hangar-border rounded-lg p-4 space-y-2.5">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<div class="font-bold text-base text-violet-200">' + escHtml(ed.name) + '</div>' +
                  (edImgs.length ? '<span class="font-mono text-[10px] text-amber-300">' + edImgs.length + ' foto(s) · clic para ampliar</span>' : '') +
                '</div>' +
                '<p class="text-sm text-slate-300 font-body leading-relaxed">' + escHtml(ed.detail) + '</p>' +
                edGallery +
              '</div>'
            );
          }).join('') + '</div>' +
        '</section>' +

        '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' +
          '<section class="bg-hangar-panel border border-sky-500/35 rounded-lg p-5 space-y-3">' +
            '<div class="font-mono text-[10px] text-sky-400 uppercase tracking-widest">DIFERENCIAS ENTRE VERSIONES, REGIONES Y REMAKES</div>' +
            '<ul class="space-y-2.5">' + (gm.versionDiffs || []).map(function (df) {
              return '<li class="bg-[#0b101b] border border-hangar-border rounded-lg p-3.5 text-xs text-slate-200 font-body leading-relaxed">' + escHtml(df) + '</li>';
            }).join('') + '</ul>' +
          '</section>' +

          '<section class="bg-amber-950/20 border border-amber-500/40 rounded-lg p-5 space-y-2.5">' +
            '<div class="font-mono text-[10px] text-amber-400 uppercase font-bold tracking-widest">GUÍA DE COMPRA Y AUTENTICIDAD DEL COLECCIONISTA</div>' +
            '<p class="text-sm text-amber-100/95 font-body leading-relaxed">' + escHtml(gm.collectorNotes) + '</p>' +
            (gm.buyingTip ? '<div class="text-xs text-slate-200 font-body bg-[#090d14]/80 border-l-2 border-amber-400 pl-3 py-2"><strong>Qué edición elegir para jugar/coleccionar:</strong> ' + escHtml(gm.buyingTip) + '</div>' : '') +
          '</section>' +
        '</div>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 7B. TALLER PLAMO — ROBOTS ARMABLES (ORIGINALES BANPRESTO vs DEMÁS SERIES)
  // ---------------------------------------------------------------------------
  function resolvePlamoRef(ref) {
    if (!ref) return '';
    if (ref.type === 'local') return ref.url || '';
    if (ref.type === 'static' && STATIC_ASSETS[ref.key]) return STATIC_ASSETS[ref.key].dataUrl || '';
    return ref.url || '';
  }

  function resolvePlamoArt(kit) {
    if (!kit) return '';
    if (kit.gallery && kit.gallery.length) return resolvePlamoRef(kit.gallery[0]);
    return resolvePlamoRef(kit.artRef);
  }

  function setPlamoImg(kitId, idx) {
    state.plamoActiveImg[kitId] = idx;
    render();
  }

  function togglePlamoStatus(kitId) {
    var cur = state.plamoOwned[kitId] || '';
    var next = cur === '' ? 'backlog' : (cur === 'backlog' ? 'built' : '');
    if (next) state.plamoOwned[kitId] = next;
    else delete state.plamoOwned[kitId];
    safeStorageSet('srw_v3_plamo_owned', JSON.stringify(state.plamoOwned));
    showToast(next === 'backlog' ? 'Kit añadido a En Caja (Backlog)' : (next === 'built' ? '¡Kit marcado como Armado en Vitrina!' : 'Kit retirado de tu Taller'));
    render();
  }

  function renderModelKitDetail(kitId) {
    var allKits = (MODEL_KITS_DB && MODEL_KITS_DB.kits) ? MODEL_KITS_DB.kits : [];
    var k = allKits.find(function (x) { return x.id === kitId; });
    if (!k) return renderModelKitsView();
    var isOgUni = k.universe === 'banpresto';
    var gallery = (k.gallery && k.gallery.length) ? k.gallery : (k.artRef ? [Object.assign({ caption: k.name }, k.artRef)] : []);
    var activeIdx = state.plamoActiveImg[k.id] || 0;
    if (activeIdx >= gallery.length) activeIdx = 0;
    var mainItem = gallery[activeIdx] || null;
    var mainUrl = resolvePlamoRef(mainItem);
    var st = state.plamoOwned[k.id] || '';
    var isPB = (k.releaseType || '').indexOf('P-Bandai') !== -1;

    var trendCls = k.marketTrend === 'grial'
      ? 'bg-rose-500/20 text-rose-200 border-rose-400/50'
      : (k.marketTrend === 'pbandai'
        ? 'bg-violet-500/20 text-violet-200 border-violet-400/50'
        : (k.marketTrend === 'alza'
          ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
          : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'));

    var stBtnCls = st === 'built'
      ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60 hover:bg-emerald-500/30'
      : (st === 'backlog'
        ? 'bg-amber-500/20 text-amber-200 border-amber-400/60 hover:bg-amber-500/30'
        : 'bg-[#0e1422] text-slate-200 border-slate-700 hover:border-sky-400 hover:text-white');
    var stBtnTxt = st === 'built' ? '✓ ARMADO EN VITRINA' : (st === 'backlog' ? '📦 EN CAJA (BACKLOG)' : '+ AÑADIR A MI TALLER');

    var thumbsHtml = gallery.length > 1 ? (
      '<div class="flex flex-wrap gap-2 pt-2">' +
        gallery.map(function (im, i) {
          var u = resolvePlamoRef(im);
          var act = i === activeIdx;
          return (
            '<button onclick="setPlamoImg(\'' + k.id + '\', ' + i + ')" title="' + escAttr(im.caption || k.name) + '" class="w-20 h-16 bg-[#060910] border rounded-sm p-1 flex items-center justify-center overflow-hidden transition ' + (act ? (isOgUni ? 'border-[#d4b46a] ring-1 ring-[#d4b46a]' : 'border-sky-400 ring-1 ring-sky-400') : 'border-slate-800 hover:border-slate-500') + '">' +
              (u ? '<img src="' + escAttr(u) + '" referrerpolicy="no-referrer" alt="' + escAttr(im.caption || '') + '" class="max-h-full max-w-full object-contain"/>' : '') +
            '</button>'
          );
        }).join('') +
      '</div>'
    ) : '';

    return (
      '<div class="space-y-6">' +
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
          '<button onclick="navigate(\'modelkits\')" class="font-mono text-xs ' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-300') + ' hover:underline">← VOLVER AL TALLER PLAMO</button>' +
          '<span class="font-mono text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-sm border ' + (isOgUni ? 'border-[#d4b46a]/45 text-[#f3dfad] bg-[#d4b46a]/10' : 'border-sky-400/45 text-sky-200 bg-sky-500/10') + '">' + (isOgUni ? 'APARTADO I · ORIGINALES BANPRESTO' : 'APARTADO II · SERIES CROSSOVER') + '</span>' +
        '</div>' +

        // Hero Dossier de 2 Columnas: Galería + Panel Financiero & Specs
        '<section class="opf-hero-stage rounded-sm p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">' +
          // Columna Izquierda: Galería Multi-Foto con Zoom
          '<div class="lg:col-span-5 space-y-2.5">' +
            '<div class="relative h-80 sm:h-96 bg-radar-bay border border-slate-800 rounded-sm flex items-center justify-center p-4 overflow-hidden">' +
              (mainUrl
                ? '<img src="' + escAttr(mainUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(k.name) + '" class="max-h-full max-w-full object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.9)]"/>'
                : '<span class="font-mono text-xs text-slate-500">MODEL KIT</span>') +
              '<div class="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">' +
                '<span class="px-2 py-0.5 rounded-sm font-mono text-[10px] font-bold uppercase ' + (isOgUni ? 'bg-[#d4b46a] text-[#140f04]' : 'bg-sky-400 text-[#04111f]') + '">' + escHtml(k.line) + '</span>' +
                (isPB ? '<span class="px-2 py-0.5 rounded-sm font-mono text-[10px] font-bold bg-violet-600 text-white">P-BANDAI</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">' +
              '<span class="truncate">' + escHtml((mainItem && mainItem.caption) || k.name) + '</span>' +
              (mainUrl ? '<button onclick="openCollectionImageModal(\'' + escAttr(mainUrl) + '\', \'' + escAttr((mainItem && mainItem.caption) || k.name) + '\')" class="shrink-0 px-2.5 py-1 rounded-sm bg-[#101626] hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/45 text-[10px] font-bold transition">🔍 AMPLIAR</button>' : '') +
            '</div>' +
            thumbsHtml +
          '</div>' +

          // Columna Derecha: Título, Comparativa de Precios y Ficha Técnica
          '<div class="lg:col-span-7 space-y-5">' +
            '<div class="space-y-1">' +
              '<div class="font-mono text-[10px] ' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-300') + ' uppercase tracking-[0.2em]">' + escHtml(k.manufacturer + ' · ' + k.series) + '</div>' +
              '<h1 class="font-editorial text-2xl sm:text-3xl font-bold text-slate-50 leading-tight">' + escHtml(k.name) + '</h1>' +
              '<div class="font-mono text-xs text-slate-400">' + escHtml(k.jpName) + '</div>' +
            '</div>' +

            // Comparativa Precio de Salida vs Precio Estimado Actual
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              '<div class="bg-[#090d16] border border-slate-800 rounded-sm p-4 space-y-1">' +
                '<div class="font-mono text-[10px] text-slate-500 uppercase tracking-wider">PRECIO DE SALIDA (MSRP OFICIAL)</div>' +
                '<div class="font-mono text-xl font-bold text-slate-100 tabular-nums">¥' + Number(k.priceJpy || 0).toLocaleString('es-ES') + ' <span class="text-xs font-normal text-slate-400">(~$' + (k.launchPriceUsd || 35) + ' USD)</span></div>' +
                '<div class="font-mono text-[10px] text-slate-400">Publicado: <strong class="text-slate-200">' + escHtml(k.releaseDate || ('Año ' + k.year)) + '</strong></div>' +
              '</div>' +
              '<div class="bg-[#090d16] border ' + (isOgUni ? 'border-[#d4b46a]/45' : 'border-sky-400/45') + ' rounded-sm p-4 space-y-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="font-mono text-[10px] text-slate-400 uppercase tracking-wider">PRECIO ESTIMADO ACTUAL</span>' +
                  '<span class="px-2 py-0.5 rounded-sm border font-mono text-[9px] font-bold ' + trendCls + '">' + escHtml(k.marketDelta || '+25%') + '</span>' +
                '</div>' +
                '<div class="font-mono text-xl font-bold ' + (isOgUni ? 'text-[#f3dfad]' : 'text-sky-300') + ' tabular-nums">' + escHtml(k.marketPriceUsd || 'Consultar mercado') + '</div>' +
                '<div class="font-mono text-[10px] text-slate-400">Distribución: <strong class="text-slate-200">' + escHtml(k.releaseType) + '</strong></div>' +
              '</div>' +
            '</div>' +

            // Ficha Técnica del Modelista
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-[11px]">' +
              '<div class="bg-[#0b101b] border border-hangar-border rounded-sm p-3"><div class="text-[9px] text-slate-500 uppercase">ESCALA</div><div class="text-slate-100 font-bold mt-0.5">' + escHtml(k.scale) + '</div></div>' +
              '<div class="bg-[#0b101b] border border-hangar-border rounded-sm p-3"><div class="text-[9px] text-slate-500 uppercase">ALTURA ARMADO</div><div class="text-slate-100 font-bold mt-0.5">' + escHtml(k.heightCm || '~17.5 cm') + '</div></div>' +
              '<div class="bg-[#0b101b] border border-hangar-border rounded-sm p-3"><div class="text-[9px] text-slate-500 uppercase">DIFICULTAD</div><div class="text-slate-100 font-bold mt-0.5">' + escHtml(k.difficulty) + '</div></div>' +
              '<div class="bg-[#0b101b] border border-hangar-border rounded-sm p-3"><div class="text-[9px] text-slate-500 uppercase">ENSAMBLAJE</div><div class="text-slate-100 font-bold mt-0.5 text-[10px]">' + escHtml(k.assemblyType || 'Snap-fit') + '</div></div>' +
            '</div>' +

            '<div class="bg-[#0b101b] border border-hangar-border rounded-sm px-4 py-2.5 font-mono text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">' +
              '<span><strong class="text-slate-100">Runners y Piezas:</strong> ' + escHtml(k.runners || '12 runners') + '</span>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                (k.storeUrl ? '<a href="' + escAttr(k.storeUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-sm bg-[#101626] hover:bg-sky-400 text-sky-200 hover:text-[#04111f] border border-sky-400/45 font-mono text-[10px] font-bold tracking-[0.12em] transition">VER EN TIENDA (' + escHtml(k.storeName || 'Ref.') + ') ↗</a>' : '') +
                '<button onclick="togglePlamoStatus(\'' + k.id + '\')" class="px-4 py-1.5 rounded-sm border font-mono text-[10px] font-bold tracking-[0.14em] transition ' + stBtnCls + '">' + stBtnTxt + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        // Bloques Inferiores: Accesorios + Ingeniería + Guía de Compra/Modelismo
        '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' +
          '<section class="bg-[#0b101b] border border-hangar-border rounded-sm p-5 space-y-3">' +
            '<div class="font-mono text-[10px] ' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-400') + ' uppercase tracking-widest font-bold">CONTENIDO DE CAJA, ARMAS Y ACCESORIOS</div>' +
            '<ul class="space-y-2">' +
              (k.accessories || []).map(function (acc) {
                return '<li class="text-sm text-slate-200 font-body flex items-start gap-2"><span class="' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-400') + '">▸</span><span>' + escHtml(acc) + '</span></li>';
              }).join('') +
            '</ul>' +
            '<div class="pt-2 border-t border-slate-800/80 space-y-1.5">' +
              '<div class="font-mono text-[10px] text-slate-400 uppercase tracking-wider">GIMMICKS E INGENIERÍA</div>' +
              (k.features || []).map(function (f) {
                return '<div class="text-xs text-slate-300 font-body">• ' + escHtml(f) + '</div>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="bg-amber-950/15 border border-[#d4b46a]/40 rounded-sm p-5 space-y-3">' +
            '<div class="font-mono text-[10px] text-[#d4b46a] uppercase tracking-widest font-bold">GUÍA DEL MODELISTA Y COLECCIONISTA</div>' +
            '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(k.collectorAdvice || k.notes) + '</p>' +
            (k.notes && k.collectorAdvice !== k.notes ? '<p class="text-xs text-slate-300 font-body border-l-2 border-[#d4b46a]/60 pl-3 py-1">' + escHtml(k.notes) + '</p>' : '') +
            '<div class="pt-2 font-mono text-[10px] text-slate-400">* Los precios estimados actuales reflejan rangos orientativos de tiendas de importación, Mandarake y mercado secundario internacional (cajas selladas).</div>' +
          '</section>' +
        '</div>' +
      '</div>'
    );
  }

  function renderModelKitsView() {
    var allKits = (MODEL_KITS_DB && MODEL_KITS_DB.kits) ? MODEL_KITS_DB.kits : [];
    var activeUni = state.plamoUniverse === 'series' ? 'series' : 'banpresto';
    var isOgUni = activeUni === 'banpresto';

    var ogKits = allKits.filter(function (k) { return k.universe === 'banpresto'; });
    var seriesKits = allKits.filter(function (k) { return k.universe === 'series'; });
    var uniKits = isOgUni ? ogKits : seriesKits;

    // Fabricantes y líneas disponibles en el universo activo
    var mfgSet = {};
    var lineSet = {};
    uniKits.forEach(function (k) {
      if (k.manufacturer) mfgSet[k.manufacturer] = (mfgSet[k.manufacturer] || 0) + 1;
      if (k.line) lineSet[k.line] = (lineSet[k.line] || 0) + 1;
    });
    var mfgs = Object.keys(mfgSet);
    var lines = Object.keys(lineSet);
    if (state.plamoMfg !== 'all' && !mfgSet[state.plamoMfg]) state.plamoMfg = 'all';
    if (state.plamoLine !== 'all' && !lineSet[state.plamoLine]) state.plamoLine = 'all';

    var q = (state.plamoSearch || '').trim().toLowerCase();
    var filtered = uniKits.filter(function (k) {
      if (state.plamoMfg !== 'all' && k.manufacturer !== state.plamoMfg) return false;
      if (state.plamoLine !== 'all' && k.line !== state.plamoLine) return false;
      var st = state.plamoOwned[k.id] || '';
      if (state.plamoStatus === 'built' && st !== 'built') return false;
      if (state.plamoStatus === 'backlog' && st !== 'backlog') return false;
      if (state.plamoStatus === 'pbandai' && (k.releaseType || '').indexOf('Bandai') === -1) return false;
      if (state.plamoStatus === 'grial' && k.marketTrend !== 'grial') return false;
      if (q) {
        var hay = (k.name + ' ' + k.jpName + ' ' + k.series + ' ' + k.manufacturer + ' ' + k.line + ' ' + k.notes).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    // Ordenamiento configurable del catálogo Plamo
    var sortMode = state.plamoSort || 'featured';
    if (sortMode === 'newest') filtered.sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
    else if (sortMode === 'price_asc') filtered.sort(function (a, b) { return (a.priceJpy || 0) - (b.priceJpy || 0); });
    else if (sortMode === 'price_desc') filtered.sort(function (a, b) { return (b.priceJpy || 0) - (a.priceJpy || 0); });

    // Cálculo en vivo de Valoración de Colección Personal (MSRP vs Mercado Estimado)
    var parseMidUsd = function (str, fallback) {
      var nums = String(str || '').match(/\d+/g);
      if (!nums || !nums.length) return fallback || 0;
      if (nums.length >= 2) return Math.round((Number(nums[0]) + Number(nums[1])) / 2);
      return Number(nums[0]);
    };
    var ownedAllKits = allKits.filter(function (k) { return !!state.plamoOwned[k.id]; });
    var portfolioMsrp = ownedAllKits.reduce(function (a, k) { return a + (k.launchPriceUsd || 0); }, 0);
    var portfolioMarket = ownedAllKits.reduce(function (a, k) { return a + parseMidUsd(k.marketPriceUsd, k.launchPriceUsd || 0); }, 0);
    var portfolioGainPct = portfolioMsrp > 0 ? Math.round(((portfolioMarket - portfolioMsrp) / portfolioMsrp) * 100) : 0;

    var builtCount = uniKits.filter(function (k) { return state.plamoOwned[k.id] === 'built'; }).length;
    var backlogCount = uniKits.filter(function (k) { return state.plamoOwned[k.id] === 'backlog'; }).length;

    var diffBadgeCls = function (d) {
      if (d === 'Principiante') return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
      if (d === 'Intermedio') return 'bg-sky-500/15 text-sky-300 border-sky-500/40';
      if (d === 'Avanzado') return 'bg-amber-500/15 text-amber-300 border-amber-500/40';
      return 'bg-rose-500/15 text-rose-300 border-rose-500/40';
    };

    var cardsHtml = filtered.length ? filtered.map(function (k) {
      var artUrl = resolvePlamoArt(k);
      var st = state.plamoOwned[k.id] || '';
      var isPB = (k.releaseType || '').indexOf('P-Bandai') !== -1;
      var stBtnCls = st === 'built'
        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60 hover:bg-emerald-500/30'
        : (st === 'backlog'
          ? 'bg-amber-500/20 text-amber-200 border-amber-400/60 hover:bg-amber-500/30'
          : 'bg-[#0e1422] text-slate-300 border-slate-700 hover:border-sky-400 hover:text-white');
      var stBtnTxt = st === 'built' ? '✓ ARMADO EN VITRINA' : (st === 'backlog' ? '📦 EN CAJA (BACKLOG)' : '+ AÑADIR A MI TALLER');

      var trendBadge = k.marketTrend === 'grial'
        ? 'bg-rose-500/20 text-rose-200 border-rose-400/50'
        : (k.marketTrend === 'pbandai'
          ? 'bg-violet-500/20 text-violet-200 border-violet-400/50'
          : (k.marketTrend === 'alza'
            ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
            : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'));
      var photoCount = (k.gallery || []).length || 1;

      return (
        '<article class="mecha-card-hover bg-[#0b101b] border ' + (isOgUni ? 'border-[#d4b46a]/25 hover:border-[#d4b46a]/75' : 'border-sky-500/25 hover:border-sky-400/75') + ' rounded-sm overflow-hidden flex flex-col justify-between">' +
          '<div>' +
            '<button onclick="navigate(\'modelkit-detail\', \'' + k.id + '\')" class="w-full relative h-48 bg-radar-bay border-b border-slate-800/80 flex items-center justify-center p-3 overflow-hidden focus:outline-none">' +
              (artUrl
                ? '<img src="' + escAttr(artUrl) + '" referrerpolicy="no-referrer" alt="' + escAttr(k.name) + '" class="max-h-44 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"/>'
                : '<span class="font-mono text-xs text-slate-500">MODEL KIT</span>') +
              '<div class="absolute top-2 left-2 flex flex-wrap gap-1">' +
                '<span class="px-2 py-0.5 rounded-sm font-mono text-[9px] font-bold tracking-wider uppercase ' + (isOgUni ? 'bg-[#d4b46a] text-[#140f04]' : 'bg-sky-400 text-[#04111f]') + '">' + escHtml(k.line) + '</span>' +
                (isPB ? '<span class="px-2 py-0.5 rounded-sm font-mono text-[9px] font-bold bg-violet-600/90 text-white tracking-wider">P-BANDAI</span>' : '') +
              '</div>' +
              '<div class="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm bg-black/80 border border-slate-700/80 font-mono text-[9px] text-slate-300">' + photoCount + ' fotos</div>' +
              '<div class="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-black/80 border border-slate-700/80 font-mono text-[10px] text-slate-200 tabular-nums">' +
                escHtml(k.scale) + ' · ' + escHtml(k.heightCm || '') +
              '</div>' +
            '</button>' +

            '<div class="p-4 space-y-2.5">' +
              '<button onclick="navigate(\'modelkit-detail\', \'' + k.id + '\')" class="text-left block w-full group focus:outline-none">' +
                '<div class="font-mono text-[10px] ' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-300') + ' uppercase tracking-wider">' + escHtml(k.manufacturer + ' · ' + k.series) + '</div>' +
                '<h3 class="font-editorial text-base font-bold text-slate-50 group-hover:text-[#f3dfad] leading-snug mt-0.5 transition">' + escHtml(k.name) + '</h3>' +
                '<div class="font-mono text-[10px] text-slate-500 mt-0.5">Publicado: ' + escHtml(k.releaseDate || ('Año ' + k.year)) + '</div>' +
              '</button>' +

              // Comparativa Precio Salida vs Precio Estimado Actual
              '<div class="bg-[#080b13] border border-slate-800/90 rounded-sm p-2.5 grid grid-cols-2 gap-2 font-mono text-[10px]">' +
                '<div>' +
                  '<div class="text-[9px] text-slate-500 uppercase">SALIDA (MSRP)</div>' +
                  '<div class="text-slate-200 font-bold tabular-nums mt-0.5">¥' + Number(k.priceJpy || 0).toLocaleString('es-ES') + ' <span class="text-slate-500 font-normal">(~$' + (k.launchPriceUsd || 35) + ')</span></div>' +
                '</div>' +
                '<div class="border-l border-slate-800 pl-2">' +
                  '<div class="flex items-center justify-between gap-1"><span class="text-[9px] text-slate-500 uppercase">ACTUAL EST.</span><span class="px-1 py-0 rounded-sm border text-[8px] font-bold ' + trendBadge + '">' + escHtml(k.marketDelta || '') + '</span></div>' +
                  '<div class="' + (isOgUni ? 'text-[#f3dfad]' : 'text-sky-300') + ' font-bold tabular-nums mt-0.5">' + escHtml(k.marketPriceUsd || '') + '</div>' +
                '</div>' +
              '</div>' +

              '<div class="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">' +
                '<span class="px-2 py-0.5 rounded-sm border ' + diffBadgeCls(k.difficulty) + '">' + escHtml(k.difficulty) + '</span>' +
                '<span class="px-2 py-0.5 rounded-sm bg-slate-900 border border-slate-700/80 text-slate-300">' + escHtml(k.runners || '') + '</span>' +
              '</div>' +

              '<ul class="space-y-1 pt-0.5">' +
                (k.features || []).slice(0, 2).map(function (f) {
                  return '<li class="text-xs text-slate-300 font-body flex items-start gap-1.5"><span class="' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-400') + ' mt-0.5">▸</span><span>' + escHtml(f) + '</span></li>';
                }).join('') +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<div class="px-4 pb-4 pt-1 flex items-center gap-2">' +
            '<button onclick="navigate(\'modelkit-detail\', \'' + k.id + '\')" class="flex-1 py-2 px-2.5 rounded-sm border ' + (isOgUni ? 'border-[#d4b46a]/50 bg-[#d4b46a]/10 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#140f04]' : 'border-sky-400/50 bg-sky-500/10 hover:bg-sky-400 text-sky-200 hover:text-[#04111f]') + ' font-mono text-[10px] font-bold tracking-[0.12em] transition">FICHA Y FOTOS →</button>' +
            '<button onclick="togglePlamoStatus(\'' + k.id + '\')" title="' + escAttr(stBtnTxt) + '" class="py-2 px-2.5 rounded-sm border font-mono text-[10px] font-bold transition ' + stBtnCls + '">' + (st === 'built' ? '✓ ARMADO' : (st === 'backlog' ? '📦 CAJA' : '+ TALLER')) + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('') : '<div class="col-span-full bg-[#0b101b] border border-hangar-border rounded-sm p-10 text-center font-mono text-xs text-slate-400">No se encontraron maquetas con los filtros actuales.</div>';

    return (
      '<div class="space-y-6">' +
        // Encabezado Dual-Universe Taller Plamo
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-5">' +
          '<div class="flex flex-wrap items-start justify-between gap-4">' +
            '<div class="space-y-2 max-w-3xl">' +
              '<div class="font-mono text-[10px] tracking-[0.24em] uppercase ' + (isOgUni ? 'text-[#d4b46a]' : 'text-sky-300') + '">TALLER PLAMO // ARCHIVO OFICIAL DE ROBOTS ARMABLES (MODEL KITS)</div>' +
              '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-slate-50 tracking-wide">ROBOTS ARMABLES DE SUPER ROBOT WARS</h1>' +
              '<p class="text-sm text-slate-300 font-body leading-relaxed">Catálogo separado en dos grandes apartados: los <strong class="text-[#f3dfad]">Originales de Banpresto (Bandai HG SRW OG, SMP y Kotobukiya S.R.G-S / S.R.D-S)</strong> y las <strong class="text-sky-300">Demás Series Crossover (Gunpla, Mazinger/Getter Infinitism, MODEROID, PLAIOBOT y HMM Zoids)</strong>.</p>' +
            '</div>' +
            '<button onclick="openSagaGateway()" class="px-3.5 py-2 rounded-sm bg-[#101626] hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/45 font-mono text-[10px] font-bold tracking-[0.14em] transition">❖ PORTADA DUAL</button>' +
          '</div>' +

          // Selector Principal de los Dos Apartados de Robots Armables
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">' +
            '<button onclick="state.plamoUniverse=\'banpresto\'; state.plamoMfg=\'all\'; state.plamoLine=\'all\'; render();" class="text-left p-4 rounded-sm border transition ' + (isOgUni ? 'bg-[#d4b46a]/15 border-[#d4b46a] shadow-[0_12px_30px_-14px_rgba(212,180,106,0.55)]' : 'bg-[#090d16]/80 border-slate-800 hover:border-[#d4b46a]/60') + '">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#d4b46a] uppercase">APARTADO I · 100% BANPRESTO</span>' +
                '<span class="font-mono text-xs font-bold text-[#f3dfad] tabular-nums">' + ogKits.length + ' KITS</span>' +
              '</div>' +
              '<div class="font-editorial text-lg font-bold text-slate-50 mt-1">Originales de Banpresto (SRW OG)</div>' +
              '<div class="text-xs text-slate-400 font-body mt-0.5">Bandai HG SRW OG · Bandai SMP (SRX / Banpreios) · Kotobukiya S.R.G-S &amp; S.R.D-S</div>' +
            '</button>' +

            '<button onclick="state.plamoUniverse=\'series\'; state.plamoMfg=\'all\'; state.plamoLine=\'all\'; render();" class="text-left p-4 rounded-sm border transition ' + (!isOgUni ? 'bg-sky-500/15 border-sky-400 shadow-[0_12px_30px_-14px_rgba(56,189,248,0.55)]' : 'bg-[#090d16]/80 border-slate-800 hover:border-sky-400/60') + '">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="font-mono text-[10px] font-bold tracking-[0.2em] text-sky-300 uppercase">APARTADO II · ANIME CROSSOVER</span>' +
                '<span class="font-mono text-xs font-bold text-sky-200 tabular-nums">' + seriesKits.length + ' KITS</span>' +
              '</div>' +
              '<div class="font-editorial text-lg font-bold text-slate-50 mt-1">Demás Series de SRW (Licencias)</div>' +
              '<div class="text-xs text-slate-400 font-body mt-0.5">Gunpla HG/RG/MG Ver.Ka · Mazinger &amp; Getter Infinitism · MODEROID · PLAIOBOT · HMM Zoids</div>' +
            '</button>' +
          '</div>' +
        '</section>' +

        // Barra de Telemetría + Filtros
        '<section class="bg-[#0b101b] border border-hangar-border rounded-sm p-4 space-y-3.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex flex-wrap items-center gap-4 font-mono text-[11px] tabular-nums">' +
              '<span><strong class="text-white">' + filtered.length + '</strong> <span class="text-slate-500">MOSTRADOS</span></span>' +
              '<span><strong class="text-emerald-400">' + builtCount + '</strong> <span class="text-slate-500">ARMADOS</span></span>' +
              '<span><strong class="text-amber-300">' + backlogCount + '</strong> <span class="text-slate-500">EN CAJA</span></span>' +
              (ownedAllKits.length ? '<span class="px-2.5 py-0.5 rounded-sm bg-[#101626] border border-[#d4b46a]/40 text-[#f3dfad]">MI VITRINA (' + ownedAllKits.length + '): MSRP ~$' + portfolioMsrp + ' → EST. ~$' + portfolioMarket + ' USD (' + (portfolioGainPct >= 0 ? '+' : '') + portfolioGainPct + '%)</span>' : '<span class="text-[10px] text-slate-500">Marca kits en tu taller para calcular la valoración estimada de tu vitrina</span>') +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<select onchange="state.plamoSort=this.value; render();" class="bg-[#070a12] border border-hangar-border focus:border-sky-400 rounded-sm px-2.5 py-1.5 font-mono text-[10px] text-slate-200 outline-none">' +
                '<option value="featured"' + (sortMode === 'featured' ? ' selected' : '') + '>Orden: Curado</option>' +
                '<option value="newest"' + (sortMode === 'newest' ? ' selected' : '') + '>Más Recientes</option>' +
                '<option value="price_asc"' + (sortMode === 'price_asc' ? ' selected' : '') + '>MSRP: Menor → Mayor</option>' +
                '<option value="price_desc"' + (sortMode === 'price_desc' ? ' selected' : '') + '>MSRP: Mayor → Menor</option>' +
              '</select>' +
              '<input type="text" value="' + escAttr(state.plamoSearch) + '" oninput="state.plamoSearch=this.value; render();" placeholder="Buscar kit, mecha, línea o fabricante..." class="w-full sm:w-64 bg-[#070a12] border border-hangar-border focus:border-sky-400 rounded-sm px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none"/>' +
            '</div>' +
          '</div>' +

          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="font-mono text-[10px] text-slate-500 uppercase mr-1">Fabricante:</span>' +
            ['all'].concat(mfgs).map(function (m) {
              var act = state.plamoMfg === m;
              return '<button onclick="state.plamoMfg=\'' + escAttr(m) + '\'; render();" class="px-2.5 py-1 rounded-sm font-mono text-[10px] border transition ' + (act ? 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]' : 'bg-transparent text-slate-400 border-slate-800 hover:text-slate-200') + '">' + (m === 'all' ? 'Todos' : escHtml(m)) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="font-mono text-[10px] text-slate-500 uppercase mr-1">Línea / Estado:</span>' +
            ['all'].concat(lines).map(function (ln) {
              var act = state.plamoLine === ln;
              return '<button onclick="state.plamoLine=\'' + escAttr(ln) + '\'; render();" class="px-2.5 py-1 rounded-sm font-mono text-[10px] border transition ' + (act ? 'bg-sky-500/20 text-sky-200 border-sky-400' : 'bg-transparent text-slate-400 border-slate-800 hover:text-slate-200') + '">' + (ln === 'all' ? 'Todas las Líneas' : escHtml(ln)) + '</button>';
            }).join('') +
            '<span class="text-slate-700 mx-1">|</span>' +
            [['all', 'Todos'], ['built', '✓ Armados'], ['backlog', '📦 En Caja'], ['pbandai', '★ P-Bandai'], ['grial', '◆ Grial']].map(function (st) {
              var act = state.plamoStatus === st[0];
              return '<button onclick="state.plamoStatus=\'' + st[0] + '\'; render();" class="px-2.5 py-1 rounded-sm font-mono text-[10px] border transition ' + (act ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400' : 'bg-transparent text-slate-400 border-slate-800 hover:text-slate-200') + '">' + st[1] + '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        // Cuadrícula de Model Kits
        '<section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">' +
          cardsHtml +
        '</section>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 8. AUDITORÍA HISTÓRICA, COBERTURA Y BACKUP TOTAL V3 (LOCALSTORAGE + IDB)
  // ---------------------------------------------------------------------------
  function renderAuditAndBackup() {
    var og1 = GAMES_DB.og1;
    var og2 = GAMES_DB.og2;
    var og1Scen = og1.arcs.reduce(function (a, x) { return a + x.scenarios.length; }, 0);
    var og2Scen = og2.arcs.reduce(function (a, x) { return a + x.scenarios.length; }, 0);
    var idbCount = Object.keys(state.assetsMap).length;
    var favCount = Object.values(state.favorites).filter(Boolean).length;

    var rows = [
      { label: 'Unidades / Mechas', c1: og1.units.length, e1: EXPECTED_COVERAGE.og1.units, c2: og2.units.length, e2: EXPECTED_COVERAGE.og2.units },
      { label: 'Pilotos', c1: og1.pilots.length, e1: EXPECTED_COVERAGE.og1.pilots, c2: og2.pilots.length, e2: EXPECTED_COVERAGE.og2.pilots },
      { label: 'Escenarios y BM', c1: og1Scen, e1: EXPECTED_COVERAGE.og1.scenarios, c2: og2Scen, e2: EXPECTED_COVERAGE.og2.scenarios },
      { label: 'Secretos GBA', c1: (SECRETS_DB.og1 || []).length, e1: EXPECTED_COVERAGE.og1.secrets, c2: (SECRETS_DB.og2 || []).length, e2: EXPECTED_COVERAGE.og2.secrets },
      { label: 'Logros SRW WoD', c1: og1.achievements.length, e1: EXPECTED_COVERAGE.og1.achievements, c2: og2.achievements.length, e2: EXPECTED_COVERAGE.og2.achievements }
    ].map(function (r) {
      return '<tr class="border-b border-hangar-border/50 font-mono text-xs tabular-nums"><td class="py-2 font-sans text-slate-200">' + escHtml(r.label) + '</td><td class="text-right py-2 text-sky-300">' + r.c1 + ' / ' + r.e1 + '</td><td class="text-right py-2 text-violet-300">' + r.c2 + ' / ' + r.e2 + '</td></tr>';
    }).join('');

    var discHtml = VERSION_DISCREPANCIES.map(function (d) {
      return '<article class="bg-[#0b101b] border border-hangar-border rounded p-3.5 space-y-1"><div class="flex justify-between items-center"><span class="font-bold text-sm text-slate-100">' + escHtml(d.topic) + '</span>' + getVerificationBadgeHtml(d.status, true) + '</div><div class="text-xs text-sky-200 font-body"><strong>GBA:</strong> ' + escHtml(d.gba) + '</div><div class="text-xs text-amber-200 font-body"><strong>PS2 OGs:</strong> ' + escHtml(d.ps2) + '</div></article>';
    }).join('');

    return (
      '<div class="space-y-6">' +
        '<div><div class="font-mono text-[11px] text-emerald-400">QUALITY ASSURANCE // FULL BACKUP V3</div><h2 class="text-2xl font-bold">Auditoría de Cobertura, Discrepancias y Backup Total</h2></div>' +

        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-lg font-bold">Respaldo Completo (localStorage + IndexedDB + Manifiesto)</h3><span class="font-mono text-xs text-sky-300">' + idbCount + ' imágenes IDB · ' + favCount + ' favs</span></div>' +
          '<p class="text-xs text-slate-300 font-body">Funcionamiento 100% local sin sincronización automática entre dispositivos. Exporta un JSON con todo tu progreso, secretos, favoritos, manifiesto de medios e imágenes de IndexedDB. La API Key de RetroAchievements se omite salvo que la marques explícitamente.</p>' +
          '<div class="flex flex-wrap gap-3">' +
            '<button onclick="exportFullBackupV3()" class="px-4 py-2 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/60 text-emerald-200 font-mono text-xs font-bold">EXPORTAR BACKUP V3 (.JSON)</button>' +
            '<label class="px-4 py-2 rounded bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/60 text-sky-200 font-mono text-xs font-bold cursor-pointer">IMPORTAR BACKUP (.JSON)<input type="file" accept="application/json,.json" class="hidden" onchange="importFullBackupV3(this.files[0])"/></label>' +
          '</div>' +
          (state.lastBackupReport ? '<div class="text-xs font-mono text-emerald-300 bg-[#090d14] border border-emerald-500/40 rounded p-3">' + escHtml(state.lastBackupReport) + '</div>' : '') +
        '</section>' +

        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 overflow-x-auto">' +
          '<h3 class="text-lg font-bold mb-3">Matriz de Cobertura Real (OG1 vs OG2 GBA)</h3>' +
          '<table class="w-full"><thead><tr class="border-b border-hangar-border font-mono text-[10px] text-slate-400"><th class="text-left pb-2">CATEGORÍA</th><th class="text-right pb-2">OG1 GBA</th><th class="text-right pb-2">OG2 GBA</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '</section>' +

        '<section class="bg-hangar-panel border border-hangar-border rounded-lg p-5 space-y-3">' +
          '<h3 class="text-lg font-bold">Discrepancias Documentadas: GBA vs PS2 (OGs)</h3>' +
          '<div class="space-y-2.5">' + discHtml + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 8B. ARCHIVO DEL ANIME ORIGINAL GENERATION (DIVINE WARS / INSPECTOR / OVA)
  // ---------------------------------------------------------------------------
  function toggleAnimeWatched(epId) {
    if (state.animeWatched[epId]) delete state.animeWatched[epId];
    else state.animeWatched[epId] = true;
    safeStorageSet('srw_v3_anime_watched', JSON.stringify(state.animeWatched));
    render();
  }

  function setAnimeSeries(seriesId) {
    state.animeSeries = seriesId;
    state.animeSearch = '';
    render();
  }

  function toggleAnimeSeriesAll(seriesId) {
    var ser = (OG_ANIME_DB.series || []).find(function (s) { return s.id === seriesId; });
    if (!ser) return;
    var eps = ser.episodes || [];
    var allDone = eps.every(function (ep) { return !!state.animeWatched[ep.id]; });
    eps.forEach(function (ep) {
      if (allDone) delete state.animeWatched[ep.id];
      else state.animeWatched[ep.id] = true;
    });
    safeStorageSet('srw_v3_anime_watched', JSON.stringify(state.animeWatched));
    showToast(allDone ? ('Desmarcados ' + eps.length + ' episodios de ' + ser.code) : ('Marcados ' + eps.length + ' episodios de ' + ser.code + ' como vistos'));
    render();
  }

  function renderOgAnimeView() {
    var seriesList = OG_ANIME_DB.series || [];
    var rarities = OG_ANIME_DB.rarities || [];
    var meta = OG_ANIME_DB.meta || {};
    var activeSer = seriesList.find(function (s) { return s.id === state.animeSeries; }) || seriesList[0];
    if (!activeSer) {
      return '<div class="bg-hangar-panel border border-hangar-border rounded p-6 font-mono text-xs text-slate-400">Base de datos de Anime OG no cargada.</div>';
    }

    var totalEpsAll = seriesList.reduce(function (acc, s) { return acc + (s.episodes || []).length; }, 0);
    var watchedAll = 0;
    seriesList.forEach(function (s) {
      (s.episodes || []).forEach(function (ep) { if (state.animeWatched[ep.id]) watchedAll++; });
    });
    var pctAll = totalEpsAll ? Math.round((watchedAll / totalEpsAll) * 100) : 0;

    var activeEps = activeSer.episodes || [];
    var activeWatched = activeEps.filter(function (ep) { return !!state.animeWatched[ep.id]; }).length;
    var q = String(state.animeSearch || '').trim().toLowerCase();
    var filteredEps = activeEps.filter(function (ep) {
      if (!q) return true;
      var hay = ('ep ' + ep.num + ' ' + ep.title + ' ' + ep.origTitle + ' ' + ep.arc + ' ' + (ep.mechas || []).join(' ') + ' ' + ep.summary + ' ' + ep.airDate).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    // Tarjetas de las 3 producciones oficiales
    var seriesCardsHtml = seriesList.map(function (s, idx) {
      var isSel = s.id === activeSer.id;
      var eps = s.episodes || [];
      var done = eps.filter(function (ep) { return !!state.animeWatched[ep.id]; }).length;
      return (
        '<button onclick="setAnimeSeries(\'' + s.id + '\')" class="group relative overflow-hidden rounded-sm border text-left transition flex flex-col justify-between min-h-[188px] p-4 ' + (isSel ? 'border-[#d4b46a] bg-[#131018] shadow-[0_18px_38px_-18px_rgba(212,180,106,0.45)]' : 'border-hangar-border bg-[#0b0f18] hover:border-[#d4b46a]/60') + '">' +
          '<img src="' + escAttr(s.heroArt) + '" alt="' + escAttr(s.title) + '" loading="lazy" class="absolute inset-0 w-full h-full object-cover object-top opacity-25 group-hover:opacity-35 group-hover:scale-105 transition duration-500" />' +
          '<div class="absolute inset-0 bg-gradient-to-t from-[#080a10] via-[#080a10]/80 to-[#080a10]/35"></div>' +
          '<div class="relative z-10 flex items-center justify-between gap-2">' +
            '<span class="font-mono text-[10px] font-bold tracking-[0.18em] px-2 py-0.5 rounded-sm border ' + (isSel ? 'bg-[#d4b46a] text-[#141006] border-[#d4b46a]' : 'bg-[#0a0d14]/85 text-[#f3dfad] border-[#d4b46a]/40') + '">0' + (idx + 1) + ' · ' + escHtml(s.code) + '</span>' +
            '<span class="font-mono text-[10px] font-bold tabular-nums ' + (done === eps.length && eps.length ? 'text-emerald-300' : 'text-slate-300') + '">' + done + '/' + eps.length + ' VISTOS</span>' +
          '</div>' +
          '<div class="relative z-10 mt-6 space-y-1">' +
            '<div class="font-editorial text-sm sm:text-base font-bold text-white leading-snug">' + escHtml(s.title) + '</div>' +
            '<div class="font-mono text-[10px] text-[#d4b46a]/90">' + escHtml(s.years) + ' · ' + escHtml(s.studio) + '</div>' +
            '<div class="font-mono text-[10px] text-slate-400">Dir. ' + escHtml(s.director) + ' · ' + escHtml(s.format) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    // Contenido según pestaña activa
    var tabContentHtml = '';
    if (state.animeTab === 'episodes') {
      tabContentHtml = (
        '<div class="space-y-4">' +
          // Dossier técnico de la serie seleccionada
          '<section class="bg-[#0c101a] border border-[#d4b46a]/30 rounded-sm overflow-hidden">' +
            '<div class="grid grid-cols-1 lg:grid-cols-12">' +
              '<div class="lg:col-span-4 relative min-h-[220px] bg-[#07090f] border-b lg:border-b-0 lg:border-r border-[#d4b46a]/20 overflow-hidden">' +
                '<img src="' + escAttr(activeSer.heroArt) + '" alt="' + escAttr(activeSer.title) + '" class="w-full h-full object-cover object-top" />' +
                '<div class="absolute inset-0 bg-gradient-to-t from-[#07090f] via-transparent to-transparent"></div>' +
                '<div class="absolute bottom-3 left-3 right-3">' +
                  '<div class="font-mono text-[10px] text-[#f3dfad] tracking-[0.18em] uppercase">' + escHtml(activeSer.code) + '</div>' +
                  '<div class="text-xs font-mono text-slate-300 mt-0.5">' + escHtml(activeSer.jpTitle) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="lg:col-span-8 p-5 space-y-4">' +
                '<div class="flex flex-wrap items-start justify-between gap-3">' +
                  '<div>' +
                    '<h2 class="font-editorial text-xl sm:text-2xl font-bold text-white">' + escHtml(activeSer.title) + '</h2>' +
                    '<div class="text-xs font-mono text-[#d4b46a] mt-1">' + escHtml(activeSer.adaptationOf) + '</div>' +
                  '</div>' +
                  '<button onclick="toggleAnimeSeriesAll(\'' + activeSer.id + '\')" class="px-3 py-1.5 rounded-sm border font-mono text-[10px] font-bold tracking-[0.12em] transition ' + (activeWatched === activeEps.length ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 hover:bg-emerald-500/30' : 'bg-[#121723] border-[#d4b46a]/45 text-[#f3dfad] hover:bg-[#d4b46a] hover:text-[#141006]') + '">' + (activeWatched === activeEps.length ? '✓ SERIE COMPLETADA (DESMARCAR)' : '✓ MARCAR SERIE COMPLETA (' + activeEps.length + ')') + '</button>' +
                '</div>' +
                '<p class="text-sm text-slate-300 font-body leading-relaxed">' + escHtml(activeSer.synopsis) + '</p>' +
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">' +
                  '<div class="bg-[#080b12] border border-hangar-border rounded p-3 space-y-1">' +
                    '<div class="font-mono text-[10px] text-[#d4b46a] font-bold uppercase tracking-wider">Ficha Técnica &amp; Estilo</div>' +
                    '<div class="text-slate-300 font-body"><strong class="text-slate-100">Estudio:</strong> ' + escHtml(activeSer.studio) + '</div>' +
                    '<div class="text-slate-300 font-body"><strong class="text-slate-100">Dirección:</strong> ' + escHtml(activeSer.director) + '</div>' +
                    '<div class="text-slate-300 font-body"><strong class="text-slate-100">Animación:</strong> ' + escHtml(activeSer.animationStyle) + '</div>' +
                    '<div class="text-slate-300 font-body"><strong class="text-slate-100">Emisión:</strong> ' + escHtml(activeSer.years) + '</div>' +
                  '</div>' +
                  '<div class="bg-[#080b12] border border-hangar-border rounded p-3 space-y-1.5">' +
                    '<div class="font-mono text-[10px] text-rose-300 font-bold uppercase tracking-wider">Banda Sonora (JAM Project &amp; Themes)</div>' +
                    '<div class="space-y-0.5 text-slate-300 font-body">' +
                      (activeSer.music.op || []).map(function (t) { return '<div><span class="text-[#d4b46a] font-mono text-[10px]">♫</span> ' + escHtml(t) + '</div>'; }).join('') +
                      (activeSer.music.ed || []).map(function (t) { return '<div><span class="text-sky-300 font-mono text-[10px]">♪</span> ' + escHtml(t) + '</div>'; }).join('') +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="bg-[#080b12] border border-[#d4b46a]/20 rounded p-3 space-y-1">' +
                  '<div class="font-mono text-[10px] text-amber-300 font-bold uppercase tracking-wider">Ediciones Físicas Blu-ray / DVD (Coleccionismo)</div>' +
                  '<ul class="space-y-1 text-xs text-slate-300 font-body list-disc list-inside">' +
                    (activeSer.homeVideo || []).map(function (hv) { return '<li>' + escHtml(hv) + '</li>'; }).join('') +
                  '</ul>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>' +

          // Barra de búsqueda de episodios
          '<div class="flex flex-wrap items-center justify-between gap-3 bg-[#0b101b] border border-hangar-border rounded-sm p-3.5">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="font-mono text-xs font-bold text-[#f3dfad]">GUÍA DE EPISODIOS · ' + escHtml(activeSer.code) + '</span>' +
              '<span class="font-mono text-[11px] text-slate-400 tabular-nums">(' + filteredEps.length + ' de ' + activeEps.length + ' episodios · ' + activeWatched + ' vistos)</span>' +
            '</div>' +
            '<div class="flex items-center gap-2 flex-1 sm:flex-initial sm:w-80">' +
              '<input type="text" value="' + escAttr(state.animeSearch) + '" oninput="state.animeSearch=this.value; render();" placeholder="Filtrar episodio, arco, mecha (ej. Dygenguar)..." class="w-full bg-[#070a12] border border-hangar-border focus:border-[#d4b46a] rounded-sm px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none" />' +
              (state.animeSearch ? '<button onclick="state.animeSearch=\'\'; render();" class="px-2.5 py-1.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-[10px]">✕</button>' : '') +
            '</div>' +
          '</div>' +

          // Listado de episodios
          (filteredEps.length ? (
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
              filteredEps.map(function (ep) {
                var watched = !!state.animeWatched[ep.id];
                var isSpecial = ep.id === 'dw-26';
                return (
                  '<article class="rounded-sm border p-4 flex flex-col justify-between gap-3 transition ' + (watched ? 'bg-emerald-950/15 border-emerald-500/45' : (isSpecial ? 'bg-[#17111b] border-[#d4b46a]/50' : 'bg-[#0b101b] border-hangar-border hover:border-[#d4b46a]/45')) + '">' +
                    '<div class="space-y-2">' +
                      '<div class="flex items-start justify-between gap-2">' +
                        '<div class="flex items-center gap-2 flex-wrap">' +
                          '<span class="font-mono text-xs font-bold px-2 py-0.5 rounded-sm tabular-nums ' + (isSpecial ? 'bg-[#d4b46a] text-[#141006]' : 'bg-rose-500/20 text-rose-200 border border-rose-500/40') + '">EP. ' + String(ep.num).padStart(2, '0') + '</span>' +
                          '<span class="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-slate-800/90 text-[#f3dfad] border border-slate-700">' + escHtml(ep.arc) + '</span>' +
                          '<span class="font-mono text-[10px] text-slate-400">' + escHtml(ep.airDate) + '</span>' +
                        '</div>' +
                        '<button onclick="toggleAnimeWatched(\'' + ep.id + '\')" class="shrink-0 px-2.5 py-1 rounded-sm font-mono text-[10px] font-bold border transition ' + (watched ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-[#090d16] border-slate-700 text-slate-400 hover:border-emerald-400/60 hover:text-emerald-200') + '">' + (watched ? '✓ VISTO' : '○ MARCAR') + '</button>' +
                      '</div>' +
                      '<div>' +
                        '<h3 class="text-sm sm:text-base font-bold text-slate-100 leading-snug">' + escHtml(ep.title) + '</h3>' +
                        '<div class="font-mono text-[11px] text-slate-400 mt-0.5">' + escHtml(ep.origTitle) + '</div>' +
                      '</div>' +
                      '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(ep.summary) + '</p>' +
                    '</div>' +
                    '<div class="flex flex-wrap gap-1.5 pt-2 border-t border-hangar-border/70">' +
                      '<span class="font-mono text-[9px] text-slate-500 uppercase self-center mr-1">MECHAS:</span>' +
                      (ep.mechas || []).map(function (m) {
                        return '<span class="px-2 py-0.5 rounded-sm bg-[#121827] border border-[#d4b46a]/25 font-mono text-[10px] text-[#f3dfad]">' + escHtml(m) + '</span>';
                      }).join('') +
                    '</div>' +
                  '</article>'
                );
              }).join('') +
            '</div>'
          ) : (
            '<div class="bg-[#0b101b] border border-hangar-border rounded p-8 text-center font-mono text-xs text-slate-400">No se encontraron episodios que coincidan con "' + escHtml(state.animeSearch) + '".</div>'
          )) +
        '</div>'
      );
    } else if (state.animeTab === 'rarities') {
      tabContentHtml = (
        '<section class="space-y-4">' +
          '<div class="bg-[#0c101a] border border-[#d4b46a]/30 rounded-sm p-4">' +
            '<h2 class="font-editorial text-lg font-bold text-[#f3dfad]">Rarezas, Curiosidades y Diferencias Canon (Anime vs Juegos)</h2>' +
            '<p class="text-xs text-slate-300 font-body mt-1">Investigación curatorial de datos históricos poco conocidos, diferencias de animación y piezas de coleccionismo físico de la saga animada Original Generation.</p>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
            rarities.map(function (r) {
              return (
                '<article class="bg-[#0b101b] border border-[#d4b46a]/25 hover:border-[#d4b46a]/60 rounded-sm p-5 space-y-2.5 transition">' +
                  '<div class="inline-block font-mono text-[10px] font-bold tracking-[0.16em] px-2.5 py-0.5 rounded-sm bg-rose-500/15 border border-rose-400/40 text-rose-200 uppercase">' + escHtml(r.tag) + '</div>' +
                  '<h3 class="font-editorial text-base font-bold text-white leading-snug">' + escHtml(r.title) + '</h3>' +
                  '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(r.detail) + '</p>' +
                '</article>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      );
    } else {
      tabContentHtml = (
        '<section class="space-y-4">' +
          '<div class="bg-[#0c101a] border border-[#d4b46a]/30 rounded-sm p-5 space-y-2">' +
            '<div class="font-mono text-[10px] font-bold tracking-[0.18em] text-[#d4b46a] uppercase">GUÍA CURATORIAL DE VISIONADO</div>' +
            '<h2 class="font-editorial text-xl font-bold text-white">Orden Cronológico Recomendado (Por qué el OVA de 2005 se ve al final)</h2>' +
            '<p class="text-sm text-slate-300 font-body leading-relaxed">Uno de los errores más comunes al acercarse al anime de Super Robot Wars OG es empezar por <strong class="text-white">The Animation (2005)</strong> por ser el primero en estrenarse. Sin embargo, ese OVA ocurre cronológicamente <em>después</em> de la guerra contra los Inspectores y los Einst. Sigue este orden oficial para disfrutar la historia sin spoilers:</p>' +
          '</div>' +
          '<div class="grid grid-cols-1 lg:grid-cols-3 gap-4">' +
            (meta.watchOrder || []).map(function (w) {
              return (
                '<div class="bg-[#0b101b] border border-[#d4b46a]/35 rounded-sm p-5 flex flex-col justify-between gap-4">' +
                  '<div class="space-y-2.5">' +
                    '<div class="flex items-center justify-between">' +
                      '<span class="font-editorial text-2xl font-bold text-[#d4b46a]">' + escHtml(w.step) + '</span>' +
                      '<span class="font-mono text-[10px] text-slate-400 uppercase tracking-widest">CANON OG</span>' +
                    '</div>' +
                    '<h3 class="font-editorial text-base font-bold text-white">' + escHtml(w.label) + '</h3>' +
                    '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(w.note) + '</p>' +
                  '</div>' +
                  '<button onclick="state.animeSeries=\'' + w.seriesId + '\'; state.animeTab=\'episodes\'; render();" class="w-full py-2 rounded-sm bg-[#d4b46a]/15 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/50 font-mono text-[10px] font-bold tracking-[0.14em] transition">VER EPISODIOS DE ESTA SERIE →</button>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      );
    }

    return (
      '<div class="space-y-6">' +
        // Hero Editorial Anime OG
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-5 relative overflow-hidden">' +
          '<div class="flex flex-wrap items-start justify-between gap-4">' +
            '<div class="space-y-2 max-w-3xl">' +
              '<div class="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.22em] text-rose-300 uppercase">' +
                '<span class="w-2 h-2 rounded-full bg-rose-500"></span>' +
                '<span>ARCHIVO OFICIAL DE ANIMACIÓN · UNIVERSO ORIGINAL GENERATION (2005–2011)</span>' +
              '</div>' +
              '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white tracking-wide">' + escHtml(meta.title || 'Serie Animada — Super Robot Wars OG') + '</h1>' +
              '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(meta.subtitle || '') + '</p>' +
            '</div>' +
            '<div class="bg-[#090c14]/90 border border-[#d4b46a]/35 rounded-sm px-4 py-3 min-w-[210px] space-y-1.5">' +
              '<div class="flex items-center justify-between font-mono text-[10px] text-slate-400">' +
                '<span>PROGRESO DE VISIONADO</span>' +
                '<span class="text-[#f3dfad] font-bold tabular-nums">' + pctAll + '%</span>' +
              '</div>' +
              '<div class="font-mono text-lg font-bold text-white tabular-nums">' + watchedAll + ' <span class="text-xs text-slate-400 font-normal">/ ' + totalEpsAll + ' episodios</span></div>' +
              '<div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-rose-500 to-[#d4b46a] transition-all duration-300" style="width:' + pctAll + '%"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">' + seriesCardsHtml + '</div>' +
        '</section>' +

        // Navegación por pestañas
        '<div class="flex flex-wrap items-center gap-2 border-b border-hangar-border pb-3">' +
          '<button onclick="state.animeTab=\'episodes\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold tracking-wider border transition ' + (state.animeTab === 'episodes' ? 'bg-[#d4b46a] text-[#141006] border-[#d4b46a]' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-[#d4b46a]/50') + '">▶ LISTADO DE EPISODIOS (' + activeEps.length + ')</button>' +
          '<button onclick="state.animeTab=\'rarities\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold tracking-wider border transition ' + (state.animeTab === 'rarities' ? 'bg-rose-500 text-white border-rose-400' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-rose-400/50') + '">★ RAREZAS Y CANON (' + rarities.length + ')</button>' +
          '<button onclick="state.animeTab=\'guide\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold tracking-wider border transition ' + (state.animeTab === 'guide' ? 'bg-sky-500 text-[#04111f] border-sky-400' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-sky-400/50') + '">◆ ORDEN DE VISIONADO (CRONOLOGÍA)</button>' +
        '</div>' +

        tabContentHtml +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 8C. MATRIZ DE FRANQUICIAS ANIME (SERIES DEBUT & APPEARANCE TRACKER)
  // ---------------------------------------------------------------------------
  function renderSeriesMatrixView() {
    var allSeries = (SERIES_MATRIX_DB && SERIES_MATRIX_DB.series) || [];
    var cats = (SERIES_MATRIX_DB && SERIES_MATRIX_DB.categories) || [];
    var meta = (SERIES_MATRIX_DB && SERIES_MATRIX_DB.meta) || {};
    var q = String(state.seriesMatrixSearch || '').trim().toLowerCase();

    var filtered = allSeries.filter(function (fr) {
      if (state.seriesMatrixCat !== 'all' && fr.cat !== state.seriesMatrixCat) return false;
      if (!q) return true;
      var gameNames = (fr.games || []).map(function (gid) { return GAMES_DB[gid] ? (GAMES_DB[gid].shortCode + ' ' + GAMES_DB[gid].title) : gid; }).join(' ');
      var hay = (fr.name + ' ' + (fr.jpName || '') + ' ' + fr.studio + ' ' + fr.debut + ' ' + (fr.mechas || []).join(' ') + ' ' + fr.curatorNote + ' ' + gameNames).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice();

    if (state.seriesMatrixSort === 'count') {
      filtered.sort(function (a, b) { return (b.games || []).length - (a.games || []).length || a.year - b.year; });
    } else if (state.seriesMatrixSort === 'year') {
      filtered.sort(function (a, b) { return a.year - b.year; });
    } else {
      filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    var catColors = {
      'gundam-uc': 'bg-sky-500/15 text-sky-200 border-sky-400/40',
      'gundam-au': 'bg-cyan-500/15 text-cyan-200 border-cyan-400/40',
      'dynamic': 'bg-rose-500/15 text-rose-200 border-rose-400/40',
      'super-classic': 'bg-amber-500/15 text-amber-200 border-amber-400/40',
      'real-classic': 'bg-emerald-500/15 text-emerald-200 border-emerald-400/40',
      'brave-modern': 'bg-violet-500/15 text-violet-200 border-violet-400/40',
      'banpresto': 'bg-[#d4b46a]/20 text-[#f3dfad] border-[#d4b46a]/50'
    };

    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="flex flex-wrap items-start justify-between gap-4">' +
            '<div class="space-y-2 max-w-3xl">' +
              '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-indigo-300 uppercase">⊞ DIRECTORIO MAESTRO DE LICENCIAS &amp; DEBUTS · AKURASU TRACKER</div>' +
              '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml(meta.title || 'Matriz de Franquicias Anime') + '</h1>' +
              '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(meta.subtitle || '') + '</p>' +
            '</div>' +
            '<div class="bg-[#090c14]/90 border border-indigo-400/35 rounded-sm px-4 py-3 font-mono text-right">' +
              '<div class="text-[10px] text-slate-400">FRANQUICIAS INDEXADAS</div>' +
              '<div class="text-2xl font-bold text-indigo-300 tabular-nums">' + allSeries.length + '</div>' +
              '<div class="text-[10px] text-[#d4b46a]">ENLAZADAS A 54 JUEGOS SRW</div>' +
            '</div>' +
          '</div>' +

          // Filtros por categoría + búsqueda + orden
          '<div class="flex flex-wrap items-center gap-2 pt-2">' +
            cats.map(function (c) {
              var active = state.seriesMatrixCat === c.id;
              return '<button onclick="state.seriesMatrixCat=\'' + c.id + '\'; render();" class="px-3 py-1.5 rounded-sm font-mono text-[11px] font-bold border transition ' + (active ? 'bg-indigo-500 text-white border-indigo-400' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-indigo-400/50') + '">' + escHtml(c.label) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-3">' +
            '<input type="text" value="' + escAttr(state.seriesMatrixSearch) + '" oninput="state.seriesMatrixSearch=this.value; render();" placeholder="Buscar anime, mecha, estudio o juego (ej. Nu Gundam, Evangelion, SRW Z)..." class="flex-1 min-w-[240px] bg-[#070a12] border border-hangar-border focus:border-indigo-400 rounded-sm px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none" />' +
            (state.seriesMatrixSearch ? '<button onclick="state.seriesMatrixSearch=\'\'; render();" class="px-3 py-2 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs">Limpiar ✕</button>' : '') +
            '<select onchange="state.seriesMatrixSort=this.value; render();" class="bg-[#070a12] border border-hangar-border rounded-sm px-3 py-2 font-mono text-xs text-slate-200 outline-none">' +
              '<option value="count"' + (state.seriesMatrixSort === 'count' ? ' selected' : '') + '>Ordenar: Más apariciones</option>' +
              '<option value="year"' + (state.seriesMatrixSort === 'year' ? ' selected' : '') + '>Ordenar: Año original</option>' +
              '<option value="alpha"' + (state.seriesMatrixSort === 'alpha' ? ' selected' : '') + '>Ordenar: A → Z</option>' +
            '</select>' +
            '<span class="font-mono text-xs text-slate-400 tabular-nums">Mostrando <strong class="text-white">' + filtered.length + '</strong></span>' +
          '</div>' +
        '</section>' +

        // Tarjetas de franquicias
        '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' +
          filtered.map(function (fr) {
            var validGames = (fr.games || []).filter(function (gid) { return !!GAMES_DB[gid]; });
            var recGame = GAMES_DB[fr.recommendedGame];
            var badgeCls = catColors[fr.cat] || 'bg-slate-800 text-slate-200 border-slate-700';
            return (
              '<article class="bg-[#0b101b] border border-hangar-border hover:border-indigo-400/55 rounded-sm p-5 flex flex-col justify-between gap-4 transition">' +
                '<div class="space-y-2.5">' +
                  '<div class="flex items-start justify-between gap-2">' +
                    '<div class="flex flex-wrap items-center gap-2">' +
                      '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm border ' + badgeCls + '">' + escHtml(String(fr.year)) + '</span>' +
                      '<span class="font-mono text-[10px] text-slate-400">' + escHtml(fr.studio) + '</span>' +
                    '</div>' +
                    '<span class="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-sm bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 tabular-nums shrink-0">' + validGames.length + ' JUEGOS</span>' +
                  '</div>' +
                  '<div>' +
                    '<h2 class="font-editorial text-lg font-bold text-white leading-snug">' + escHtml(fr.name) + '</h2>' +
                    '<div class="font-mono text-[11px] text-slate-400">' + escHtml(fr.jpName || '') + ' · <span class="text-[#d4b46a]">Debut: ' + escHtml(fr.debut) + '</span></div>' +
                  '</div>' +
                  '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(fr.curatorNote) + '</p>' +
                  '<div class="flex flex-wrap gap-1.5">' +
                    (fr.mechas || []).map(function (m) {
                      return '<span class="px-2 py-0.5 rounded-sm bg-[#121827] border border-[#d4b46a]/25 font-mono text-[10px] text-[#f3dfad]">' + escHtml(m) + '</span>';
                    }).join('') +
                  '</div>' +
                '</div>' +

                '<div class="space-y-2.5 pt-3 border-t border-hangar-border/70">' +
                  '<div class="flex flex-wrap items-center gap-1.5">' +
                    '<span class="font-mono text-[9px] text-slate-500 uppercase mr-1">APARECE EN:</span>' +
                    validGames.map(function (gid) {
                      var gm = GAMES_DB[gid];
                      return '<button onclick="switchGame(\'' + gid + '\')" title="' + escAttr(gm.title + ' (' + gm.platform + ', ' + gm.year + ')') + '" class="px-2 py-0.5 rounded-sm bg-[#090d16] hover:bg-indigo-500 text-slate-200 hover:text-white border border-slate-700 hover:border-indigo-400 font-mono text-[10px] font-bold transition">' + escHtml(gm.shortCode) + '</button>';
                    }).join('') +
                  '</div>' +
                  (recGame ? (
                    '<div class="flex items-center justify-between gap-2 bg-[#080b12] border border-[#d4b46a]/25 rounded-sm px-3 py-2">' +
                      '<span class="font-mono text-[10px] text-slate-400">★ Recomendado para fans: <strong class="text-[#f3dfad]">' + escHtml(recGame.title) + '</strong></span>' +
                      '<button onclick="switchGame(\'' + recGame.id + '\')" class="px-2.5 py-1 rounded-sm bg-[#d4b46a]/15 hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/50 font-mono text-[10px] font-bold transition shrink-0">ABRIR →</button>' +
                    '</div>'
                  ) : '') +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 8D. FASES 2, 3, 4, 5, 6 Y 7 — CHOGOKIN, SOUND ROOM, MEDIA VAULT, LINAJE,
  //     TRADUCCIONES Y ACADEMIA ACE PILOT
  // ---------------------------------------------------------------------------
  function toggleFigureOwned(figId) {
    if (state.figuresOwned[figId]) delete state.figuresOwned[figId];
    else state.figuresOwned[figId] = true;
    safeStorageSet('srw_v3_figures_owned', JSON.stringify(state.figuresOwned));
    render();
  }

  function setFigureImg(figId, idx) {
    state.figuresActiveImg[figId] = idx;
    render();
  }

  function renderFiguresChogokinView() {
    var all = (FIGURES_DB && FIGURES_DB.figures) || [];
    var meta = (FIGURES_DB && FIGURES_DB.meta) || {};
    var q = String(state.figuresSearch || '').trim().toLowerCase();
    var ownedCount = all.filter(function (f) { return !!state.figuresOwned[f.id]; }).length;
    var filtered = all.filter(function (f) {
      if (state.figuresUni !== 'all' && f.universe !== state.figuresUni) return false;
      if (!q) return true;
      return (f.name + ' ' + (f.jpName || '') + ' ' + f.manufacturer + ' ' + f.line + ' ' + f.series + ' ' + f.gimmicks).toLowerCase().indexOf(q) !== -1;
    });

    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="flex flex-wrap items-start justify-between gap-4">' +
            '<div class="space-y-2 max-w-3xl">' +
              '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#d4b46a] uppercase">◆ VITRINA DE ALEACIÓN METÁLICA · SOUL OF CHOGOKIN / RIOBOT / CCSTOYS / METAL BUILD</div>' +
              '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml(meta.title || 'Museo Chogokin & Die-Cast') + '</h1>' +
              '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(meta.subtitle || '') + '</p>' +
            '</div>' +
            '<div class="bg-[#090c14]/90 border border-[#d4b46a]/40 rounded-sm px-4 py-3 font-mono text-right">' +
              '<div class="text-[10px] text-slate-400">MI VITRINA DIE-CAST</div>' +
              '<div class="text-2xl font-bold text-[#f3dfad] tabular-nums">' + ownedCount + ' / ' + all.length + '</div>' +
              '<div class="text-[10px] text-emerald-300">54 FOTOS REALES VERIFICADAS</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            [['all', 'Todas (' + all.length + ')'], ['banpresto', 'Banpresto OG (6)'], ['crossover', 'Crossover Chogokin / Metal Build (12)']].map(function (b) {
              var act = state.figuresUni === b[0];
              return '<button onclick="state.figuresUni=\'' + b[0] + '\'; render();" class="px-3 py-1.5 rounded-sm font-mono text-xs font-bold border transition ' + (act ? 'bg-[#d4b46a] text-[#141006] border-[#d4b46a]' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-[#d4b46a]/50') + '">' + b[1] + '</button>';
            }).join('') +
            '<input type="text" value="' + escAttr(state.figuresSearch) + '" oninput="state.figuresSearch=this.value; render();" placeholder="Filtrar figura, fabricante (RIOBOT, CCSTOYS, GX-46R)..." class="flex-1 min-w-[220px] bg-[#070a12] border border-hangar-border focus:border-[#d4b46a] rounded-sm px-3 py-1.5 text-xs text-slate-100 outline-none" />' +
          '</div>' +
        '</section>' +

        '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
          filtered.map(function (f) {
            var idx = state.figuresActiveImg[f.id] || 0;
            var photos = f.photos || [];
            var activePhoto = photos[idx] || photos[0] || '';
            var owned = !!state.figuresOwned[f.id];
            return (
              '<article class="bg-[#0b101b] border rounded-sm overflow-hidden flex flex-col justify-between ' + (owned ? 'border-emerald-400/60' : 'border-[#d4b46a]/25 hover:border-[#d4b46a]/65') + ' transition">' +
                '<div class="grid grid-cols-1 sm:grid-cols-12">' +
                  '<div class="sm:col-span-5 bg-[#060910] p-3 flex flex-col justify-between gap-2 border-b sm:border-b-0 sm:border-r border-hangar-border">' +
                    '<div class="relative aspect-square bg-[#04060b] rounded-sm overflow-hidden flex items-center justify-center cursor-zoom-in" onclick="openCollectionImageModal(\'' + escAttr(activePhoto) + '\', \'' + escAttr(f.name) + '\')">' +
                      '<img src="' + escAttr(activePhoto) + '" alt="' + escAttr(f.name) + '" loading="lazy" class="w-full h-full object-contain p-1.5" />' +
                    '</div>' +
                    '<div class="flex items-center justify-center gap-1.5">' +
                      photos.map(function (p, pi) {
                        return '<button onclick="setFigureImg(\'' + f.id + '\',' + pi + ')" class="w-11 h-11 rounded-sm overflow-hidden border bg-[#04060b] ' + (pi === idx ? 'border-[#d4b46a]' : 'border-slate-700 opacity-65 hover:opacity-100') + '"><img src="' + escAttr(p) + '" alt="Vista ' + (pi + 1) + '" class="w-full h-full object-cover" /></button>';
                      }).join('') +
                    '</div>' +
                  '</div>' +
                  '<div class="sm:col-span-7 p-4 space-y-2.5 flex flex-col justify-between">' +
                    '<div class="space-y-2">' +
                      '<div class="flex items-start justify-between gap-2">' +
                        '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm bg-[#d4b46a]/15 text-[#f3dfad] border border-[#d4b46a]/40">' + escHtml(f.line) + '</span>' +
                        '<button onclick="toggleFigureOwned(\'' + f.id + '\')" class="px-2.5 py-0.5 rounded-sm font-mono text-[10px] font-bold border transition ' + (owned ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-[#090d16] border-slate-700 text-slate-400 hover:border-emerald-400') + '">' + (owned ? '✓ EN VITRINA' : '+ TENGO ESTA PIEZA') + '</button>' +
                      '</div>' +
                      '<div>' +
                        '<h2 class="font-editorial text-base font-bold text-white leading-snug">' + escHtml(f.name) + '</h2>' +
                        '<div class="font-mono text-[10px] text-slate-400 mt-0.5">' + escHtml(f.jpName) + '</div>' +
                        '<div class="font-mono text-[10px] text-sky-300 mt-0.5">' + escHtml(f.manufacturer) + ' · ' + escHtml(f.releaseDate) + '</div>' +
                      '</div>' +
                      '<div class="grid grid-cols-2 gap-2 bg-[#070a12] border border-hangar-border rounded p-2 font-mono text-[10px]">' +
                        '<div><div class="text-slate-500">MSRP SALIDA</div><div class="text-slate-100 font-bold">' + escHtml(f.msrpUsd) + '</div></div>' +
                        '<div><div class="text-slate-500">MERCADO ACTUAL</div><div class="text-[#f3dfad] font-bold">' + escHtml(f.marketPriceUsd) + '</div></div>' +
                        '<div><div class="text-slate-500">ALTURA</div><div class="text-slate-200">' + escHtml(f.height) + '</div></div>' +
                        '<div><div class="text-slate-500">TENDENCIA</div><div class="text-rose-300 font-bold">' + escHtml(f.trend) + '</div></div>' +
                      '</div>' +
                      '<p class="text-xs text-slate-300 font-body leading-relaxed"><strong class="text-slate-100">Ingeniería &amp; Gimmicks:</strong> ' + escHtml(f.gimmicks) + '</p>' +
                      '<div class="text-[11px] bg-amber-950/20 border border-amber-500/25 rounded p-2 text-amber-200/90 font-body"><strong class="font-mono text-[10px] text-amber-300">AUTENTICIDAD:</strong> ' + escHtml(f.authenticityTip) + '</div>' +
                    '</div>' +
                    '<div class="flex items-center justify-between pt-2 border-t border-hangar-border/70 font-mono text-[10px]">' +
                      '<span class="text-slate-400 truncate">' + escHtml(f.series) + '</span>' +
                      '<a href="' + escAttr(f.storeUrl) + '" target="_blank" rel="noopener noreferrer" class="text-sky-300 hover:text-sky-200 font-bold shrink-0">VER EN ' + escHtml(f.storeName.toUpperCase()) + ' ↗</a>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderSoundRoomView() {
    var tracks = (SOUND_ROOM_DB && SOUND_ROOM_DB.tracks) || [];
    var cats = (SOUND_ROOM_DB && SOUND_ROOM_DB.categories) || [];
    var meta = (SOUND_ROOM_DB && SOUND_ROOM_DB.meta) || {};
    var filtered = tracks.filter(function (t) { return state.soundRoomCat === 'all' || t.cat === state.soundRoomCat; });

    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="space-y-2 max-w-3xl">' +
            '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-amber-300 uppercase">♫ SRW SOUND ROOM · JAM PROJECT / BANPRESTO SOUND TEAM / ANIME OST</div>' +
            '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml(meta.title || 'SRW Sound Room') + '</h1>' +
            '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(meta.subtitle || '') + '</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            cats.map(function (c) {
              var act = state.soundRoomCat === c.id;
              return '<button onclick="state.soundRoomCat=\'' + c.id + '\'; render();" class="px-3.5 py-1.5 rounded-sm font-mono text-xs font-bold border transition ' + (act ? 'bg-amber-400 text-[#141006] border-amber-300' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-amber-400/50') + '">' + escHtml(c.label) + '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          filtered.map(function (t) {
            return (
              '<article class="bg-[#0b101b] border border-hangar-border hover:border-amber-400/50 rounded-sm p-5 flex flex-col justify-between gap-3 transition">' +
                '<div class="space-y-2">' +
                  '<div class="flex items-start justify-between gap-2">' +
                    '<div class="flex items-center gap-2">' +
                      '<span class="font-mono text-xs font-bold px-2 py-0.5 rounded-sm bg-amber-500/20 text-amber-200 border border-amber-400/40 tabular-nums">TRACK ' + escHtml(t.trackNo) + '</span>' +
                      '<span class="font-mono text-[10px] text-slate-400">' + escHtml(t.mood) + '</span>' +
                    '</div>' +
                    (GAMES_DB[t.gameId] ? '<button onclick="switchGame(\'' + t.gameId + '\')" class="px-2 py-0.5 rounded-sm bg-[#121827] hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/40 font-mono text-[10px] font-bold transition">' + escHtml(GAMES_DB[t.gameId].shortCode) + ' →</button>' : '') +
                  '</div>' +
                  '<div>' +
                    '<h2 class="font-editorial text-lg font-bold text-white">' + escHtml(t.title) + '</h2>' +
                    '<div class="font-mono text-[11px] text-amber-300/90">' + escHtml(t.artist) + ' · Comp: ' + escHtml(t.composer) + '</div>' +
                    '<div class="font-mono text-[10px] text-slate-400 mt-0.5">Debut: ' + escHtml(t.debut) + '</div>' +
                  '</div>' +
                  '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(t.history) + '</p>' +
                '</div>' +
                '<div class="bg-[#070a12] border-l-2 border-amber-400 px-3 py-2 font-mono text-[11px] italic text-amber-100/90">“' + escHtml(t.quote) + '”</div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderMediaVaultView() {
    var db = MEDIA_VAULT_DB || { meta: {}, mangas: [], artbooks: [], masters: [] };
    var bodyHtml = '';
    if (state.mediaVaultTab === 'mangas') {
      bodyHtml = '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        (db.mangas || []).map(function (m) {
          return '<article class="bg-[#0b101b] border border-violet-500/25 rounded-sm p-5 space-y-2.5">' +
            '<div class="flex items-center justify-between gap-2"><span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm bg-violet-500/20 text-violet-200 border border-violet-400/40">' + escHtml(m.canonStatus) + '</span><span class="font-mono text-[10px] text-slate-400">' + escHtml(m.years) + '</span></div>' +
            '<div><h2 class="font-editorial text-lg font-bold text-white">' + escHtml(m.title) + '</h2><div class="font-mono text-[11px] text-slate-400">' + escHtml(m.jpTitle) + '</div></div>' +
            '<div class="font-mono text-[11px] text-[#f3dfad]">' + escHtml(m.author) + ' · ' + escHtml(m.volumes) + '</div>' +
            '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(m.summary) + '</p>' +
          '</article>';
        }).join('') + '</div>';
    } else if (state.mediaVaultTab === 'artbooks') {
      bodyHtml = '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        (db.artbooks || []).map(function (a) {
          return '<article class="bg-[#0b101b] border border-[#d4b46a]/30 rounded-sm p-5 space-y-2.5">' +
            '<div class="flex items-center justify-between gap-2"><span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm bg-[#d4b46a]/20 text-[#f3dfad] border border-[#d4b46a]/45">' + escHtml(a.type) + '</span><span class="font-mono text-[10px] text-slate-400">' + escHtml(a.year) + '</span></div>' +
            '<h2 class="font-editorial text-lg font-bold text-white">' + escHtml(a.title) + '</h2>' +
            '<div class="font-mono text-[11px] text-sky-300">' + escHtml(a.publisher) + '</div>' +
            '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(a.detail) + '</p>' +
          '</article>';
        }).join('') + '</div>';
    } else {
      bodyHtml = '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        (db.masters || []).map(function (ms) {
          return '<article class="bg-[#0b101b] border border-amber-400/25 rounded-sm p-5 space-y-3">' +
            '<div><h2 class="font-editorial text-lg font-bold text-white">' + escHtml(ms.name) + '</h2><div class="font-mono text-[11px] text-[#d4b46a]">' + escHtml(ms.role) + '</div></div>' +
            '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(ms.bio) + '</p>' +
            '<div class="flex flex-wrap gap-1.5 pt-2 border-t border-hangar-border/70">' +
              (ms.signatureWorks || []).map(function (w) { return '<span class="px-2 py-0.5 rounded-sm bg-[#121827] border border-[#d4b46a]/25 font-mono text-[10px] text-[#f3dfad]">' + escHtml(w) + '</span>'; }).join('') +
            '</div>' +
          '</article>';
        }).join('') + '</div>';
    }

    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-violet-300 uppercase">❖ BÓVEDA EDITORIAL &amp; SALÓN DE MAESTROS</div>' +
          '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml((db.meta && db.meta.title) || 'Bóveda Editorial SRW') + '</h1>' +
          '<p class="text-xs sm:text-sm text-slate-300 font-body max-w-3xl leading-relaxed">' + escHtml((db.meta && db.meta.subtitle) || '') + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
            [['mangas', 'Mangas Oficiales (' + (db.mangas || []).length + ')'], ['artbooks', 'Artbooks & Drama CDs (' + (db.artbooks || []).length + ')'], ['masters', 'Maestros Diseñadores (' + (db.masters || []).length + ')']].map(function (t) {
              var act = state.mediaVaultTab === t[0];
              return '<button onclick="state.mediaVaultTab=\'' + t[0] + '\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold border transition ' + (act ? 'bg-violet-500 text-white border-violet-300' : 'bg-[#0b101b] text-slate-300 border-hangar-border hover:border-violet-400/50') + '">' + t[1] + '</button>';
            }).join('') +
          '</div>' +
        '</section>' +
        bodyHtml +
      '</div>'
    );
  }

  function renderLineageView() {
    var db = LINEAGE_DB || { meta: {}, mechaTrees: [], timelines: [] };
    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-cyan-300 uppercase">⎇ INGENIERÍA BANPRESTO OG &amp; ARQUITECTURA DE CONTINUIDADES</div>' +
          '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml((db.meta && db.meta.title) || 'Árbol Genealógico Mecha OG') + '</h1>' +
          '<p class="text-xs sm:text-sm text-slate-300 font-body max-w-3xl leading-relaxed">' + escHtml((db.meta && db.meta.subtitle) || '') + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button onclick="state.lineageTab=\'trees\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold border transition ' + (state.lineageTab === 'trees' ? 'bg-cyan-400 text-[#04111f] border-cyan-300' : 'bg-[#0b101b] text-slate-300 border-hangar-border') + '">⎇ ÁRBOLES GENEALÓGICOS MECHA (' + (db.mechaTrees || []).length + ')</button>' +
            '<button onclick="state.lineageTab=\'timelines\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold border transition ' + (state.lineageTab === 'timelines' ? 'bg-[#d4b46a] text-[#141006] border-[#d4b46a]' : 'bg-[#0b101b] text-slate-300 border-hangar-border') + '">◆ LAS 4 CONTINUIDADES DE LA SAGA</button>' +
          '</div>' +
        '</section>' +
        (state.lineageTab === 'trees' ? (
          '<div class="space-y-5">' +
            (db.mechaTrees || []).map(function (tree) {
              return (
                '<section class="bg-[#0b101b] border border-[#d4b46a]/30 rounded-sm p-5 space-y-4">' +
                  '<div class="flex flex-wrap items-center justify-between gap-2">' +
                    '<div><span class="font-mono text-[10px] font-bold text-[#d4b46a] tracking-[0.2em]">' + escHtml(tree.code) + '</span><h2 class="font-editorial text-xl font-bold text-white">' + escHtml(tree.title) + '</h2></div>' +
                  '</div>' +
                  '<p class="text-xs sm:text-sm text-slate-300 font-body">' + escHtml(tree.summary) + '</p>' +
                  '<div class="grid grid-cols-1 md:grid-cols-5 gap-3">' +
                    (tree.nodes || []).map(function (n, ni) {
                      return (
                        '<div class="relative bg-[#070a12] border border-hangar-border hover:border-[#d4b46a]/60 rounded-sm p-3.5 space-y-1.5 transition">' +
                          '<div class="flex items-center justify-between"><span class="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#d4b46a]/20 text-[#f3dfad]">' + escHtml(n.stage) + '</span><span class="font-mono text-[9px] text-slate-500">' + (ni < tree.nodes.length - 1 ? '→' : '★') + '</span></div>' +
                          '<div class="font-mono text-[10px] text-sky-300">' + escHtml(n.model) + '</div>' +
                          '<div class="font-editorial text-sm font-bold text-white leading-snug">' + escHtml(n.name) + '</div>' +
                          '<div class="font-mono text-[10px] text-emerald-300">Piloto: ' + escHtml(n.pilot) + '</div>' +
                          '<p class="text-[11px] text-slate-400 font-body leading-relaxed">' + escHtml(n.note) + '</p>' +
                        '</div>'
                      );
                    }).join('') +
                  '</div>' +
                '</section>'
              );
            }).join('') +
          '</div>'
        ) : (
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
            (db.timelines || []).map(function (tl) {
              return (
                '<article class="bg-[#0b101b] border border-[#d4b46a]/30 rounded-sm p-5 space-y-3">' +
                  '<div class="flex items-center justify-between gap-2"><h2 class="font-editorial text-lg font-bold text-white">' + escHtml(tl.name) + '</h2><span class="font-mono text-[10px] text-[#f3dfad] shrink-0">' + escHtml(tl.era) + '</span></div>' +
                  '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml(tl.desc) + '</p>' +
                  '<div class="flex flex-wrap gap-1.5 pt-2 border-t border-hangar-border/70">' +
                    (tl.games || []).filter(function (gid) { return !!GAMES_DB[gid]; }).map(function (gid, idx) {
                      return '<button onclick="switchGame(\'' + gid + '\')" class="px-2.5 py-1 rounded-sm bg-[#070a12] hover:bg-[#d4b46a] text-slate-200 hover:text-[#141006] border border-slate-700 font-mono text-[10px] font-bold transition">' + (idx + 1) + '. ' + escHtml(GAMES_DB[gid].shortCode) + '</button>';
                    }).join('') +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>'
        )) +
      '</div>'
    );
  }

  function renderTranslationsView() {
    var db = TRANSLATIONS_DB || { meta: {}, entries: [] };
    var entries = db.entries || [];
    var filtered = entries.filter(function (e) { return state.transFilter === 'all' || e.status === state.transFilter; });
    var stMeta = {
      'official': { label: 'OFICIAL EN INGLÉS', cls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50' },
      'fan-complete': { label: 'PARCHE COMPLETO (EN)', cls: 'bg-sky-500/20 text-sky-200 border-sky-400/50' },
      'partial': { label: 'MENÚS / PARCIAL', cls: 'bg-amber-500/20 text-amber-200 border-amber-400/50' },
      'jp-only': { label: 'SOLO JAPONÉS (+ GUÍAS)', cls: 'bg-slate-800 text-slate-300 border-slate-600' }
    };

    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-emerald-300 uppercase">🌐 PRESERVACIÓN &amp; ACCESIBILIDAD · LOCALIZACIONES OFICIALES Y FAN-TRANSLATIONS</div>' +
          '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml((db.meta && db.meta.title) || 'Guía de Traducciones y Parches') + '</h1>' +
          '<p class="text-xs sm:text-sm text-slate-300 font-body max-w-3xl leading-relaxed">' + escHtml((db.meta && db.meta.subtitle) || '') + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
            [['all', 'Todos (' + entries.length + ')'], ['official', 'Oficial EN (' + entries.filter(function (x) { return x.status === 'official'; }).length + ')'], ['fan-complete', 'Parche Completo (' + entries.filter(function (x) { return x.status === 'fan-complete'; }).length + ')'], ['partial', 'Parcial / Menús'], ['jp-only', 'Solo JP']].map(function (b) {
              var act = state.transFilter === b[0];
              return '<button onclick="state.transFilter=\'' + b[0] + '\'; render();" class="px-3.5 py-1.5 rounded-sm font-mono text-xs font-bold border transition ' + (act ? 'bg-emerald-400 text-[#04111f] border-emerald-300' : 'bg-[#0b101b] text-slate-300 border-hangar-border') + '">' + b[1] + '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          filtered.map(function (e) {
            var gm = GAMES_DB[e.gameId];
            var sm = stMeta[e.status] || stMeta['jp-only'];
            return (
              '<article class="bg-[#0b101b] border border-hangar-border hover:border-emerald-400/50 rounded-sm p-4 space-y-2.5 transition">' +
                '<div class="flex items-start justify-between gap-2">' +
                  '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm border ' + sm.cls + '">' + sm.label + '</span>' +
                  (gm ? '<button onclick="switchGame(\'' + gm.id + '\')" class="px-2.5 py-0.5 rounded-sm bg-[#121827] hover:bg-[#d4b46a] text-[#f3dfad] hover:text-[#141006] border border-[#d4b46a]/40 font-mono text-[10px] font-bold transition">VER JUEGO →</button>' : '') +
                '</div>' +
                '<div>' +
                  '<h2 class="font-editorial text-base font-bold text-white">' + escHtml(gm ? gm.title : e.gameId) + '</h2>' +
                  '<div class="font-mono text-[11px] text-sky-300">' + escHtml(e.platform) + ' · ' + escHtml(e.lang) + '</div>' +
                  '<div class="font-mono text-[10px] text-slate-400">Equipo/Editor: ' + escHtml(e.team) + ' (' + escHtml(e.year) + ')</div>' +
                '</div>' +
                '<p class="text-xs text-slate-300 font-body leading-relaxed">' + escHtml(e.notes) + '</p>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function answerAceQuiz(qIdx, optIdx) {
    state.quizAnswers[qIdx] = optIdx;
    render();
  }

  function resetAceQuiz() {
    state.quizAnswers = {};
    render();
  }

  function renderAceQuizView() {
    var db = ACE_QUIZ_DB || { meta: {}, questions: [], recommender: [] };
    var qs = db.questions || [];
    var answeredCount = Object.keys(state.quizAnswers).length;
    var score = 0;
    qs.forEach(function (q, i) { if (state.quizAnswers[i] === q.answer) score++; });
    var rank = score >= 11 ? 'SUPREME ACE (SANGER / AMURO TIER)' : (score >= 8 ? 'ACE PILOT (LÍDER DE ESCUADRÓN)' : (score >= 5 ? 'PILOTO VETERANO' : 'CADETE EN ENTRENAMIENTO'));
    var activeRec = (db.recommender || []).find(function (r) { return r.id === state.quizRecId; }) || (db.recommender || [])[0];

    return (
      '<div class="space-y-6">' +
        '<section class="opf-hero-stage rounded-sm p-6 sm:p-8 space-y-4">' +
          '<div class="flex flex-wrap items-start justify-between gap-4">' +
            '<div class="space-y-2 max-w-3xl">' +
              '<div class="font-mono text-[10px] font-bold tracking-[0.22em] text-rose-300 uppercase">★ ACADEMIA DE PILOTOS SRW · TRIVIA + ASISTENTE DE ENTRADA</div>' +
              '<h1 class="font-editorial text-2xl sm:text-4xl font-bold text-white">' + escHtml((db.meta && db.meta.title) || 'Academia Ace Pilot') + '</h1>' +
              '<p class="text-xs sm:text-sm text-slate-300 font-body leading-relaxed">' + escHtml((db.meta && db.meta.subtitle) || '') + '</p>' +
            '</div>' +
            '<div class="bg-[#090c14]/90 border border-rose-400/40 rounded-sm px-4 py-3 font-mono text-right">' +
              '<div class="text-[10px] text-slate-400">PUNTUACIÓN ACE</div>' +
              '<div class="text-2xl font-bold text-[#f3dfad] tabular-nums">' + score + ' / ' + qs.length + '</div>' +
              '<div class="text-[10px] text-rose-300 font-bold">' + (answeredCount === qs.length ? rank : (answeredCount + ' respondidas')) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button onclick="state.quizTab=\'trivia\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold border transition ' + (state.quizTab === 'trivia' ? 'bg-rose-500 text-white border-rose-300' : 'bg-[#0b101b] text-slate-300 border-hangar-border') + '">★ PRUEBA DE PILOTO ACE (' + qs.length + ' PREGUNTAS)</button>' +
            '<button onclick="state.quizTab=\'recommender\'; render();" class="px-4 py-2 rounded-sm font-mono text-xs font-bold border transition ' + (state.quizTab === 'recommender' ? 'bg-[#d4b46a] text-[#141006] border-[#d4b46a]' : 'bg-[#0b101b] text-slate-300 border-hangar-border') + '">◆ ASISTENTE: ¿POR CUÁL SRW EMPIEZO?</button>' +
            (answeredCount > 0 && state.quizTab === 'trivia' ? '<button onclick="resetAceQuiz()" class="px-3 py-2 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs">Reiniciar Trivia ↺</button>' : '') +
          '</div>' +
        '</section>' +

        (state.quizTab === 'trivia' ? (
          '<div class="space-y-4">' +
            qs.map(function (q, qi) {
              var picked = state.quizAnswers[qi];
              var hasPicked = picked !== undefined;
              return (
                '<article class="bg-[#0b101b] border border-hangar-border rounded-sm p-5 space-y-3">' +
                  '<div class="font-mono text-[10px] text-[#d4b46a] font-bold">PREGUNTA ' + String(qi + 1).padStart(2, '0') + ' / ' + qs.length + '</div>' +
                  '<h2 class="text-sm sm:text-base font-bold text-white leading-snug">' + escHtml(q.q) + '</h2>' +
                  '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
                    q.options.map(function (opt, oi) {
                      var cls = 'bg-[#070a12] border-hangar-border text-slate-200 hover:border-[#d4b46a]/60';
                      if (hasPicked) {
                        if (oi === q.answer) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100 font-bold';
                        else if (oi === picked) cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                        else cls = 'bg-[#070a12] border-slate-800 text-slate-500';
                      }
                      return '<button onclick="answerAceQuiz(' + qi + ',' + oi + ')" class="text-left px-3.5 py-2.5 rounded-sm border text-xs font-body transition ' + cls + '">' + String.fromCharCode(65 + oi) + '. ' + escHtml(opt) + '</button>';
                    }).join('') +
                  '</div>' +
                  (hasPicked ? '<div class="text-xs font-body rounded p-3 ' + (picked === q.answer ? 'bg-emerald-950/30 border border-emerald-500/40 text-emerald-200' : 'bg-rose-950/30 border border-rose-500/40 text-rose-200') + '">' + escHtml(q.explain) + '</div>' : '') +
                '</article>'
              );
            }).join('') +
          '</div>'
        ) : (
          '<section class="bg-[#0b101b] border border-[#d4b46a]/30 rounded-sm p-6 space-y-5">' +
            '<h2 class="font-editorial text-xl font-bold text-white">Selecciona tu perfil de jugador:</h2>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
              (db.recommender || []).map(function (r) {
                var act = activeRec && activeRec.id === r.id;
                return '<button onclick="state.quizRecId=\'' + r.id + '\'; render();" class="text-left p-4 rounded-sm border transition ' + (act ? 'bg-[#d4b46a]/20 border-[#d4b46a] text-white' : 'bg-[#070a12] border-hangar-border text-slate-300 hover:border-[#d4b46a]/50') + '"><div class="text-xs sm:text-sm font-bold">' + escHtml(r.label) + '</div></button>';
              }).join('') +
            '</div>' +
            (activeRec ? (
              '<div class="bg-[#070a12] border border-[#d4b46a]/50 rounded-sm p-5 space-y-3">' +
                '<div class="font-mono text-[10px] font-bold text-[#d4b46a] tracking-[0.2em]">VEREDICTO DEL CURADOR JEFE</div>' +
                '<p class="text-sm text-slate-200 font-body leading-relaxed">' + escHtml(activeRec.reason) + '</p>' +
                '<div class="flex flex-wrap gap-3 pt-1">' +
                  (GAMES_DB[activeRec.gameId] ? '<button onclick="switchGame(\'' + activeRec.gameId + '\')" class="px-4 py-2 rounded-sm bg-[#d4b46a] hover:bg-[#e5c983] text-[#141006] font-mono text-xs font-bold transition">★ EMPEZAR POR ' + escHtml(GAMES_DB[activeRec.gameId].title) + ' →</button>' : '') +
                  (GAMES_DB[activeRec.altId] ? '<button onclick="switchGame(\'' + activeRec.altId + '\')" class="px-4 py-2 rounded-sm bg-sky-500/20 hover:bg-sky-400 text-sky-200 hover:text-[#04111f] border border-sky-400/50 font-mono text-xs font-bold transition">ALTERNATIVA: ' + escHtml(GAMES_DB[activeRec.altId].title) + ' →</button>' : '') +
                '</div>' +
              '</div>'
            ) : '') +
          '</section>'
        )) +
      '</div>'
    );
  }

  function exportFullBackupV3() {
    var assetsList = Object.keys(state.assetsMap).map(function (k) { return state.assetsMap[k]; });
    var manifest = assetsList.map(function (a) {
      return { key: a.key, gameId: a.gameId, type: a.type, entityId: a.entityId, kind: a.kind, width: a.width, height: a.height, hash: a.hash, originalFileName: a.originalFileName };
    });
    var payload = {
      version: 'SRW_WOD_FULL_BACKUP_V3',
      exportedAt: new Date().toISOString(),
      activeGame: state.activeGame,
      progress: {
        bmChecked: state.bmChecked,
        ngChecked: state.ngChecked,
        achChecked: state.achChecked,
        secretsChecked: state.secretsChecked,
        guideChecked: state.guideChecked
      },
      personal: {
        favorites: state.favorites,
        ppPlanner: state.ppPlanner,
        collectionOwned: state.collectionOwned,
        plamoOwned: state.plamoOwned,
        animeWatched: state.animeWatched,
        figuresOwned: state.figuresOwned
      },
      retroAchievements: {
        username: state.raConfig.username || '',
        apiKey: state.raConfig.includeApiInBackup ? (state.raConfig.apiKey || '') : '',
        data: state.raData
      },
      mediaManifest: manifest,
      indexedDBAssets: assetsList
    };

    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'srw-wod-backup-v3-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    state.lastBackupReport = 'Exportado Backup V3 con ' + assetsList.length + ' imágenes de IndexedDB.';
    showToast('Backup V3 descargado');
    render();
  }

  function importFullBackupV3(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || '{}'));
        var prog = data.progress || data;
        if (prog.bmChecked) { state.bmChecked = Object.assign({}, state.bmChecked, prog.bmChecked); safeStorageSet('srw_v2_bm', JSON.stringify(state.bmChecked)); }
        if (prog.ngChecked) { state.ngChecked = Object.assign({}, state.ngChecked, prog.ngChecked); safeStorageSet('srw_v2_ng', JSON.stringify(state.ngChecked)); }
        if (prog.achChecked) { state.achChecked = Object.assign({}, state.achChecked, prog.achChecked); safeStorageSet('srw_v2_ach', JSON.stringify(state.achChecked)); }
        if (prog.secretsChecked) { state.secretsChecked = Object.assign({}, state.secretsChecked, prog.secretsChecked); safeStorageSet('srw_v3_secrets', JSON.stringify(state.secretsChecked)); }
        if (prog.guideChecked) { state.guideChecked = Object.assign({}, state.guideChecked, prog.guideChecked); safeStorageSet('srw_v3_guide_chk', JSON.stringify(state.guideChecked)); }

        var pers = data.personal || {};
        if (pers.favorites) { state.favorites = Object.assign({}, state.favorites, pers.favorites); safeStorageSet('srw_v3_favs', JSON.stringify(state.favorites)); }
        if (pers.ppPlanner) { state.ppPlanner = Object.assign({}, state.ppPlanner, pers.ppPlanner); safeStorageSet('srw_v3_pp', JSON.stringify(state.ppPlanner)); }
        if (pers.collectionOwned) { state.collectionOwned = Object.assign({}, state.collectionOwned, pers.collectionOwned); safeStorageSet('srw_v3_collection_owned', JSON.stringify(state.collectionOwned)); }
        if (pers.plamoOwned) { state.plamoOwned = Object.assign({}, state.plamoOwned, pers.plamoOwned); safeStorageSet('srw_v3_plamo_owned', JSON.stringify(state.plamoOwned)); }
        if (pers.animeWatched) { state.animeWatched = Object.assign({}, state.animeWatched, pers.animeWatched); safeStorageSet('srw_v3_anime_watched', JSON.stringify(state.animeWatched)); }
        if (pers.figuresOwned) { state.figuresOwned = Object.assign({}, state.figuresOwned, pers.figuresOwned); safeStorageSet('srw_v3_figures_owned', JSON.stringify(state.figuresOwned)); }

        var idbAssets = Array.isArray(data.indexedDBAssets) ? data.indexedDBAssets : [];
        var restores = idbAssets.filter(function (rec) { return rec && rec.key && rec.dataUrl; }).map(function (rec) {
          state.assetsMap[rec.key] = rec;
          return idbPutAsset(rec);
        });

        Promise.all(restores).then(function () {
          state.lastBackupReport = 'Restaurado Backup V3 (' + restores.length + ' imágenes IDB fusionadas sin pérdida).';
          showToast('Backup V3 restaurado');
          render();
        });
      } catch (e) {
        state.lastBackupReport = 'Error al importar JSON: ' + e.message;
        showToast('Archivo de backup inválido');
        render();
      }
    };
    reader.readAsText(file);
  }

  // ---------------------------------------------------------------------------
  // 9. ACCIONES DE PERSISTENCIA Y RENDER CENTRAL
  // ---------------------------------------------------------------------------
  function toggleBm(key) { state.bmChecked[key] = !state.bmChecked[key]; safeStorageSet('srw_v2_bm', JSON.stringify(state.bmChecked)); render(); }
  function toggleNg(key) { state.ngChecked[key] = !state.ngChecked[key]; safeStorageSet('srw_v2_ng', JSON.stringify(state.ngChecked)); render(); }
  function toggleAch(key) { state.achChecked[key] = !state.achChecked[key]; safeStorageSet('srw_v2_ach', JSON.stringify(state.achChecked)); render(); }
  function toggleSecret(key) { state.secretsChecked[key] = !state.secretsChecked[key]; safeStorageSet('srw_v3_secrets', JSON.stringify(state.secretsChecked)); render(); }
  function toggleFavorite(key) { state.favorites[key] = !state.favorites[key]; safeStorageSet('srw_v3_favs', JSON.stringify(state.favorites)); render(); }
  function saveRaCfg() { safeStorageSet('srw_v2_ra_cfg', JSON.stringify(state.raConfig)); showToast('Configuración RA guardada'); }

  function toggleWGaugeWeapon(wid) {
    var idx = state.wGaugeSelectedIds.indexOf(wid);
    if (idx === -1) state.wGaugeSelectedIds.push(wid);
    else state.wGaugeSelectedIds.splice(idx, 1);
    render();
  }

  function togglePpSkill(pKey, skillId) {
    var plan = state.ppPlanner[pKey] || { budget: 150, picked: [] };
    var idx = plan.picked.indexOf(skillId);
    if (idx === -1) plan.picked.push(skillId);
    else plan.picked.splice(idx, 1);
    state.ppPlanner[pKey] = plan;
    safeStorageSet('srw_v3_pp', JSON.stringify(state.ppPlanner));
    render();
  }

  function render() {
    updateSidebarChrome();
    var container = document.getElementById('app-content');
    if (!container) return;

    try {
      switch (state.view) {
        case 'home': container.innerHTML = renderHome(); break;
        case 'units': container.innerHTML = renderUnitsCatalog(); break;
        case 'unit-detail': container.innerHTML = renderUnitDetail(state.selectedId); break;
        case 'pilots': container.innerHTML = renderPilotsCatalog(); break;
        case 'pilot-detail': container.innerHTML = renderPilotDetail(state.selectedId); break;
        case 'combat': container.innerHTML = renderCombatEncyclopedia(); break;
        case 'scenarios': container.innerHTML = renderScenarios(); break;
        case 'secrets': container.innerHTML = renderSecretsView(); break;
        case 'lore': container.innerHTML = renderLoreView(); break;
        case 'walkthrough': container.innerHTML = renderWalkthroughView(); break;
        case 'ngplus': container.innerHTML = renderNGPlus(); break;
        case 'platinum': container.innerHTML = renderPlatinum(); break;
        case 'compare': container.innerHTML = renderToolsView(); break;
        case 'collection': container.innerHTML = renderCollectionView(); break;
        case 'collection-detail': container.innerHTML = renderCollectionDetail(state.selectedId); break;
        case 'modelkits': container.innerHTML = renderModelKitsView(); break;
        case 'modelkit-detail': container.innerHTML = renderModelKitDetail(state.selectedId); break;
        case 'og-anime': container.innerHTML = renderOgAnimeView(); break;
        case 'series-matrix': container.innerHTML = renderSeriesMatrixView(); break;
        case 'figures': container.innerHTML = renderFiguresChogokinView(); break;
        case 'sound-room': container.innerHTML = renderSoundRoomView(); break;
        case 'media-vault': container.innerHTML = renderMediaVaultView(); break;
        case 'lineage': container.innerHTML = renderLineageView(); break;
        case 'translations': container.innerHTML = renderTranslationsView(); break;
        case 'ace-quiz': container.innerHTML = renderAceQuizView(); break;
        case 'assets': container.innerHTML = renderAssetsManager(); break;
        case 'audit': container.innerHTML = renderAuditAndBackup(); break;
        default: container.innerHTML = renderHome();
      }
    } catch (err) {
      container.innerHTML = '<div class="bg-rose-950/30 border border-rose-500/50 rounded-lg p-5 font-mono text-xs text-rose-200">Error de renderizado: ' + escHtml(err && err.message ? err.message : err) + '</div>';
    }
  }

  // Exponer funciones necesarias para atributos onclick/onchange en index.html
  root.navigate = navigate;
  root.switchGame = switchGame;
  root.toggleMobileSidebar = toggleMobileSidebar;
  root.toggleDesktopCollapse = toggleDesktopCollapse;
  root.clearGlobalSearch = clearGlobalSearch;
  root.toggleBm = toggleBm;
  root.toggleNg = toggleNg;
  root.toggleAch = toggleAch;
  root.toggleSecret = toggleSecret;
  root.toggleGuideCheck = toggleGuideCheck;
  root.toggleFavorite = toggleFavorite;
  root.saveRaCfg = saveRaCfg;
  root.toggleWGaugeWeapon = toggleWGaugeWeapon;
  root.togglePpSkill = togglePpSkill;
  root.handleSingleAssetUpload = handleSingleAssetUpload;
  root.handleBulkAssetUpload = handleBulkAssetUpload;
  root.deleteAssetSlot = deleteAssetSlot;
  root.openMediaModal = openMediaModal;
  root.openCollectionImageModal = openCollectionImageModal;
  root.closeMediaModal = closeMediaModal;
  root.setMediaModalZoom = setMediaModalZoom;
  root.stepMediaModalZoom = stepMediaModalZoom;
  root.resetMediaModalView = resetMediaModalView;
  root.setMediaModalBg = setMediaModalBg;
  root.toggleOwnedGame = toggleOwnedGame;
  root.setCollectionImg = setCollectionImg;
  root.togglePlamoStatus = togglePlamoStatus;
  root.setPlamoImg = setPlamoImg;
  root.toggleAnimeWatched = toggleAnimeWatched;
  root.setAnimeSeries = setAnimeSeries;
  root.toggleAnimeSeriesAll = toggleAnimeSeriesAll;
  root.toggleFigureOwned = toggleFigureOwned;
  root.setFigureImg = setFigureImg;
  root.answerAceQuiz = answerAceQuiz;
  root.resetAceQuiz = resetAceQuiz;
  root.exportFullBackupV3 = exportFullBackupV3;
  root.importFullBackupV3 = importFullBackupV3;
  root.jumpCross = jumpCross;
  root.toggleArtMode = toggleArtMode;
  root.togglePilotArtMode = togglePilotArtMode;
  root.playBgmTrack = playBgmTrack;
  root.stopBgmPlayer = stopBgmPlayer;
  root.toggleBgmDockExpand = toggleBgmDockExpand;
  root.handleLocalBgmUpload = handleLocalBgmUpload;
  root.toggleInspectDeck = toggleInspectDeck;
  root.setInspectTab = setInspectTab;
  root.selectInspectHotspot = selectInspectHotspot;
  root.handleLocalGlbUpload = handleLocalGlbUpload;
  root.clearLocalGlb = clearLocalGlb;
  root.toggle3dAutoRotate = toggle3dAutoRotate;
  root.selectSagaBranch = selectSagaBranch;
  root.openSagaGateway = openSagaGateway;
  root.render = render;
  root.state = state;

  // Inicialización + Historial SPA (Botón Atrás / Adelante del navegador)
  var initSnap = parseInitialHash();
  if (initSnap) {
    if (initSnap.activeGame && GAMES_DB[initSnap.activeGame]) {
      state.activeGame = initSnap.activeGame;
      safeStorageSet('srw_wod_active_game', initSnap.activeGame);
      syncGameDerivedState(getGame());
    }
    state.view = initSnap.view || 'home';
    state.selectedId = initSnap.selectedId || null;
    if (initSnap.homeMode) state.homeMode = initSnap.homeMode;
    if (initSnap.homeSagaBranch) state.homeSagaBranch = initSnap.homeSagaBranch;
  }
  pushAppHistory(true);
  root.addEventListener('popstate', function (e) {
    if (e.state && e.state.srwWodNav) {
      applyHistorySnapshot(e.state);
    } else {
      var parsed = parseInitialHash();
      if (parsed) applyHistorySnapshot(parsed);
      else applyHistorySnapshot({ activeGame: state.activeGame, view: 'home', selectedId: null });
    }
  });

  setupGlobalSearch();
  idbGetAllAssets().then(function (map) {
    state.assetsMap = map || {};
    render();
  });
})(window);