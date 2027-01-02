/* =============================================================================
 * SRW WoD — CORRECCIÓN INTEGRAL DE FOTOGRAFÍAS PLAMO (20 KITS AUDITADOS)
 * Elimina falsos positivos del scraper anterior (C.A.T-03 cat, decals, LEDs,
 * metal frames, Patlabor Boxer, Barbatos, Graze, Chise, Windom, A.Taul) y
 * aplica fotografías reales verificadas de cada kit exacto.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var DB = NS.MODEL_KITS_DB;
  if (!DB || !Array.isArray(DB.kits)) return;

  var FIXES = {
  "kit-cx-rg-rx78-v2": {
    "store": "Argama Hobby",
    "productUrl": "https://argamahobby.com/products/real-grade-rg-1-144-rx-78-2-gundam-ver-2-0",
    "title": "Real Grade (RG) 1/144 RX-78-2 Gundam Ver.2.0",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-rx78-v2_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — Real Grade (RG) 1/144 RX-78-2 Gundam Ver.2.0 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-rx78-v2_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-rx78-v2_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Argama Hobby)"
      }
    ]
  },
  "kit-cx-mg-nu-verka": {
    "store": "P-Rex Hobby",
    "productUrl": "https://prexhobby.com/products/p-bandai-mg-1-100-nu-gundam-hws-ver-ka",
    "title": "P-Bandai MG 1/100 Nu Gundam HWS Ver.Ka",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-mg-nu-verka_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — P-Bandai MG 1/100 Nu Gundam HWS Ver.Ka (P-Rex Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mg-nu-verka_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (P-Rex Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mg-nu-verka_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (P-Rex Hobby)"
      }
    ]
  },
  "kit-cx-hg-aerial": {
    "store": "P-Rex Hobby",
    "productUrl": "https://prexhobby.com/products/mobile-suit-gundam-the-witch-from-mercury-xvx-016-gundam-aerial-hgtwfm-1-144-bandai-spirits",
    "title": "HG 1/144 Gundam Aerial",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-hg-aerial_fix_1.png",
        "caption": "Foto Oficial Producto / Kit Armado — HG 1/144 Gundam Aerial (P-Rex Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-hg-aerial_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (P-Rex Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-hg-aerial_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (P-Rex Hobby)"
      }
    ]
  },
  "kit-cx-rg-hinu": {
    "store": "Argama Hobby",
    "productUrl": "https://argamahobby.com/products/pre-order-eta-2021-9-2021-10-real-grade-rg-1-144-rx-93-ν2-hi-nu-gundam",
    "title": "RG RX-93-ν2 Hi-Nu Gundam (Real Grade 1/144)",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-hinu_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — RG RX-93-ν2 Hi-Nu Gundam (Real Grade 1/144) (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-hinu_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-hinu_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Argama Hobby)"
      }
    ]
  },
  "kit-cx-pg-rx78-unleashed": {
    "store": "Gundam Planet",
    "productUrl": "https://www.gundamplanet.com/products/pg-unleashed-rx-78-2-gundam",
    "title": "PG Unleashed RX-78-2 Gundam",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-pg-rx78-unleashed_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — PG Unleashed RX-78-2 Gundam (Gundam Planet)"
      },
      {
        "url": "./assets/plamo/kit-cx-pg-rx78-unleashed_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Gundam Planet)"
      },
      {
        "url": "./assets/plamo/kit-cx-pg-rx78-unleashed_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Gundam Planet)"
      }
    ]
  },
  "kit-cx-mg-wingzero-verka": {
    "store": "P-Rex Hobby",
    "productUrl": "https://prexhobby.com/products/gundam-wing-endless-waltz-xxxg-00w0-wing-gundam-zero-custom-mg-mg-ver-ka-1-100-bandai-spirits",
    "title": "MG 1/100 WING GUNDAM ZERO EW Ver.Ka",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-mg-wingzero-verka_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — MG 1/100 WING GUNDAM ZERO EW Ver.Ka (P-Rex Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mg-wingzero-verka_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (P-Rex Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mg-wingzero-verka_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (P-Rex Hobby)"
      }
    ]
  },
  "kit-cx-rg-destiny": {
    "store": "Gundam Planet",
    "productUrl": "https://www.gundamplanet.com/products/rg-zgmf-x42s-destiny-gundam",
    "title": "RG ZGMF-X42S Destiny Gundam",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-destiny_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — RG ZGMF-X42S Destiny Gundam (Gundam Planet)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-destiny_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Gundam Planet)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-destiny_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Gundam Planet)"
      }
    ]
  },
  "kit-cx-rg-exia": {
    "store": "ToyArena",
    "productUrl": "https://toyarena.com/products/gundam-1-144-rg-15-gundam-00-gn-001-gundam-exia-model-kit",
    "title": "Gundam 1/144 RG #15 Gundam 00 GN-001 Gundam Exia Model Kit",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-exia_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — Gundam 1/144 RG #15 Gundam 00 GN-001 Gundam Exia Model Kit (ToyArena)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-exia_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (ToyArena)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-exia_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (ToyArena)"
      }
    ]
  },
  "kit-cx-mg-hinu-verka": {
    "store": "Argama Hobby",
    "productUrl": "https://argamahobby.com/products/master-grade-1-100-rx-93-ν2-hi-nu-gundam-ver-ka",
    "title": "Master Grade (MG) 1/100 RX-93-ν2 Hi-Nu Gundam Ver.Ka",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-mg-hinu-verka_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — Master Grade (MG) 1/100 RX-93-ν2 Hi-Nu Gundam Ver.Ka (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mg-hinu-verka_fix_2.png",
        "caption": "Modelo Armado — Vista 2 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mg-hinu-verka_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Argama Hobby)"
      }
    ]
  },
  "kit-cx-mod-rayearth": {
    "store": "Argama Hobby",
    "productUrl": "https://argamahobby.com/products/moderoid-magic-knight-rayearth-non-scale-rayearth-the-spirit-of-fire-model-kit",
    "title": "Moderoid Magic Knight Rayearth Non-Scale RAYEARTH, The Spirit of Fire model kit",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-mod-rayearth_fix_1.png",
        "caption": "Foto Oficial Producto / Kit Armado — Moderoid Magic Knight Rayearth Non-Scale RAYEARTH, The Spirit of Fire model kit (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mod-rayearth_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-mod-rayearth_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Argama Hobby)"
      }
    ]
  },
  "kit-cx-hg-lgaim": {
    "store": "Argama Hobby",
    "productUrl": "https://argamahobby.com/products/pre-order-eta-2021-3-high-grade-heavy-metal-l-gaim-1-144-l-gaim",
    "title": "High Grade (HG) Heavy Metal L-Gaim 1/144 L-Gaim",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-hg-lgaim_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — High Grade (HG) Heavy Metal L-Gaim 1/144 L-Gaim (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-hg-lgaim_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-cx-hg-lgaim_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Argama Hobby)"
      }
    ]
  },
  "kit-og-hg-boxer": {
    "store": "Argama Hobby",
    "productUrl": "https://argamahobby.com/products/premium-bandai-high-grade-hg-super-robot-wars-og-huckebein-boxer",
    "title": "Premium Bandai High Grade (HG) Super Robot Wars OG Huckebein Boxer",
    "photos": [
      {
        "url": "./assets/plamo/kit-og-hg-boxer_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — Premium Bandai High Grade (HG) Super Robot Wars OG Huckebein Boxer (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-og-hg-boxer_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Argama Hobby)"
      },
      {
        "url": "./assets/plamo/kit-og-hg-boxer_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Argama Hobby)"
      }
    ]
  },
  "kit-cx-rg-eva02": {
    "store": "Galactic Toys",
    "productUrl": "https://galactictoys.com/products/bandai-hobby-neon-genesis-evangelion-eva-unit-02-rg-1-144-scale-model-kit",
    "title": "Bandai Hobby Neon Genesis Evangelion EVA Unit-02 RG 1/144 Scale Model Kit",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-eva02_fix_1.png",
        "caption": "Foto Oficial Producto / Kit Armado — Bandai Hobby Neon Genesis Evangelion EVA Unit-02 RG 1/144 Scale Model Kit (Galactic Toys)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-eva02_fix_2.png",
        "caption": "Modelo Armado — Vista 2 (Galactic Toys)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-eva02_fix_3.png",
        "caption": "Modelo Armado — Vista 3 (Galactic Toys)"
      }
    ]
  },
  "kit-cx-rg-wingzero-ew": {
    "store": "Dalong.net Archive",
    "productUrl": "https://www.usagundamstore.com/products/rg-1-144-17-wing-gundam-zero-ew",
    "title": "RG 1/144 #17 XXXG-00W0 Wing Gundam Zero EW",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-wingzero-ew_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — RG 1/144 #17 XXXG-00W0 Wing Gundam Zero EW (Dalong.net Archive)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-wingzero-ew_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Dalong.net Archive)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-wingzero-ew_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Dalong.net Archive)"
      }
    ]
  },
  "kit-cx-rg-crossbone": {
    "store": "Dalong.net Archive",
    "productUrl": "https://www.usagundamstore.com/products/rg-1-144-31-crossbone-gundam-x1",
    "title": "RG 1/144 #31 XM-X1 Crossbone Gundam X1",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-crossbone_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — RG 1/144 #31 XM-X1 Crossbone Gundam X1 (Dalong.net Archive)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-crossbone_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Dalong.net Archive)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-crossbone_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Dalong.net Archive)"
      }
    ]
  },
  "kit-cx-rg-mk2-aeug": {
    "store": "Dalong.net Archive",
    "productUrl": "https://www.usagundamstore.com/products/rg-1-144-08-gundam-mk-ii-aeug",
    "title": "RG 1/144 #08 RX-178 Gundam Mk-II (AEUG)",
    "photos": [
      {
        "url": "./assets/plamo/kit-cx-rg-mk2-aeug_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — RG 1/144 #08 RX-178 Gundam Mk-II (AEUG) (Dalong.net Archive)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-mk2-aeug_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Dalong.net Archive)"
      },
      {
        "url": "./assets/plamo/kit-cx-rg-mk2-aeug_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Dalong.net Archive)"
      }
    ]
  },
  "kit-og-koto-granzon": {
    "store": "AmiAmi / HobbySearch Archive",
    "productUrl": "https://www.1999.co.jp/eng/10201052",
    "title": "Kotobukiya S.R.G-S Granzon & Neo Granzon Model Kit",
    "photos": [
      {
        "url": "./assets/plamo/kit-og-koto-granzon_fix_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — Kotobukiya S.R.G-S Granzon & Neo Granzon Model Kit (AmiAmi / HobbySearch Archive)"
      },
      {
        "url": "./assets/plamo/kit-og-koto-granzon_fix_2.jpg",
        "caption": "Modelo Armado — Vista 2 (AmiAmi / HobbySearch Archive)"
      },
      {
        "url": "./assets/plamo/kit-og-koto-granzon_fix_3.jpg",
        "caption": "Modelo Armado — Vista 3 (AmiAmi / HobbySearch Archive)"
      }
    ]
  },
  "kit-og-koto-wildwurger": {
    "store": "Kotobukiya / Dalong Archive",
    "productUrl": "https://www.hlj.com/1-144-scale-srw-og-wildwurger-kbykp-03",
    "title": "Kotobukiya S.R.G-S 1/144 PTX-015R Wildwürger",
    "photos": [
      {
        "url": "./assets/plamo/kit-og-koto-wildwurger_clean_1.jpg",
        "caption": "Foto Oficial Producto / Kit Armado — Kotobukiya S.R.G-S 1/144 PTX-015R Wildwürger (Kotobukiya / Dalong Archive)"
      },
      {
        "url": "./assets/plamo/kit-og-koto-wildwurger_clean_2.jpg",
        "caption": "Modelo Armado — Vista 2 (Kotobukiya / Dalong Archive)"
      },
      {
        "url": "./assets/plamo/kit-og-koto-wildwurger_clean_3.jpg",
        "caption": "Modelo Armado — Vista 3 (Kotobukiya / Dalong Archive)"
      }
    ]
  },
  "kit-cx-mod-dynazenon": {
    "store": "Good Smile Company",
    "productUrl": "https://www.goodsmile.info/en/product/11112/MODEROID+Dynazenon.html",
    "title": "MODEROID Dynazenon (SSSS.DYNAZENON)",
    "photos": [
      {
        "url": "./assets/landing/cx-srwy-cluster.jpg",
        "caption": "Referencia Oficial — SSSS.DYNAZENON en SRW Y (Foto de caja pendiente de captura directa)"
      }
    ]
  },
  "kit-og-smp-banpreios": {
    "store": "Premium Bandai",
    "productUrl": "https://p-bandai.com/",
    "title": "SMP [SHOKUGAN MODELING PROJECT] Banpreios",
    "photos": [
      {
        "url": "./assets/perfect-file/pf-p08-srx.jpg",
        "caption": "Referencia Técnica — Evolución Directa del Proyecto SRX (Foto física P-Bandai pendiente)"
      }
    ]
  }
};

  DB.kits.forEach(function (k) {
    var fx = FIXES[k.id];
    if (!fx) return;
    k.storeName = fx.store;
    k.storeUrl = fx.productUrl;
    var extra = (k.gallery || []).filter(function (g) {
      return g && g.url && !g.url.includes('/assets/plamo/' + k.id + '-');
    });
    k.gallery = fx.photos.concat(extra);
  });
})(window);
