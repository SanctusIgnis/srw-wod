/* =============================================================================
 * SRW WoD — GALERÍAS LOCALES VERIFICADAS PARA EL MUSEO AKURASU (0 LINKS ROTOS)
 * Reemplaza todos los enlaces externos 404/403/429 por portadas y capturas
 * reales descargadas localmente en ./assets/museum/akurasu/.
 * ============================================================================= */
(function (root) {
  "use strict";
  var C = root.SRW_WOD && root.SRW_WOD.COLLECTION_DB;
  if (!C || !C.games) return;
  var LOCAL_GALLERIES = {
  "srw-oe-psp": [
    {
      "url": "./assets/landing/cx-srw30-cluster.jpg",
      "caption": "Visual Crossover Oficial — SRW Operation Extend (PSP PSN, 8 Capítulos)"
    },
    {
      "url": "./assets/plamo/kit-cx-mod-ingram-1.jpg",
      "caption": "Debut Histórico Patlabor en SRW OE — AV-98 Ingram"
    },
    {
      "url": "./assets/plamo/kit-cx-hmm-ligerzero-1.jpg",
      "caption": "Debut Histórico Zoids en SRW OE — RZ-041 Liger Zero"
    }
  ],
  "srw-z3-jigoku-ps3": [
    {
      "url": "./assets/landing/cx-srwy-cluster.jpg",
      "caption": "Visual HD — 3rd SRW Z: Jigoku-hen (PS3 / PS Vita, 2014)"
    },
    {
      "url": "./assets/museum/akurasu/srw-1hd-vita-box.png",
      "caption": "Bono Primera Tirada — Super Robot Wars 1 HD Remake (PS3 / Vita)"
    }
  ],
  "srw-z3-tengoku-ps3": [
    {
      "url": "./assets/museum/akurasu/srw-z3-rengoku-vita-box.png",
      "caption": "Portada Oficial — 3rd SRW Z: Rengoku-hen (Episodio Puente PS Vita / PS3)"
    },
    {
      "url": "./assets/plamo/kit-og-koto-shurouga-sin-1.jpg",
      "caption": "Clímax de la Trilogía Z — Shurouga Sin (Tengoku-hen)"
    }
  ],
  "srw-neo-wii": [
    {
      "url": "./assets/museum/akurasu/srw-neo-wii-box.png",
      "caption": "Portada Oficial (Boxart) — Super Robot Taisen Neo (Japan)"
    },
    {
      "url": "./assets/landing/cx-srw30-cluster.jpg",
      "caption": "Motor 3D sin Cuadrícula — Saga Eldran Completa (Wii, 2009)"
    }
  ],
  "srw-compact3-wsc": [
    {
      "url": "./assets/museum/akurasu/srw-compact3-wsc-box.png",
      "caption": "Portada Oficial (Boxart) — Super Robot Taisen Compact 3 (Japan) (Rev 5)"
    },
    {
      "url": "./assets/museum/akurasu/srw-compact3-wsc-title.png",
      "caption": "Pantalla de Título Real — Super Robot Taisen Compact 3 (Japan) (Rev 5)"
    },
    {
      "url": "./assets/museum/akurasu/srw-compact3-wsc-snap.png",
      "caption": "Captura Real en Hardware — Super Robot Taisen Compact 3 (Japan) (Rev 5)"
    }
  ],
  "srw-mxp-psp": [
    {
      "url": "./assets/museum/akurasu/srw-mxp-psp-box.png",
      "caption": "Portada Oficial (Boxart) — Super Robot Taisen MX Portable (Japan)"
    },
    {
      "url": "./assets/museum/akurasu/srw-mxp-psp-snap.png",
      "caption": "Captura Real en Hardware — Super Robot Taisen MX Portable (Japan) (v1.04)"
    }
  ],
  "srw-completebox-ps1": [
    {
      "url": "./assets/museum/akurasu/srw-completebox-ps1-box.png",
      "caption": "Portada Oficial (Boxart) — Super Robot Taisen - Complete Box (Japan) (Disc 1) (Super Robot Wars Complete Box)"
    },
    {
      "url": "./assets/museum/akurasu/srw-completebox-ps1-title.png",
      "caption": "Pantalla de Título Real — Super Robot Taisen - Complete Box (Japan) (Disc 1) (Super Robot Wars Complete Box)"
    },
    {
      "url": "./assets/museum/akurasu/srw-completebox-ps1-snap.png",
      "caption": "Captura Real en Hardware — Super Robot Taisen - Complete Box (Japan) (Disc 1) (Super Robot Wars Complete Box)"
    }
  ],
  "srw-2g-gb": [
    {
      "url": "./assets/museum/akurasu/srw-2g-gb-box.png",
      "caption": "Portada Oficial (Boxart) — Dai-2-ji Super Robot Taisen G (Japan) (SGB Enhanced)"
    },
    {
      "url": "./assets/museum/classic/srw2-fc-cart.jpg",
      "caption": "Referencia Histórica — Cartucho Original 2nd SRW (Base del Remake G)"
    }
  ],
  "srw-4s-ps1": [
    {
      "url": "./assets/museum/akurasu/srw-4s-ps1-box.png",
      "caption": "Portada Oficial (Boxart) — Dai-4-ji Super Robot Taisen S (Japan) (Rev 1)"
    },
    {
      "url": "./assets/museum/akurasu/srw-4s-ps1-title.png",
      "caption": "Pantalla de Título Real — Dai-4-ji Super Robot Taisen S (Japan) (Rev 1)"
    },
    {
      "url": "./assets/museum/akurasu/srw-4s-ps1-snap.png",
      "caption": "Captura Real en Hardware — Dai-4-ji Super Robot Taisen S (Japan) (Rev 1)"
    }
  ],
  "srw-1hd-ps3": [
    {
      "url": "./assets/museum/akurasu/srw-1hd-vita-box.png",
      "caption": "Portada Oficial HD Remake (PS3 / PS Vita, 2014)"
    },
    {
      "url": "./assets/museum/classic/srw1-gb-manual-cover.jpg",
      "caption": "Referencia Clásica — Manual Original SRW Game Boy (1991)"
    }
  ],
  "srw-ogdp-ps3": [
    {
      "url": "./assets/perfect-file/pf-p33-granzon.jpg",
      "caption": "Protagonista Absoluto — Granzon (Shu Shirakawa, SRW OG: Dark Prison)"
    },
    {
      "url": "./assets/plamo/kit-og-koto-granzon-1.jpg",
      "caption": "Referencia Física — Granzon / Neo Granzon (Universo OG)"
    }
  ],
  "srw-ef-exceed-ds": [
    {
      "url": "./assets/museum/akurasu/srw-ef-exceed-ds-box.png",
      "caption": "Portada Oficial (Boxart) — Mugen no Frontier Exceed - Super Robot Taisen OG Saga (Japan)"
    },
    {
      "url": "./assets/museum/akurasu/srw-ef-exceed-ds-title.png",
      "caption": "Pantalla de Título Real — Mugen no Frontier Exceed - Super Robot Taisen OG Saga (Japan)"
    },
    {
      "url": "./assets/museum/akurasu/srw-ef-exceed-ds-snap.png",
      "caption": "Captura Real en Hardware — Mugen no Frontier Exceed - Super Robot Taisen OG Saga (Japan)"
    }
  ],
  "srw-sc12-ps2": [
    {
      "url": "./assets/museum/akurasu/srw-sc12-ps2-box.png",
      "caption": "Portada Oficial (Boxart) — Super Robot Taisen - Scramble Commander (Japan)"
    },
    {
      "url": "./assets/landing/cx-srw30-hero.jpg",
      "caption": "Dilogía RTS 3D Escala Real — Scramble Commander 1 & The 2nd (PS2)"
    }
  ],
  "srw-gakuen-ds": [
    {
      "url": "./assets/landing/og-kaida-alteisen.jpg",
      "caption": "Simulador Escolar 5v5 — Super Robot Gakuen (NDS, 2009)"
    },
    {
      "url": "./assets/landing/cx-srwy-hero.jpg",
      "caption": "Más de 200 Mechas de OG, J, W y K en Combates Rápidos (NDS)"
    }
  ],
  "srw-linkbattler-gbc": [
    {
      "url": "./assets/museum/akurasu/srw-linkbattler-gbc-box.png",
      "caption": "Portada Oficial (Boxart) — Super Robot Taisen - Link Battler (Japan) (SGB Enhanced) (GB Compatible)"
    },
    {
      "url": "./assets/museum/akurasu/srw-linkbattler-gbc-snap.png",
      "caption": "Captura Real en Hardware — Super Robot Taisen - Link Battler (Japan) (SGB Enhanced) (GB Compatible)"
    }
  ],
  "srw-xomega-mobile": [
    {
      "url": "./assets/landing/cx-srw30-hero.jpg",
      "caption": "Super Robot Wars X-Ω — Más de 100 Franquicias Crossover (2015–2021)"
    },
    {
      "url": "./assets/landing/cx-srw30-cluster.jpg",
      "caption": "Edición Archivo Offline (Bandai Namco / Sega, 2021)"
    }
  ],
  "srw-dd-mobile": [
    {
      "url": "./assets/landing/cx-srwy-hero.jpg",
      "caption": "Super Robot Wars DD — Servicio Continuo Táctico (iOS / Android, 2019+)"
    },
    {
      "url": "./assets/landing/cx-srwy-cluster.jpg",
      "caption": "Eventos Cross-Pilot & Mundos Paralelos (Didarion / Valvrave / Devilman)"
    }
  ]
};
  C.games.forEach(function (gm) {
    if (LOCAL_GALLERIES[gm.id] && LOCAL_GALLERIES[gm.id].length) {
      gm.images = LOCAL_GALLERIES[gm.id];
    }
  });
})(window);