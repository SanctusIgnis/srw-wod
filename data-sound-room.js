/* =============================================================================
 * SRW WoD — SOUND ROOM OFICIAL & BÓVEDA MUSICAL (JAM PROJECT / OG / ANIME)
 * 24 himnos legendarios de la saga Super Robot Wars con historia curatorial,
 * compositores, debut, "Efecto Trombe! Override" e integración con Sound Deck.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  NS.SOUND_ROOM_DB = {
    meta: {
      title: 'SRW Sound Room — Bóveda Musical y Himnos de Combate',
      subtitle: 'El alma sonora de Super Robot Wars: desde los himnos de JAM Project hasta los temas inmortales de OG (Trombe!, Dark Prison, Time to Come) y los clásicos del anime mecha.'
    },
    categories: [
      { id: 'all', label: 'Todos (24)' },
      { id: 'jam-project', label: 'JAM Project (8)' },
      { id: 'og-themes', label: 'Himnos OG (10)' },
      { id: 'crossover', label: 'Clásicos Anime (6)' }
    ],
    tracks: [
      // === JAM PROJECT ===
      {
        id: 'sr-skill', cat: 'jam-project', trackNo: '01',
        title: 'SKILL', artist: 'JAM Project', composer: 'Kenichi Sudo / Hironobu Kageyama',
        debut: '2nd SRW Alpha (PS2, 2003)', gameId: 'srwalpha2',
        mood: 'Himno Absoluto de Concierto',
        history: 'Considerado universalmente el himno no oficial de toda la franquicia Super Robot Wars. Su coro "¡Motto! ¡Motto!" se ha convertido en el cierre obligado de los conciertos de JAM Project en todo el mundo.',
        quote: 'I CAN FLY! YOU CAN FLY! WE CAN FLY! ¡Motto! ¡Motto!'
      },
      {
        id: 'sr-gong', cat: 'jam-project', trackNo: '02',
        title: 'GONG', artist: 'JAM Project', composer: 'Yohgo Kohno / Hironobu Kageyama',
        debut: '3rd SRW Alpha (PS2, 2005)', gameId: 'srwalpha3',
        mood: 'Épica Apocalíptica',
        history: 'Tema principal del gran cierre de la trilogía Alpha. Combina coros sinfónicos con guitarras pesadas para reflejar la batalla final de la galaxia contra los Keisar Ephes.',
        quote: '¡El gong de la batalla definitiva resuena en el cosmos!'
      },
      {
        id: 'sr-rocks', cat: 'jam-project', trackNo: '03',
        title: 'Rocks', artist: 'JAM Project', composer: 'Hironobu Kageyama / Yohgo Kohno',
        debut: 'SRW Original Generations (PS2, 2007)', gameId: 'ogs',
        mood: 'Energía OG Pura',
        history: 'Opening legendario de SRW OGs en PS2. Representa la consolidación definitiva del universo Original Generation en consola doméstica.',
        quote: '¡Acero contra acero, la nueva generación original despierta!'
      },
      {
        id: 'sr-hagane-messiah', cat: 'jam-project', trackNo: '04',
        title: 'Hagane no Messiah (鋼の救世主)', artist: 'JAM Project', composer: 'Masashi Chizawa / Kenichi Sudo',
        debut: 'SRW Alpha Gaiden (PS1, 2001)', gameId: 'srwag',
        mood: 'Metal Heroico Clásico',
        history: 'Primera colaboración histórica de JAM Project con Super Robot Wars. Marcó el inicio de una alianza musical que ya supera las dos décadas.',
        quote: 'El Mesías de Acero desciende sobre la Tierra devastada.'
      },
      {
        id: 'sr-maxon', cat: 'jam-project', trackNo: '05',
        title: 'MAXON', artist: 'JAM Project', composer: 'Hironobu Kageyama',
        debut: 'SRW OG: The Inspector (Anime, 2010)', gameId: 'og2',
        mood: 'Velocidad y Adrenalina 2D',
        history: 'Primer opening del anime OG: The Inspector dirigido por Masami Obari. Su ritmo frenético acompaña algunas de las mejores secuencias de animación mecha jamás dibujadas.',
        quote: '¡MAXON! ¡Acelera más allá del límite de los Inspectores!'
      },
      {
        id: 'sr-break-out', cat: 'jam-project', trackNo: '06',
        title: 'Break Out', artist: 'JAM Project', composer: 'Hironobu Kageyama',
        debut: 'SRW OG: Divine Wars (Anime, 2006)', gameId: 'og1',
        mood: 'Arranque Televisivo OG',
        history: 'Opening de la primera serie televisiva de SRW OG, inmortalizando el despegue del equipo SRX y el acorazado Hagane.',
        quote: '¡Rompe el destino! ¡Variable Formation!'
      },
      {
        id: 'sr-meikyuu', cat: 'jam-project', trackNo: '07',
        title: 'Meikyuu no Prisoner (迷宮のプリズナー)', artist: 'JAM Project', composer: 'Hironobu Kageyama',
        debut: 'SRW OG: The Animation (OVA, 2005)', gameId: 'ogg',
        mood: 'Tensión Dramática',
        history: 'Tema de apertura del OVA de 2005 (Incidente Bartoll), con un tono más oscuro y melancólico acorde al horror del Sistema ODE.',
        quote: 'Prisioneros del laberinto de acero...'
      },
      {
        id: 'sr-exceeder', cat: 'jam-project', trackNo: '08',
        title: 'Drei Kreuz ~Hagane no Survivor~', artist: 'JAM Project', composer: 'Hironobu Kageyama',
        debut: 'Super Robot Wars 30 (2021)', gameId: 'srw30',
        mood: 'Celebración 30.º Aniversario',
        history: 'Compuesto especialmente para el 30.º aniversario de la franquicia, celebrando tres décadas de crossovers mecha.',
        quote: '¡30 años de espíritu ardiente! ¡Dreisträger, a toda máquina!'
      },

      // === HIMNOS OG ===
      {
        id: 'sr-trombe', cat: 'og-themes', trackNo: '09',
        title: 'Trombe! (El Fenómeno Override)', artist: 'Banpresto Sound Team', composer: 'Takuya Hanaoka',
        debut: 'SRW Original Generation (GBA, 2002)', gameId: 'og1',
        mood: 'Leyenda del Fandom',
        history: 'CURIOSIDAD MÍTICA: En la programación de SRW OG, el tema de Ratsel Feinschmecker (Elzam V. Branstein) tiene prioridad absoluta sobre cualquier música de jefe final. Aunque luches contra un dios cósmico, si ataca Elzam, suena "Trombe!". El fandom bautizó esto como "Trombe! Override".',
        quote: '¡Mi caballo negro corre más rápido que el viento! ¡Trombe!'
      },
      {
        id: 'sr-sword-cleaves', cat: 'og-themes', trackNo: '10',
        title: 'The Sword That Cleaves Evil (悪を断つ剣)', artist: 'Banpresto Sound Team', composer: 'Takuya Hanaoka',
        debut: '2nd SRW Alpha / SRW OG2', gameId: 'og2',
        mood: 'Majestuosidad Samurái',
        history: 'Tema de Sanger Zonvolt y el Dygenguar. El riff de guitarra inicial seguido de trompetas imperiales anuncia el corte definitivo de la Zankantou.',
        quote: '¡Soy Sanger, la Espada que Parte el Mal! ¡No hay nada que mi Zankantou no pueda cortar!'
      },
      {
        id: 'sr-time-to-come', cat: 'og-themes', trackNo: '11',
        title: 'Time to Come', artist: 'Winkysoft / Banpresto', composer: 'Naofumi Tsuruyama',
        debut: '4th Super Robot Wars (SNES, 1995)', gameId: 'srw4',
        mood: 'Clásico de los Protagonistas',
        history: 'Nacido en SRW 4 para los protagonistas originales (Irm / Ring), se convirtió en el tema emblema de los pilotos originales de toda la era clásica y OG.',
        quote: '¡El momento ha llegado! ¡Grungust, modo despliegue!'
      },
      {
        id: 'sr-dark-prison', cat: 'og-themes', trackNo: '12',
        title: 'Dark Prison (ダークプリズン)', artist: 'Winkysoft / Banpresto', composer: 'Naofumi Tsuruyama',
        debut: 'SRW EX (SNES, 1994)', gameId: 'ogdp',
        mood: 'Solemnidad Barroca / Cósmica',
        history: 'Tema del enigmático Shu Shirakawa y el Granzon / Neo Granzon. Con órgano de iglesia y coros oscuros, transmite poder absoluto e indiferencia ante los mortales.',
        quote: 'Contemplad la singularidad del vacío... ¡Black Hole Cluster!'
      },
      {
        id: 'sr-cybuster', cat: 'og-themes', trackNo: '13',
        title: 'Neppuu! Shippuu! Cybuster (熱風!疾風!サイバスター)', artist: 'Winkysoft / Banpresto', composer: 'Naofumi Tsuruyama',
        debut: '2nd Super Robot Wars (NES, 1991)', gameId: 'mk1',
        mood: 'Velocidad del Viento',
        history: 'Uno de los primeros temas originales de la historia de SRW (1991). Acompaña a Masaki Andoh y al Señor Elemental del Viento en cada Cyflash y Akashic Buster.',
        quote: '¡Viento ardiente, vendaval! ¡Cybuster, adelante!'
      },
      {
        id: 'sr-steel-beowulf', cat: 'og-themes', trackNo: '14',
        title: 'Steel Beowulf (鋼鉄の孤狼)', artist: 'Banpresto Sound Team', composer: 'Takuya Hanaoka',
        debut: 'SRW Compact 2 / SRW OG1', gameId: 'og1',
        mood: 'Rock Pesado Táctico',
        history: 'Tema oficial de Kyosuke Nanbu y el Alteisen / Alteisen Riese. Refleja su estilo de combate directo, brutal y a quemarropa.',
        quote: 'Si no atraviesa el blindaje, simplemente dispara más fuerte. ¡Revolving Stake!'
      },
      {
        id: 'sr-variable-formation', cat: 'og-themes', trackNo: '15',
        title: 'Variable Formation (SRX Theme)', artist: 'Banpresto Sound Team', composer: 'Takuya Hanaoka',
        debut: 'Shin SRW / SRW Alpha / OG1', gameId: 'og1',
        mood: 'Combinación Super Robot',
        history: 'Melodía heroica que suena cuando R-1, R-2 Powered y R-3 Powered se combinan en el SRX para disparar el HTB Cannon.',
        quote: '¡Tenjou Tenga Nendou Bakusai Ken!'
      },
      {
        id: 'sr-ash-to-ash', cat: 'og-themes', trackNo: '16',
        title: 'Ash to Ash', artist: 'Banpresto Sound Team', composer: 'Takuya Hanaoka',
        debut: 'SRW A (GBA, 2001) / SRW OG2', gameId: 'srwa',
        mood: 'Duelo de Destinos',
        history: 'Tema de Lamia Loveless (Angelg / Vysaga), combinando melancolía electrónica con determinación feroz en combate.',
        quote: 'Sistema de combate W17 en línea... ¡Phantom Phoenix!'
      },
      {
        id: 'sr-vanishing-trooper', cat: 'og-themes', trackNo: '17',
        title: 'Vanishing Trooper', artist: 'Banpresto Sound Team', composer: 'Naofumi Tsuruyama',
        debut: 'SRW 4 / SRW Alpha / OG1', gameId: 'og1',
        mood: 'Alta Tecnología',
        history: 'Tema clásico de la familia Huckebein y el "Black Hole Engine", bautizado irónicamente por los fans tras la polémica legal de diseños que hizo "desaparecer" al Huckebein durante años.',
        quote: '¡Black Hole Cannon, fuego!'
      },
      {
        id: 'sr-fairlion', cat: 'og-themes', trackNo: '18',
        title: 'Fairy Dang-Sing (Fairlion Theme)', artist: 'Banpresto Sound Team', composer: 'Takuya Hanaoka',
        debut: 'SRW OG2 (GBA, 2005)', gameId: 'og2',
        mood: 'Danza Ágil y Melódica',
        history: 'Tema de Latooni Subota y la princesa Shine al ejecutar el acrobático Royal Heart Breaker con los Fairlion Type-S y Type-G.',
        quote: '¡Royal Heart Breaker en sincronía perfecta!'
      },

      // === CLÁSICOS ANIME EN SRW ===
      {
        id: 'sr-mazinger', cat: 'crossover', trackNo: '19',
        title: 'Mazinger Z (Instrumental SRW Arrange)', artist: 'Ichiro Mizuki (Original)', composer: 'Chumei Watanabe',
        debut: 'Super Robot Wars (GB, 1991)', gameId: 'srw1',
        mood: 'Leyenda Inmortal',
        history: 'Presente en versiones chiptune, SNES, PS1, PS2 y orquestales HD. Escuchar las trompetas de Mazinger Z al lanzar un Breast Fire es la esencia pura de SRW.',
        quote: '¡Pilder On! ¡Rocket Punch!'
      },
      {
        id: 'sr-heats', cat: 'crossover', trackNo: '20',
        title: 'HEATS (Getter Robo Armageddon)', artist: 'Hironobu Kageyama', composer: 'Hitoshi Haba',
        debut: 'Super Robot Wars D (GBA, 2003)', gameId: 'srwd',
        mood: 'Furia Caliente',
        history: 'Uno de los temas de anime más pedidos por los fans en cada entrega moderna de SRW. Acompaña el devastador Stoner Sunshine del Shin Getter-1.',
        quote: '¡Atsuku nare! ¡Stoner Sunshine!'
      },
      {
        id: 'sr-gaogaigar', cat: 'crossover', trackNo: '21',
        title: 'Yuusha-Oh Tanjou! (勇者王誕生!)', artist: 'Masaaki Endoh', composer: 'Kohei Tanaka',
        debut: '2nd SRW Alpha (PS2, 2003)', gameId: 'srwalpha2',
        mood: 'Coraje Infinito',
        history: 'Gritar "¡GAGAGA! ¡GAOGAIGAR!" mientras activas el Goldion Hammer es un rito de iniciación obligatorio en la saga Alpha, W, T y 30.',
        quote: '¡HIKARI NI NAREEEE! ¡Goldion Hammer!'
      },
      {
        id: 'sr-beyond-time', cat: 'crossover', trackNo: '22',
        title: 'BEYOND THE TIME (Char\'s Counterattack)', artist: 'TM Network', composer: 'Tetsuya Komuro',
        debut: '2nd SRW / SRW Alpha / V / 30', gameId: 'srw30',
        mood: 'Nostalgia Espacial UC',
        history: 'Inseparable de Amuro Ray y el Nu Gundam enfrentando a Char Aznable en el Sazabi a través de casi toda la historia de SRW.',
        quote: '¡El Nu Gundam no es solo un adorno! ¡Fin Funnel!'
      },
      {
        id: 'sr-sorairo', cat: 'crossover', trackNo: '23',
        title: 'Sorairo Days (Tengen Toppa Gurren Lagann)', artist: 'Shoko Nakagawa', composer: 'Shinya Saito',
        debut: '2nd SRW Z: Hakai-hen (PSP, 2011)', gameId: 'srwz2',
        mood: 'Espíritu Espiral',
        history: 'Acompaña el ascenso de Simon desde el pequeño Lagann hasta el colosal Giga Drill Break en Z2, Z3 y SRW X.',
        quote: '¡Mi taladro es el taladro que perforará los cielos!'
      },
      {
        id: 'sr-cruel-angel', cat: 'crossover', trackNo: '24',
        title: 'Zankoku na Tenshi no Thesis (Evangelion)', artist: 'Yoko Takahashi', composer: 'Hidetoshi Sato',
        debut: 'Super Robot Wars F (Saturn, 1997)', gameId: 'srwf',
        mood: 'Icono Cultural',
        history: 'Desde su histórico debut en SRW F (1997), el tema de Evangelion ha marcado algunos de los momentos más memorables de SRW Alpha, MX y V.',
        quote: '¡EVA-01 lanzado! ¡Campo AT al máximo!'
      }
    ]
  };
})(window);
