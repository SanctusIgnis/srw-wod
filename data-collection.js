/* =============================================================================
 * SRW WoD — ARCHIVO DE COLECCIONISMO Y MUSEO SUPER ROBOT WARS (POR CONSOLA)
 * Catálogo curado de 44 entregas históricas, sinopsis completas, guías de
 * compra, vitrina de ediciones coleccionistas con fotos locales preservadas.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  root.SRW_WOD.COLLECTION_DB = {
  "consoles": [
    {
      "id": "gba",
      "name": "Game Boy Advance",
      "short": "GBA",
      "years": "2001–2005",
      "accent": "sky",
      "desc": "La era dorada portátil de Banpresto: 6 entregas míticas, incluyendo los únicos OG oficiales en inglés de GBA (OG1 y OG2) y la joya gráfica SRW J."
    },
    {
      "id": "classic",
      "name": "Clásicos (GB / NES / SNES / PS1 / WS)",
      "short": "CLÁSICOS",
      "years": "1991–2001",
      "accent": "amber",
      "desc": "Los cimientos de la franquicia: desde el cartucho original de Game Boy (1991) hasta el salto cinematográfico de SRW Alpha en PlayStation."
    },
    {
      "id": "n64-saturn-gc",
      "name": "Saturn / N64 / GameCube / Xbox 360",
      "short": "SS/N64/GC",
      "years": "1997–2006",
      "accent": "cyan",
      "desc": "Entregas históricas fuera del eje PlayStation: los pilares de Sega Saturn (F y F Final), los rarezas en cartucho de Nintendo 64 y la transición 3D de GameCube / Xbox 360."
    },
    {
      "id": "ps2",
      "name": "PlayStation 2",
      "short": "PS2",
      "years": "2002–2008",
      "accent": "violet",
      "desc": "El apogeo técnico 2D de la saga: animaciones fluidas, voces completas, las trilogías Alpha y Z, y el monumental remake OG: Original Generations."
    },
    {
      "id": "masou",
      "name": "Sub-saga Masou Kishin (La Gias)",
      "short": "MASOU KISHIN",
      "years": "1996–2014",
      "accent": "emerald",
      "desc": "La tetralogía independiente protagonizada por Masaki Andoh, Cybuster y los Señores Elementales de La Gias desde Super Famicom hasta PS3."
    },
    {
      "id": "handheld",
      "name": "Portátiles (DS / PSP / 3DS)",
      "short": "DS/PSP/3DS",
      "years": "2007–2015",
      "accent": "emerald",
      "desc": "Títulos de culto muy codiciados hoy por coleccionistas: SRW W, Endless Frontier, A Portable, Z2, UX y BX."
    },
    {
      "id": "modern",
      "name": "Era Moderna (PS3 / PS4 / Switch / PS5 / PC)",
      "short": "MODERNA",
      "years": "2012–2025",
      "accent": "rose",
      "desc": "Alta definición, ediciones Premium Sound con temas vocales originales, lanzamientos globales en inglés y la nueva generación encabezada por SRW 30 y SRW Y."
    }
  ],
  "games": [
    {
      "id": "srw-og1-gba",
      "consoleId": "gba",
      "console": "Game Boy Advance",
      "title": "Super Robot Wars: Original Generation",
      "jpTitle": "スーパーロボット大戦ORIGINAL GENERATION",
      "year": 2002,
      "rarity": "Raro (CIB USA/EUR)",
      "regions": [
        "JP: 22 Nov 2002 (Banpresto)",
        "NA: 8 Ago 2006 (Atlus USA)",
        "EU: 30 Mar 2007 (505 Games)"
      ],
      "catalogCodes": [
        "AGB-AORJ-JPN (JP)",
        "AGB-AORE-USA (NA)",
        "AGB-AORP-EUR (EU)"
      ],
      "boxContents": [
        "Cartucho GBA 128Mbit",
        "Manual a color (64 págs. en USA con fichas de pilotos y partes)",
        "Folleto de precauciones y tarjeta de registro Atlus/Banpresto",
        "Bandeja interna de cartón"
      ],
      "specialEditions": [
        {
          "name": "Edición Reserva JP (Early Purchase Bonus)",
          "detail": "Incluía llavero/correa promocional del SRX y folleto coleccionable de Banpresto."
        },
        {
          "name": "Tirada Atlus USA (2006)",
          "detail": "Tirada corta en Norteamérica muy buscada hoy en estado CIB (Complete In Box)."
        },
        {
          "name": "Edición Europea PAL (505 Games · 2007)",
          "detail": "Distribuida en tirada muy limitada en Europa (código AGB-AOGP-EUR / AGB-AORP-EUR) con manual a todo color de 68 páginas en inglés e italiano con fichas de pilotos y mechas."
        }
      ],
      "versionDiffs": [
        "JP vs USA/EUR: La localización de Atlus renombró Zengar→Sanger, Cybaster→Cybuster y Ryune→Lune, pero mantuvo intacto el contenido jugable.",
        "GBA (2002) vs PS2 OGs (2007): GBA usa combate individual (sin Twin System), no tiene Full Upgrade Bonus y posee el Ep. 42 secreto contra Shu/Granzon (32+ BM)."
      ],
      "collectorNotes": "¡Cuidado con las reproducciones falsas en GBA! Verifica siempre el número troquelado en la etiqueta frontal y la placa original \"Nintendo\" con chip MX/Flash sin gota negra de epoxi.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/98/SRWOG_Cover_%28JP%29.jpg/revision/latest?cb=20260819171748",
          "caption": "Caja Japonesa (GBA 2002)",
          "width": 3179,
          "height": 1992
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/3/34/Super_Robot_Taisen_-_Original_Generation_Coverart.png/revision/latest?cb=20141012000923",
          "caption": "Caja USA Atlus (GBA 2006)",
          "width": 256,
          "height": 253
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/4/48/SRT-og.jpg/revision/latest?cb=20080303092333",
          "caption": "Arte Oficial / Promocional OG1",
          "width": 500,
          "height": 600
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Super%20Robot%20Taisen%20-%20Original%20Generation%20(Europe).png",
          "caption": "Caja Europea PAL (505 Games · AGB-AOGP-EUR)",
          "width": 512,
          "height": 512
        },
        {
          "url": "./assets/museum/srw-og1-gba-manual-pal-cover.jpg",
          "caption": "Manual Oficial Europeo PAL (505 Games · Portada Física)",
          "width": 1200,
          "height": 900
        },
        {
          "url": "./assets/museum/srw-og1-gba-manual-pal-kyosuke.jpg",
          "caption": "Interior del Manual Oficial: Ficha de Kyosuke Nanbu & Alteisen",
          "width": 1200,
          "height": 900
        },
        {
          "url": "./assets/museum/srw-og1-gba-manual-pal-spread.jpg",
          "caption": "Interior del Manual Oficial: Ilustración a Doble Color (Grungust Type-2 & Kyosuke)",
          "width": 1200,
          "height": 900
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Titles/Super%20Robot%20Taisen%20-%20Original%20Generation%20(USA).png",
          "caption": "Pantalla de Título Real (Hardware GBA USA)",
          "width": 240,
          "height": 160
        }
      ],
      "synopsis": "Primer capítulo de la línea 100% original de Banpresto sin licencias de anime externas. Permite elegir entre dos campañas paralelas: Ryusei Date (Proyecto SRX en Japón) y Kyosuke Nanbu (Proyecto ATX en Norteamérica), enfrentando primero la rebelión militar de Divine Crusaders liderada por el Dr. Bian Zoldark y después la invasión alienígena Aerogater en el punto Lagrange L5.",
      "highlights": "Combate táctico por unidades individuales, sistema de Spirit Commands (Seishin), Pilot Points (PP), armas intercambiables W-Gauge, Battle Masteries que alteran la dificultad y un Episodio 42 secreto exclusivo contra Shu Shirakawa.",
      "featuredSeries": "100% Banpresto Originals: SRX Team (R-1, R-2, R-3, SRX), ATX Team (Alteisen, Weissritter), Masou Kishin (Cybuster, Valsione, Granzon), Serie Grungust y Serie Huckebein.",
      "buyingTip": "La versión Atlus USA (AGB-AORE-USA) y la europea 505 Games (AGB-AORP-EUR) están oficialmente en inglés. Para jugar en hardware original, la versión USA es la referencia de coleccionismo.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-og2-gba",
      "consoleId": "gba",
      "console": "Game Boy Advance",
      "title": "Super Robot Wars: Original Generation 2",
      "jpTitle": "スーパーロボット大戦ORIGINAL GENERATION2",
      "year": 2005,
      "rarity": "Santo Grial (CIB USA)",
      "regions": [
        "JP: 3 Feb 2005 (Banpresto)",
        "NA: 21 Nov 2006 (Atlus USA)",
        "EU: No lanzado oficialmente"
      ],
      "catalogCodes": [
        "AGB-B2OJ-JPN (JP)",
        "AGB-B2OE-USA (NA)"
      ],
      "boxContents": [
        "Cartucho GBA 128Mbit",
        "Manual ilustrado de gran grosor (Atlus USA)",
        "Insert promocional de Atlus / encuesta Banpresto",
        "Bandeja interna de cartón"
      ],
      "specialEditions": [
        {
          "name": "OG1 + OG2 Atlus Twin Collector Era",
          "detail": "Aunque no hubo caja doble oficial en USA, conseguir OG1 y OG2 CIB de Atlus juntos es uno de los hitos más valorados del coleccionismo GBA."
        }
      ],
      "versionDiffs": [
        "Ausencia en Europa: A diferencia de OG1, OG2 GBA jamás salió en territorio PAL.",
        "OG2 GBA vs PS2 OGs: Debuta en GBA el Full Upgrade Bonus, EX-Hard Mode y Special Mode (15 barras). En PS2 se añadió el arco OG2.5 y el mecha ART-1 (ausentes en GBA)."
      ],
      "collectorNotes": "Uno de los cartuchos de GBA más falsificados del mercado por su alto valor CIB. Un ejemplar auténtico Atlus USA completo con manual impecable es pieza de vitrina.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/3/3b/SRW_OG2_%28JP_cover%29.jpg/revision/latest?cb=20210108053438",
          "caption": "Caja Japonesa (GBA 2005)",
          "width": 500,
          "height": 315
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/1b/SRW_OG2_%28EN_cover%29.jpg/revision/latest?cb=20210108053439",
          "caption": "Caja USA Atlus (GBA 2006)",
          "width": 957,
          "height": 960
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Super%20Robot%20Taisen%20-%20Original%20Generation%202%20(Japan).png",
          "caption": "Caja Japonesa (GBA 2005 · Banpresto)",
          "width": 512,
          "height": 325
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Titles/Super%20Robot%20Taisen%20-%20Original%20Generation%202%20(USA).png",
          "caption": "Pantalla de Título Real (Hardware GBA USA)",
          "width": 240,
          "height": 160
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Snaps/Super%20Robot%20Taisen%20-%20Original%20Generation%202%20(USA).png",
          "caption": "Captura de Combate Real (GBA 2006)",
          "width": 240,
          "height": 160
        }
      ],
      "synopsis": "Secuela directa ambientada seis meses después de la Campaña L5. La androide W-17 (Lamia Loveless) se infiltra en el ATX Team mientras la Tierra sufre una guerra simultánea en cuatro frentes: Neue DC, los invasores dimensionales Shadow-Mirror, los auditores alienígenas Inspectores y la misteriosa entidad biomecánica Einst.",
      "highlights": "Introduce en GBA el Full Upgrade Bonus, EX-Hard Mode (sin mejoras ni PP), Special Mode (15 barras de mejora), más de 20 secretos y ataques combinados icónicos como Tatsumaki Zankantou y Twin Bird Strike.",
      "featuredSeries": "Debut OG de Angelg, Alteisen Riese, Rein Weissritter, Dygenguar, Aussenseiter, Wildwurger, Wildfalken, Ryukooh/Koryuoh, Huckebein Mk-III, Astelion/Altairion, Fairlion S/G y Soulgain.",
      "buyingTip": "Solo existe en inglés la versión Atlus USA (AGB-B2OE-USA), ya que jamás se editó en Europa. Verifica siempre la placa original Nintendo ante la abundancia de reproducciones.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-a-gba",
      "consoleId": "gba",
      "console": "Game Boy Advance",
      "title": "Super Robot Wars Advance (A)",
      "jpTitle": "スーパーロボット大戦A",
      "year": 2001,
      "rarity": "Infrecuente (CIB JP)",
      "regions": [
        "JP: 21 Sep 2001 (Banpresto)"
      ],
      "catalogCodes": [
        "AGB-ASRJ-JPN"
      ],
      "boxContents": [
        "Cartucho GBA",
        "Manual a color con guía de protagonistas (Axel / Lamia)",
        "Folleto de Banpresto Club"
      ],
      "specialEditions": [
        {
          "name": "Edición Estándar Primera Tirada",
          "detail": "Incluyó tarjeta promocional de registro y arte desplegable de los 5 mechas originales (Angelg, Soulgain, Vysaga, Ashsaviour, Laz Angriff)."
        }
      ],
      "versionDiffs": [
        "SRW A (GBA) vs SRW A Portable (PSP, 2008): La versión GBA es mucho más accesible y ágil; el remake de PSP añadió voces y gráficos HD pero disparó la dificultad y el HP de los jefes."
      ],
      "collectorNotes": "Históricamente crucial para OG: aquí debutaron Lamia Loveless, Axel Almer, Vindel Mauser, Angelg, Soulgain, Vysaga y Ashsaviour.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/9d/SRW-A_%28GBA%29.jpg/revision/latest?cb=20210108062304",
          "caption": "Portada Principal",
          "width": 500,
          "height": 320
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Titles/Super%20Robot%20Taisen%20A%20(Japan).png",
          "caption": "Pantalla de Título Real (GBA JP 2001)",
          "width": 240,
          "height": 160
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Snaps/Super%20Robot%20Taisen%20A%20(Japan).png",
          "caption": "Captura de Juego Real (GBA JP)",
          "width": 240,
          "height": 160
        }
      ],
      "synopsis": "Estreno de la franquicia en Game Boy Advance. Permite elegir entre Axel Almer o Lamia Loveless, agentes amnésicos de una dimensión paralela (Shadow-Mirror) que se ven envueltos en la guerra clásica de Gundam, Mazinger y Getter Robo.",
      "highlights": "Sistema clásico ágil ideal para partidas portátiles, 5 mechas originales seleccionables (Angelg, Soulgain, Vysaga, Ashsaviour, Laz Angriff) y rutas ramificadas rápidas.",
      "featuredSeries": "Mobile Suit Gundam, Zeta, ZZ, G Gundam, Gundam Wing, Mazinger Z, Great Mazinger, Getter Robo, Combattler V, Daimos, Zambot 3, Daitarn 3, Nadesico y Dragonar.",
      "buyingTip": "Si buscas jugabilidad equilibrada y rápida, el cartucho GBA es más amable que el remake de PSP (A Portable), que es infamemente difícil.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-r-gba",
      "consoleId": "gba",
      "console": "Game Boy Advance",
      "title": "Super Robot Wars Reversal (R)",
      "jpTitle": "スーパーロボット大戦R",
      "year": 2002,
      "rarity": "Infrecuente (CIB JP)",
      "regions": [
        "JP: 2 Ago 2002 (Banpresto)"
      ],
      "catalogCodes": [
        "AGB-ARJJ-JPN"
      ],
      "boxContents": [
        "Cartucho GBA",
        "Manual ilustrado",
        "Folletos promocionales Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Edición Estándar JP",
          "detail": "Primera entrega GBA en introducir tramas de viajes en el tiempo con Raul/Fiona y el Excellence."
        }
      ],
      "versionDiffs": [
        "Exclusivo de GBA (nunca tuvo remake oficial). Mejora notablemente los retratos y el ritmo de animaciones frente a SRW A."
      ],
      "collectorNotes": "Excelente pieza para completar el sexteto de GBA; su cartucho japonés suele conservarse a precios razonables.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/13/Super_Robot_Wars_R.jpg/revision/latest?cb=20210108074716",
          "caption": "Portada Principal",
          "width": 500,
          "height": 316
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Titles/Super%20Robot%20Taisen%20R%20(Japan).png",
          "caption": "Pantalla de Título Real (GBA JP 2002)",
          "width": 240,
          "height": 160
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Snaps/Super%20Robot%20Taisen%20R%20(Japan).png",
          "caption": "Captura de Juego Real (GBA JP)",
          "width": 240,
          "height": 160
        }
      ],
      "synopsis": "Un accidente con la máquina temporal Time Flow Engine envía al protagonista (Raul o Fiona Gureden) cinco años al pasado, dándoles la oportunidad de alterar tragedias históricas del universo mecha y detener a los villanos Duminas.",
      "highlights": "El mecha original Excellence cambia de armazón modular (Striker, Flyer, Swimmer, Lightning, Eternal) antes de cada mapa, ofreciendo gran versatilidad táctica.",
      "featuredSeries": "Gear Fighter Dendoh (debut), Nadesico: Prince of Darkness, Gundam X, G Gundam, Gundam Wing, Zeta, ZZ, Mazinger Z, Getter Robo, Combattler V, Voltes V y Zambot 3.",
      "buyingTip": "Exclusivo de GBA y relativamente accesible en estado CIB japonés; pieza indispensable para completar el sexteto GBA.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-d-gba",
      "consoleId": "gba",
      "console": "Game Boy Advance",
      "title": "Super Robot Wars Destiny (D)",
      "jpTitle": "スーパーロボット大戦D",
      "year": 2003,
      "rarity": "Raro (CIB JP)",
      "regions": [
        "JP: 8 Ago 2003 (Banpresto)"
      ],
      "catalogCodes": [
        "AGB-BDRJ-JPN"
      ],
      "boxContents": [
        "Cartucho GBA",
        "Manual ilustrado",
        "Tarjeta Banpresto / precauciones"
      ],
      "specialEditions": [
        {
          "name": "Edición Estándar JP",
          "detail": "Portada icónica con Big O, Macross 7 y los originales Joshua/Rim (Aile Chevalier / Blanche Neige)."
        }
      ],
      "versionDiffs": [
        "Exclusivo de GBA. Destaca por su elenco atrevido (Macross 7, The Big O, Megazone 23) y una dificultad táctica exigente sin mejoras exageradas."
      ],
      "collectorNotes": "Muy apreciado por coleccionistas por ser la entrega donde debutaron Joshua Radcliff y Rimiana (luego integrados en 2nd OG).",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/15/Super_Robot_Wars_D_%28boxart%29.jpg/revision/latest?cb=20130108224724",
          "caption": "Portada Principal",
          "width": 384,
          "height": 238
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Titles/Super%20Robot%20Taisen%20D%20(Japan).png",
          "caption": "Pantalla de Título Real (GBA JP 2003)",
          "width": 240,
          "height": 160
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Snaps/Super%20Robot%20Taisen%20D%20(Japan).png",
          "caption": "Captura de Juego Real (GBA JP)",
          "width": 240,
          "height": 160
        }
      ],
      "synopsis": "Ambientado en una Tierra devastada donde el cielo fue sellado por una barrera tras un cataclismo (Ruin). Los hermanos Joshua y Rimiana luchan junto a una alianza rebelde contra las fuerzas invasoras de otra dimensión.",
      "highlights": "Dificultad táctica muy pulida, sistema de cadenas de ataque y una selección de anime inusualmente madura y distinta al molde clásico de SRW.",
      "featuredSeries": "The Big O (debut), Macross 7 (debut), Megazone 23 (debut), Victory Gundam, Char’s Counterattack, Gundam Wing, Mazinger Z, Shin Getter Robo y Daltaunious.",
      "buyingTip": "Muy valorado por su plantel único (Macross 7 + The Big O). Exclusivo de GBA en japonés.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-j-gba",
      "consoleId": "gba",
      "console": "Game Boy Advance",
      "title": "Super Robot Wars Judgment (J)",
      "jpTitle": "スーパーロボット大戦J",
      "year": 2005,
      "rarity": "Raro (CIB JP)",
      "regions": [
        "JP: 15 Sep 2005 (Banpresto)"
      ],
      "catalogCodes": [
        "AGB-BJRJ-JPN"
      ],
      "boxContents": [
        "Cartucho GBA 128Mbit",
        "Manual a color",
        "Folletos promocionales Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Edición Estándar JP (Último SRW de GBA)",
          "detail": "Considerado el techo técnico y visual de toda la consola Game Boy Advance en 2D."
        }
      ],
      "versionDiffs": [
        "Exclusivo de GBA. Cuenta con una famosa traducción fan al inglés muy celebrada. Sus originales (Touya, Calvina, Granteed, Bellzelute) protagonizarían luego OG: The Moon Dwellers."
      ],
      "collectorNotes": "Imprescindible en cualquier colección GBA: animaciones con cut-ins espectaculares que rivalizan con consolas de sobremesa.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/ce/Srwjbox_front.jpg/revision/latest?cb=20120817113540",
          "caption": "Portada Principal",
          "width": 500,
          "height": 317
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/e/e9/SRW_J_1.JPG/revision/latest?cb=20130920061739",
          "caption": "Captura de Juego GBA (2005)",
          "width": 236,
          "height": 159
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Titles/Super%20Robot%20Taisen%20J%20(Japan).png",
          "caption": "Pantalla de Título Real (GBA JP 2005)",
          "width": 240,
          "height": 160
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Snaps/Super%20Robot%20Taisen%20J%20(Japan).png",
          "caption": "Captura de Juego Real (GBA JP)",
          "width": 240,
          "height": 160
        }
      ],
      "synopsis": "Última entrega de SRW en Game Boy Advance, protagonizada por Touya Shiun o Calvina Coulange al mando de prototipos avanzados frente a la invasión extraterrestre de los Fury.",
      "highlights": "Animaciones 2D espectaculares con retratos cut-in que exprimieron al límite la GBA, sistema de sub-pilotos (las 3 chicas de apoyo del Granteed/Bellzelute) y gran ritmo de combate.",
      "featuredSeries": "Gundam SEED (debut), Full Metal Panic! (debut), Tekkaman Blade, Mazinkaiser, Combattler V, Voltes V, Nadesico, Zeorymer y Brain Powerd.",
      "buyingTip": "Imprescindible en GBA. Además cuenta con una excelente traducción fan al inglés para disfrutarlo al 100%.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-1-gb",
      "consoleId": "classic",
      "console": "Game Boy (1991)",
      "title": "Super Robot Wars (Original GB)",
      "jpTitle": "スーパーロボット大戦",
      "year": 1991,
      "rarity": "Santo Grial (CIB)",
      "regions": [
        "JP: 20 Abr 1991 (Banpresto)"
      ],
      "catalogCodes": [
        "DMG-SRA (GB)"
      ],
      "boxContents": [
        "Cartucho Game Boy gris",
        "Estuche plástico protector",
        "Manual en blanco y negro",
        "Folleto Banpresto Compati Hero"
      ],
      "specialEditions": [
        {
          "name": "Remake HD Digital (2014 — Bono de SRW Z3 Jigoku-hen)",
          "detail": "Rehecho por completo en HD para PS3/PS Vita como código de regalo en la primera tirada de SRW Z3."
        }
      ],
      "versionDiffs": [
        "GB (1991) no tenía pilotos humanos (los mechas hablaban solos) y permitía \"Persuadir\" enemigos para reclutarlos. El remake HD de 2014 modernizó gráficos y añadió 2º bucle."
      ],
      "collectorNotes": "La piedra angular donde nació toda la franquicia en abril de 1991. Una caja de cartón en buen estado sin dobleces es un tesoro de museo.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/2d/SuperRobotWarsGB.png/revision/latest?cb=20171221013256",
          "caption": "Portada Principal",
          "width": 500,
          "height": 574
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Titles/Super%20Robot%20Taisen%20(Japan).png",
          "caption": "Pantalla de Título Original (Game Boy 1991)",
          "width": 160,
          "height": 144
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Snaps/Super%20Robot%20Taisen%20(Japan).png",
          "caption": "Captura Real del Cartucho Original (GB 1991)",
          "width": 160,
          "height": 144
        },
        {
          "url": "./assets/museum/classic/srw1-gb-manual-cover.jpg",
          "caption": "Manual Oficial Original (Game Boy 1991 · DMG-SZJ · Escaneo 600 DPI)",
          "width": 293,
          "height": 404
        },
        {
          "url": "./assets/museum/classic/srw1-gb-manual-story.jpg",
          "caption": "Interior del Manual 1991: Introducción e Ilustración Clásica (600 DPI)",
          "width": 293,
          "height": 404
        }
      ],
      "synopsis": "El juego que dio origen a todo el género en abril de 1991. Reúne a Gundam, Mazinger Z y Getter Robo sin pilotos humanos —los propios robots son personajes conscientes— para frenar al tirano Gilgilgan.",
      "highlights": "Mecánica única de \"Persuasión\" para reclutar enemigos en el campo de batalla y evolución directa de unidades en mitad de la campaña.",
      "featuredSeries": "Trinidad fundacional de la saga: Mobile Suit Gundam (UC), Mazinger Z / Great Mazinger y Getter Robo / Getter Robo G.",
      "buyingTip": "Pieza de museo obligada en Game Boy (1991). Si quieres jugarlo cómodamente, el remake HD de PS3/Vita (2014) moderniza por completo la experiencia.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-2-nes",
      "consoleId": "classic",
      "console": "Famicom / NES",
      "title": "2nd Super Robot Wars",
      "jpTitle": "第2次スーパーロボット大戦",
      "year": 1991,
      "rarity": "Raro (CIB Famicom)",
      "regions": [
        "JP: 29 Dic 1991 (Famicom)",
        "Remakes: GB (2G, 1995), PS1 (Complete Box, 1999), GBA (Famicom Mini / Bono GC, 2004)"
      ],
      "catalogCodes": [
        "SHVC/FC-B2 (Famicom)",
        "AGB-F2RJ-JPN (GBA Bono)"
      ],
      "boxContents": [
        "Cartucho Famicom",
        "Manual ilustrado (incluye debut de Masaki y Cybuster)",
        "Bandeja plástica"
      ],
      "specialEditions": [
        {
          "name": "Versión GBA Promocional (Regalo de SRW GC, 2004)",
          "detail": "Edición ultra rara en cartucho GBA entregada por sorteo/reserva de SRW GC en Japón; hoy es uno de los cartuchos más caros de toda la saga.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/1f/2nd_Super_Robot_Wars_GBA.png/revision/latest?cb=20171221180846",
              "caption": "Edición Promocional GBA (Bono GC 2004)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Famicom (1991) inauguró el universo original con Masaki Andoh, Cybuster, Bian Zoldark (Valsion) y Shu Shirakawa (Granzon).",
        "PS1 Complete Box (1999) rehizo gráficos y sonido en 32-bit."
      ],
      "collectorNotes": "Si ves la edición promocional de 2nd SRW para GBA en caja blanca con el sello de GameCube, estás ante uno de los santos griales más caros del coleccionismo SRW.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/d/db/FCsrw2.jpg/revision/latest?cb=20110211235221",
          "caption": "Caja Famicom Original (1991)",
          "width": 654,
          "height": 541
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/1f/2nd_Super_Robot_Wars_GBA.png/revision/latest?cb=20171221180846",
          "caption": "Edición Promocional GBA (Bono GC 2004)",
          "width": 348,
          "height": 450
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/b5/2nd_Super_Robot_Wars_PS1.png/revision/latest?cb=20171221180643",
          "caption": "Remake PS1 Complete Box (1999)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Famicom%20Mini%20-%20Dai-2-ji%20Super%20Robot%20Taisen%20(Japan)%20(Promo).png",
          "caption": "Edición Promocional Rara: Famicom Mini SRW 2 (GBA Promo JP)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Boxarts/Dai-2-ji%20Super%20Robot%20Taisen%20G%20(Japan).png",
          "caption": "Remake Portátil: Dai-2-ji Super Robot Taisen G (Game Boy 1995)",
          "width": 512,
          "height": 512
        },
        {
          "url": "./assets/museum/classic/srw2-fc-boxback.jpg",
          "caption": "Contraportada Física Original (Famicom 1991 · BAP-N9 · 300 DPI)",
          "width": 603,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/srw2-fc-cart.jpg",
          "caption": "Cartucho Físico Original Famicom (1991 · Banpresto · 300 DPI)",
          "width": 1100,
          "height": 741
        }
      ],
      "synopsis": "Segunda entrega histórica donde nace la narrativa seria de Super Robot Wars y debutan los primeros personajes 100% originales de Banpresto: Masaki Andoh (Cybuster), Bian Zoldark (Valsion) y Shu Shirakawa (Granzon).",
      "highlights": "Estableció el formato de pilotos humanos dentro de los mechas, facción Divine Crusaders y mapas tácticos por capítulos.",
      "featuredSeries": "Gundam (UC), Mazinger Z, Great Mazinger, Getter Robo y el nacimiento oficial del universo Original Generation (Cybuster, Valsion, Granzon).",
      "buyingTip": "La versión Famicom es un clásico asequible; el cartucho promocional de GBA (2004, bono de SRW GC) es uno de los mayores Santos Griales de toda la historia de SRW.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-3-snes",
      "consoleId": "classic",
      "console": "Super Famicom (SNES)",
      "title": "3rd Super Robot Wars",
      "jpTitle": "第3次スーパーロボット大戦",
      "year": 1993,
      "rarity": "Muy Buscado (CIB SFC)",
      "regions": [
        "JP: 23 Jul 1993 (Banpresto · SFC)",
        "JP: 10 Jun 1999 (PS1 · Complete Box)"
      ],
      "catalogCodes": [
        "SHVC-RT (SFC · JP)",
        "SLPS-02070 (PS1 Complete Box)"
      ],
      "boxContents": [
        "Cartucho Super Famicom 12 Mbit con batería de guardado SRAM",
        "Manual a todo color ilustrado (SHVC-RT) con fichas de pilotos y tabla de Spirit Commands",
        "Bandeja plástica interior, folleto de precauciones y tarjeta de encuesta Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Super Robot Wars Complete Box (PS1 · 1999)",
          "detail": "Remake íntegro con motor de SRW F/F Final junto a SRW 2 y SRW EX + Disc 2 \"History of Super Robot Wars\"."
        }
      ],
      "versionDiffs": [
        "SFC (1993) vs PS1 Complete Box (1999): La versión original de Super Famicom es famosa por su altísima dificultad, su banda sonora chiptune SPC700 legendaria y ser el primer título con rutas ramificadas y finales secretos (Ragnarok contra Neo Granzon)."
      ],
      "collectorNotes": "Primer título de Super Robot Wars en Super Famicom y punto de inflexión comercial de la saga. Un ejemplar CIB con la caja vertical intacta y sin decoloración solar en el lomo es pieza obligatoria de la era de 16 bits.",
      "images": [
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Super%20Nintendo%20Entertainment%20System/Named_Boxarts/Dai-3-ji%20Super%20Robot%20Taisen%20(Japan)%20(Rev%201).png",
          "caption": "Portada Oficial Super Famicom (1993 · SHVC-RT)",
          "width": 512,
          "height": 900
        },
        {
          "url": "./assets/museum/classic/srw3-sfc-boxfront.jpg",
          "caption": "Caja Física Desplegada — Cara Frontal (SHVC-RT · 1200 DPI)",
          "width": 508,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/srw3-sfc-boxback.jpg",
          "caption": "Contraportada Física Original (Super Famicom 1993 · 1200 DPI)",
          "width": 511,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/srw3-sfc-cart.jpg",
          "caption": "Cartucho Físico Original Super Famicom (SHVC-RT · 1200 DPI)",
          "width": 1100,
          "height": 738
        },
        {
          "url": "./assets/museum/classic/srw3-sfc-manual-cover.jpg",
          "caption": "Portada del Manual Oficial Original (SFC 1993)",
          "width": 362,
          "height": 629
        }
      ],
      "synopsis": "Tercera entrega de la Saga Clásica de Divine Crusaders y primer salto de la franquicia a los 16 bits de Super Famicom. Introduce a los alienígenas Inspectores (Mekibos, Wendolo, Vigagi), el sistema de mejoras de unidades, rutas ramificadas y el temible escenario secreto final contra el Neo Granzon de Shu Shirakawa.",
      "highlights": "Debut de los Inspectores, debut de Combattler V, Reideen y Daitarn 3, primer SRW con mejoras de estadísticas y secretos de ruta que definieron la fórmula moderna.",
      "featuredSeries": "Mobile Suit Gundam (0079, Z, ZZ, 0080, 0083, CCA, F91), Mazinger Z, Great Mazinger, Grendizer, Getter Robo / G, Combattler V, Raideen, Daitarn 3 y Masou Kishin (Cybuster / Granzon).",
      "buyingTip": "En Japón aún se consiguen cartuchos sueltos económicos, pero las copias CIB en buen estado han subido constantemente. Revisa siempre que la etiqueta del cartucho SHVC-RT no tenga manchas amarillentas.",
      "language": "Japonés (cuenta con parche de traducción completa al inglés por Aeon Genesis)."
    },
    {
      "id": "srw-ex-snes",
      "consoleId": "classic",
      "console": "Super Famicom (SNES)",
      "title": "Super Robot Wars EX",
      "jpTitle": "スーパーロボット大戦EX",
      "year": 1994,
      "rarity": "Buscado (CIB SFC)",
      "regions": [
        "JP: 25 Mar 1994 (Banpresto · SFC)",
        "JP: 10 Jun 1999 (PS1 · Complete Box)"
      ],
      "catalogCodes": [
        "SHVC-E6 (SFC · JP)",
        "SLPS-02070 (PS1 Complete Box)"
      ],
      "boxContents": [
        "Cartucho Super Famicom 16 Mbit con batería SRAM",
        "Manual oficial ilustrado (SHVC-E6) con mapas de La Gias y fichas de los Masou Kishin",
        "Bandeja interior y folletos originales de Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Super Robot Wars Complete Box (PS1 · 1999)",
          "detail": "Incluye el remake completo de las tres rutas de EX (Masaki, Lune y Shu) con gráficos mejorados y voces."
        }
      ],
      "versionDiffs": [
        "Único juego clásico de la era SFC ambientado íntegramente en el mundo subterráneo de La Gias, con 3 campañas seleccionables (Masaki, Lune y la icónica ruta jugable de Shu Shirakawa / Granzon)."
      ],
      "collectorNotes": "Pieza clave para fans de Masou Kishin y Original Generation: aquí se consolida la mitología de La Gias, Valsione, Neo Granzon y los Señores Elementales.",
      "images": [
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Super%20Nintendo%20Entertainment%20System/Named_Boxarts/Super%20Robot%20Taisen%20EX%20(Japan).png",
          "caption": "Portada Oficial Super Famicom (1994 · SHVC-E6)",
          "width": 512,
          "height": 900
        },
        {
          "url": "./assets/museum/classic/srwex-sfc-boxfront.jpg",
          "caption": "Caja Física Desplegada — Cara Frontal (SHVC-E6 · 300 DPI)",
          "width": 533,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/srwex-sfc-boxback.jpg",
          "caption": "Contraportada Física Original (Super Famicom 1994 · 300 DPI)",
          "width": 533,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/srwex-sfc-cart.jpg",
          "caption": "Cartucho Físico Original Super Famicom (SHVC-E6 · 300 DPI)",
          "width": 1100,
          "height": 762
        }
      ],
      "synopsis": "Capítulo puente entre SRW 3 y SRW 4 ambientado en el reino subterráneo de La Gias. Permite jugar tres campañas independientes —Masaki Andoh (Cybuster), Lune Zoldark (Valsione) y el propio Shu Shirakawa (Granzon)— mientras mechas de la superficie son invocados en medio de una guerra civil mágica.",
      "highlights": "Tres campañas paralelas con diferente nivel de dificultad, primera vez que Shu Shirakawa y el Granzon protagonizan su propia campaña, y debut de Aura Battler Dunbine y GoShogun.",
      "featuredSeries": "Masou Kishin (Cybuster, Valsione, Granzon, Zamzeed, Granveil, Gaddess), Aura Battler Dunbine, Gundam (Z, ZZ, CCA, F91), Mazinger / Great / Grendizer, Getter Robo y GoShogun.",
      "buyingTip": "Asegúrate de buscar una caja vertical SHVC-E6 sin dobleces en las solapas superiores; suele cotizarse ligeramente por debajo de SRW 3 y 4 pero es cada vez más escasa en estado mint.",
      "language": "Japonés (parche de traducción parcial/menús disponible en comunidad)."
    },
    {
      "id": "srw-4-snes",
      "consoleId": "classic",
      "console": "Super Famicom (SNES)",
      "title": "4th Super Robot Wars",
      "jpTitle": "第4次スーパーロボット大戦",
      "year": 1995,
      "rarity": "Infrecuente (CIB SFC)",
      "regions": [
        "JP: 17 Mar 1995 (SFC)",
        "PS1: 4th SRW S (26 Ene 1996)"
      ],
      "catalogCodes": [
        "SHVC-P-A4RJ (SFC)",
        "SLPS-00196 (PS1 4th S)"
      ],
      "boxContents": [
        "Cartucho Super Famicom",
        "Manual grueso a color",
        "Mapa/guía rápida de sistemas"
      ],
      "specialEditions": [
        {
          "name": "4th Super Robot Wars S (PS1, 1996)",
          "detail": "Versión \"Scramble\" para PlayStation con cinemáticas FMV, música en calidad CD y doblaje de voces por primera vez en la saga principal.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/95/Super_Robot_Wars_4_S.png/revision/latest?cb=20180116161906",
              "caption": "Caja PS1: 4th SRW S (1996)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Introdujo a los protagonistas personalizables originales (Irm, Ring, etc.) y a los icónicos Huckebein y Grungust."
      ],
      "collectorNotes": "Imprescindible por marcar el nacimiento del Huckebein y el Grungust. La versión PS1 (4th S) es económica y muy disfrutable.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/6/6a/SFCSRW4.jpg/revision/latest?cb=20110211235405",
          "caption": "Caja Super Famicom (1995)",
          "width": 300,
          "height": 534
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/95/Super_Robot_Wars_4_S.png/revision/latest?cb=20180116161906",
          "caption": "Caja PS1: 4th SRW S (1996)",
          "width": 640,
          "height": 651
        },
        {
          "url": "./assets/museum/classic/srw4-sfc-boxback.jpg",
          "caption": "Contraportada Física Original (Super Famicom 1995 · SHVC-AR4J · 300 DPI)",
          "width": 533,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/srw4-sfc-cart.jpg",
          "caption": "Cartucho Físico Original Super Famicom (1995 · 300 DPI)",
          "width": 1100,
          "height": 762
        }
      ],
      "synopsis": "Clímax de la tetralogía clásica de Super Famicom (2nd, 3rd, EX y 4th). Permite crear un protagonista original eligiendo entre ruta Real Robot (Huckebein) o Super Robot (Grungust) frente a los alienígenas Guest y los Inspectores.",
      "highlights": "Introdujo la personalización de protagonista, las rutas Real/Super y el salto de escala a campañas largas con decenas de secretos.",
      "featuredSeries": "Gundam (hasta F91 y 0083), Dunbine, L-Gaim, Dancouga, Daimos, Combattler V, Mazinger, Getter, Zambot 3, Daitarn 3 y debut de Huckebein y Grungust.",
      "buyingTip": "Para coleccionar, el cartucho SFC es icónico; para jugar, 4th SRW S de PlayStation añade doblaje de voces y música CD.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-alpha-ps1",
      "consoleId": "classic",
      "console": "PlayStation / Dreamcast",
      "title": "Super Robot Wars Alpha",
      "jpTitle": "スーパーロボット大戦α",
      "year": 2000,
      "rarity": "Infrecuente (Estándar) / Raro (Limited)",
      "regions": [
        "JP: 25 May 2000 (PS1)",
        "Dreamcast: SRW Alpha for Dreamcast (30 Ago 2001)"
      ],
      "catalogCodes": [
        "SLPS-02528 (PS1)",
        "T-20601M (Dreamcast)"
      ],
      "boxContents": [
        "Disco CD-ROM",
        "Manual a color",
        "Obi strip (faja lateral japonesa)",
        "Tarjeta de registro"
      ],
      "specialEditions": [
        {
          "name": "SRW Alpha Limited Edition (PS1)",
          "detail": "Caja especial plateada con reloj de bolsillo / llavero metálico, libro de arte y CD extra.",
          "images": [
            {
              "url": "./assets/museum/srw-alpha-ps1_ed_CZsAAeSwLrlpwj1F.webp",
              "caption": "Limited Edition PS1 Completa: Caja Plateada, Juego, Manuales y Figuras Metálicas"
            }
          ]
        },
        {
          "name": "SRW Alpha for Dreamcast (2001)",
          "detail": "Rehecho con modelos 3D poligonales en batalla y dificultad reajustada.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/20/SRW-Alpha_%28Dreamcast%29.jpg/revision/latest?cb=20210119071710",
              "caption": "Caja Dreamcast 3D (2001)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "PS1 revolucionó para siempre la franquicia con animaciones 2D dinámicas completas y el debut del SRX, Huckebein Mk-II/III, Ryukooh y la narrativa moderna.",
        "Dreamcast sustituyó los sprites 2D por polígonos 3D y añadió ataques combinados."
      ],
      "collectorNotes": "El título más vendido de toda la historia de Super Robot Wars. Conservarlo con su Obi Strip original de PS1 le da un valor extra.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/e/e9/SRW-Alpha_%28PS%29.jpg/revision/latest?cb=20210119071708",
          "caption": "Caja PlayStation (2000)",
          "width": 960,
          "height": 960
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/20/SRW-Alpha_%28Dreamcast%29.jpg/revision/latest?cb=20210119071710",
          "caption": "Caja Dreamcast 3D (2001)",
          "width": 1400,
          "height": 1400
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Super%20Robot%20Taisen%20Alpha%20(Japan)%20(Limited%20Edition).png",
          "caption": "Caja Edición Limitada (PS1 Limited Edition · 10 Llaveros Metálicos)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Titles/Super%20Robot%20Taisen%20Alpha%20(Japan).png",
          "caption": "Pantalla de Título Original (PS1 2000)",
          "width": 320,
          "height": 240
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Super%20Robot%20Taisen%20Alpha%20(Japan).png",
          "caption": "Captura Real en Hardware PS1",
          "width": 320,
          "height": 240
        }
      ],
      "synopsis": "Reinicio monumental de la continuidad que catapultó a Super Robot Wars al estrellato comercial. Combina decenas de series legendarias con una trama original ambiciosa protagonizada por el equipo SRX, Huckebein Mk-II y el Imperio Balmar.",
      "highlights": "Introdujo animaciones de batalla fluidas en 2D con sprites completos y el sistema de Skill Points (Battle Mastery) que definiría toda la era moderna.",
      "featuredSeries": "Evangelion, Macross, Gunbuster, Giant Robo, Gundam Wing, Zeta/ZZ/CCA, Mazinger, Shin Getter, Combattler V, Voltes V, Dunbine y debut del SRX moderno.",
      "buyingTip": "La edición estándar de PS1 con Obi Strip es muy accesible; la Limited Edition plateada con figuras metálicas es una pieza de colección muy vistosa.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-alpha-gaiden",
      "consoleId": "classic",
      "console": "PlayStation",
      "title": "Super Robot Wars Alpha Gaiden",
      "jpTitle": "スーパーロボット大戦α外伝",
      "year": 2001,
      "rarity": "Infrecuente (CIB con Obi)",
      "regions": [
        "JP: 29 Mar 2001 (Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-03147"
      ],
      "boxContents": [
        "Disco PS1",
        "Manual a color",
        "Obi strip"
      ],
      "specialEditions": [
        {
          "name": "Alpha Gaiden Limited Box",
          "detail": "Incluía caja coleccionista, set de postales metálicas y enciclopedia oficial de unidades."
        },
        {
          "name": "Shokai Genteiban / Limited Box (PS1 · 2001)",
          "detail": "Caja especial con funda transparente, Illustration Board exclusivo, carpeta de anillas oficial (Tokusei Binder), estuche protector de Memory Card y pegatinas temáticas de PS1."
        }
      ],
      "versionDiffs": [
        "Introdujo el sistema de Support Attack / Support Defend moderno y el debut de Sanger Zonvolt (Grungust Type-0) y Wodan Ymir (Thrudgelmir)."
      ],
      "collectorNotes": "Muy querido por su traducción fan completa al inglés y por su ambientación post-apocalíptica.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/7/71/SRW_Alpha_Gaiden.jpg/revision/latest?cb=20260817163849",
          "caption": "Portada Principal",
          "width": 771,
          "height": 720
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Super%20Robot%20Taisen%20Alpha%20Gaiden%20(Japan)%20(Shokai%20Genteiban).png",
          "caption": "Edición Limitada Shokai Genteiban (PS1 2001 · Caja Especial con Carpeta y Art Board)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Super%20Robot%20Taisen%20Alpha%20Gaiden%20(Japan)%20(Premium%20Edition).png",
          "caption": "Variante Premium Edition (PS1 JP)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Titles/Super%20Robot%20Taisen%20Alpha%20Gaiden%20(Japan%2C%20Asia).png",
          "caption": "Pantalla de Título Original (PS1 2001)",
          "width": 320,
          "height": 240
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Super%20Robot%20Taisen%20Alpha%20Gaiden%20(Japan%2C%20Asia).png",
          "caption": "Captura Real en Hardware PS1",
          "width": 320,
          "height": 240
        }
      ],
      "synopsis": "Secuela directa de SRW Alpha en la que el equipo protagonista es arrojado a un futuro lejano y desolado de la Tierra (la era de Turn A Gundam y Xabungle), enfrentando a los Ancestors y al misterioso Sanger Zonvolt.",
      "highlights": "Introdujo el sistema moderno de Support Attack / Support Defend y los contadores de Bazaar para comprar unidades/partes entre misiones.",
      "featuredSeries": "Turn A Gundam (debut), Gundam X, Xabungle, Braiger, Mazinger, Getter, Combattler V, Voltes V, Macross Plus y debut de Sanger Zonvolt y Wodan Ymir.",
      "buyingTip": "Muy recomendable tanto para coleccionar en PS1 como para jugar gracias a su célebre traducción fan completa al inglés.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-compact2-ws",
      "consoleId": "classic",
      "console": "WonderSwan",
      "title": "Super Robot Wars Compact 2 (Partes 1, 2 y 3)",
      "jpTitle": "スーパーロボット大戦COMPACT2",
      "year": 2000,
      "rarity": "Raro (Trilogía CIB)",
      "regions": [
        "JP: Parte 1 (Mar 2000), Parte 2 (Sep 2000), Parte 3 (Ene 2001)"
      ],
      "catalogCodes": [
        "SWJ-BPR002 / 003 / 004"
      ],
      "boxContents": [
        "3 cartuchos independientes WonderSwan (blanco y negro)",
        "3 cajas y manuales separados"
      ],
      "specialEditions": [
        {
          "name": "Trilogía Completa (Tierra / Espacio / Galaxia)",
          "detail": "Conservar las tres partes en caja con sus bandejas es una hazaña de coleccionismo retro portátil."
        }
      ],
      "versionDiffs": [
        "Aquí debutaron Kyosuke Nanbu, Excellen Browning, Alteisen, Weissritter y los Einst. Fue remasterizado y unificado en PS2 como SRW Impact (2002)."
      ],
      "collectorNotes": "El verdadero origen del ATX Team. Muchos fans de OG desconocen que Kyosuke y Excellen nacieron en la portátil monocroma de Bandai.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/9f/SRW_Compact_2_%28Part_1%29.jpg/revision/latest?cb=20210112084930",
          "caption": "Parte 1: Earth Crisis (Mar 2000)",
          "width": 311,
          "height": 384
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/c7/SRW_Compact_2_%28Part_2%29.jpg/revision/latest?cb=20210112084932",
          "caption": "Parte 2: Space Crisis (Sep 2000)",
          "width": 305,
          "height": 384
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/2b/SRW_Compact_2_%28Part_3%29.jpg/revision/latest?cb=20210112084933",
          "caption": "Parte 3: Galaxy Crisis (Ene 2001)",
          "width": 307,
          "height": 384
        }
      ],
      "synopsis": "Trilogía épica lanzada en tres cartuchos independientes para WonderSwan (Earth Crisis, Space Crisis y Galaxy Crisis) que presentó por primera vez a Kyosuke Nanbu, Excellen Browning, el Alteisen, el Weissritter y los Einst.",
      "highlights": "Estructura en tres partes con transferencia de datos entre cartuchos y combate portátil ágil en blanco y negro.",
      "featuredSeries": "Gundam (UC y G Gundam), Dunbine, Dancouga, Tobikage, Daitarn 3, Machine Robo, Mazinger, Getter y el nacimiento del ATX Team.",
      "buyingTip": "Conseguir las 3 cajas independientes (Part 1, Part 2 y Part 3) en estado CIB es un logro mayor del coleccionismo portátil japonés.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-ogs-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2",
      "title": "Super Robot Wars OG: Original Generations",
      "jpTitle": "スーパーロボット大戦OG ORIGINAL GENERATIONS",
      "year": 2007,
      "rarity": "Infrecuente (CIB) / Raro (Original Box)",
      "regions": [
        "JP: 28 Jun 2007 (Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-25733"
      ],
      "boxContents": [
        "DVD-ROM PS2",
        "Manual a color",
        "Folleto promocional Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Edición Reserva JP (Official Perfect File Preview)",
          "detail": "Incluyó cuadernillo especial de arte y entrevistas sobre el salto de GBA a PS2."
        }
      ],
      "versionDiffs": [
        "Unifica OG1 y OG2 de GBA en un solo disco con gráficos 2D de alta definición, doblaje completo, Twin Battle System, nuevos mechas (ART-1, Wildraubtier Schnabel) y el epílogo jugable OG2.5."
      ],
      "collectorNotes": "El referente obligado para comparar contra los cartuchos de GBA. Un imprescindible absoluto en la estantería de cualquier fan de OG.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/3/30/SRW-OGs_%28PS2_cover%29.jpg/revision/latest?cb=20210128050735",
          "caption": "Portada Principal",
          "width": 675,
          "height": 960
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Super%20Robot%20Taisen%20OG%20-%20Original%20Generations%20(Japan%2C%20Korea).png",
          "caption": "Caja Oficial PS2 (NTSC-J · Edición 15º Aniversario 2007)",
          "width": 512,
          "height": 720
        }
      ],
      "synopsis": "Remake definitivo para PlayStation 2 que reúne OG1 y OG2 de GBA en un solo disco con gráficos 2D redibujados, doblaje completo de voces y un tercer arco inédito llamado OG2.5.",
      "highlights": "Introduce el Twin Battle System (parejas de unidades en el mapa), nuevas unidades como ART-1 y animaciones consideradas entre las mejores de la era PS2.",
      "featuredSeries": "Todo el elenco de OG1 y OG2 más incorporaciones tempranas de OG Gaiden (Cry Wolves, ART-1, Folka).",
      "buyingTip": "Imprescindible en PS2 y cuenta con parche fan completo al inglés. Perfecto para contrastar en vitrina junto a los cartuchos de GBA.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-ogg-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2",
      "title": "Super Robot Wars OG Gaiden",
      "jpTitle": "スーパーロボット大戦OG外伝",
      "year": 2007,
      "rarity": "Infrecuente (CIB JP)",
      "regions": [
        "JP: 27 Dic 2007 (Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-25836"
      ],
      "boxContents": [
        "DVD-ROM PS2",
        "Manual a color",
        "Folleto de cartas/merchandising OG"
      ],
      "specialEditions": [
        {
          "name": "OG Gaiden Deluxe / Bono Reserva",
          "detail": "Incluía el DVD especial \"Original Generation Chronicle\" en tiendas seleccionadas."
        }
      ],
      "versionDiffs": [
        "Continúa directamente OG2.5 incorporando SRW Compact 3 (Folka / Ialdabaoth), SRW R (Raul / Excellence) y el modo de combate de cartas Shuffle Battler."
      ],
      "collectorNotes": "Puente directo entre OG2/OGs y 2nd OG de PS3; añade a Compatible Kaiser y al equipo Cry Wolves.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/11/Super_Robot_Taisen_Original_Generation_Gaiden_box.jpg/revision/latest?cb=20120817113950",
          "caption": "Portada Principal",
          "width": 640,
          "height": 920
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Super%20Robot%20Taisen%20OG%20Gaiden%20(Japan%2C%20Korea).png",
          "caption": "Caja Oficial PS2 (NTSC-J · 2007)",
          "width": 512,
          "height": 720
        }
      ],
      "synopsis": "Expansión directa de OGs que continúa el epílogo OG2.5, integrando las historias originales de SRW Compact 3 (Shura / Ialdabaoth), SRW R (Excellence) y Fighter Roar (Compatible Kaiser).",
      "highlights": "Incluye el modo de juego de cartas táctico \"Shuffle Battler\" y batallas memorables contra los guerreros Shura y Dark Brain.",
      "featuredSeries": "Elenco completo de OG más Compatible Kaiser, Folka Albark (Ialdabaoth), Raul/Fiona (Excellence) y el equipo Cry Wolves.",
      "buyingTip": "Fácil de encontrar en Japón a precio razonable; indispensable para completar el díptico OG de PS2.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-impact-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2",
      "title": "Super Robot Wars Impact",
      "jpTitle": "スーパーロボット大戦IMPACT",
      "year": 2002,
      "rarity": "Común (JP)",
      "regions": [
        "JP: 28 Mar 2002 (Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-25101"
      ],
      "boxContents": [
        "DVD-ROM PS2",
        "Manual a color"
      ],
      "specialEditions": [
        {
          "name": "Edición PlayStation 2 The Best",
          "detail": "Reedición económica con portada plateada/amarilla."
        }
      ],
      "versionDiffs": [
        "Remake integral de los 3 juegos de Compact 2 (WonderSwan) con más de 100 escenarios, voces y el debut oficial de Alteisen Riese, Rein Weissritter y Alfimi."
      ],
      "collectorNotes": "Famoso por ser uno de los SRW más largos jamás publicados (más de 100 mapas).",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/d/de/Super_Robot_Wars_Impact.jpg/revision/latest?cb=20210106071653",
          "caption": "Portada Principal",
          "width": 400,
          "height": 567
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Super%20Robot%20Taisen%20Impact%20(Japan)%20(Genteiban).png",
          "caption": "Caja Edición Limitada Genteiban (PS2 2002)",
          "width": 512,
          "height": 720
        }
      ],
      "synopsis": "Remake masivo para PS2 que unifica los tres juegos de Compact 2 en una sola campaña titánica de más de 100 escenarios, con voces completas y el debut del Alteisen Riese, Rein Weissritter y Alfimi.",
      "highlights": "Una de las campañas más extensas de la franquicia con sistema de escenas interconectadas y gran desafío táctico.",
      "featuredSeries": "Todo el plantel de Compact 2 más Nadesico, G Gundam, Dancouga, Tobikage, Machine Robo, Alteisen Riese y Rein Weissritter.",
      "buyingTip": "Muy económico en PS2; ideal para coleccionistas que buscan el origen en consola de sobremesa del Alteisen Riese.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-alpha2-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2",
      "title": "2nd Super Robot Wars Alpha",
      "jpTitle": "第2次スーパーロボット大戦α",
      "year": 2003,
      "rarity": "Común (JP)",
      "regions": [
        "JP: 27 Mar 2003 (Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-25236"
      ],
      "boxContents": [
        "DVD-ROM PS2",
        "Manual a color con fichas de los 4 protagonistas"
      ],
      "specialEditions": [
        {
          "name": "Edición Limitada (Bono Reserva)",
          "detail": "Incluía folleto de ilustraciones de los 4 protagonistas (Kusuha, Arado, Ibis, Sanger)."
        },
        {
          "name": "Genteiban Collection Figure Box (PS2 · 2003)",
          "detail": "Caja coleccionista de gran tamaño que incluye 4 mini-figuras exclusivas de los mechas protagonistas originales: Dygenguard, Giganscudo, Astelion y Cerberus."
        }
      ],
      "versionDiffs": [
        "Introdujo el sistema de escuadrones (Squad System) y el debut en gloria absoluta de Dygenguar, Aussenseiter, Wildwurger, Wildfalken, Astelion y Altairion."
      ],
      "collectorNotes": "Joya clave para entender el origen de medio elenco de OG2 GBA.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/d/d8/Srwa2_box.jpg/revision/latest?cb=20120817114304",
          "caption": "Portada Principal",
          "width": 640,
          "height": 908
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Dai-2-ji%20Super%20Robot%20Taisen%20Alpha%20(Japan)%20(Genteiban%20Collection%20Figure%20Box).png",
          "caption": "Edición Limitada: Collection Figure Box (Incluye 4 Figuras: Dygenguard, Giganscudo, Astelion y Cerberus)",
          "width": 512,
          "height": 720
        }
      ],
      "synopsis": "Segunda entrega principal de la trilogía Alpha, protagonizada por 4 rutas seleccionables (Kusuha, Arado, Ibis y Sanger) frente a la amenaza del Imperio Balmar y los invasores de GaoGaiGar y Brain Powerd.",
      "highlights": "Estrena el Squad System (escuadrones de hasta 4 mechas por casilla) y las inolvidables animaciones de debut de Dygenguar y Aussenseiter.",
      "featuredSeries": "GaoGaiGar (debut), Brain Powerd, Gundam (UC / F91 / Crossbone), Mazinkaiser, Shin Getter, Combattler V, Voltes V, Dygenguar, Wildwurger y Astelion.",
      "buyingTip": "Clave para los fans de OG2: gran parte de los mechas estrella de OG2 debutaron aquí en PS2.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-alpha3-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2",
      "title": "3rd Super Robot Wars Alpha",
      "jpTitle": "第3次スーパーロボット大戦α 終焉の銀河へ",
      "year": 2005,
      "rarity": "Infrecuente (CIB JP)",
      "regions": [
        "JP: 28 Jul 2005 (Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-25537"
      ],
      "boxContents": [
        "DVD-ROM PS2",
        "Manual grueso a color",
        "Folletos Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Edición Primera Tirada",
          "detail": "Incluyó guía desplegable de sistemas de escuadrón y portada con Dis Astranagant y Banpreios."
        },
        {
          "name": "Super Robot Wars Alpha Premium Edition Box (2005)",
          "detail": "Aunque Alpha 3 no tuvo caja de figuras individual, Banpresto lanzó el cofre Alpha Premium Edition (con Alpha 1, Alpha Gaiden, Alpha 2, Alpha History Book y libreta) diseñado con un hueco exacto para insertar tu copia física de Alpha 3."
        }
      ],
      "versionDiffs": [
        "Cierre monumental de la saga Alpha con el elenco más épico de PS2 (Ideon, GaoGaiGar Final, Gunbuster, Evangelion, Banpreios, Dis Astranagant)."
      ],
      "collectorNotes": "Considerado por muchos veteranos el mejor SRW clásico de sobremesa de todos los tiempos.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/3/3f/Alpha3poster.jpg.jpg/revision/latest?cb=20220803193726",
          "caption": "Portada Principal",
          "width": 229,
          "height": 326
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Titles/Dai-3-ji%20Super%20Robot%20Taisen%20Alpha%20-%20Shuuen%20no%20Ginga%20e%20(Japan).png",
          "caption": "Pantalla de Título Oficial (PS2 2005)",
          "width": 640,
          "height": 448
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Snaps/Dai-3-ji%20Super%20Robot%20Taisen%20Alpha%20-%20Shuuen%20no%20Ginga%20e%20(Japan).png",
          "caption": "Captura Real de Combate (PS2 2005)",
          "width": 640,
          "height": 448
        }
      ],
      "synopsis": "Desenlace colosal de la saga Alpha que reúne el mayor elenco de super robots y real robots de PlayStation 2 para enfrentarse al destino final de la galaxia.",
      "highlights": "Perfecciona el Squad System con ataques de escuadrón masivos, 4 protagonistas (Cobray, Touma, Selena, Kusuha) y momentos musicales irrepetibles.",
      "featuredSeries": "GaoGaiGar Final, Gundam SEED, Virtual-On, Ideon, Gunbuster, Evangelion EoE, Macross 7, Banpreios y Dis Astranagant.",
      "buyingTip": "Uno de los títulos más rejugables y queridos de PS2; muy recomendable en primera tirada japonesa.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-mx-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2 / PSP",
      "title": "Super Robot Wars MX",
      "jpTitle": "スーパーロボット大戦MX",
      "year": 2004,
      "rarity": "Común (PS2) / Infrecuente (MX Portable PSP)",
      "regions": [
        "JP: 27 May 2004 (PS2)",
        "PSP: SRW MX Portable (29 Dic 2005)"
      ],
      "catalogCodes": [
        "SLPS-25372 (PS2)",
        "ULJS-00041 (PSP)"
      ],
      "boxContents": [
        "DVD PS2 o UMD PSP",
        "Manual ilustrado"
      ],
      "specialEditions": [
        {
          "name": "SRW MX Portable (PSP)",
          "detail": "Port completo a PSP con dificultad aumentada y corrección de bugs menores."
        }
      ],
      "versionDiffs": [
        "Debut de Hugo Medio, Aqua Centrum, Cerberus y Garmraid (que luego llegarían a 2nd OG). Destaca por incluir RahXephon, Evangelion y G Gundam."
      ],
      "collectorNotes": "Muy querido por sus animaciones elegantes y por ser una puerta de entrada accesible en PS2.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/b6/SRW-MX_%28PS2_cover%29.jpg/revision/latest?cb=20210222082734",
          "caption": "Caja PlayStation 2 (2004)",
          "width": 1000,
          "height": 1444
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/f/f1/SRW_MX_%28PSP%29.jpg/revision/latest?cb=20210106085041",
          "caption": "Caja PSP: MX Portable (2005)",
          "width": 500,
          "height": 858
        }
      ],
      "synopsis": "Entrega independiente aclamada por su accesibilidad, animaciones elegantes y el protagonismo de Hugo Medio y Aqua Centrum a bordo de Cerberus o Garmraid.",
      "highlights": "Sistema de Favorite Series (bonos de mejora extra a tus 3 anime favoritos), sin escuadrones complejos y ritmo visual soberbio.",
      "featuredSeries": "RahXephon (debut), Evangelion, Gundam (G, Zeta, ZZ, CCA), Nadesico, Mazinger, Gear Fighter Dendoh, Dragonar, Zeorymer y Daimos.",
      "buyingTip": "La versión PS2 es excelente para jugar relajado; MX Portable (PSP) sube la dificultad y es ideal para coleccionistas de portátil.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-z-ps2",
      "consoleId": "ps2",
      "console": "PlayStation 2",
      "title": "Super Robot Wars Z",
      "jpTitle": "スーパーロボット大戦Z",
      "year": 2008,
      "rarity": "Infrecuente (CIB) / Raro (Special Disk)",
      "regions": [
        "JP: 25 Sep 2008 (Bandai Namco / Banpresto)"
      ],
      "catalogCodes": [
        "SLPS-25887 (Juego)",
        "SLPS-25915 (Special Disk)"
      ],
      "boxContents": [
        "DVD-ROM PS2",
        "Manual a color"
      ],
      "specialEditions": [
        {
          "name": "SRW Z Special Disk (2009)",
          "detail": "Disco independiente coleccionable con historias extra, modo Battle Viewer, galería de arte y escenarios desafío.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/25/SRW-Z_Special_Disc.jpg/revision/latest?cb=20210222082907",
              "caption": "Caja SRW Z Special Disk (2009)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Inauguró la saga Z con el Tri-Battle System (escuadrones de 3 unidades) y animaciones 2D que exprimieron la PS2 al límite."
      ],
      "collectorNotes": "Tener tanto SRW Z como el Special Disk juntos es un clásico imprescindible de la era PS2.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/bb/SRW-Z_%28cover%29.jpg/revision/latest?cb=20210409054124",
          "caption": "Caja Estándar PS2 (2008)",
          "width": 640,
          "height": 917
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/25/SRW-Z_Special_Disc.jpg/revision/latest?cb=20210222082907",
          "caption": "Caja SRW Z Special Disk (2009)",
          "width": 1050,
          "height": 1500
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/7/79/Super_Robot_Wars_Z_%28Logo%29.png/revision/latest?cb=20261218162401",
          "caption": "Logotipo Oficial SRW Z",
          "width": 1344,
          "height": 497
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Super%20Robot%20Taisen%20Z%20-%20Special%20Disc%20(Japan%2C%20Korea).png",
          "caption": "Edición Especial: SRW Z Special Disc (PS2 · Escenarios Extra y Battle Viewer)",
          "width": 512,
          "height": 720
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Titles/Super%20Robot%20Taisen%20Z%20(Japan%2C%20Korea).png",
          "caption": "Pantalla de Título Real (PS2 2008)",
          "width": 640,
          "height": 448
        }
      ],
      "synopsis": "Inicio de la ambiciosa saga Z donde múltiples universos paralelos colisionan tras la ruptura dimensional \"Break the World\", con dos protagonistas (Rand Travis y Setsuko Ohara).",
      "highlights": "Introduce el Tri-Battle System (formaciones tácticas de 3 unidades) y animaciones 2D que marcaron el techo visual de PlayStation 2.",
      "featuredSeries": "Eureka Seven, Big O, Overman King Gainer, Aquarion, Gravion, Orguss, Baldios, God Sigma, Gundam SEED Destiny, Zeta, Turn A y Gundam X.",
      "buyingTip": "Busca siempre el combo SRW Z + SRW Z Special Disk para tener la experiencia completa de coleccionista en PS2.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-w-ds",
      "consoleId": "handheld",
      "console": "Nintendo DS",
      "title": "Super Robot Wars W",
      "jpTitle": "スーパーロボット大戦W",
      "year": 2007,
      "rarity": "Raro (CIB JP)",
      "regions": [
        "JP: 1 Mar 2007 (Banpresto)"
      ],
      "catalogCodes": [
        "NTR-AWRJ-JPN"
      ],
      "boxContents": [
        "Cartucho Nintendo DS",
        "Caja negra japonesa",
        "Manual a color",
        "Folleto Club Nintendo / Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Edición Estándar JP",
          "detail": "Conocida mundialmente por su historia familiar (Familia Ardygun y el Valzacard) y por contar con una brillante traducción fan al inglés."
        }
      ],
      "versionDiffs": [
        "Exclusivo de Nintendo DS. Aprovecha la doble pantalla para mostrar estadísticas y cut-ins simultáneos sin pausa."
      ],
      "collectorNotes": "Uno de los SRW portátiles más aclamados por la crítica y la comunidad; su precio CIB ha subido de forma constante.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/24/SRW-W_%28cover%29.jpg/revision/latest?cb=20210220172704",
          "caption": "Portada Principal",
          "width": 500,
          "height": 451
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Titles/Super%20Robot%20Taisen%20W%20(Japan).png",
          "caption": "Pantalla de Título Doble Pantalla (Nintendo DS 2007)",
          "width": 256,
          "height": 384
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Snaps/Super%20Robot%20Taisen%20W%20(Japan).png",
          "caption": "Captura Real de Combate Dual Screen (DS 2007)",
          "width": 256,
          "height": 384
        }
      ],
      "synopsis": "Historia profundamente emotiva centrada en la familia espacial de mecánicos y pilotos Ardygun (Kazuma y sus hermanas) a bordo del Valstork/Valzacard.",
      "highlights": "Aprovecha la doble pantalla de Nintendo DS, ofrece un ritmo rapidísimo y uno de los guiones más queridos por los fans de toda la saga.",
      "featuredSeries": "Tekkaman Blade II, GaoGaiGar Final, Gundam SEED Astray, Full Metal Panic!, Nadesico, Golion (Voltron), Mazinkaiser y Detonator Orgun.",
      "buyingTip": "Altamente recomendable: cuenta con traducción fan completa al inglés y su valor CIB en DS sigue en ascenso.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-ef-ds",
      "consoleId": "handheld",
      "console": "Nintendo DS",
      "title": "SRW OG Saga: Endless Frontier",
      "jpTitle": "無限のフロンティア スーパーロボット大戦OGサーガ",
      "year": 2008,
      "rarity": "Santo Grial (CIB Atlus USA)",
      "regions": [
        "JP: 29 May 2008",
        "NA: 28 Abr 2009 (Atlus USA)"
      ],
      "catalogCodes": [
        "NTR-YM3J-JPN (JP)",
        "NTR-YM3E-USA (NA)"
      ],
      "boxContents": [
        "Cartucho DS",
        "Manual a color Atlus",
        "Caja exterior de cartón (First Print USA)",
        "CD Banda Sonora Oficial (First Print USA)"
      ],
      "specialEditions": [
        {
          "name": "First Print Collector Box (Atlus USA)",
          "detail": "Incluye caja exterior ilustrada de cartón y CD de banda sonora original; hoy es una pieza muy cotizada.",
          "images": [
            {
              "url": "./assets/museum/srw-ef-ds_ed_3YgAAOSw2YZkDNDK.webp",
              "caption": "Caja Exterior de Cartón Atlus USA (Music CD Included)"
            },
            {
              "url": "./assets/museum/srw-ef-ds_ed_HE8AAOSwsLVkDNDL.webp",
              "caption": "Contenido Interior: Estuche DS, Cartucho, Manual y CD Soundtrack"
            }
          ]
        },
        {
          "name": "Secuela exclusiva JP: Endless Frontier EXCEED (2010)",
          "detail": "Tuvo su propia Limited Edition japonesa con artbook y CD drama.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/a/a3/Endless_Frontier_EXCEED_Limited.jpg/revision/latest?cb=20261218034024",
              "caption": "Secuela EXCEED Limited Box (JP)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "RPG por turnos con combos de malabares en tiempo real desarrollado por Monolith Soft, protagonizado por Haken Browning (vinculado al universo OG)."
      ],
      "collectorNotes": "La edición First Print de Atlus USA con su caja de cartón y CD de música es uno de los mayores tesoros del catálogo de Nintendo DS.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/94/SRTOGEF_US_Boxart.jpg/revision/latest?cb=20091227161840",
          "caption": "Caja Atlus USA (DS 2009)",
          "width": 640,
          "height": 575
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/a/a3/Endless_Frontier_EXCEED_Limited.jpg/revision/latest?cb=20261218034024",
          "caption": "Secuela EXCEED Limited Box (JP)",
          "width": 1000,
          "height": 695
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Mugen%20no%20Frontier%20-%20Super%20Robot%20Taisen%20OG%20Saga%20(Japan).png",
          "caption": "Caja Japonesa Original (Mugen no Frontier · DS 2008)",
          "width": 512,
          "height": 460
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Mugen%20no%20Frontier%20Exceed%20-%20Super%20Robot%20Taisen%20OG%20Saga%20(Japan).png",
          "caption": "Secuela Exclusiva JP: Mugen no Frontier EXCEED (DS 2010)",
          "width": 512,
          "height": 460
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Titles/Super%20Robot%20Taisen%20OG%20Saga%20-%20Endless%20Frontier%20(USA).png",
          "caption": "Pantalla de Título USA Atlus (Nintendo DS)",
          "width": 256,
          "height": 384
        }
      ],
      "synopsis": "RPG por turnos desarrollado por Monolith Soft dentro del universo OG Saga. Sigue al cazarrecompensas Haken Browning y a la androide Aschen Brödel en el mundo fragmentado de Endless Frontier.",
      "highlights": "Combates dinámicos de malabares aéreos en tiempo real, humor irreverente y cameos de KOS-MOS (Xenosaga) y personajes de Namco x Capcom.",
      "featuredSeries": "Universo OG Saga (Haken Browning, Kaguya Nanbu, Aschen, Suzuka) + cameos de Xenosaga (KOS-MOS) y Namco x Capcom (Reiji y Xiaomu).",
      "buyingTip": "La edición Atlus USA First Print con caja exterior de cartón y CD de banda sonora es una de las piezas más cotizadas de Nintendo DS.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-ap-psp",
      "consoleId": "handheld",
      "console": "PlayStation Portable (PSP)",
      "title": "Super Robot Wars A Portable",
      "jpTitle": "スーパーロボット大戦A PORTABLE",
      "year": 2008,
      "rarity": "Infrecuente (CIB JP)",
      "regions": [
        "JP: 19 Jun 2008 (Bandai Namco)"
      ],
      "catalogCodes": [
        "ULJS-00141"
      ],
      "boxContents": [
        "Disco UMD",
        "Manual a color"
      ],
      "specialEditions": [
        {
          "name": "Edición PSP The Best",
          "detail": "Reedición japonesa con marco amarillo."
        }
      ],
      "versionDiffs": [
        "Remake completo de SRW A (GBA) con gráficos remodelados al estilo MX, doblaje completo de voces y una dificultad infamemente elevada (jefes con HP masivo y alta evasión)."
      ],
      "collectorNotes": "Ideal para colocar junto a SRW A de GBA y apreciar el salto audiovisual en solo 7 años.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/c4/SRW-A_Portable.jpg/revision/latest?cb=20210108062305",
          "caption": "Caja Oficial PSP (2008)",
          "width": 372,
          "height": 640
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Snaps/Super%20Robot%20Taisen%20A%20Portable%20(Japan).png",
          "caption": "Captura Real en Hardware PSP (Remake HD 2008)",
          "width": 480,
          "height": 272
        }
      ],
      "synopsis": "Remake completo de SRW A (GBA) para PSP que conserva la trama de Axel Almer y Lamia Loveless pero rehace desde cero los gráficos, añade voces completas y reequilibra todo el combate.",
      "highlights": "Sprites y animaciones estilo PS2 MX, doblaje completo y una curva de dificultad sumamente exigente que premia el dominio técnico.",
      "featuredSeries": "Mismo plantel clásico de SRW A (Gundam UC/G/Wing, Mazinger, Getter, Nadesico, Daimos, Combattler V, Dragonar) con presentación audiovisual muy superior.",
      "buyingTip": "Excelente pieza de PSP (y cuenta con traducción fan al inglés). Ideal para exhibir junto al cartucho GBA original.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-ux-3ds",
      "consoleId": "handheld",
      "console": "Nintendo 3DS",
      "title": "Super Robot Wars UX",
      "jpTitle": "スーパーロボット大戦UX",
      "year": 2013,
      "rarity": "Raro (CIB) / Santo Grial (Consola 3DS LL UX)",
      "regions": [
        "JP: 14 Mar 2013 (Bandai Namco)"
      ],
      "catalogCodes": [
        "CTR-P-AUXJ (Bloqueo regional JP)"
      ],
      "boxContents": [
        "Cartucho 3DS",
        "Manual digital / folleto",
        "Código de campaña inicial"
      ],
      "specialEditions": [
        {
          "name": "Nintendo 3DS LL Super Robot Wars UX Pack",
          "detail": "Consola Nintendo 3DS LL edición limitada en negro mate con grabado táctico metálico de SRW UX y juego preinstalado. Pieza de museo.",
          "images": [
            {
              "url": "./assets/museum/srw-ux-3ds_ed_alUAAeSwvl9qfdtd.webp",
              "caption": "Caja Pack Consola Nintendo 3DS LL SRW UX"
            },
            {
              "url": "./assets/museum/srw-ux-3ds_ed_Md0AAeSwEx9qfdtb.webp",
              "caption": "Contenido Completo: Consola 3DS LL Edición Limitada, Manuales y Tarjetas AR"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Primer SRW portátil con voces completas en batalla en consola Nintendo y efecto 3D estereoscópico. Incluye el inolvidable cruce con Hatsune Miku (Fei-Yen HD), Fafner y Demonbane."
      ],
      "collectorNotes": "La consola 3DS LL edición limitada de SRW UX es una de las piezas de hardware más elegantes y escasas de toda la historia de SRW.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/d/dd/SRWUXBoxart.jpg/revision/latest?cb=20130314071347",
          "caption": "Portada Principal",
          "width": 500,
          "height": 457
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%203DS/Named_Titles/Super%20Robot%20Taisen%20UX%20(Japan).png",
          "caption": "Pantalla de Título Dual Screen (Nintendo 3DS 2013)",
          "width": 400,
          "height": 480
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%203DS/Named_Snaps/Super%20Robot%20Taisen%20UX%20(Japan).png",
          "caption": "Captura Real en Hardware 3DS",
          "width": 400,
          "height": 480
        }
      ],
      "synopsis": "Estreno de Super Robot Wars en Nintendo 3DS con doblaje completo de voces y una narrativa brillante que entrelaza universos inusuales con gran coherencia.",
      "highlights": "Sistema Partner Battle (parejas de 2), efecto 3D estereoscópico, habilidades tácticas de mando y un guion muy elogiado.",
      "featuredSeries": "Fafner in the Azure, Demonbane, Hatsune Miku (Fei-Yen HD), Linebarrels of Iron, Heroman, Mazinkaiser SKL, Gundam 00 Movie, Dunbine y Tobikage.",
      "buyingTip": "Recuerda que Nintendo 3DS tiene bloqueo regional japonés. La consola 3DS LL edición limitada SRW UX es una auténtica joya de vitrina.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-2og-ps3",
      "consoleId": "modern",
      "console": "PlayStation 3",
      "title": "2nd Super Robot Wars OG",
      "jpTitle": "第2次スーパーロボット大戦OG",
      "year": 2012,
      "rarity": "Infrecuente (Estándar) / Santo Grial (Complete BD Box)",
      "regions": [
        "JP: 29 Nov 2012 (Bandai Namco)"
      ],
      "catalogCodes": [
        "BLJS-10133 (Estándar)",
        "BLJS-10197 (Complete BD Box)"
      ],
      "boxContents": [
        "Disco Blu-ray PS3",
        "Manual a color"
      ],
      "specialEditions": [
        {
          "name": "Complete BD Box (Edición Coleccionista Suprema)",
          "detail": "Caja gigante con el juego, los 4 discos Blu-ray del anime \"SRW OG: The Inspector\" (26 episodios), libro de arte oficial y estuche ilustrado por Masami Obari.",
          "images": [
            {
              "url": "./assets/museum/srw-2og-ps3_ed_aL0AAeSwY75plueT.webp",
              "caption": "Complete BD Box — Caja Exterior, Blu-rays The Inspector y Libreto"
            },
            {
              "url": "./assets/museum/srw-2og-ps3_ed_R30AAeSw5llplueq.webp",
              "caption": "Estuche PS3 Incluido en Complete BD Box"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Primer título OG en alta definición (720p/1080p) con fondos 3D y sprites 2D HD espectaculares. Adapta SRW D, MX, Alpha 2 y Real Robot Regiment."
      ],
      "collectorNotes": "La \"Complete BD Box\" de 2nd OG es considerada una de las ediciones coleccionistas más impresionantes y lujosas jamás lanzadas por Bandai Namco.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/cb/2srwog.jpg/revision/latest?cb=20130605042046",
          "caption": "Caja Estándar PS3 (2012)",
          "width": 800,
          "height": 922
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/18/SRW-OG2nd_BD_Complete_Box.jpg/revision/latest?cb=20210122083556",
          "caption": "Complete BD Box (Ed. Coleccionista)",
          "width": 1273,
          "height": 1500
        }
      ],
      "synopsis": "Gran salto a la alta definición de la saga Original Generation. Reúne los conflictos de SRW D, MX, Alpha 2 y Real Robot Regiment en una campaña masiva contra la Federación corrupta y los Ruina.",
      "highlights": "Sprites 2D en alta definición sobre escenarios 3D dinámicos, Maximum Break (ataques combinados de 4 unidades) y una producción audiovisual de primer nivel.",
      "featuredSeries": "Todo el elenco de OG1/OG2/OGG más Joshua Radcliff (SRW D), Hugo Medio (MX), Ing (Exbein) y el regreso de los Choukijin y Masou Kishin.",
      "buyingTip": "PS3 es region-free. La Complete BD Box con los 4 Blu-rays de \"The Inspector\" es una de las mejores ediciones coleccionistas de la historia de SRW.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-ogmd-ps4",
      "consoleId": "modern",
      "console": "PlayStation 4 / PS3",
      "title": "SRW OG: The Moon Dwellers",
      "jpTitle": "スーパーロボット大戦OG ムーン・デュエラーズ",
      "year": 2016,
      "rarity": "Raro (Asia English Física PS4)",
      "regions": [
        "JP: 30 Jun 2016 (PS3/PS4)",
        "Asia English: 5 Ago 2016 (PS4 física en inglés)"
      ],
      "catalogCodes": [
        "PLJS-70048 (JP PS4)",
        "PLAS-00126 (Asia English PS4)"
      ],
      "boxContents": [
        "Disco Blu-ray PS4",
        "Portada reversible / folleto",
        "Edición limitada con libro de arte y BD extra (JP)"
      ],
      "specialEditions": [
        {
          "name": "First Print Limited Edition (JP)",
          "detail": "Caja especial diseñada por Masami Obari, libro oficial de diseño mecánico, Blu-ray \"Special Selection\" con drama de voz y CD banda sonora.",
          "images": [
            {
              "url": "./assets/museum/srw-ogmd-ps4_ed_MFIAAOSwgKJnSwYp.webp",
              "caption": "Caja Exterior First Print Limited Edition (PS4 JP)"
            },
            {
              "url": "./assets/museum/srw-ogmd-ps4_ed_L6QAAOSwP0FnSwY9.webp",
              "caption": "Contenido Interior: Special Contents BD/CD, Libro de Arte y Estuche PS4"
            }
          ]
        },
        {
          "name": "Versión Física Asia English (PS4)",
          "detail": "Primer OG de sobremesa con subtítulos oficiales en inglés en disco físico; muy buscada en Occidente.",
          "images": [
            {
              "url": "./assets/museum/srw-ogmd-ps4_ed_WxsAAeSwjSVqupmp.jpg",
              "caption": "Versión Física PS4 Asia English (PLAS-00126)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Continúa la historia de 2nd OG adaptando SRW J (Granteed, Bellzelute) y SRW GC (Soul Saber). La versión PS3 fue exclusiva de Japón."
      ],
      "collectorNotes": "La copia física Asia English de PS4 (código PLAS-00126) es indispensable para cualquier coleccionista occidental de Original Generation.",
      "images": [
        {
          "url": "./assets/museum/srw-ogmd-ps4_WxsAAeSwjSVqupmp.jpg",
          "caption": "Caja Física PlayStation 4 (Asia English)",
          "width": 1000,
          "height": 1200
        },
        {
          "url": "https://art.gametdb.com/ps3/coverM/JA/BLJS10335.jpg",
          "caption": "Caja PlayStation 3 (JP 2016)",
          "width": 512,
          "height": 590
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/9c/SRWOG-MD_Package_Char.png/revision/latest?cb=20210202084750",
          "caption": "Portada Principal",
          "width": 700,
          "height": 875
        }
      ],
      "synopsis": "Quinta entrega principal de la línea OG y primera de sobremesa lanzada oficialmente con subtítulos en inglés (versión Asia). Adapta los arcos de SRW J y SRW GC con Touya Shiun y Calvina Coulange.",
      "highlights": "Animaciones 1080p fluidas, modo Beginner para nuevos jugadores y la épica llegada del Granteed, Bellzelute y Soul Saber al universo OG.",
      "featuredSeries": "Elenco completo de OG más SRW J (Touya, Calvina, Fury), SRW GC (Akimi, Soul Saber), Endless Frontier (Haken) y Fighter Roar.",
      "buyingTip": "Busca específicamente la versión física PS4 Asia English (PLAS-00126) para jugarlo en inglés; la First Print Limited Edition japonesa destaca por su Blu-ray extra y libro de arte.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-v-ps4",
      "consoleId": "modern",
      "console": "PS4 / PS Vita / Switch / PC",
      "title": "Super Robot Wars V",
      "jpTitle": "スーパーロボット大戦V",
      "year": 2017,
      "rarity": "Infrecuente (Asia English) / Raro (Premium Sound)",
      "regions": [
        "JP & Asia English: 23 Feb 2017 (PS4/Vita)",
        "Switch & PC: 3 Oct 2019"
      ],
      "catalogCodes": [
        "PLAS-00159 (PS4 Asia EN)",
        "HAC-P-AUJYA (Switch Asia EN)"
      ],
      "boxContents": [
        "Disco PS4 o Cartucho Switch/Vita",
        "Folleto de códigos DLC (VangRay / Huckebein / Grungust)"
      ],
      "specialEditions": [
        {
          "name": "Premium Anime Song & Sound Edition (JP)",
          "detail": "Incluye 35 temas vocales originales de los anime licenciados (Space Battleship Yamato 2199, Cross Ange, Evangelion, etc.) directamente en el disco.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/a/ab/SRWV_Premium_Anime_Song_%26_Sound_Edition_PS4_Front_Cover.png/revision/latest?cb=20180123182422",
              "caption": "Premium Anime Song & Sound Edition"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Las versiones de Switch y PC (2019) incluyen todos los escenarios DLC de PS4/Vita integrados de serie. Debut del Grungust y Huckebein como invitados del 25º aniversario."
      ],
      "collectorNotes": "Para jugar en inglés en físico, busca siempre la versión Asia English de Nintendo Switch (trae todos los DLC en cartucho).",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/c4/SRWV_PS4_Cover.png/revision/latest?cb=20180123182246",
          "caption": "Caja PS4 Estándar (2017)",
          "width": 640,
          "height": 801
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/19/SRWV_PSV_Cover.png/revision/latest?cb=20180123182247",
          "caption": "Caja PS Vita (2017)",
          "width": 500,
          "height": 632
        },
        {
          "url": "https://art.gametdb.com/switch/coverM/JA/AUATA.jpg",
          "caption": "Caja Nintendo Switch (JP 2019)",
          "width": 512,
          "height": 830
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/a/ab/SRWV_Premium_Anime_Song_%26_Sound_Edition_PS4_Front_Cover.png/revision/latest?cb=20180123182422",
          "caption": "Premium Anime Song & Sound Edition",
          "width": 640,
          "height": 798
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/5/52/SRW-V_%28Visual%29.jpg/revision/latest?cb=20210208071307",
          "caption": "Arte Promocional Principal",
          "width": 600,
          "height": 763
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1031500/ss_be24a1c724a0a9d0530ed1715c609baeee312cba.1920x1080.jpg?t=1788165726",
          "caption": "Gameplay Oficial HD — PS4 / Switch / PC",
          "width": 1920,
          "height": 1080
        }
      ],
      "synopsis": "Primera entrega principal de la \"Trilogía Internacional\" con traducción oficial al inglés en Asia. Sigue a Soji Murakumo o Chitose Kisaragi en un viaje intergaláctico junto al acorazado Space Battleship Yamato.",
      "highlights": "Accesible para principiantes, sistema ExC (Extra Actions) y la presencia especial del Huckebein y Grungust como homenaje al 25º aniversario.",
      "featuredSeries": "Space Battleship Yamato 2199 (debut), Cross Ange (debut), Evangelion Rebuild, Gundam Unicorn/00/SEED/Hathaway, Mazinger ZERO, Shin Getter y Full Metal Panic!.",
      "buyingTip": "La versión Asia English de Nintendo Switch incluye todos los escenarios DLC en el cartucho. Si buscas música vocal original del anime, la Premium Sound Edition japonesa es la indicada.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-x-ps4",
      "consoleId": "modern",
      "console": "PS4 / PS Vita / Switch / PC",
      "title": "Super Robot Wars X",
      "jpTitle": "スーパーロボット大戦X",
      "year": 2018,
      "rarity": "Infrecuente (Asia English) / Raro (Premium Sound)",
      "regions": [
        "JP & Asia English: 29 Mar 2018 (PS4/Vita)",
        "Switch & PC: 10 Ene 2020"
      ],
      "catalogCodes": [
        "PLAS-10075 (PS4 Asia EN)",
        "HAC-P-AUJ2B (Switch Asia EN)"
      ],
      "boxContents": [
        "Disco PS4 o Cartucho Switch/Vita",
        "Folleto de Cybuster (invitado especial de Masaki)"
      ],
      "specialEditions": [
        {
          "name": "Premium Anime Song & Sound Edition (JP)",
          "detail": "35 canciones vocales originales licenciadas (Gurren Lagann, Code Geass, Mashin Hero Wataru, Nadia, etc.).",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/8/81/SRW-X_%28Premium_Anisong_Sound_Edition%29.jpg/revision/latest?cb=20190313054908",
              "caption": "Premium Anime Song & Sound Edition"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Switch y PC incluyen los DLC de escenarios integrados. Incluye a Masaki Andoh y el Cybuster como invitados jugables especiales."
      ],
      "collectorNotes": "Completa la \"Trilogía Internacional V-X-T\" en físico para Switch/PS4.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/c2/SRW-X_%28English_cover%29.jpg/revision/latest?cb=20190313054908",
          "caption": "Caja PS4 Asia English (2018)",
          "width": 640,
          "height": 640
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/3/36/SRW-X_%28Switch_Cover%29.jpg/revision/latest?cb=20210208052731",
          "caption": "Caja Nintendo Switch (2020)",
          "width": 926,
          "height": 1500
        },
        {
          "url": "https://art.gametdb.com/switch/coverM/JA/AUAUA.jpg",
          "caption": "Caja Nintendo Switch (JP 2020)",
          "width": 512,
          "height": 830
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/8/81/SRW-X_%28Premium_Anisong_Sound_Edition%29.jpg/revision/latest?cb=20190313054908",
          "caption": "Premium Anime Song & Sound Edition",
          "width": 1500,
          "height": 1500
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/2f/SRW-X_%28Visual%29.jpg/revision/latest?cb=20210208053137",
          "caption": "Arte Promocional Principal",
          "width": 464,
          "height": 581
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1031510/ss_9ad5900f438b17b11464353030ba57fe92bf7162.1920x1080.jpg?t=1788165755",
          "caption": "Gameplay Oficial HD — PS4 / Switch / PC",
          "width": 1920,
          "height": 1080
        }
      ],
      "synopsis": "Segunda entrega de la trilogía internacional, ambientada en el mundo fantástico de Al-Warth, donde la magia y la tecnología mecha conviven en una historia protagonizada por Iori Iolite o Amari Aquamarine.",
      "highlights": "Sistema Dogma mágico, regreso invitado de Masaki Andoh y el Cybuster, y ritmo rápido ideal tanto en consola como en portátil.",
      "featuredSeries": "Mashin Hero Wataru (debut), Nadia: The Secret of Blue Water (debut), Buddy Complex, Gurren Lagann, Code Geass, Gundam Reconguista in G, Wing, Dunbine y Mazinkaiser.",
      "buyingTip": "Igual que SRW V: la versión Asia English física de Switch trae los DLC integrados en el cartucho y está completamente en inglés.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-t-ps4",
      "consoleId": "modern",
      "console": "PS4 / Nintendo Switch",
      "title": "Super Robot Wars T",
      "jpTitle": "スーパーロボット大戦T",
      "year": 2019,
      "rarity": "Infrecuente (Asia English) / Raro (Premium Sound)",
      "regions": [
        "JP & Asia English: 20 Mar 2019 (PS4/Switch)"
      ],
      "catalogCodes": [
        "PLAS-10373 (PS4 Asia EN)",
        "HAC-P-AQH3B (Switch Asia EN)"
      ],
      "boxContents": [
        "Disco PS4 o Cartucho Switch",
        "Folleto de Gespenst (bono reserva)"
      ],
      "specialEditions": [
        {
          "name": "Premium Anime Song & Sound Edition (JP)",
          "detail": "Incluye 35 canciones vocales icónicas (Cowboy Bebop, Magic Knight Rayearth, Gun x Sword, Captain Harlock)."
        }
      ],
      "versionDiffs": [
        "A diferencia de V y X, SRW T nunca recibió port oficial a PC (Steam), haciendo que sus copias físicas de PS4 y Switch sean aún más valiosas."
      ],
      "collectorNotes": "El único de la trilogía V-X-T sin versión PC y el primero en introducir Cowboy Bebop y Magic Knight Rayearth.",
      "images": [
        {
          "url": "./assets/museum/srw-t-ps4_3ncAAeSwv6pq1wPg.jpg",
          "caption": "Caja Física PlayStation 4 (Asia English)",
          "width": 1000,
          "height": 1200
        },
        {
          "url": "https://art.gametdb.com/switch/coverM/JA/ASHEA.jpg",
          "caption": "Caja Nintendo Switch (JP 2019)",
          "width": 512,
          "height": 830
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/7/7f/Srwt_cover.jpg/revision/latest?cb=20190321182016",
          "caption": "Portada Oficial SRW T (2019)",
          "width": 1920,
          "height": 1080
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/8/87/Srw_t.png/revision/latest?cb=20190321181100",
          "caption": "Logotipo Oficial SRW T",
          "width": 300,
          "height": 376
        }
      ],
      "synopsis": "Cierre de la trilogía V-X-T con un tono clásico y adulto protagonizado por empleados de la corporación VTX Union (Saizo Tokito o Sagiri Sakurai) y su mecha Tyranado.",
      "highlights": "Sistema Supporter Commands (personajes no-piloto que dan bonos globales) y un plantel repleto de clásicos noventeros muy queridos en Occidente.",
      "featuredSeries": "Cowboy Bebop (debut), Magic Knight Rayearth (debut), Captain Harlock (debut), Expelled from Paradise, Gun x Sword, G Gundam, GaoGaiGar, Votoms, Dunbine y Mazinger Z Infinity.",
      "buyingTip": "Al no existir versión oficial en PC (Steam), las copias físicas Asia English de Switch y PS4 son especialmente recomendables y conservan muy bien su valor.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-30-modern",
      "consoleId": "modern",
      "console": "PS4 / Nintendo Switch / PC (Steam)",
      "title": "Super Robot Wars 30",
      "jpTitle": "スーパーロボット大戦30",
      "year": 2021,
      "rarity": "Común (Estándar) / Santo Grial (Super Limited Metal Robot Spirits)",
      "regions": [
        "Mundial (PC Steam) & JP/Asia English (PS4/Switch): 28 Oct 2021"
      ],
      "catalogCodes": [
        "PLJS-36176 (JP PS4)",
        "HAC-P-AYJ5B (Switch Asia EN)"
      ],
      "boxContents": [
        "Juego base",
        "Manual digital",
        "Edición física Asia English en PS4 y Switch"
      ],
      "specialEditions": [
        {
          "name": "Super Limited Edition (30th Anniversary)",
          "detail": "Incluye figura oficial METAL ROBOT SPIRITS (Ka signature) del Huckebein 30 diseñada por Hajime Katoki, caja de lujo del 30º aniversario y banda sonora digital de 135 pistas.",
          "images": [
            {
              "url": "./assets/museum/srw-30-modern_ed_FsAAAOSwi_NmPS4n.webp",
              "caption": "Caja Super Limited Edition (Nintendo Switch)"
            },
            {
              "url": "./assets/museum/srw-30-modern_ed_EbwAAeSwCpNovsSJ.webp",
              "caption": "Caja Super Limited Edition (PS4 Sellada)"
            },
            {
              "url": "./assets/museum/srw-30-modern_ed_yXkAAeSw_8dpiuzj.webp",
              "caption": "Caja Figura Metal Robot Spirits Huckebein 30 (Ka signature)"
            }
          ]
        },
        {
          "name": "Ultimate Edition (Digital)",
          "detail": "Incluye Season Pass (DLC 1 + DLC 2 con SRX, Cybuster, Alteisen Riese, Rein Weissritter, Dygenguar) y Premium Sound & Data Pack.",
          "images": [
            {
              "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1689970/header.jpg",
              "caption": "Premium Sound & Data Pack (Edición Ultimate)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Primer SRW principal lanzado oficialmente en Occidente (Steam) con mapa de misiones no lineal (Tactical Area Select).",
        "Los DLC de aniversario reúnen a leyendas de OG1 y OG2 (SRX, Cybuster, Kyosuke, Excellen, Sanger) en HD moderno."
      ],
      "collectorNotes": "La Super Limited Edition con la figura Metal Robot Spirits del Huckebein 30 es la joya moderna indiscutible de cualquier colección de Super Robot Wars.",
      "images": [
        {
          "url": "./assets/museum/srw-30-modern_Xz8AAeSwPF5pVWGH.jpg",
          "caption": "Caja Física PlayStation 4 (2021)",
          "width": 1000,
          "height": 1200
        },
        {
          "url": "https://art.gametdb.com/switch/coverM/JA/AYJVA.jpg",
          "caption": "Caja Nintendo Switch (JP 2021)",
          "width": 512,
          "height": 830
        },
        {
          "url": "https://art.gametdb.com/switch/coverM/ZH/AYJVB.jpg",
          "caption": "Caja Nintendo Switch (Asia 2021)",
          "width": 512,
          "height": 830
        },
        {
          "url": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/898750/library_600x900_2x.jpg",
          "caption": "Portada Oficial SRW 30 (2021)",
          "width": 1200,
          "height": 1800
        },
        {
          "url": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/898750/header.jpg",
          "caption": "Arte Horizontal Oficial",
          "width": 920,
          "height": 430
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/c0/SRW_30th_Anniversary.png/revision/latest?cb=20210713014819",
          "caption": "Emblema 30º Aniversario SRW",
          "width": 500,
          "height": 500
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/0/01/SRW30_logo_%28EN%29.png/revision/latest?cb=20210713041749",
          "caption": "Logotipo Oficial Internacional",
          "width": 1110,
          "height": 511
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/f/f1/Hucky_30.png/revision/latest?cb=20210712061059",
          "caption": "Super Limited: Huckebein 30 (Metal Robot Spirits)",
          "width": 700,
          "height": 1140
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/898750/ss_c9ebd94bd5844ad8df79cf09df0c2dc62f75bbd5.1920x1080.jpg?t=1788165695",
          "caption": "Gameplay Oficial HD — Batalla (PS4/Switch/PC)",
          "width": 1920,
          "height": 1080
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1689970/header.jpg",
          "caption": "Premium Sound & Data Pack (Ed. Especial)",
          "width": 920,
          "height": 430
        }
      ],
      "synopsis": "Edición conmemorativa del 30º aniversario de Super Robot Wars y primera entrega principal lanzada oficialmente en todo el mundo en Steam. Protagonizada por Edge o Az a bordo del Huckebein 30.",
      "highlights": "Introduce el mapa abierto Tactical Area Select (eliges el orden de misiones), modo Auto-Battle y gigantescos DLC de aniversario que traen de vuelta a SRX, Cybuster, Alteisen Riese y Dygenguar.",
      "featuredSeries": "SSSS.Gridman, Knight’s & Magic, Mazinkaiser Infinitism, GaoGaiGar vs Betterman, Code Geass, Gundam Narrative/Zeta/Victory, Magic Knight Rayearth, Sakura Wars (DLC) y OG Legends.",
      "buyingTip": "Para jugar, PC/Steam o Switch Asia English son ideales. Para coleccionar, la Super Limited Edition con la figura Metal Robot Spirits del Huckebein 30 (Ka signature) es la pieza reina moderna.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-y-modern",
      "consoleId": "modern",
      "console": "Nintendo Switch / PS5 / PC (Steam)",
      "title": "Super Robot Wars Y",
      "jpTitle": "スーパーロボット大戦Y",
      "year": 2025,
      "rarity": "Infrecuente (Estándar) / Raro (Chogokin Limited)",
      "regions": [
        "Mundial: 2025 (Bandai Namco — Switch / PS5 / PC en inglés y japonés)"
      ],
      "catalogCodes": [
        "ELJS / HAC-P (PS5 / Switch JP & Asia)"
      ],
      "boxContents": [
        "Disco PS5 o Cartucho Nintendo Switch",
        "Folleto promocional y bonos de reserva (Cybuster / VangNex / GranVang)"
      ],
      "specialEditions": [
        {
          "name": "Super Limited Edition (Chogokin Lunedrache)",
          "detail": "Edición coleccionista de gran formato con figura metálica Chogokin del mecha original protagonista, libro de arte y banda sonora original.",
          "images": [
            {
              "url": "./assets/museum/srw-y-modern_ed_r3oAAeSwxPxpAWMq.webp",
              "caption": "Caja Física Ultra Limited / Collector’s Edition (Switch JP)"
            },
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/7/75/Lunedrache.png/revision/latest?cb=20251226160302",
              "caption": "Figura Incluida: Robot Spirits Lunedrache"
            }
          ]
        },
        {
          "name": "Ultimate / Deluxe Digital Edition",
          "detail": "Incluye Premium Sound & Data Pack con temas vocales licenciados y misiones DLC."
        }
      ],
      "versionDiffs": [
        "Primera gran entrega principal diseñada para la generación PS5 / Switch / PC tras SRW 30, incorporando obras modernas como Gundam: The Witch from Mercury, Macross Delta y Getter Robo Arc."
      ],
      "collectorNotes": "Un hito contemporáneo que mantiene viva la franquicia con lanzamiento simultáneo mundial; su edición coleccionista física es muy buscada desde el primer día.",
      "images": [
        {
          "url": "./assets/museum/srw-y-modern_QP8AAeSwsU5pPQke.jpg",
          "caption": "Caja Física Nintendo Switch (Asia English)",
          "width": 1000,
          "height": 1200
        },
        {
          "url": "./assets/museum/srw-y-modern_DisAAeSwLE1o9lf6.jpg",
          "caption": "Caja Física PlayStation 5 (JP)",
          "width": 1000,
          "height": 1200
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/18/Srw_y_-_japanese.jpg/revision/latest?cb=20250327200602",
          "caption": "Portada Japonesa (2025)",
          "width": 2560,
          "height": 1440
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/21/Srw_y_-_english.jpg/revision/latest?cb=20250327200601",
          "caption": "Portada Internacional (2025)",
          "width": 1920,
          "height": 1080
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1909950/0140613381aeca94a47c0edc87d3056e059b8abc/header.jpg?t=1788165639",
          "caption": "Arte Oficial PC / Steam (2025)",
          "width": 920,
          "height": 430
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/7/75/Lunedrache.png/revision/latest?cb=20251226160302",
          "caption": "Ed. Coleccionista: Lunedrache (Robot Spirits)",
          "width": 750,
          "height": 960
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1909950/d0812735e9230fac0041c6991039fa8cc8075e7d/ss_d0812735e9230fac0041c6991039fa8cc8075e7d.1920x1080.jpg?t=1788165639",
          "caption": "Gameplay Oficial HD — Combate (PS5/Switch/PC)",
          "width": 1920,
          "height": 1080
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1909950/d1f4a6ccd3233f7a4359806d16eebac08d0e644b/ss_d1f4a6ccd3233f7a4359806d16eebac08d0e644b.1920x1080.jpg?t=1788165639",
          "caption": "Gameplay Oficial HD — Mapa Táctico",
          "width": 1920,
          "height": 1080
        },
        {
          "url": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3483880/f16ea3a12bed558be2aae643da559cfc0bd05c38/header.jpg",
          "caption": "Expansion Pack Oficial (DLC)",
          "width": 920,
          "height": 430
        }
      ],
      "synopsis": "La nueva generación de Super Robot Wars (2025) para Switch, PS5 y PC. Presenta a los nuevos protagonistas originales Cross y Forte Tsukinowa (junto a Echika) y el mecha Lunedrache en una crisis dimensional que reúne clásicos y éxitos contemporáneos.",
      "highlights": "Motor visual renovado para hardware actual, sistema Assist Link ampliado, misiones dinámicas y soporte de expansiones de aniversario.",
      "featuredSeries": "Mobile Suit Gundam: The Witch from Mercury (debut), Macross Delta: Passionate Walküre, Getter Robo Arc (debut), Godzilla Singular Point, Code Geass, Combattler V, Dunbine y Lunedrache.",
      "buyingTip": "Lanzamiento físico oficial en PS5 y Nintendo Switch (con versiones Asia English). La Collector’s Edition / Ultra Limited con la figura Robot Spirits del Lunedrache, 6 acrílicos y OST de 76 temas es la gran joya moderna.",
      "language": "Oficial Inglés"
    },
    {
      "id": "srw-f-saturn",
      "consoleId": "n64-saturn-gc",
      "console": "Sega Saturn / PlayStation",
      "title": "Super Robot Wars F",
      "jpTitle": "スーパーロボット大戦F",
      "year": 1997,
      "rarity": "Común (Saturn) / Infrecuente (Con Obi + Spine)",
      "regions": [
        "JP: 25 Sep 1997 (Sega Saturn)",
        "JP: 10 Dic 1998 (PlayStation)"
      ],
      "catalogCodes": [
        "T-20601G (Saturn)",
        "SLPS-01727 (PS1)"
      ],
      "boxContents": [
        "CD-ROM",
        "Manual a color grueso",
        "Obi strip lateral",
        "Tarjeta de encuesta Banpresto"
      ],
      "specialEditions": [
        {
          "name": "Pack Saturn + Memoria RAM / Guía Oficial",
          "detail": "Primera entrega en incorporar Neon Genesis Evangelion y doblaje masivo en Saturn."
        }
      ],
      "versionDiffs": [
        "Saturn vs PS1: La versión de PlayStation (1998) añadió tiempos de carga ligeramente ajustados y retoques de interfaz, pero la versión Saturn (1997) es la original más venerada por coleccionistas."
      ],
      "collectorNotes": "Reescritura expandida de 4th SRW dividida en dos juegos (F y F Final). Su éxito masivo consolidó a Banpresto en la era de los 32-bit.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/5/57/SSSRWF.jpg/revision/latest?cb=20110211235459",
          "caption": "Caja Sega Saturn (1997)",
          "width": 700,
          "height": 700
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/c/c4/SRW-F_%28PS_cover%29.jpg/revision/latest?cb=20210208072822",
          "caption": "Caja PlayStation (1998)",
          "width": 944,
          "height": 960
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/5/52/SRW-F_%28PS_cover_the_Best%29.jpg/revision/latest?cb=20210208072823",
          "caption": "Caja PS1 The Best",
          "width": 450,
          "height": 445
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Super%20Robot%20Taisen%20F%20(Japan).png",
          "caption": "Portada de la Versión Port PS1 (1998)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Sega%20-%20Saturn/Named_Titles/Super%20Robot%20Taisen%20F%20(Japan)%20(Rev%20A).png",
          "caption": "Pantalla de Título Original (Sega Saturn 1997)",
          "width": 320,
          "height": 224
        }
      ],
      "synopsis": "Primera mitad de la ambiciosa reinterpretación de 4th SRW en 32-bit, famosa por marcar el debut histórico de Neon Genesis Evangelion dentro de Super Robot Wars.",
      "highlights": "Doblaje masivo de voces en combate, sprites más detallados y un salto dramático de calidad respecto a la era 16-bit.",
      "featuredSeries": "Neon Genesis Evangelion (debut), Gunbuster, Ideon, Gundam (UC hasta F91), Dunbine, Dancouga, L-Gaim, Mazinger, Getter y Daitarn 3.",
      "buyingTip": "La edición original de Sega Saturn con Obi Strip es un clásico imprescindible del coleccionismo retro japonés.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-ffinal-saturn",
      "consoleId": "n64-saturn-gc",
      "console": "Sega Saturn / PlayStation",
      "title": "Super Robot Wars F Final",
      "jpTitle": "スーパーロボット大戦F 完結編",
      "year": 1998,
      "rarity": "Infrecuente (CIB con Obi)",
      "regions": [
        "JP: 23 Abr 1998 (Sega Saturn)",
        "JP: 15 Abr 1999 (PlayStation)"
      ],
      "catalogCodes": [
        "T-20603G (Saturn)",
        "SLPS-01960 (PS1)"
      ],
      "boxContents": [
        "CD-ROM",
        "Manual a color",
        "Obi strip",
        "Guía rápida de transferencia de partida desde SRW F"
      ],
      "specialEditions": [
        {
          "name": "Primera Tirada Saturn (Transfer Save Ready)",
          "detail": "Permite importar directamente tu archivo guardado de SRW F para continuar la guerra épica."
        }
      ],
      "versionDiffs": [
        "Famoso por ser uno de los SRW más difíciles y exigentes de la historia clásica, con el debut de Gunbuster, Ideon y el clímax de los Guest."
      ],
      "collectorNotes": "Indispensable junto a SRW F para completar el díptico legendario de Sega Saturn.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/4/4a/SSSRWFF.jpg/revision/latest?cb=20110211235518",
          "caption": "Caja Sega Saturn (1998)",
          "width": 696,
          "height": 707
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/1b/SrwFF.jpg/revision/latest?cb=20080218095407",
          "caption": "Caja PlayStation (1999)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Super%20Robot%20Taisen%20F%20-%20Kanketsuhen%20(Japan).png",
          "caption": "Portada de la Versión Port PS1 (1999)",
          "width": 512,
          "height": 512
        },
        {
          "url": "https://thumbnails.libretro.com/Sega%20-%20Saturn/Named_Titles/Super%20Robot%20Taisen%20F%20-%20Kanketsu-hen%20(Japan)%20(Rev%20A)%20(10M).png",
          "caption": "Pantalla de Título Original (Sega Saturn 1998)",
          "width": 320,
          "height": 224
        }
      ],
      "synopsis": "Segunda mitad y desenlace de SRW F, permitiendo importar directamente la partida guardada de SRW F para afrontar las batallas más duras contra los Guest, Poseidal y los Ángeles.",
      "highlights": "Recordado por su altísimo nivel de dificultad táctica y por el despliegue total del poder destructivo de Ideon y Gunbuster.",
      "featuredSeries": "Todo el elenco de SRW F más Gundam Wing, G Gundam, Gundam ZZ/CCA, Ideon y Gunbuster en todo su esplendor.",
      "buyingTip": "Imprescindible junto a SRW F para completar el díptico histórico de Saturn/PS1.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-64-n64",
      "consoleId": "n64-saturn-gc",
      "console": "Nintendo 64",
      "title": "Super Robot Wars 64",
      "jpTitle": "スーパーロボット大戦64",
      "year": 1999,
      "rarity": "Raro (CIB N64)",
      "regions": [
        "JP: 29 Oct 1999 (Banpresto)"
      ],
      "catalogCodes": [
        "NUS-NSRJ-JPN"
      ],
      "boxContents": [
        "Cartucho Nintendo 64",
        "Caja de cartón japonesa vertical",
        "Manual ilustrado a color",
        "Folleto compatible con Transfer Pak (64GB Pack)"
      ],
      "specialEditions": [
        {
          "name": "Integración Link Battler (Game Boy Color)",
          "detail": "Compatible con el Transfer Pak de N64 para intercambiar unidades y desbloquear secretos junto a SRW Link Battler de Game Boy Color."
        }
      ],
      "versionDiffs": [
        "Único SRW táctico lanzado en Nintendo 64. Introdujo los ataques combinados modernos y 4 protagonistas originales (Brad, Katz, Ark, Elrich)."
      ],
      "collectorNotes": "Las cajas de cartón de Nintendo 64 se deterioran con facilidad; encontrar un SRW 64 CIB con bordes firmes y manual impecable es una auténtica joya.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/8/83/Super_Robot_Wars_64.jpg/revision/latest?cb=20110212200435",
          "caption": "Portada Principal",
          "width": 378,
          "height": 534
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Titles/Super%20Robot%20Taisen%2064%20(Japan).png",
          "caption": "Pantalla de Título Original (Nintendo 64 · 1999)",
          "width": 320,
          "height": 240
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Snaps/Super%20Robot%20Taisen%2064%20(Japan).png",
          "caption": "Captura Real en Hardware N64",
          "width": 320,
          "height": 240
        }
      ],
      "synopsis": "Único Super Robot Wars táctico lanzado en Nintendo 64, desarrollado por AI. Ofrece 4 protagonistas seleccionables (2 Super y 2 Real) y una campaña clásica de altísimo nivel.",
      "highlights": "Introdujo los ataques combinados modernos en la franquicia y compatibilidad con el Transfer Pak de N64 para conectarse con SRW Link Battler de Game Boy Color.",
      "featuredSeries": "Giant Robo, Six God Combination Godmars, Gundam (UC, G, Wing), Dancouga, Combattler V, Mazinger, Getter y Daitarn 3.",
      "buyingTip": "Por ser caja de cartón japonesa de N64, una copia CIB sin aplastamientos y con manual intacto es muy difícil de conseguir.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-spirits-n64",
      "consoleId": "n64-saturn-gc",
      "console": "Nintendo 64",
      "title": "Super Robot Spirits",
      "jpTitle": "スーパーロボットスピリッツ",
      "year": 1998,
      "rarity": "Raro (CIB N64)",
      "regions": [
        "JP: 17 Jul 1998 (Banpresto)"
      ],
      "catalogCodes": [
        "NUS-NSRP-JPN"
      ],
      "boxContents": [
        "Cartucho N64",
        "Caja de cartón",
        "Manual con lista de movimientos y combos de lucha"
      ],
      "specialEditions": [
        {
          "name": "Spin-off Oficial de Lucha 3D",
          "detail": "Único juego de lucha 1v1 en 3D de la franquicia, incluyendo al Judecca y al R-1 como luchadores."
        }
      ],
      "versionDiffs": [
        "No es un SRPG táctico sino un juego de lucha 3D con mechas icónicos (Dancouga, Dunbine, G Gundam, Cybuster, R-1)."
      ],
      "collectorNotes": "Curiosidad histórica fascinante para cualquier vitrina de Nintendo 64 y fans del SRX / Banpresto.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/d/d1/Super_Robot_Spirits.jpg/revision/latest?cb=20080218083702",
          "caption": "Portada Principal",
          "width": 250,
          "height": 347
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Titles/Super%20Robot%20Spirits%20(Japan).png",
          "caption": "Pantalla de Título Original (N64 · Lucha 3D 1998)",
          "width": 320,
          "height": 240
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Snaps/Super%20Robot%20Spirits%20(Japan).png",
          "caption": "Captura de Combate 3D Real (N64 1998)",
          "width": 320,
          "height": 240
        }
      ],
      "synopsis": "Spin-off único en toda la franquicia: un juego de lucha 1 vs 1 en 3D para Nintendo 64 donde combates directamente controlando super robots clásicos y originales de Banpresto.",
      "highlights": "Modos Arcade, Versus y Spirit Commands integrados en el sistema de lucha, incluyendo al R-1 y al Judecca como luchadores.",
      "featuredSeries": "Cybuster, R-1, Judecca, Shining Gundam, Dunbine, Dancouga, Walker Gallia, Voltes V y Banpresto Originals.",
      "buyingTip": "Una rareza fascinante para vitrinas de Nintendo 64 y fans del Proyecto SRX.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-gc-cube",
      "consoleId": "n64-saturn-gc",
      "console": "Nintendo GameCube",
      "title": "Super Robot Wars GC",
      "jpTitle": "スーパーロボット大戦GC",
      "year": 2004,
      "rarity": "Raro (CIB con funda de cartón)",
      "regions": [
        "JP: 16 Dic 2004 (Banpresto)"
      ],
      "catalogCodes": [
        "DOL-GSRJ-JPN"
      ],
      "boxContents": [
        "Mini-DVD GameCube",
        "Estuche pequeño japonés con funda exterior de cartón",
        "Manual a color"
      ],
      "specialEditions": [
        {
          "name": "Campaña Promocional 2nd SRW GBA",
          "detail": "Incluía cupón de campaña para conseguir el ultra-raro cartucho promocional de 2nd Super Robot Wars para GBA."
        }
      ],
      "versionDiffs": [
        "Introdujo batallas completamente en 3D poligonal y sistema de daño localizado por partes del cuerpo. Debut de Akimi, Akemi y el Soul Saber."
      ],
      "collectorNotes": "Su funda exterior de cartón japonesa suele perderse; busca siempre una copia con el slipcover intacto.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/94/SRW_GC.jpg/revision/latest?cb=20210102155611",
          "caption": "Portada Principal",
          "width": 300,
          "height": 422
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Titles/Super%20Robot%20Taisen%20GC%20(Japan).png",
          "caption": "Pantalla de Título Original (GameCube 2004)",
          "width": 640,
          "height": 480
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Snaps/Super%20Robot%20Taisen%20GC%20(Japan).png",
          "caption": "Captura Real de Combate 3D (GameCube 2004)",
          "width": 640,
          "height": 480
        }
      ],
      "synopsis": "Primera gran apuesta de la saga por batallas completamente en 3D poligonal en Nintendo GameCube, protagonizada por Akimi y Akemi Akatsuki a bordo del Soul Saber.",
      "highlights": "Sistema único de daño localizado por partes (cabeza, brazos, piernas, torso) que permite capturar mechas enemigos intactos.",
      "featuredSeries": "Gundam (UC), Raijin-Oh, Dancouga, Baxinger, Braiger, Sasuraiger, Mazinger, Getter, Layzner, Dragonar y Soul Saber.",
      "buyingTip": "Busca siempre una copia con su funda exterior de cartón japonesa intacta (slipcover).",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-xo-360",
      "consoleId": "n64-saturn-gc",
      "console": "Xbox 360",
      "title": "Super Robot Wars XO",
      "jpTitle": "スーパーロボット大戦XO",
      "year": 2006,
      "rarity": "Santo Grial (Exclusivo JP Xbox 360)",
      "regions": [
        "JP: 30 Nov 2006 (Banpresto — Bloqueo regional NTSC-J)"
      ],
      "catalogCodes": [
        "B4G-00001 (NTSC-J)"
      ],
      "boxContents": [
        "DVD Xbox 360",
        "Manual a color",
        "Folleto Xbox Live Arena"
      ],
      "specialEditions": [
        {
          "name": "Único SRW en Consola Xbox",
          "detail": "Remasterización HD de SRW GC con modo multijugador online vía Xbox Live (hoy servidores cerrados)."
        }
      ],
      "versionDiffs": [
        "Mejora texturas e iluminación 3D respecto a GameCube y añade escenarios extra y batallas en red."
      ],
      "collectorNotes": "Al ser el único Super Robot Wars jamás lanzado en una consola Xbox y tener tirada muy limitada en Japón, es una pieza de culto absoluta.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/1/15/Super_Robot_Wars_XO.jpg/revision/latest?cb=20210106084314",
          "caption": "Portada Principal",
          "width": 683,
          "height": 960
        }
      ],
      "synopsis": "Remasterización en alta definición de SRW GC para Xbox 360 y único juego de toda la historia de Super Robot Wars publicado en una consola de Microsoft.",
      "highlights": "Texturas HD mejoradas, nuevos escenarios extra y modo de batallas competitivas vía Xbox Live (hoy histórico).",
      "featuredSeries": "Mismo plantel de SRW GC con mejoras visuales y contenido adicional.",
      "buyingTip": "Tiene bloqueo regional NTSC-J y tirada muy reducida en Japón: uno de los Santos Griales más singulares de toda la franquicia.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-mk1-snes",
      "consoleId": "masou",
      "console": "SNES / Nintendo DS / PSP",
      "title": "Masou Kishin: The Lord of Elemental",
      "jpTitle": "スーパーロボット大戦外伝 魔装機神 THE LORD OF ELEMENTAL",
      "year": 1996,
      "rarity": "Raro (SNES CIB) / Infrecuente (DS/PSP)",
      "regions": [
        "JP: 22 Mar 1996 (SNES)",
        "JP: 27 May 2010 (Nintendo DS)",
        "JP: 12 Ene 2012 (PSP)"
      ],
      "catalogCodes": [
        "SHVC-P-A8LJ (SNES)",
        "NTR-BMKJ-JPN (DS)",
        "ULJS-00442 (PSP)"
      ],
      "boxContents": [
        "Cartucho SNES / DS o UMD PSP",
        "Manual ilustrado con lore de La Gias"
      ],
      "specialEditions": [
        {
          "name": "Masou Kishin I & II Limited Box (PSP, 2012)",
          "detail": "Caja doble especial de PSP que incluía el remake mejorado de Masou Kishin I junto al estreno de Masou Kishin II.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/b2/SRWOG_Saga_Maso_Kishin_1%2B2.jpg/revision/latest?cb=20210224063928",
              "caption": "Limited Twin Box PSP (I & II, 2012)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "SNES (1996) inauguró la historia completa de Masaki, Cybuster, Shu y La Gias. DS (2010) y PSP (2012) rehicieron gráficos, animaciones y añadieron voces."
      ],
      "collectorNotes": "Pilar fundamental del lore OG: aquí nació todo el trasfondo de La Gias, Cybuster, Valsione y Granzon.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/0/08/SRWGaiden_Maso_Kishin_LoE.jpg/revision/latest?cb=20210102151914",
          "caption": "Caja Super Famicom (1996)",
          "width": 529,
          "height": 960
        },
        {
          "url": "https://art.gametdb.com/ds/coverHQ/JA/BROJ.jpg",
          "caption": "Caja Nintendo DS (Remake 2010)",
          "width": 800,
          "height": 720
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/b2/SRWOG_Saga_Maso_Kishin_1%2B2.jpg/revision/latest?cb=20210224063928",
          "caption": "Limited Twin Box PSP (I & II, 2012)",
          "width": 291,
          "height": 500
        },
        {
          "url": "./assets/museum/classic/mk1-sfc-boxback.jpg",
          "caption": "Contraportada Física Original (Super Famicom 1996 · SHVC-ALXJ · 300 DPI)",
          "width": 533,
          "height": 1100
        },
        {
          "url": "./assets/museum/classic/mk1-sfc-cart.jpg",
          "caption": "Cartucho Físico Original Super Famicom (1996 · 300 DPI)",
          "width": 1100,
          "height": 762
        },
        {
          "url": "./assets/museum/classic/mk1-sfc-manual-cover.jpg",
          "caption": "Manual Oficial Original Masou Kishin (SFC 1996 · 300 DPI)",
          "width": 357,
          "height": 629
        }
      ],
      "synopsis": "Spin-off fundacional ambientado en el reino subterráneo de La Gias que narra la historia completa de Masaki Andoh, el Cybuster, los 4 Señores Elementales y su eterna rivalidad con Shu Shirakawa.",
      "highlights": "Terreno isométrico con altura y orientación direccional (atacar por la espalda o flancos multiplica el daño) y magia elemental.",
      "featuredSeries": "100% universo La Gias / Masou Kishin: Cybuster, Granveil, Gaddess, Zamzeed, Valsione y Granzon.",
      "buyingTip": "La versión SNES (1996) es historia viva; para jugarlo hoy, los remakes de Nintendo DS (2010) y PSP (2012) modernizan gráficos y añaden voces.",
      "language": "Parche Fan EN"
    },
    {
      "id": "srw-mk2-psp",
      "consoleId": "masou",
      "console": "PlayStation Portable (PSP)",
      "title": "Masou Kishin II: Revelation of Evil God",
      "jpTitle": "スーパーロボット大戦OGサーガ 魔装機神II REVELATION OF EVIL GOD",
      "year": 2012,
      "rarity": "Infrecuente (Estándar) / Raro (Limited Twin Box)",
      "regions": [
        "JP: 12 Ene 2012 (Bandai Namco)"
      ],
      "catalogCodes": [
        "ULJS-00441 (Estándar)",
        "ULJS-00440 (Limited Box I & II)"
      ],
      "boxContents": [
        "UMD PSP",
        "Manual a color",
        "Folleto OG Saga"
      ],
      "specialEditions": [
        {
          "name": "Limited Edition (Pack I & II)",
          "detail": "Incluye ambos juegos en caja coleccionista ilustrada por Sachiko Kono y banda sonora original.",
          "images": [
            {
              "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/b2/SRWOG_Saga_Maso_Kishin_1%2B2.jpg/revision/latest?cb=20210224063928",
              "caption": "Limited Twin Box PSP (I & II, 2012)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Primera secuela directa oficial tras 16 años de espera desde el título de SNES (1996)."
      ],
      "collectorNotes": "La caja doble de PSP (I & II) es la forma más elegante de coleccionar el inicio de la saga de La Gias.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/8/86/SRW-OG_Saga_Maso_Kishin_2.jpg/revision/latest?cb=20210119064505",
          "caption": "Caja Estándar PSP (2012)",
          "width": 558,
          "height": 960
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/b2/SRWOG_Saga_Maso_Kishin_1%2B2.jpg/revision/latest?cb=20210224063928",
          "caption": "Limited Twin Box PSP (I & II, 2012)",
          "width": 291,
          "height": 500
        }
      ],
      "synopsis": "Esperadísima secuela directa tras 16 años que retoma las guerras civiles y amenazas sobrenaturales de La Gias con Masaki, Yan Long, Tyutti y Mio.",
      "highlights": "Refina el combate táctico isométrico con animaciones más fluidas, voces completas y rutas múltiples.",
      "featuredSeries": "Elenco completo de La Gias y los Masou Kishin junto a nuevos enemigos y máquinas místicas.",
      "buyingTip": "Si vas a coleccionar en PSP, busca la Limited Twin Box (I & II) que reúne ambos juegos con arte de Sachiko Kono y banda sonora.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-mk3-ps3",
      "consoleId": "masou",
      "console": "PlayStation 3 / PS Vita",
      "title": "Masou Kishin III: Pride of Justice",
      "jpTitle": "スーパーロボット大戦OGサーガ 魔装機神III PRIDE OF JUSTICE",
      "year": 2013,
      "rarity": "Infrecuente (PS3 / Vita)",
      "regions": [
        "JP: 22 Ago 2013 (Bandai Namco)"
      ],
      "catalogCodes": [
        "BLJS-10229 (PS3)",
        "VLJS-00051 (PS Vita)"
      ],
      "boxContents": [
        "Disco PS3 o Cartucho PS Vita",
        "Manual / Código DLC Cross-Save"
      ],
      "specialEditions": [
        {
          "name": "Primera Tirada (Bono Cybuster Possession)",
          "detail": "Incluyó código promocional para habilidades/armas y compatibilidad Cross-Save entre PS3 y Vita."
        }
      ],
      "versionDiffs": [
        "Salto completo a alta definición para los Señores Elementales (Cybuster, Granveil, Gaddess, Zamzeed) con soporte Cross-Save PS3/Vita."
      ],
      "collectorNotes": "Excelente pieza HD para acompañar a 2nd SRW OG en tu estantería de PS3.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/b/ba/SRW-OG_Saga_Maso_Kishin_3_%28PS3%29.jpg/revision/latest?cb=20210119064046",
          "caption": "Caja PlayStation 3 (2013)",
          "width": 431,
          "height": 500
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/9/99/SRW-OG_Saga_Maso_Kishin_3_%28PSVITA%29.jpg/revision/latest?cb=20210119064047",
          "caption": "Caja PS Vita (2013)",
          "width": 393,
          "height": 500
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/4/4a/SRW-OG_Saga_Maso_Kishin_3_%28FullVisual%29.jpg/revision/latest?cb=20210119064045",
          "caption": "Arte Completo de Portada",
          "width": 1280,
          "height": 1764
        }
      ],
      "synopsis": "Tercera entrega de la saga de La Gias que da el salto a alta definición en PS3 y PS Vita, ampliando el conflicto geopolítico de Langran y el poder de los Señores Elementales.",
      "highlights": "Gráficos HD nítidos, soporte Cross-Save entre PS3 y PS Vita, y batallas tácticas exigentes con mecánicas de altura y Prana.",
      "featuredSeries": "Todos los Masou Kishin clásicos, nuevos pilotos de Antiras Squad y cameos de la continuidad OG.",
      "buyingTip": "Tanto PS3 como PS Vita son region-free; la versión PS3 luce espectacular en pantalla grande.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-mkf-ps3",
      "consoleId": "masou",
      "console": "PlayStation 3",
      "title": "Masou Kishin F: Coffin of the End",
      "jpTitle": "スーパーロボット大戦OGサーガ 魔装機神F COFFIN OF THE END",
      "year": 2014,
      "rarity": "Raro (Limited Edition PS3)",
      "regions": [
        "JP: 28 Ago 2014 (Bandai Namco)"
      ],
      "catalogCodes": [
        "BLJS-10277 (Estándar)",
        "BLJS-10278 (Limited Edition)"
      ],
      "boxContents": [
        "Blu-ray PS3",
        "Manual a color"
      ],
      "specialEditions": [
        {
          "name": "Limited Edition (Caja de Cierre de la Saga)",
          "detail": "Incluye el libro oficial de arte y guion \"The Lord of Elemental Memorial Book\", CD de banda sonora y caja especial de coleccionista.",
          "images": [
            {
              "url": "https://art.gametdb.com/ps3/coverM/JA/BLJS10285.jpg",
              "caption": "Caja PS3 Limited Edition (2014)"
            }
          ]
        }
      ],
      "versionDiffs": [
        "Cierre definitivo de la tetralogía Masou Kishin, centrado en Sakito Asagi (Rayblade) y el destino final de La Gias y Shu Shirakawa."
      ],
      "collectorNotes": "La Limited Edition de PS3 es el cierre obligado para los devotos de Cybuster y Granzon.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/a/a1/SRW-OG_Saga_Maso_Kishin_F.jpg/revision/latest?cb=20210119063311",
          "caption": "Portada Principal",
          "width": 824,
          "height": 960
        },
        {
          "url": "https://art.gametdb.com/ps3/coverM/JA/BLJS10285.jpg",
          "caption": "Caja PS3 Limited Edition (2014)",
          "width": 512,
          "height": 590
        }
      ],
      "synopsis": "Cierre definitivo de la tetralogía Masou Kishin. Introduce al nuevo protagonista Sakito Asagi (Rayblade) para sellar el destino final de La Gias, Masaki Andoh y Shu Shirakawa.",
      "highlights": "Desenlace emocional que ata todos los cabos sueltos iniciados en 1996, con secuencias definitivas de Neo Granzon y Cybuster Possession.",
      "featuredSeries": "Sakito Asagi (Rayblade), Antiras Squad, Masaki (Cybuster), Shu Shirakawa (Neo Granzon) y todo el elenco de La Gias.",
      "buyingTip": "La Limited Edition de PS3 con el \"Memorial Book\" y CD de banda sonora es el broche de oro para cualquier coleccionista de Cybuster.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-z2-psp",
      "consoleId": "handheld",
      "console": "PlayStation Portable (PSP)",
      "title": "2nd Super Robot Wars Z (Hakai-hen & Saisei-hen)",
      "jpTitle": "第2次スーパーロボット大戦Z 破界篇 / 再世篇",
      "year": 2011,
      "rarity": "Infrecuente (Díptico CIB) / Raro (Special ZII Box)",
      "regions": [
        "JP: Hakai-hen (14 Abr 2011) & Saisei-hen (5 Abr 2012)"
      ],
      "catalogCodes": [
        "ULJS-00379 (Hakai-hen)",
        "ULJS-00460 (Saisei-hen)"
      ],
      "boxContents": [
        "2 Discos UMD independientes",
        "Manuales a color"
      ],
      "specialEditions": [
        {
          "name": "Special ZII-Box (Hakai-hen)",
          "detail": "Incluyó el libro de arte y resumen oficial de SRW Z1 junto a caja especial coleccionista."
        }
      ],
      "versionDiffs": [
        "Díptico portátil con animaciones soberbias y el debut en SRW de Gurren Lagann, Code Geass, Gundam 00 y Macross Frontier."
      ],
      "collectorNotes": "Considerado el techo comercial y técnico de Super Robot Wars en PSP.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/8/89/SRW-Z2_%28Hakai_cover%29.jpg/revision/latest?cb=20140404133652",
          "caption": "Caja PSP: Hakai-hen (2011)",
          "width": 300,
          "height": 517
        },
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/2/21/SRW-Z2_Reborn_%28PSP_Cover%29.jpg/revision/latest?cb=20120409112516",
          "caption": "Caja PSP: Saisei-hen (2012)",
          "width": 496,
          "height": 855
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Snaps/Dai-2-ji%20Super%20Robot%20Taisen%20Z%20Hakai-hen%20(Japan).png",
          "caption": "Captura Real PSP: Hakai-hen (Parte 1 · 2011)",
          "width": 480,
          "height": 272
        },
        {
          "url": "https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Snaps/Dai-2-ji%20Super%20Robot%20Taisen%20Z%20Saisei-hen%20(Japan).png",
          "caption": "Captura Real PSP: Saisei-hen (Parte 2 · 2012)",
          "width": 480,
          "height": 272
        }
      ],
      "synopsis": "Monumental díptico portátil (Hakai-hen y Saisei-hen) que continúa SRW Z con Crowe Broust (Brasta / Li-Brasta), logrando el mayor éxito comercial de la saga en PSP.",
      "highlights": "Más de 100 escenarios sumando ambas partes, animaciones sobresalientes para PSP y un elenco de anime de los 2000 difícil de superar.",
      "featuredSeries": "Gurren Lagann (debut), Code Geass (debut), Gundam 00 (debut), Macross Frontier, Votoms, Shin Mazinger, Getter Armageddon, Dai-Guard y Gundam Wing.",
      "buyingTip": "Busca el díptico completo junto a la Special ZII-Box de Hakai-hen para tener el resumen oficial de Z1.",
      "language": "Solo Japonés"
    },
    {
      "id": "srw-bx-3ds",
      "consoleId": "handheld",
      "console": "Nintendo 3DS",
      "title": "Super Robot Wars BX",
      "jpTitle": "スーパーロボット大戦BX",
      "year": 2015,
      "rarity": "Raro (CIB 3DS JP)",
      "regions": [
        "JP: 20 Ago 2015 (Bandai Namco)"
      ],
      "catalogCodes": [
        "CTR-P-BBXJ (Bloqueo regional JP)"
      ],
      "boxContents": [
        "Cartucho 3DS",
        "Folleto y código de campaña inicial (incluyó nivel clásico FC)"
      ],
      "specialEditions": [
        {
          "name": "Primera Tirada (Bono Clásico 2nd SRW Port)",
          "detail": "Incluyó código digital de la versión clásica de 2nd Super Robot Wars para Nintendo 3DS."
        }
      ],
      "versionDiffs": [
        "Evoluciona el motor de SRW UX con voces completas, efecto 3D y obras queridas como GaoGaiGar, Gundam AGE, Knight Gundam y Mazinkaiser SKL."
      ],
      "collectorNotes": "Último SRW lanzado en Nintendo 3DS; su precio en estado CIB ha subido notablemente.",
      "images": [
        {
          "url": "https://static.wikia.nocookie.net/superrobotwars/images/3/3d/SRW_BX_Boxart.jpg/revision/latest?cb=20150615153246",
          "caption": "Portada Principal",
          "width": 540,
          "height": 478
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%203DS/Named_Titles/Super%20Robot%20Taisen%20BX%20(Japan)%20(Rev%201).png",
          "caption": "Pantalla de Título Dual Screen (Nintendo 3DS 2015)",
          "width": 400,
          "height": 480
        },
        {
          "url": "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%203DS/Named_Snaps/Super%20Robot%20Taisen%20BX%20(Japan)%20(Rev%201).png",
          "caption": "Captura Real en Hardware 3DS",
          "width": 400,
          "height": 480
        }
      ],
      "synopsis": "Última entrega de Super Robot Wars para Nintendo 3DS, protagonizada por Yota Hiiragi y el mecha Falセイバー (Falsaber), perfeccionando todo lo aprendido en SRW UX.",
      "highlights": "Voces completas, efecto 3D, sistema Tactical Command y un plantel equilibrado que mezcla super robots clásicos con Gundam modernos.",
      "featuredSeries": "Gundam AGE, Knight Gundam (SD), GaoGaiGar, Mazinkaiser SKL, Giant Gorg, Panzer World Galient, Macross 30, Nadesico y Dunbine.",
      "buyingTip": "Bloqueo regional japonés en 3DS. Su primera tirada incluía un código del 2nd SRW clásico; hoy es muy valorado en estado CIB.",
      "language": "Solo Japonés"
    }
  ]
};
})(window);
