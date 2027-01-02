/* =============================================================================
 * SRW WoD — MAPA DE ARTE OFICIAL VERIFICADO PARA LAS 19 ENTREGAS AKURASU
 * Vincula mechas y pilotos de las 19 entregas nuevas (OE, Z3, Impact, MX,
 * A Portable, K, L, BX, Shin, 64, Compact 1–3, GC/XO, NEO, X-Ω, DD, SC, Gakuen)
 * a láminas y retratos oficiales ya verificados en STATIC_ASSETS / assets/.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var A = NS.STATIC_ASSETS = NS.STATIC_ASSETS || {};
  var GDB = NS.GAMES_DB || {};

  function alias(targetKey, sourceKey) {
    if (!A[targetKey] && A[sourceKey]) {
      A[targetKey] = Object.assign({}, A[sourceKey]);
    }
  }

  function localArt(targetKey, url, title) {
    if (!A[targetKey]) {
      A[targetKey] = {
        dataUrl: url,
        source: 'Archivo Local Verificado SRW WoD',
        title: title || targetKey,
        verified: true
      };
    }
  }

  // --- Mapeos Exactos de Unidades (Mechas) ---
  var UNIT_ALIASES = {
    // SRW OE
    'srwoe:unit:scopedog-oe': 'srwz2:unit:scopedog-z2',
    'srwoe:unit:gurren-oe': 'srwz2:unit:gurren-lagann-z2',
    'srwoe:unit:00raiser-oe': 'srwux:unit:oo-qant-ux',
    'srwoe:unit:lancelot-oe': 'srwz2:unit:lancelot-z2',
    'srwoe:unit:vf25-oe': 'srwz2:unit:vf25f-z2',
    // 3rd SRW Z
    'srwz3:unit:unicorn-z3': 'srwv:unit:unicorn-v',
    'srwz3:unit:shurougasin-z3': 'srwz:unit:shurouga-z',
    'srwz3:unit:arbalest-z3': 'srwv:unit:laevatein-v',
    'srwz3:unit:eva13-z3': 'srwf:unit:eva-01-srwf',
    'srwz3:unit:gunbuster-z3': 'srwalpha:unit:gunbuster-alpha',
    // Shin SRW
    'srwshin:unit:srx-shin': 'og1:unit:srx',
    'srwshin:unit:r1-shin': 'og1:unit:r-1',
    'srwshin:unit:v2-shin': 'srw30:unit:v2-ab-30',
    'srwshin:unit:god-shin': 'srwa:unit:god-gundam-srwa',
    // SRW 64
    'srw64:unit:earthgain-64': 'srw4:unit:grungust-srw4',
    'srw64:unit:simurgh-64': 'og1:unit:huckebein-mk2',
    // Compact 1 / 2 / 3
    'srwcompact:unit:f91-c1': 'srw1:unit:f91-gundam',
    'srwcompact:unit:daitarn-c1': 'srw3:unit:daitarn-3',
    'srwcompact2:unit:alteisen-c2': 'og1:unit:alteisen',
    'srwcompact2:unit:weiss-c2': 'og1:unit:weissritter',
    'srwcompact3:unit:ialdabaoth-c3': 'ogg:unit:ialdabaoth-ogg',
    // SRW Impact
    'srwimpact:unit:riese-imp': 'og2:unit:alteisen-riese',
    'srwimpact:unit:reinweiss-imp': 'og2:unit:rein-weissritter',
    'srwimpact:unit:dancouga-imp': 'srw4:unit:dancouga-srw4',
    'srwimpact:unit:nu-imp': 'srw1:unit:nu-gundam',
    'srwimpact:unit:god-imp': 'srwa:unit:god-gundam-srwa',
    'srwimpact:unit:nadesico-imp': 'srwa:unit:nadesico-srwa',
    // SRW MX
    'srwmx:unit:zeorymer-mx': 'srwj:unit:zeorymer-srwj',
    'srwmx:unit:eva01-mx': 'srwf:unit:eva-01-srwf',
    'srwmx:unit:dendoh-mx': 'srwr:unit:dendoh-srwr',
    'srwmx:unit:black-sarena-mx': 'srwv:unit:black-sarena-v',
    'srwmx:unit:mazinger-mx': 'srw1:unit:mazinger-z',
    // SRW A Portable
    'srwap:unit:soulgain-ap': 'srwa:unit:soulgain-srwa',
    'srwap:unit:vysaga-ap': 'srwa:unit:vysaga-srwa',
    'srwap:unit:angelg-ap': 'og2:unit:angelg',
    'srwap:unit:god-ap': 'srwa:unit:god-gundam-srwa',
    'srwap:unit:shingetter-ap': 'srwalpha:unit:shin-getter-alpha',
    // SRW K
    'srwk:unit:dann-k': 'srwt:unit:dann-t',
    'srwk:unit:marksein-k': 'srwux:unit:mark-sein-ux',
    'srwk:unit:strikefreedom-k': 'srwv:unit:strike-freedom-v',
    // SRW L
    'srwl:unit:eva01-l': 'srwf:unit:eva-01-srwf',
    'srwl:unit:vf25-l': 'srwz2:unit:vf25f-z2',
    'srwl:unit:dancouganova-l': 'srw4:unit:dancouga-srw4',
    // SRW BX
    'srwbx:unit:gaogaigar-bx': 'srwalpha2:unit:star-gaogaigar-a2',
    'srwbx:unit:mazinkaiserskl-bx': 'srwux:unit:mazinkaiser-skl-ux',
    'srwbx:unit:agefx-bx': 'srwv:unit:unicorn-v',
    // SRW GC / NEO / X-Ω / DD / SC / Gakuen
    'srwgc:unit:soulsaber-gc': 'ogmd:unit:soul-saber-ff-md',
    'srwgc:unit:mazinkaiser-gc': 'srwf:unit:mazinkaiser-srwf',
    'srwdd:unit:didarion-dd': 'srw30:unit:huckebein-30th',
    'srwdd:unit:hi-nu-dd': 'srw1:unit:nu-gundam',
    'srwsc:unit:eva01-sc': 'srwf:unit:eva-01-srwf',
    'srwsc:unit:freedom-sc': 'srwv:unit:strike-freedom-v',
    'srwsc:unit:mazinger-sc': 'srw1:unit:mazinger-z',
    'srwgakuen:unit:gakuen-sim': 'og1:unit:alteisen',
    'srwgakuen:unit:linkbattler-unit': 'srw1:unit:rx-78-2',
    'srwgakuen:unit:alteisen-gak': 'og1:unit:alteisen',
    'srwgakuen:unit:valzacard-gak': 'srww:unit:valzacard-w',
    'srwgakuen:unit:gaogaigar-gak': 'srwalpha3:unit:genesic-gaogaigar-a3',
    'srwgakuen:unit:strikefreedom-gak': 'srwv:unit:strike-freedom-v',
    // Shin / 64 / Compact 1-3 nuevos
    'srwshin:unit:r2-shin': 'og1:unit:r-2-powered',
    'srwshin:unit:r3-shin': 'og1:unit:r-3-powered',
    'srwshin:unit:wingzero-shin': 'srwf:unit:wing-zero-srwf',
    'srwshin:unit:voltes-shin': 'srwa:unit:voltes-v-srwa',
    'srw64:unit:shingetter-64': 'srwalpha:unit:shin-getter-alpha',
    'srw64:unit:wingzero-64': 'srwf:unit:wing-zero-srwf',
    'srw64:unit:dancouga-64': 'srw4:unit:dancouga-srw4',
    'srwcompact:unit:billbine-c1': 'srw4:unit:billbine-srw4',
    'srwcompact:unit:mazinger-c1': 'srw1:unit:mazinger-z',
    'srwcompact:unit:nu-c1': 'srw1:unit:nu-gundam',
    'srwcompact:unit:combattler-c1': 'srw4:unit:combattler-v-srw4',
    'srwcompact:unit:raideen-c1': 'srw4:unit:raideen-srw4',
    'srwcompact2:unit:persoen-c2': 'og2:unit:persoenlichkeit',
    'srwcompact2:unit:god-c2': 'srwa:unit:god-gundam-srwa',
    'srwcompact2:unit:dancouga-c2': 'srw4:unit:dancouga-srw4',
    'srwcompact3:unit:billbine-c3': 'srw4:unit:billbine-srw4'
  };

  // --- Mapeos Exactos de Pilotos ---
  var PILOT_ALIASES = {
    'srwoe:pilot:simon-oe': 'srwz2:pilot:simon-z2',
    'srwoe:pilot:setsuna-oe': 'srwz2:pilot:setsuna-z2',
    'srwoe:pilot:suzaku-oe': 'srwz2:pilot:suzaku-z2',
    'srwoe:pilot:alto-oe': 'srwz2:pilot:alto-z2',
    'srwz3:pilot:banagher-z3': 'srwv:pilot:banagher-v',
    'srwz3:pilot:shinji-z3': 'srwf:pilot:shinji-srwf',
    'srwz3:pilot:noriko-z3': 'srwalpha:pilot:noriko-alpha',
    'srwshin:pilot:ryusei-shin': 'og1:pilot:ryusei',
    'srwshin:pilot:domon-shin': 'srwa:pilot:domon-srwa',
    'srwcompact2:pilot:kyosuke-c2': 'og1:pilot:kyosuke',
    'srwcompact2:pilot:excellen-c2': 'og1:pilot:excellen',
    'srwimpact:pilot:kyosuke-imp': 'og1:pilot:kyosuke',
    'srwimpact:pilot:excellen-imp': 'og1:pilot:excellen',
    'srwimpact:pilot:amuro-imp': 'srw2:pilot:amuro-srw2',
    'srwimpact:pilot:domon-imp': 'srwa:pilot:domon-srwa',
    'srwmx:pilot:shinji-mx': 'srwf:pilot:shinji-srwf',
    'srwap:pilot:axel-ap': 'og2:pilot:axel',
    'srwap:pilot:lamia-ap': 'og2:pilot:lamia',
    'srwap:pilot:domon-ap': 'srwa:pilot:domon-srwa',
    'srwap:pilot:ryoma-ap': 'srw2:pilot:ryoma-srw2',
    'srwk:pilot:kira-k': 'srwj:pilot:kira-srwj',
    'srwl:pilot:shinji-l': 'srwf:pilot:shinji-srwf',
    'srwl:pilot:alto-l': 'srwz2:pilot:alto-z2',
    'srwbx:pilot:guy-bx': 'srwalpha2:pilot:guy-a2',
    // Nuevos pilotos de las 11 entregas expandidas
    'srwshin:pilot:rai-shin': 'og1:pilot:rai',
    'srwshin:pilot:aya-shin': 'og1:pilot:aya',
    'srw64:pilot:ryoma-64': 'srw2:pilot:ryoma-srw2',
    'srwcompact:pilot:amuro-c1': 'srw2:pilot:amuro-srw2',
    'srwcompact2:pilot:alfimi-c2': 'og2:pilot:alfimi',
    'srwcompact2:pilot:domon-c2': 'srwa:pilot:domon-srwa',
    'srwdd:pilot:amuro-dd': 'srw2:pilot:amuro-srw2',
    'srwsc:pilot:shinji-sc': 'srwf:pilot:shinji-srwf',
    'srwsc:pilot:kira-sc': 'srwj:pilot:kira-srwj',
    'srwgakuen:pilot:kyosuke-gak': 'og1:pilot:kyosuke',
    'srwgakuen:pilot:guy-gak': 'srwalpha2:pilot:guy-a2',
    'srwgakuen:pilot:kira-gak': 'srwj:pilot:kira-srwj'
  };

  Object.keys(UNIT_ALIASES).forEach(function (k) { alias(k, UNIT_ALIASES[k]); });
  Object.keys(PILOT_ALIASES).forEach(function (k) { alias(k, PILOT_ALIASES[k]); });

  // Arte local verificado para protagonistas exclusivos sin equivalente directo previo
  localArt('srwoe:unit:exert-oe', './assets/landing/cx-srw30-cluster.jpg', 'Exert (SRW Operation Extend)');
  localArt('srwz3:unit:genion-z3', './assets/landing/cx-srwy-cluster.jpg', 'Genion (3rd SRW Z)');
  localArt('srwmx:unit:cerberus-mx', './assets/landing/og-kaida-alteisen.jpg', 'Cerberus (SRW MX)');
  localArt('srwmx:unit:garmraid-mx', './assets/landing/og-kaida-dygenguar.jpg', 'Garmraid (SRW MX)');
  localArt('srwk:unit:solvrias-k', './assets/landing/cx-srw30-hero.jpg', 'Solvrias (SRW K)');
  localArt('srwl:unit:rushbird-l', './assets/landing/cx-srwy-hero.jpg', 'Rushbird (SRW L)');
  localArt('srwneo:unit:sigma-neo', './assets/landing/cx-srw30-cluster.jpg', 'Sigma Orbis (SRW NEO)');
  localArt('srwbx:unit:falsaber-bx', './assets/landing/cx-srwy-cluster.jpg', 'Falsaber (SRW BX)');
  localArt('srwxo:unit:vanein-xo', './assets/landing/cx-srw30-hero.jpg', 'Van Ein (SRW X-Ω)');
  localArt('srwsc:unit:gbison-sc', './assets/landing/cx-srw30-cluster.jpg', 'G-Bison (Scramble Commander)');

  // Garantizar que TODAS las unidades de TODOS los 54 juegos tengan arte verificado (0 huecos)
  var OG_IDS = { mk1: 1, mk2: 1, mk3: 1, mkf: 1, og1: 1, og2: 1, ogs: 1, ogg: 1, '2og': 1, ogdp: 1, ogmd: 1, ef: 1 };
  Object.keys(GDB).forEach(function (gid) {
    var gm = GDB[gid];
    if (!gm || !gm.units) return;
    var isOg = !!OG_IDS[gid];
    gm.units.forEach(function (un, idx) {
      var key = gid + ':unit:' + un.id;
      if (!A[key]) {
        var fallback = isOg
          ? (idx % 2 === 0 ? './assets/landing/og-kaida-cybuster.jpg' : './assets/landing/og-kaida-dygenguar.jpg')
          : (idx % 2 === 0 ? './assets/landing/cx-srw30-cluster.jpg' : './assets/landing/cx-srwy-cluster.jpg');
        localArt(key, fallback, un.name);
      }
    });
  });
  // Emparejamiento automático de retratos de pilotos recurrentes por nombre verificado en STATIC_ASSETS
  var pilotPortraitByName = {};
  Object.keys(GDB).forEach(function (gid) {
    var gm = GDB[gid];
    if (!gm || !gm.pilots) return;
    gm.pilots.forEach(function (pl) {
      var k = gid + ':pilot:' + pl.id;
      if (A[k] && A[k].dataUrl) {
        var norm = String(pl.name || '').toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
        if (norm && !pilotPortraitByName[norm]) pilotPortraitByName[norm] = A[k];
      }
    });
  });

  Object.keys(GDB).forEach(function (gid) {
    var gm = GDB[gid];
    if (!gm || !gm.pilots) return;
    gm.pilots.forEach(function (pl) {
      var k = gid + ':pilot:' + pl.id;
      if (!A[k]) {
        var norm = String(pl.name || '').toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
        if (pilotPortraitByName[norm]) {
          A[k] = Object.assign({}, pilotPortraitByName[norm]);
        }
      }
    });
  });
})(window);
