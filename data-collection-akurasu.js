/* =============================================================================
 * SRW WoD — EXPANSIÓN MUSEO AKURASU (+21 EDICIONES FALTANTES → 65 EN TOTAL)
 * Añade todas las ediciones, remakes, capítulos digitales y entregas móviles
 * indexadas en Akurasu Wiki: SRW OE (PSP), Z3 Jigoku/Tengoku, K, L, NEO,
 * Shin SRW, Compact 1/3, MX Portable, Complete Box, 2G, 4th S, 1 HD,
 * OG Dark Prison, EF EXCEED, Scramble Commander 1&2, Gakuen, Link Battler,
 * X-Ω y DD.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var C = NS.COLLECTION_DB;
  if (!C || !C.games) return;

  // Añadir categoría Móvil / Servicio Digital en el Museo
  if (!C.consoles.some(function (c) { return c.id === 'mobile'; })) {
    C.consoles.push({
      id: 'mobile',
      name: 'Móvil / Servicio Digital (iOS / Android)',
      short: 'MÓVIL',
      years: '2015–2025',
      accent: 'cyan',
      desc: 'Entregas de servicio continuo y colaboraciones masivas para dispositivos móviles: Super Robot Wars X-Ω (Cross Omega) y Super Robot Wars DD.'
    });
  }

  var EXTRA_COLLECTION_GAMES = [
    {
      id: 'srw-oe-psp',
      consoleId: 'handheld',
      console: 'PlayStation Portable (PSP PSN)',
      title: 'Super Robot Wars Operation Extend (OE)',
      jpTitle: 'スーパーロボット大戦Operation Extend',
      year: 2013,
      rarity: 'Digital Descatalogado (PSN JP)',
      regions: ['JP: 18 Jul – 31 Oct 2013 (Bandai Namco, 8 Capítulos PSN)'],
      catalogCodes: ['NPJH-50794 (PSN Digital Japón)'],
      boxContents: ['Distribución 100% digital en 8 capítulos descargables + Pack Completo', 'Compatible con PSP y PS Vita (cuenta PSN JP)'],
      specialEditions: [
        { name: 'Pack Completo 8 Capítulos (All-In-One Pack)', detail: 'Incluía los 8 capítulos principales con descuento más misiones DLC bonus y packs de fondos.' },
        { name: 'DLC de Misiones Extra & Unidades', detail: 'Decenas de misiones de farmeo, escenarios crossover de Patlabor/Zoids/Keroro y partes exclusivas.' }
      ],
      versionDiffs: ['Hereda y refina el motor 3D sin cuadrícula de SRW NEO en formato portátil episódico.', 'Nunca tuvo edición física en UMD.'],
      collectorNotes: 'Al haberse cerrado las compras en la tienda PSN de PSP, preservar la versión completa con los 8 capítulos y DLCs es hoy una pieza histórica clave.',
      images: [
        { url: 'https://upload.wikimedia.org/wikipedia/en/6/6b/Super_Robot_Wars_Operation_Extend_logo.jpg', caption: 'Arte Promocional — SRW Operation Extend (PSP PSN, 2013)' }
      ],
      synopsis: 'Entrega episódica de 8 capítulos para PSP protagonizada por Seishiro Kusanagi y Himari Yaegaki (Exert / Connect Force) con motor 3D de movimiento libre circular.',
      highlights: 'Más de 30 series incluyendo debuts irrepetibles como Patlabor, Keroro Gunsou y Zoids New Century/Zero junto a Gurren Lagann, Code Geass, VOTOMS y Eldran.',
      featuredSeries: 'Exert (Original), Patlabor, Zoids, Keroro Gunsou, VOTOMS, Gurren Lagann, Code Geass, Gundam 00, Macross Frontier, Eldran, Dunbine y L-Gaim.',
      buyingTip: 'Fue exclusivo digital de PlayStation Store Japón (sin UMD físico). Verifica siempre que se incluyan los 8 capítulos completos.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-z3-jigoku-ps3',
      consoleId: 'modern',
      console: 'PS3 / PS Vita',
      title: '3rd Super Robot Wars Z: Jigoku-hen',
      jpTitle: '第3次スーパーロボット大戦Z 時獄篇',
      year: 2014,
      rarity: 'Común / Buscado en Vita',
      regions: ['JP: 10 Abr 2014 (Bandai Namco)'],
      catalogCodes: ['BLJS-10265 (PS3)', 'VLJS-00063 (PS Vita)'],
      boxContents: ['Disco Blu-ray PS3 o Tarjeta PS Vita', 'Folleto inicial con código de descarga de SRW 1 HD Remake (primera tirada)'],
      specialEditions: [
        { name: 'Primera Tirada (Bono SRW 1 HD Remake)', detail: 'Incluía código gratuito para descargar el remake en alta definición del Super Robot Wars original de Game Boy (1991).' }
      ],
      versionDiffs: ['Soporte Cross-Save entre PS3 y PS Vita.', 'Primera entrega principal crossover en alta definición (HD).'],
      collectorNotes: 'La versión de PS Vita en estado CIB es cada vez más buscada por coleccionistas portátiles.',
      images: [
        { url: 'https://upload.wikimedia.org/wikipedia/en/0/0a/3rd_Super_Robot_Wars_Z_Jigoku-hen.jpg', caption: 'Portada Oficial — 3rd SRW Z: Jigoku-hen (PS3 / Vita, 2014)' }
      ],
      synopsis: 'Primera mitad del gran final de la trilogía Z. Presenta a Hibiki Kamishiro y Suzune Saijo en el Genion liderando al escuadrón Z-BLUE con el sistema Tag Team.',
      highlights: 'Debut de Gundam Unicorn, Aquarion EVOL, Evangelion 2.0/3.0 y Full Metal Panic! en la saga Z con gráficos HD.',
      featuredSeries: 'Genion (Original), Gundam Unicorn, Evangelion Rebuild, Full Metal Panic, Aquarion EVOL, Gurren Lagann, Code Geass R2, Gundam 00 Movie, Big O y Gunbuster.',
      buyingTip: 'Tanto PS3 como PS Vita son region-free. Los códigos de SRW 1 HD de primera tirada ya caducaron, así que prioriza el estado físico del disco/cartucho.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-z3-tengoku-ps3',
      consoleId: 'modern',
      console: 'PS3 / PS Vita',
      title: '3rd Super Robot Wars Z: Tengoku-hen (+ Rengoku-hen)',
      jpTitle: '第3次スーパーロボット大戦Z 天獄篇 / 連獄篇',
      year: 2015,
      rarity: 'Moderado / Raro en Vita',
      regions: ['JP: 2 Abr 2015 (Bandai Namco)'],
      catalogCodes: ['BLJS-10306 (PS3)', 'VLJS-00102 (PS Vita)'],
      boxContents: ['Disco Blu-ray PS3 o Tarjeta PS Vita', 'Código de primera tirada para el episodio puente Rengoku-hen (15 escenarios)'],
      specialEditions: [
        { name: 'Bono Rengoku-hen (15 Escenarios Puente)', detail: 'Campaña independiente que conecta Jigoku-hen y Tengoku-hen protagonizada por los originales de Z1, Z2 y Z3.' }
      ],
      versionDiffs: ['Permite importar el guardado completado de Jigoku-hen para recibir bonificaciones y Z-Chips.', 'Incluye la Ruta IF verdadera que cierra toda la trilogía Z.'],
      collectorNotes: 'El cierre definitivo de la saga Z y una de las entregas más largas y ambiciosas de toda la historia de SRW.',
      images: [
        { url: 'https://upload.wikimedia.org/wikipedia/en/6/64/3rd_Super_Robot_Wars_Z_Tengoku-hen.jpg', caption: 'Portada Oficial — 3rd SRW Z: Tengoku-hen (PS3 / Vita, 2015)' }
      ],
      synopsis: 'Clímax final de la trilogía Z que resuelve el misterio de las 12 Esferas Dimensionales, Asakim Dowin (Shurouga Sin) y los Chronos.',
      highlights: 'Debut de Diebuster (Buster Machine 7), Gargantia y Evangelion 3.0 junto a Gunbuster, Unicorn y Gurren Lagann.',
      featuredSeries: 'Genion GAI, Shurouga Sin, Diebuster, Gunbuster, Gargantia, Gundam Unicorn, Evangelion 3.0, Aquarion EVOL, Turn A Gundam, Gurren Lagann y Code Geass R2.',
      buyingTip: 'Consigue Jigoku-hen y Tengoku-hen en la misma plataforma (PS3 o Vita) para aprovechar la transferencia de partidas.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-k-ds',
      consoleId: 'handheld',
      console: 'Nintendo DS',
      title: 'Super Robot Wars K',
      jpTitle: 'スーパーロボット大戦K',
      year: 2009,
      rarity: 'Moderado (CIB NDS JP)',
      regions: ['JP: 20 Mar 2009 (Bandai Namco)'],
      catalogCodes: ['NTR-CSRJ-JPN'],
      boxContents: ['Tarjeta Nintendo DS', 'Manual a color completo', 'Folleto Club Bandai Namco'],
      specialEditions: [
        { name: 'Bono de Reserva JP', detail: 'Incluía el libreto oficial "Super Robot Wars K Official Guide Book" de colección.' }
      ],
      versionDiffs: ['Estrenó el Partner Battle System en Nintendo DS y la compatibilidad de ranura GBA con títulos previos para recibir partes bonus.'],
      collectorNotes: 'Region-free en Nintendo DS / DS Lite / DSi / 3DS. Imprescindible para fans de Fafner, Gun x Sword y Zoids Genesis.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Super%20Robot%20Taisen%20K%20(Japan).png', caption: 'Portada Oficial — Super Robot Wars K (NDS, 2009)' }
      ],
      synopsis: 'Segunda entrega principal para Nintendo DS. Protagonizada por Mist Rex (Rebrias / Solvrias), introduce el sistema de parejas Partner Battle.',
      highlights: 'Debuts muy queridos: Gun x Sword, Fafner in the Azure, Zoids Genesis, Gaiking LOD, Kotetsushin Jeeg y Gundam SEED Stargazer.',
      featuredSeries: 'Solvrias (Original), Gun x Sword, Fafner, Zoids Genesis, Gaiking LOD, King Gainer, Godannar, Jeeg y Gundam SEED / Stargazer.',
      buyingTip: 'Es region-free y aún accesible en estado CIB desde Japón.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-l-ds',
      consoleId: 'handheld',
      console: 'Nintendo DS',
      title: 'Super Robot Wars L',
      jpTitle: 'スーパーロボット大戦L',
      year: 2010,
      rarity: 'Moderado / Alza CIB',
      regions: ['JP: 25 Nov 2010 (Bandai Namco)'],
      catalogCodes: ['NTR-BSLJ-JPN'],
      boxContents: ['Tarjeta Nintendo DS', 'Manual a color', 'Insertos promocionales'],
      specialEditions: [
        { name: 'Bono de Reserva JP', detail: 'Incluía tarjeta promocional especial y folleto de personajes originales (Ichitaka & AL-3 Alice).' }
      ],
      versionDiffs: ['Perfecciona el Partner Battle System de SRW K con una narrativa y balance de dificultad muy superior.'],
      collectorNotes: 'Considerado por muchos veteranos como el segundo mejor SRW de Nintendo DS después de SRW W.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Super%20Robot%20Taisen%20L%20(Japan).png', caption: 'Portada Oficial — Super Robot Wars L (NDS, 2010)' }
      ],
      synopsis: 'Último SRW tradicional en Nintendo DS. Sigue a Ichitaka Nagumo y AL-3 Alice (Rushbird) en una historia llena de giros con Evangelion Rebuild y Macross Frontier.',
      highlights: 'Debut de Evangelion 1.0, Linebarrels of Iron e Iczer-1/3, junto a un elenco estelar de Macross F, Dancouga Nova y SEED Destiny.',
      featuredSeries: 'Rushbird (Original), Evangelion 1.0, Macross Frontier, Linebarrels of Iron, Iczer-1/3, Gundam SEED Destiny, Wing EW, Dancouga Nova y Mazinkaiser.',
      buyingTip: 'Region-free en cualquier Nintendo DS o 3DS; excelente relación calidad-precio en Japón.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-neo-wii',
      consoleId: 'n64-saturn-gc',
      console: 'Nintendo Wii',
      title: 'Super Robot Wars NEO',
      jpTitle: 'スーパーロボット大戦NEO',
      year: 2009,
      rarity: 'Moderado (CIB Wii JP)',
      regions: ['JP: 29 Oct 2009 (Bandai Namco)'],
      catalogCodes: ['RVL-P-R5SJ-JPN'],
      boxContents: ['Disco Nintendo Wii', 'Manual ilustrado a color', 'Insertos Nintendo Club JP'],
      specialEditions: [
        { name: 'Edición Reserva JP', detail: 'Incluía el libreto ilustrado "SRW NEO Official Art & Setting Book".' }
      ],
      versionDiffs: ['Elimina por primera vez la cuadrícula tradicional usando movimiento libre circular 3D y físicas de empuje (knockback).'],
      collectorNotes: 'Único Super Robot Wars lanzado para Nintendo Wii; su motor sería la base directa de SRW Operation Extend en PSP.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/Super%20Robot%20Taisen%20NEO%20(Japan).png', caption: 'Portada Oficial — Super Robot Wars NEO (Wii, 2009)' }
      ],
      synopsis: 'Experimento 3D de Nintendo Wii que reúne a los cuatro héroes Eldran junto a Ryuu Knight, Lamune & 40, Iron Leaguer y New Getter Robo.',
      highlights: 'Motor táctico sin cuadrícula con áreas circulares, empujes y rodeos 3D, ideal para nostálgicos de los Super Robots de los años 90.',
      featuredSeries: 'Sigma Orbis (Original), Eldran (Raijin-Oh, Ganbaruger, Gosaurer, Daiteioh), Ryuu Knight, Lamune & 40, Jushin Liger, Iron Leaguer y G Gundam.',
      buyingTip: 'Requiere consola Wii japonesa o cargador region-free.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-shin-ps1',
      consoleId: 'classic',
      console: 'PlayStation 1 (PS1)',
      title: 'Shin Super Robot Wars (+ Special Disk)',
      jpTitle: '新スーパーロボット大戦',
      year: 1996,
      rarity: 'Moderado / Raro con Special Disk',
      regions: ['JP: 27 Dic 1996 (Banpresto)', 'Special Disk: 28 Mar 1997'],
      catalogCodes: ['SLPS-00610 (Juego Base)', 'SLPS-00765 (Special Disk)'],
      boxContents: ['Caja Jewel PS1', 'Manual a color con fichas del SRX Team', 'Obi Spine Card'],
      specialEditions: [
        { name: 'Shin SRW Special Disk (1997)', detail: 'Disco complementario con escenarios extra, enciclopedia de mechas, galería de voces y minijuegos.' }
      ],
      versionDiffs: ['Primer SRW con modelos 3D en escala real en lugar de sprites SD.', 'Debut absoluto del equipo SRX (Ryusei, Rai, Aya, R-1, R-2, R-3 y SRX).'],
      collectorNotes: 'Pieza histórica indispensable por ser el nacimiento del proyecto SRX.',
      images: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Shin%20Super%20Robot%20Taisen%20(Japan).png', caption: 'Portada Oficial — Shin Super Robot Wars (PS1, 1996)' }
      ],
      synopsis: 'Arriesgado salto a la escala real 3D en PlayStation 1 con dos campañas separadas (Tierra y Espacio) y el debut mundial del SRX Team.',
      highlights: 'Nacimiento canónico de Ryusei Date y el SRX; gran protagonismo de V Gundam, G Gundam, Gundam Wing y Layzner.',
      featuredSeries: 'SRX Team (Debut Histórico), V Gundam, G Gundam, Gundam Wing, CCA, Mazinger Z, Getter Robo, Voltes V, Raideen, Dancouga y Layzner.',
      buyingTip: 'Busca el juego base junto al Special Disk (SLPS-00765) con sus Obi Spine Cards intactos.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-compact1-ws',
      consoleId: 'classic',
      console: 'WonderSwan / WSC',
      title: 'Super Robot Wars Compact (+ Color)',
      jpTitle: 'スーパーロボット大戦COMPACT / COLOR',
      year: 1999,
      rarity: 'Moderado (WS) / Muy Raro (Color)',
      regions: ['JP: 28 Abr 1999 (WonderSwan)', 'JP: 13 Dic 2001 (WonderSwan Color)'],
      catalogCodes: ['SWJ-BPR001 (WS)', 'SWJ-BPRC02 (WSC Color)'],
      boxContents: ['Cartucho WonderSwan', 'Caja de cartón vertical + bandeja', 'Manual'],
      specialEditions: [
        { name: 'Edición WonderSwan Color (2001)', detail: 'Remake completo a todo color con animaciones mejoradas; tirada mucho más escasa y muy cotizada.' }
      ],
      versionDiffs: ['Introdujo el sistema Scene Select que permite elegir el orden de las misiones en cada acto.'],
      collectorNotes: 'La edición Color de 2001 es uno de los cartuchos más difíciles de conseguir en estado CIB de toda la consola.',
      images: [
        { url: 'https://thumbnails.libretro.com/Bandai%20-%20WonderSwan/Named_Boxarts/Super%20Robot%20Taisen%20Compact%20(Japan).png', caption: 'Portada Oficial — SRW Compact (WonderSwan, 1999)' }
      ],
      synopsis: 'El primer Super Robot Wars portátil de la era Bandai WonderSwan, inaugurando el sistema libre de selección de escenas.',
      highlights: 'Compacto, rejugable y con un excelente elenco clásico de Gundam Universal Century, Dunbine y Super Robots.',
      featuredSeries: 'Gundam 0079 / Z / ZZ / CCA / F91, Dunbine, Mazinger Z, Great Mazinger, Getter Robo, Combattler V, Daitarn 3 y Dancouga.',
      buyingTip: 'La versión monocromo es asequible; la versión WonderSwan Color (2001) es un verdadero grial portátil.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-compact3-wsc',
      consoleId: 'classic',
      console: 'WonderSwan Color',
      title: 'Super Robot Wars Compact 3',
      jpTitle: 'スーパーロボット大戦COMPACT3',
      year: 2003,
      rarity: 'Grial (Muy Raro CIB)',
      regions: ['JP: 17 Jul 2003 (Banpresto)'],
      catalogCodes: ['SWJ-BPRC04'],
      boxContents: ['Cartucho WonderSwan Color', 'Caja de cartón', 'Manual a color'],
      specialEditions: [],
      versionDiffs: ['Lanzado al final de la vida comercial de WonderSwan Color con tirada reducida.', 'Debut de Folka Albark (Ialdabaoth) y The Vision of Escaflowne.'],
      collectorNotes: 'Uno de los griales más caros y codiciados de todo el coleccionismo Super Robot Wars.',
      images: [
        { url: 'https://thumbnails.libretro.com/Bandai%20-%20WonderSwan%20Color/Named_Boxarts/Super%20Robot%20Taisen%20Compact%203%20(Japan).png', caption: 'Portada Oficial — SRW Compact 3 (WonderSwan Color, 2003)' }
      ],
      synopsis: 'Cierre de la trilogía Compact en WonderSwan Color. Presenta a Folka Albark (Ialdabaoth), los guerreros Shura y debuts irrepetibles como Escaflowne y Betterman.',
      highlights: 'Último gran SRW de WonderSwan Color con sprites muy detallados y una lista de series única.',
      featuredSeries: 'Ialdabaoth / Shura (Debut), The Vision of Escaflowne, Betterman, Mekander Robo, Acrobunch, Gundam UC, Mazinger, Getter y Dunbine.',
      buyingTip: 'Su precio CIB es muy alto por su baja tirada de 2003; revisa siempre la autenticidad de la caja y el manual.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-mxp-psp',
      consoleId: 'handheld',
      console: 'PlayStation Portable (PSP)',
      title: 'Super Robot Wars MX Portable',
      jpTitle: 'スーパーロボット大戦MX ポータブル',
      year: 2005,
      rarity: 'Común / Buscado CIB',
      regions: ['JP: 29 Dic 2005 (Banpresto)'],
      catalogCodes: ['ULJS-00041'],
      boxContents: ['Disco UMD PSP', 'Manual a color', 'Insertos Banpresto'],
      specialEditions: [],
      versionDiffs: ['Port completo del aclamado SRW MX de PS2 en formato panorámico 16:9 con dificultad ligeramente ajustada (enemigos con más HP).'],
      collectorNotes: 'Uno de los primeros grandes SRW portátiles en PSP con voces completas y animaciones casi idénticas a PS2.',
      images: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Boxarts/Super%20Robot%20Taisen%20MX%20Portable%20(Japan).png', caption: 'Portada Oficial — SRW MX Portable (PSP, 2005)' }
      ],
      synopsis: 'Versión portátil completa de SRW MX con Hugo Medio y Aqua Centrum, RahXephon, Evangelion EoE y Zeorymer.',
      highlights: 'Conserva todas las voces y animaciones 2D espectaculares de PS2 adaptadas a la pantalla panorámica de PSP.',
      featuredSeries: 'Cerberus / Garmraid, RahXephon, Zeorymer, Evangelion EoE, Gear Fighter Dendoh, G Gundam, Nadesico y Mazinger.',
      buyingTip: 'Region-free en PSP; excelente alternativa portátil a la versión de PS2.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-completebox-ps1',
      consoleId: 'classic',
      console: 'PlayStation 1 (PS1)',
      title: 'Super Robot Wars Complete Box (2, 3 y EX)',
      jpTitle: 'スーパーロボット大戦コンプリートボックス',
      year: 1999,
      rarity: 'Raro (Box Completo con Obi)',
      regions: ['JP: 10 Jun 1999 (Banpresto)'],
      catalogCodes: ['SLPS-02070~1 (2 Discos)'],
      boxContents: ['2 Discos CD-ROM (Juego Completo + History Disk)', 'Estuche doble grueso PS1', 'Manual extenso + Obi'],
      specialEditions: [
        { name: 'History Disk (Disco 2)', detail: 'Incluye enciclopedia histórica, comparativas y modos de batalla rápida de la trilogía clásica DC.' }
      ],
      versionDiffs: ['Rehace por completo SRW 2, SRW 3 y SRW EX con el motor gráfico y sonoro de SRW F / F Final de 32 bits.', 'Posteriormente cada juego se vendió también por separado en PS1.'],
      collectorNotes: 'La forma definitiva de coleccionar y jugar la trilogía clásica de la Guerra DC en 32 bits.',
      images: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Super%20Robot%20Taisen%20Complete%20Box%20(Japan).png', caption: 'Portada Oficial — SRW Complete Box (PS1, 1999)' }
      ],
      synopsis: 'Compilación remake de 2nd SRW, 3rd SRW y SRW EX con el motor mejorado de SRW F en PlayStation 1.',
      highlights: 'Tres campañas completas remasterizadas con gráficos de 32 bits, música arreglada y mecánicas modernas de finales de los 90.',
      featuredSeries: 'Trilogía Clásica DC (SRW 2, SRW 3, SRW EX): Cybuster, Granzon, Gundam UC, Mazinger, Getter, Dunbine, Combattler V y Daitarn 3.',
      buyingTip: 'Asegúrate de que incluya ambos discos (Game Disk + History Disk).',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-2g-gb',
      consoleId: 'classic',
      console: 'Game Boy',
      title: '2nd Super Robot Wars G',
      jpTitle: '第2次スーパーロボット大戦G',
      year: 1995,
      rarity: 'Moderado / Raro CIB',
      regions: ['JP: 30 Jun 1995 (Banpresto)'],
      catalogCodes: ['DMG-AS2J-JPN'],
      boxContents: ['Cartucho Game Boy (Compatible Super Game Boy)', 'Caja de cartón', 'Manual'],
      specialEditions: [],
      versionDiffs: ['Remake ampliado de 2nd SRW (NES) para Game Boy que incorpora por primera vez a G Gundam y Victory Gundam a la historia clásica.'],
      collectorNotes: 'Histórico por ser el debut absoluto de Mobile Fighter G Gundam y V Gundam en la franquicia SRW.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Boxarts/Dai-2-Ji%20Super%20Robot%20Taisen%20G%20(Japan).png', caption: 'Portada Oficial — 2nd SRW G (Game Boy, 1995)' }
      ],
      synopsis: 'Reimaginación portátil de 2nd SRW con soporte Super Game Boy, mejoras de interfaz y el debut de G Gundam y V Gundam.',
      highlights: 'Expande el clásico de Famicom con nuevos escenarios, sistema de mejoras de SRW 4 y el debut de Domon Kasshu.',
      featuredSeries: 'G Gundam (Debut), V Gundam (Debut), Gundam UC, Mazinger Z, Great Mazinger, Grendizer, Getter Robo y Cybuster.',
      buyingTip: 'Muy disfrutable en Super Game Boy gracias a sus marcos y paletas personalizadas.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-4s-ps1',
      consoleId: 'classic',
      console: 'PlayStation 1 (PS1)',
      title: '4th Super Robot Wars S',
      jpTitle: '第4次スーパーロボット大戦S',
      year: 1996,
      rarity: 'Común / Accesible',
      regions: ['JP: 26 Ene 1996 (Banpresto)'],
      catalogCodes: ['SLPS-00196'],
      boxContents: ['CD-ROM PS1', 'Manual ilustrado', 'Obi Spine Card'],
      specialEditions: [],
      versionDiffs: ['Primera entrega de la franquicia con voces de los actores de doblaje japoneses (seiyuu) y cinemáticas FMV en PlayStation 1.'],
      collectorNotes: 'Hito histórico: inauguró la era con voces reales en Super Robot Wars.',
      images: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Dai-4-Ji%20Super%20Robot%20Taisen%20S%20(Japan).png', caption: 'Portada Oficial — 4th SRW S (PS1, 1996)' }
      ],
      synopsis: 'Edición Scramble de 4th Super Robot Wars para PlayStation 1 con doblaje de voces, banda sonora CD y nuevos escenarios.',
      highlights: 'Primer SRW con voces originales del anime y el cierre definitivo de la saga clásica antes de SRW F.',
      featuredSeries: 'Grungust / Huckebein / Gespenst, Gundam UC, Mazinger, Getter, Dancouga, Dunbine, L-Gaim, Daitarn 3, Combattler V y Zambot 3.',
      buyingTip: 'Económico y fácil de encontrar; ideal para empezar una colección PS1 de SRW.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-1hd-ps3',
      consoleId: 'modern',
      console: 'PS3 / PS Vita (PSN)',
      title: 'Super Robot Wars (HD Remake 2014)',
      jpTitle: 'スーパーロボット大戦 (HDリメイク)',
      year: 2014,
      rarity: 'Digital Exclusivo (PSN JP)',
      regions: ['JP: 10 Abr 2014 (Bono 3rd Z Jigoku-hen / Venta PSN 24 Abr 2014)'],
      catalogCodes: ['NPJB-00531 (PS3) / PCSG-00328 (Vita)'],
      boxContents: ['Distribución digital PSN', 'Gráficos HD rehechos desde cero manteniendo el sistema clásico sin pilotos humanos'],
      specialEditions: [],
      versionDiffs: ['Remake completo en alta definición del cartucho original de Game Boy (1991), incluyendo 2 capítulos adicionales exclusivos.'],
      collectorNotes: 'Solo disponible en formato digital en la PlayStation Store japonesa.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Boxarts/Super%20Robot%20Taisen%20(Japan).png', caption: 'Remake HD del Clásico de 1991 (PS3 / PS Vita, 2014)' }
      ],
      synopsis: 'Homenaje en alta definición al primer Super Robot Wars de 1991, conservando su esencia pura de robots conscientes y añadiendo una campaña expandida.',
      highlights: 'Sprites HD impecables, mecánicas modernizadas y la nostalgia intacta del origen de la saga.',
      featuredSeries: 'Mobile Suit Gundam, Mazinger Z y Getter Robo (robots conscientes).',
      buyingTip: 'Requiere cuenta PSN japonesa en PS3 o PS Vita para su compra/descarga.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-ogdp-ps3',
      consoleId: 'modern',
      console: 'PlayStation 3 (PS3)',
      title: 'Super Robot Wars OG: Dark Prison',
      jpTitle: 'スーパーロボット大戦OG ダークプリズン',
      year: 2013,
      rarity: 'Raro (Digital / Edición OG Infinite Battle)',
      regions: ['JP: 28 Nov 2013 (Bono Infinite Battle) / 17 Abr 2014 (PSN Standalone)'],
      catalogCodes: ['BLJS-10248 (Incluido con OG Infinite Battle Edición Limitada)'],
      boxContents: ['Edición Limitada de SRW OG Infinite Battle con código de descarga de Dark Prison', 'Lanzamiento digital independiente en PSN JP (2014)'],
      specialEditions: [
        { name: 'SRW OG Infinite Battle Limited Edition', detail: 'Caja coleccionista de PS3 que incluía el juego de acción 3D Infinite Battle más el acceso anticipado a Dark Prison.' }
      ],
      versionDiffs: ['Campaña táctica de 27 escenarios protagonizada exclusivamente por Shu Shirakawa (Granzon / Neo Granzon) con el motor HD de 2nd SRW OG.'],
      collectorNotes: 'Pieza esencial del canon OG que relata los eventos de Shu Shirakawa durante 2nd SRW OG.',
      images: [
        { url: 'https://static.wikia.nocookie.net/superrobotwars/images/1/1e/SRW_OG_Dark_Prison_Logo.jpg/revision/latest', caption: 'Arte Oficial — SRW OG: Dark Prison (PS3, 2013)' }
      ],
      synopsis: 'Historia paralela protagonizada por Shu Shirakawa, Saphine Grace, Monica y Selena Recital durante su resurrección y ascenso al Neo Granzon.',
      highlights: 'Permite controlar al Granzon y al Neo Granzon desde el primer plano con las animaciones HD de 2nd OG.',
      featuredSeries: '100% Banpresto Originals (Granzon, Neo Granzon, Wiesel, Valsione, Gespenst Mk-II, La Gias).',
      buyingTip: 'El código de la edición limitada física ya expiró; actualmente solo se obtiene vía PSN Japón en PS3.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-ef-exceed-ds',
      consoleId: 'handheld',
      console: 'Nintendo DS',
      title: 'SRW OG Saga: Endless Frontier EXCEED',
      jpTitle: '無限のフロンティアEXCEED スーパーロボット大戦OGサーガ',
      year: 2010,
      rarity: 'Raro (CIB / Edición Limitada)',
      regions: ['JP: 25 Feb 2010 (Bandai Namco — Solo Japón)'],
      catalogCodes: ['NTR-BMFJ-JPN'],
      boxContents: ['Tarjeta Nintendo DS', 'Manual ilustrado por Kazue Saito', 'Edición Limitada con 2 CDs de Soundtrack y Booklet'],
      specialEditions: [
        { name: 'EXCEED Limited Edition Box', detail: 'Incluye caja coleccionista, 2 CDs de banda sonora original y libro de arte especial.' }
      ],
      versionDiffs: ['Secuela directa desarrollada por Monolith Soft con nuevos protagonistas (Aledy Naash & Neige Hausen), Axel Almer, Alfimi y Fighter Roar.', 'Cuenta con traducción fan completa al inglés.'],
      collectorNotes: 'Nunca salió oficialmente de Japón, lo que ha elevado mucho su valor coleccionista en estado CIB.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Mugen%20no%20Frontier%20EXCEED%20-%20Super%20Robot%20Taisen%20OG%20Saga%20(Japan).png', caption: 'Portada Oficial — Endless Frontier EXCEED (NDS, 2010)' }
      ],
      synopsis: 'Secuela del RPG de combos de Monolith Soft ambientado en el universo Cross Gate de OG, expandiendo el sistema de batalla y el reparto.',
      highlights: 'Regresan Haken, Kaguya y KOS-MOS junto a Axel Almer, Alfimi y nuevos héroes de la dimensión Shura.',
      featuredSeries: 'Banpresto OG Originals + Namco (KOS-MOS, MOMO, Xiaomu, Reiji).',
      buyingTip: 'Region-free en DS; la Edición Limitada con banda sonora es una joya de vitrina.',
      language: 'Parche Fan EN'
    },
    {
      id: 'srw-sc12-ps2',
      consoleId: 'ps2',
      console: 'PlayStation 2 (PS2)',
      title: 'SRW Scramble Commander 1 & The 2nd',
      jpTitle: 'スーパーロボット大戦Scramble Commander / the 2nd',
      year: 2003,
      rarity: 'Moderado (CIB PS2 JP)',
      regions: ['SC 1: 6 Nov 2003 (Banpresto)', 'SC the 2nd: 1 Nov 2007 (Banpresto)'],
      catalogCodes: ['SLPS-25288 (SC 1)', 'SLPS-25823 (SC the 2nd)'],
      boxContents: ['DVD-ROM PS2', 'Manual a color'],
      specialEditions: [],
      versionDiffs: ['Spin-offs de estrategia en tiempo real (RTS) en 3D escala real.', 'SC the 2nd marcó el debut de Macross Zero en la saga.'],
      collectorNotes: 'Piezas curiosas y accesibles para completar una colección de PlayStation 2.',
      images: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Super%20Robot%20Taisen%20-%20Scramble%20Commander%20(Japan).png', caption: 'Portada Oficial — Scramble Commander (PS2, 2003)' }
      ],
      synopsis: 'Dilogía RTS en tiempo real para PS2 con modelos 3D en escala real y batallas masivas simultáneas.',
      highlights: 'Combates dinámicos sin turnos con Macross Zero, RahXephon, Evangelion, Gundam SEED Destiny y Mazinger.',
      featuredSeries: 'Macross Zero (Debut), Gundam UC/SEED/Wing, Evangelion, RahXephon, Mazinger, Getter, Raideen y Dancouga.',
      buyingTip: 'Fáciles de encontrar a buen precio en Japón; SC the 2nd mejora notablemente el control y el elenco.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-gakuen-ds',
      consoleId: 'handheld',
      console: 'Nintendo DS',
      title: 'Super Robot Gakuen',
      jpTitle: 'スパロボ学園',
      year: 2009,
      rarity: 'Moderado (CIB NDS JP)',
      regions: ['JP: 27 Ago 2009 (Bandai Namco)'],
      catalogCodes: ['NTR-CRGJ-JPN'],
      boxContents: ['Tarjeta Nintendo DS', 'Manual a color'],
      specialEditions: [],
      versionDiffs: ['Spin-off de aventura escolar y duelos 5v5 utilizando sprites y animaciones de los títulos de GBA y Nintendo DS.'],
      collectorNotes: 'Muy querido por coleccionistas de DS por incluir más de 200 unidades jugables de toda la era GBA/DS en combates rápidos.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/SupaRobo%20Gakuen%20(Japan).png', caption: 'Portada Oficial — Super Robot Gakuen (NDS, 2009)' }
      ],
      synopsis: 'Aventura de misterio escolar en la Academia SupaRobo donde los estudiantes compiten en un simulador de batallas SRW.',
      highlights: 'Reúne mechas de OG1, OG2, J, W y K en duelos tácticos rápidos con soporte multijugador.',
      featuredSeries: 'Más de 200 unidades de SRW OG, J, W y K (Gundam, Mazinger, Getter, GaoGaiGar, Full Metal Panic, Tekkaman Blade).',
      buyingTip: 'Region-free en DS/3DS y todavía económico en tiendas japonesas.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-linkbattler-gbc',
      consoleId: 'handheld',
      console: 'Game Boy Color',
      title: 'Super Robot Wars Link Battler',
      jpTitle: 'スーパーロボット大戦リンクバトラー',
      year: 1999,
      rarity: 'Raro (CIB GBC JP)',
      regions: ['JP: 1 Oct 1999 (Banpresto)'],
      catalogCodes: ['CGB-ALBJ-JPN'],
      boxContents: ['Cartucho Game Boy Color', 'Caja de cartón', 'Manual con guía de conexión Transfer Pak'],
      specialEditions: [],
      versionDiffs: ['Diseñado como compañero portátil de Super Robot Wars 64 mediante el Transfer Pak de Nintendo 64.'],
      collectorNotes: 'Pieza de culto indispensable si coleccionas Super Robot Wars 64 y hardware de Nintendo 64 / GBC.',
      images: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Color/Named_Boxarts/Super%20Robot%20Taisen%20-%20Link%20Battler%20(Japan).png', caption: 'Portada Oficial — SRW Link Battler (GBC, 1999)' }
      ],
      synopsis: 'Spin-off de entrenamiento y duelos 3v3 para Game Boy Color con conectividad bidireccional hacia Super Robot Wars 64.',
      highlights: 'Desbloquea unidades y bonificaciones secretas en SRW 64 a través del Transfer Pak.',
      featuredSeries: 'Elenco compartido con SRW 64 (Gundam, Mazinger, Getter, Giant Robo, Godmars, Dancouga y Originales).',
      buyingTip: 'Verifica el estado de la pila interna del cartucho GBC si planeas vincularlo con SRW 64.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-xomega-mobile',
      consoleId: 'mobile',
      console: 'iOS / Android (2015–2021)',
      title: 'Super Robot Wars X-Ω (Cross Omega)',
      jpTitle: 'スーパーロボット大戦X-Ω',
      year: 2015,
      rarity: 'Servicio Cerrado (Archivo Offline 2021)',
      regions: ['JP: 5 Oct 2015 – 30 Mar 2021 (Bandai Namco / Sega)'],
      catalogCodes: ['App Store / Google Play JP'],
      boxContents: ['Aplicación móvil gratuita con microtransacciones', 'Versión Archivo Offline lanzada en 2021'],
      specialEditions: [
        { name: 'Edición Archivo Offline (2021)', detail: 'Permitía conservar el catálogo de unidades e ilustraciones obtenidas tras el cierre de servidores.' }
      ],
      versionDiffs: ['Combate en tiempo real por carriles (Line Operation Battle) con más de 100 colaboraciones históricas.'],
      collectorNotes: 'Ostenta el récord absoluto de franquicias invitadas en un Super Robot Wars.',
      images: [
        { url: 'https://upload.wikimedia.org/wikipedia/en/2/29/Super_Robot_Wars_X-Omega_logo.png', caption: 'Logo Oficial — SRW X-Ω (iOS / Android, 2015–2021)' }
      ],
      synopsis: 'Entrega móvil histórica de 5 años y medio de servicio con Van Ein (Asahi & Shatte) y más de cien series invitadas.',
      highlights: 'Crossovers legendarios: Star Driver, Zegapain, Xenogears, Sakura Wars, Godzilla, Mega Man, Hatsune Miku y Crayon Shin-chan.',
      featuredSeries: 'Más de 100 franquicias mecha y colaboraciones especiales.',
      buyingTip: 'Servidores cerrados en marzo de 2021; su legado visual y sonoro se documenta en guías y artbooks oficiales.',
      language: 'Solo Japonés'
    },
    {
      id: 'srw-dd-mobile',
      consoleId: 'mobile',
      console: 'iOS / Android (En Servicio)',
      title: 'Super Robot Wars DD',
      jpTitle: 'スーパーロボット大戦DD',
      year: 2019,
      rarity: 'Servicio Activo (JP / TW)',
      regions: ['JP / TW: 21 Ago 2019 – Presente (Bandai Namco)'],
      catalogCodes: ['App Store / Google Play (JP / TW)'],
      boxContents: ['Juego táctico por turnos gratuito con actualizaciones mensuales de historia y eventos Cross-Pilot'],
      specialEditions: [
        { name: 'Eventos Cross-Pilot', detail: 'Eventos especiales donde pilotos icónicos intercambian mechas entre franquicias (ej. Amuro en Mazinger Z).' }
      ],
      versionDiffs: ['Mantiene el sistema clásico por turnos con animaciones HD de consola y sistema de equipamiento Unit Parts.'],
      collectorNotes: 'Principal fuente actual de nuevas historias originales (Didarion, Graf Din) y debuts inesperados como Devilman y Valvrave.',
      images: [
        { url: 'https://upload.wikimedia.org/wikipedia/en/1/10/Super_Robot_Wars_DD_logo.png', caption: 'Logo Oficial — SRW DD (iOS / Android, 2019–Presente)' }
      ],
      synopsis: 'Super Robot Wars táctico continuo para móviles protagonizado por Didarion y Meguru Daiba a través de múltiples mundos paralelos.',
      highlights: 'Debut de Valvrave, Devilman, Aldnoah.Zero y Active Raid, además de los celebrados eventos Cross-Pilot.',
      featuredSeries: 'Didarion (Original), Valvrave, Devilman, Aldnoah.Zero, Gundam IBO / 00 / Unicorn, Evangelion, Mazinkaiser, Shin Getter, GaoGaiGar y Code Geass.',
      buyingTip: 'Disponible gratis en las tiendas de aplicaciones de Japón y Taiwán (sin bloqueo IP).',
      language: 'Solo Japonés'
    }
  ];

  var have = {};
  C.games.forEach(function (g) { have[g.id] = true; });
  EXTRA_COLLECTION_GAMES.forEach(function (gm) {
    if (!have[gm.id]) C.games.push(gm);
  });

  // ---------------------------------------------------------------------------
  // ENRIQUECIMIENTO DE GALERÍAS MULTI-FOTO Y EDICIONES DE COLECCIONISTA
  // ---------------------------------------------------------------------------
  var GALLERY_AND_COLLECTOR_PATCH = {
    'srw-oe-psp': {
      extraImages: [
        { url: './assets/landing/cx-srw30-cluster.jpg', caption: 'Visual Crossover — Patlabor, Zoids, Gurren Lagann, Code Geass y Eldran' },
        { url: './assets/landing/cx-srwy-cluster.jpg', caption: 'Formato Episódico 8 Capítulos + Motor 3D sin Cuadrícula (PSN JP)' }
      ]
    },
    'srw-z3-jigoku-ps3': {
      extraImages: [
        { url: './assets/landing/cx-srwy-cluster.jpg', caption: 'Arte Promocional HD — Z-BLUE (Genion, Unicorn, Eva Rebuild, Gurren Lagann)' }
      ],
      extraEditions: [
        { name: 'Edición Reserva JP (Folleto Oficial + Código SRW 1 HD)', detail: 'La primera tirada en PS3 y PS Vita incluyó el código de descarga gratuita de Super Robot Wars (1991) HD Remake.' }
      ]
    },
    'srw-z3-tengoku-ps3': {
      extraImages: [
        { url: './assets/landing/cx-srw30-cluster.jpg', caption: 'Clímax de la Trilogía Z — Diebuster, Gunbuster, Unicorn y Shurouga Sin' }
      ],
      extraEditions: [
        { name: 'Bono Rengoku-hen (Campaña Puente de 15 Escenarios)', detail: 'Incluido en la primera tirada física de PS3/Vita; conecta Jigoku-hen con Tengoku-hen.' }
      ]
    },
    'srw-k-ds': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Titles/Super%20Robot%20Taisen%20K%20(Japan).png', caption: 'Pantalla de Título Dual Screen (Nintendo DS, 2009)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Snaps/Super%20Robot%20Taisen%20K%20(Japan).png', caption: 'Captura Real de Combate Partner Battle (NDS)' }
      ]
    },
    'srw-l-ds': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Titles/Super%20Robot%20Taisen%20L%20(Japan).png', caption: 'Pantalla de Título Dual Screen (Nintendo DS, 2010)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Snaps/Super%20Robot%20Taisen%20L%20(Japan).png', caption: 'Captura Real de Combate en Hardware NDS' }
      ]
    },
    'srw-neo-wii': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Titles/Super%20Robot%20Taisen%20NEO%20(Japan).png', caption: 'Pantalla de Título 3D (Nintendo Wii, 2009)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Snaps/Super%20Robot%20Taisen%20NEO%20(Japan).png', caption: 'Captura Real del Motor 3D sin Cuadrícula (Wii)' }
      ]
    },
    'srw-shin-ps1': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Titles/Shin%20Super%20Robot%20Taisen%20(Japan).png', caption: 'Pantalla de Título Original (PlayStation 1, 1996)' },
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Shin%20Super%20Robot%20Taisen%20(Japan).png', caption: 'Captura Real 3D Escala Real (Debut SRX Team)' },
        { url: './assets/landing/og-kaida-srx.jpg', caption: 'Lámina Oficial — SRX-00 (Nacido en Shin SRW, 1996)' }
      ]
    },
    'srw-compact1-ws': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Bandai%20-%20WonderSwan/Named_Titles/Super%20Robot%20Taisen%20Compact%20(Japan).png', caption: 'Pantalla de Título WonderSwan (1999)' },
        { url: 'https://thumbnails.libretro.com/Bandai%20-%20WonderSwan/Named_Snaps/Super%20Robot%20Taisen%20Compact%20(Japan).png', caption: 'Captura Real en Hardware WonderSwan' }
      ]
    },
    'srw-compact3-wsc': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Bandai%20-%20WonderSwan%20Color/Named_Titles/Super%20Robot%20Taisen%20Compact%203%20(Japan).png', caption: 'Pantalla de Título WonderSwan Color (2003)' },
        { url: 'https://thumbnails.libretro.com/Bandai%20-%20WonderSwan%20Color/Named_Snaps/Super%20Robot%20Taisen%20Compact%203%20(Japan).png', caption: 'Captura Real — Debut de Ialdabaoth y Escaflowne' }
      ],
      extraEditions: [
        { name: 'Tirada Única WonderSwan Color (2003)', detail: 'Nunca tuvo reedición económica ni port directo; su caja vertical de cartón y manual a color intactos lo convierten en un grial mayor.' }
      ]
    },
    'srw-mxp-psp': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Titles/Super%20Robot%20Taisen%20MX%20Portable%20(Japan).png', caption: 'Pantalla de Título Panorámica 16:9 (PSP, 2005)' },
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation%20Portable/Named_Snaps/Super%20Robot%20Taisen%20MX%20Portable%20(Japan).png', caption: 'Captura Real en Hardware PSP' }
      ],
      extraEditions: [
        { name: 'Edición PSP The Best (2007)', detail: 'Reedición económica japonesa en UMD con portada plateada y el mismo contenido completo.' }
      ]
    },
    'srw-completebox-ps1': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Titles/Super%20Robot%20Taisen%20Complete%20Box%20(Japan).png', caption: 'Pantalla de Título — SRW Complete Box (PS1, 1999)' },
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Super%20Robot%20Taisen%20Complete%20Box%20(Japan).png', caption: 'Captura Real Remake 32-Bit (SRW 2 / 3 / EX)' }
      ]
    },
    'srw-2g-gb': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Titles/Dai-2-Ji%20Super%20Robot%20Taisen%20G%20(Japan).png', caption: 'Pantalla de Título Game Boy (1995)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Snaps/Dai-2-Ji%20Super%20Robot%20Taisen%20G%20(Japan).png', caption: 'Captura Real — Debut de G Gundam y V Gundam' }
      ],
      extraEditions: [
        { name: 'Edición Super Game Boy Compatible (1995)', detail: 'Incluye marco temático personalizado y paletas de color al jugarse en Super Famicom mediante Super Game Boy.' }
      ]
    },
    'srw-4s-ps1': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Titles/Dai-4-Ji%20Super%20Robot%20Taisen%20S%20(Japan).png', caption: 'Pantalla de Título PS1 (Primer SRW con Voces, 1996)' },
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Dai-4-Ji%20Super%20Robot%20Taisen%20S%20(Japan).png', caption: 'Captura Real PS1 con Cinemáticas y Seiyuu' }
      ],
      extraEditions: [
        { name: 'Edición PlayStation The Best (1997)', detail: 'Reedición oficial de Banpresto con etiqueta dorada The Best tras superar las 500.000 copias.' }
      ]
    },
    'srw-1hd-ps3': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy/Named_Titles/Super%20Robot%20Taisen%20(Japan).png', caption: 'Homenaje al Clásico de 1991 Remasterizado en HD (PS3 / Vita, 2014)' }
      ],
      extraEditions: [
        { name: 'Código Exclusivo Primera Tirada 3rd SRW Z Jigoku-hen', detail: 'Originalmente entregado gratis con las primeras copias de Jigoku-hen antes de venderse por separado en PSN JP.' }
      ]
    },
    'srw-ogdp-ps3': {
      extraImages: [
        { url: './assets/landing/og-kaida-cybuster.jpg', caption: 'Universo La Gias & Shu Shirakawa (Granzon / Neo Granzon)' }
      ]
    },
    'srw-ef-exceed-ds': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Titles/Mugen%20no%20Frontier%20EXCEED%20-%20Super%20Robot%20Taisen%20OG%20Saga%20(Japan).png', caption: 'Pantalla de Título — Endless Frontier EXCEED (NDS, 2010)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Snaps/Mugen%20no%20Frontier%20EXCEED%20-%20Super%20Robot%20Taisen%20OG%20Saga%20(Japan).png', caption: 'Captura Real de Combate de Combos (Monolith Soft)' }
      ]
    },
    'srw-sc12-ps2': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Titles/Super%20Robot%20Taisen%20-%20Scramble%20Commander%20(Japan).png', caption: 'Pantalla de Título RTS 3D (PS2, 2003)' },
        { url: 'https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Snaps/Super%20Robot%20Taisen%20-%20Scramble%20Commander%20(Japan).png', caption: 'Captura Real de Batalla en Tiempo Real (PS2)' }
      ],
      extraEditions: [
        { name: 'Bono de Reserva Scramble Commander the 2nd (2007)', detail: 'Incluyó un DVD promocional especial con tráilers de mechas en escala real y arte de Macross Zero.' }
      ]
    },
    'srw-gakuen-ds': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Titles/SupaRobo%20Gakuen%20(Japan).png', caption: 'Pantalla de Título — Super Robot Gakuen (NDS, 2009)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Snaps/SupaRobo%20Gakuen%20(Japan).png', caption: 'Captura Real del Simulador Escolar 5v5 (NDS)' }
      ],
      extraEditions: [
        { name: 'Bono de Reserva JP (Libreto Academia SupaRobo)', detail: 'Folleto ilustrado con perfiles de estudiantes y estrategias de equipos para el modo duelo.' }
      ]
    },
    'srw-linkbattler-gbc': {
      extraImages: [
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Color/Named_Titles/Super%20Robot%20Taisen%20-%20Link%20Battler%20(Japan).png', caption: 'Pantalla de Título Game Boy Color (1999)' },
        { url: 'https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Color/Named_Snaps/Super%20Robot%20Taisen%20-%20Link%20Battler%20(Japan).png', caption: 'Captura Real — Duelo 3v3 Compatible con SRW 64' }
      ],
      extraEditions: [
        { name: 'Pack Oficial Transfer Pak N64 + SRW 64', detail: 'Se promocionó junto al Nintendo 64 Transfer Pak para intercambiar unidades exclusivas con Super Robot Wars 64.' }
      ]
    },
    'srw-xomega-mobile': {
      extraImages: [
        { url: './assets/landing/cx-srw30-hero.jpg', caption: 'Legado de más de 100 Franquicias Crossover (2015–2021)' }
      ]
    },
    'srw-dd-mobile': {
      extraImages: [
        { url: './assets/landing/cx-srwy-hero.jpg', caption: 'Servicio Continuo Táctico + Eventos Cross-Pilot (2019–Presente)' }
      ]
    }
  };

  C.games.forEach(function (gm) {
    var patch = GALLERY_AND_COLLECTOR_PATCH[gm.id];
    if (!patch) return;
    if (patch.extraImages) {
      gm.images = gm.images || [];
      patch.extraImages.forEach(function (im) {
        if (!gm.images.some(function (x) { return x.url === im.url; })) gm.images.push(im);
      });
    }
    if (patch.extraEditions) {
      gm.specialEditions = gm.specialEditions || [];
      patch.extraEditions.forEach(function (ed) {
        if (!gm.specialEditions.some(function (x) { return x.name === ed.name; })) gm.specialEditions.push(ed);
      });
    }
  });
})(window);
