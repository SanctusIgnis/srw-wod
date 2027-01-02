/* =============================================================================
 * SRW WoD — BÓVEDA EDITORIAL: MANGA, ARTBOOKS, DRAMA CDs Y MAESTROS DISEÑADORES
 * Documentación curatorial de obras impresas, audio-dramas canónicos y los
 * legendarios productores, ilustradores y diseñadores mecha de la saga SRW.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  NS.MEDIA_VAULT_DB = {
    meta: {
      title: 'Bóveda Editorial — Manga, Artbooks, Drama CDs y Maestros',
      subtitle: 'El universo expandido oficial de Super Robot Wars más allá de los videojuegos: mangas canónicos OG, libros de arte Official Perfect File, Drama CDs y los genios detrás del diseño mecha.'
    },
    mangas: [
      {
        id: 'mg-record-atx', title: 'SRW OG: Record of ATX', jpTitle: 'スーパーロボット大戦OG -レコード・オブ・ATX-',
        author: 'Tatsunosuke Yatsufusa (Arte) / Banpresto (Historia)', years: '2007–2017 (Serializado en Dengeki Hobby / Comic Walker)',
        volumes: '5 Vols. (Divine Wars) + 6 Vols. (The Inspector)',
        canonStatus: 'Adaptación Oficial Expandida (Ruta Kyosuke)',
        summary: 'A diferencia del anime Divine Wars (centrado en Ryusei), Record of ATX narra la Guerra DC y la Guerra L5 desde el punto de vista de Kyosuke Nanbu y Excellen Browning, añadiendo escenas inéditas, trasfondo militar de ATX y coreografías espectaculares.'
      },
      {
        id: 'mg-masou-kishin', title: 'Masou Kishin: The Lord of Elemental (Manga)', jpTitle: '魔装機神 THE LORD OF ELEMENTAL',
        author: 'Satoshi Urushihara / Varios autores (Famitsu / Dengeki)', years: '1996–2012',
        volumes: 'Múltiples antologías y adaptaciones oficiales',
        canonStatus: 'Complemento Lore de La Gias',
        summary: 'Profundiza en el mundo subterráneo de La Gias, el entrenamiento de Masaki Andoh con el Cybuster, la rivalidad con Shu Shirakawa y el origen de los cuatro Señores Elementales.'
      },
      {
        id: 'mg-kurogane-kokou', title: 'SRW OG: Kurogane no Kokou (The Steel Roar)', jpTitle: 'スーパーロボット大戦OG 告死鳥戦記 / 鋼鉄の咆哮',
        author: 'Banpresto / Dengeki Hobby Magazine', years: '2011–2015',
        volumes: 'Novela fotográfica + Manga oficial (Proyecto Lost Children)',
        canonStatus: 'Canon Oficial (Enlaza con 2nd OG y Moon Dwellers)',
        summary: 'Relata las misiones encubiertas del escuadrón Cry Wolves y el prototipo Gespenst Haken / Huckebein Exbein, sirviendo de puente oficial hacia 2nd SRW OG en PS3.'
      },
      {
        id: 'mg-og-chronicle', title: 'Super Robot Wars OG Chronicle', jpTitle: 'スーパーロボット大戦OGクロニクル',
        author: 'Varios mangakas invitados (Dengeki Comics)', years: '2005–2008',
        volumes: '3 Volúmenes recopilatorios',
        canonStatus: 'Historias Cortas Oficiales',
        summary: 'Antología oficial supervisada por Takanobu Terada con relatos cortos que exploran la vida cotidiana en el Hagane, el pasado de Sanger Zonvolt y anécdotas de Latooni, Kusuha y Bullet.'
      },
      {
        id: 'mg-shin-mazinger-zero', title: 'Shin Mazinger ZERO vs Ankoku Daishogun', jpTitle: '真マジンガーZERO vs 暗黒大将軍',
        author: 'Yoshiaki Tabata & Yuki Yogo (Original: Go Nagai)', years: '2009–2015',
        volumes: '9 Vols. (ZERO) + 8 Vols. (vs Dark General)',
        canonStatus: 'Obra Manga Integrada en SRW V y X',
        summary: 'Uno de los pocos mangas sin anime propio que Banpresto adaptó directamente a SRW V y X con voces oficiales, inmortalizando a Mazinger ZERO y a Mazinger Emperor G.'
      },
      {
        id: 'mg-crossbone', title: 'Mobile Suit Crossbone Gundam', jpTitle: '機動戦士クロスボーン・ガンダム',
        author: 'Yuichi Hasegawa (Concepto: Yoshiyuki Tomino)', years: '1994–1997',
        volumes: '6 Volúmenes (+ Steel 7, Ghost, Dust)',
        canonStatus: 'Obra Manga Integrada en Alpha 2, V, X y T',
        summary: 'Gracias a SRW Alpha 2 (2003), Tobia Arronax y Kincade Nau recibieron actores de voz y animaciones oficiales por primera vez en la historia.'
      }
    ],
    artbooks: [
      {
        id: 'ab-perfect-file', title: 'Super Robot Wars OG: Official Perfect File',
        publisher: 'Enterbrain / Famitsu Books (Japón)', year: '2007–2016 (Ediciones OGs, 2nd OG y Moon Dwellers)',
        type: 'Artbook & Biblia Técnica',
        detail: 'La referencia máxima que inspira la dirección artística de SRW WoD: fichas completas de cada Personal Trooper, bocetos de cabina, esquemas de armas, entrevistas a Terada y cronología oficial.'
      },
      {
        id: 'ab-20th-memorial', title: 'Super Robot Wars 20th Anniversary Memorial Book',
        publisher: 'Kadokawa / Banpresto', year: '2011',
        type: 'Libro Conmemorativo',
        detail: 'Recopila las portadas históricas desde Game Boy (1991) hasta 2nd SRW Z, ilustraciones de Yuji Kaida y estadísticas oficiales de producción de dos décadas.'
      },
      {
        id: 'ab-30th-artbook', title: 'Super Robot Wars 30th Anniversary Complete Works',
        publisher: 'Bandai Namco Entertainment', year: '2021',
        type: 'Compendio 30.º Aniversario',
        detail: 'Documenta la evolución visual de toda la saga hasta SRW 30, incluyendo arte de producción del Huckebein 30 / 30th y el acorazado Dreisträger.'
      },
      {
        id: 'ab-drama-cd', title: 'SRW OG Official Drama CD Series (Vol. 1–3)',
        publisher: 'Lantis / Bandai Visual', year: '2005–2011',
        type: 'Audio-Drama Canónico',
        detail: 'Grabados con el elenco original de seiyuu (Tomokazu Sugita, Hikaru Midorikawa, Toshiyuki Morikawa). Varios puentes narrativos entre OG1, OG2 y OG Gaiden ocurren en estos discos.'
      },
      {
        id: 'ab-kaida-works', title: 'Yuji Kaida: Super Robot Wars Boxart Gallery',
        publisher: 'Banpresto / Hobby Japan', year: '1991–2021',
        type: 'Galería de Pinturas Originales',
        detail: 'Las icónicas pinturas al óleo/acrílico de Yuji Kaida para las cajas de SRW OG1, OG2, OGs, 2nd OG y la era clásica definieron el estándar visual de lujo de la saga.'
      },
      {
        id: 'ab-obari-works', title: 'Masami Obari: G-1 & SRW OG Animation Works',
        publisher: 'Media Works / Ichijinsha', year: '2011',
        type: 'Key Frames & Storyboards',
        detail: 'Recopilación de fotogramas clave, "Obari Poses" de espada y storyboards originales de SRW OG: The Inspector (Dygenguar, RyuKoOh, Alteisen Riese).'
      }
    ],
    masters: [
      {
        id: 'ms-terada', name: 'Takanobu Terada (寺田貴信)', role: 'Productor Histórico & Supervisor de Serie (1994–2021)',
        signatureWorks: ['SRW 4', 'Saga Alpha', 'Saga OG completa', 'Saga Z', 'SRW V/X/T/30'],
        bio: 'El rostro y alma creativa de Super Robot Wars durante casi 30 años. Impulsó la creación del universo Original Generation, supervisó personalmente las adaptaciones de anime y defendió la fidelidad absoluta hacia cada serie invitada.'
      },
      {
        id: 'ms-saito', name: 'Kazue Saito (斉藤和衛)', role: 'Diseñador Mecha Maestro de Banpresto OG',
        signatureWorks: ['Alteisen / Alteisen Riese', 'Weissritter', 'Cybuster', 'Granzon', 'Wildwürger', 'RyuKoOh'],
        bio: 'Arquitecto visual de la identidad de SRW Original Generation. Sus diseños combinan siluetas agresivas con ingeniería militar realista y carisma de Super Robot.'
      },
      {
        id: 'ms-katoki', name: 'Hajime Katoki (カトキハジメ)', role: 'Diseñador Mecha Invitado (Ver.Ka)',
        signatureWorks: ['Huckebein (008L / Mk-II / Mk-III)', 'R-1 / R-2 / R-3 / SRX', 'R-GUN', 'Exbein', 'Huckebein 30'],
        bio: 'Leyenda del diseño Gundam (Sentinel, Unicorn, Wing EW) que aportó a SRW el linaje completo de los Huckebein y el Proyecto SRX con proporciones estilizadas e inconfundibles.'
      },
      {
        id: 'ms-obari', name: 'Masami Obari (大張正己)', role: 'Director de Anime & Diseñador Mecha',
        signatureWorks: ['SRW OG: The Inspector (Director)', 'Dygenguar', 'Aussenseiter', 'Dancouga', 'Compatible Kaiser'],
        bio: 'Famoso por la legendaria "Obari Pose" de espada gigante y sus perspectivas dinámicas 2D. Convirtió OG: The Inspector en una obra de culto del anime mecha moderno.'
      },
      {
        id: 'ms-kaida', name: 'Yuji Kaida (開田裕治)', role: 'Ilustrador Maestro de Portadas (Boxart)',
        signatureWorks: ['Portadas SRW OG1 / OG2 / OGs', 'Ilustraciones SRX, Alteisen y Dygenguar', 'Cajas Gunpla y Chogokin'],
        bio: 'Conocido como el "Pintor de Monstruos y Robots", sus ilustraciones pictóricas dieron a las portadas de Super Robot Wars un aura épica de galería de arte.'
      },
      {
        id: 'ms-kono', name: 'Sachiko Kono (河野さち子)', role: 'Diseñadora Principal de Personajes OG',
        signatureWorks: ['Kyosuke Nanbu', 'Excellen Browning', 'Ryusei Date', 'Lamia Loveless', 'Sanger Zonvolt', 'Masaki Andoh'],
        bio: 'Responsable de unificar el estilo visual de decenas de pilotos originales nacidos en distintas consolas bajo la estética elegante e inconfundible de SRW OG.'
      },
      {
        id: 'ms-miyatake', name: 'Kazuki Miyatake (宮武一貴)', role: 'Diseñador Mecha (Studio Nue)',
        signatureWorks: ['Grungust Type-0 / 1 / 2 / 3', 'Hagane', 'Hiryu Custom', 'Kurogane', 'Valsion'],
        bio: 'Co-fundador de Studio Nue (Macross, Dunbine), diseñó los acorazados emblemáticos y la familia pesada Grungust que vertebran toda la saga OG.'
      },
      {
        id: 'ms-okawara', name: 'Kunio Okawara (大河原邦男)', role: 'El Padre del Diseño Mecha Japonés',
        signatureWorks: ['RX-78-2 Gundam', 'VOTOMS Scopedog', 'GaoGaiGar', 'G Gundam', 'Gundam Wing', 'Gundam SEED'],
        bio: 'El primer diseñador mecánico profesional de la historia del anime. Sin su obra en Sunrise, más de la mitad del roster histórico de Super Robot Wars simplemente no existiría.'
      }
    ]
  };
})(window);
