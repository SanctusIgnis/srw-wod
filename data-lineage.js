/* =============================================================================
 * SRW WoD — ÁRBOL GENEALÓGICO DE MECHAS OG & MAPA DE CONTINUIDADES
 * Evolución técnica de las 5 grandes familias Banpresto Originals + las 4
 * líneas temporales principales de la franquicia Super Robot Wars.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  NS.LINEAGE_DB = {
    meta: {
      title: 'Árbol Genealógico Mecha OG & Continuidades de la Saga',
      subtitle: 'Sigue la evolución de ingeniería de los Personal Troopers, Super Robots y Elemental Lords de Banpresto, y navega las 4 grandes líneas temporales de Super Robot Wars.'
    },
    mechaTrees: [
      {
        id: 'tree-ptx-atx',
        title: 'Proyecto ATX · Linaje Gespenst & Alteisen',
        code: 'PTX-SERIES',
        accent: 'rose',
        summary: 'Nacido del primer Personal Trooper de la Federación (Gespenst), el equipo ATX llevó al extremo el concepto de blindaje pesado y potencia a quemarropa bajo la ingeniería de Marion Radom.',
        nodes: [
          { stage: 'GEN 0', model: 'PTX-001 / 002', name: 'Gespenst (Prototipo Original)', pilot: 'Gilliam Yeager / Kai Kitamura', note: 'Primer Personal Trooper de la historia (debut en Hero Senki / SRW 4). Base de toda la tecnología PT.' },
          { stage: 'GEN 1', model: 'PTX-003C', name: 'Alteisen (Proyecto ATX)', pilot: 'Kyosuke Nanbu', note: 'Gespenst Mk-II modificado al extremo: Revolving Stake, Heat Horn y Square Claymore. "Si no tiene alcance, acércate".' },
          { stage: 'GEN 1B', model: 'PTX-007-03C', name: 'Weissritter', pilot: 'Excellen Browning', note: 'Contraparte aérea de largo alcance diseñada para cubrir los puntos ciegos del Alteisen.' },
          { stage: 'GEN 2', model: 'PTX-003-SP1', name: 'Alteisen Riese', pilot: 'Kyosuke Nanbu', note: 'Reconstrucción tras los daños de OG2 usando partes del Weissritter y Tesla Drive: Revolving Bunker y Avalanche Claymore.' },
          { stage: 'GEN 2B', model: 'PTX-007-03UN', name: 'Rein Weissritter', pilot: 'Excellen Browning', note: 'Fusión tecnológica con biomateria Einst que multiplica su regeneración y poder de fuego (Howling Launcher).' }
        ]
      },
      {
        id: 'tree-huckebein',
        title: 'Linaje Huckebein · Serie RTX & Exbein',
        code: 'RTX-SERIES',
        accent: 'sky',
        summary: 'Los Personal Troopers de alta velocidad desarrollados por Mao Industries con tecnología extraterrestre (Black Hole Engine y Tronium). Su evolución abarca desde OG1 hasta 2nd OG y SRW 30.',
        nodes: [
          { stage: 'GEN 0', model: 'RTX-008L / 009', name: 'Huckebein (008L / 009)', pilot: 'Ring Mao / Irmgard Kazahara', note: 'Prototipo equipado con Black Hole Engine. El accidente del 008R marcó el pasado de Raidiese F. Branstein.' },
          { stage: 'GEN 1', model: 'RTX-010', name: 'Huckebein Mk-II / Trombe', pilot: 'Bullet / Elzam V. Branstein', note: 'Versión estabilizada sin motor de agujero negro. Elzam personalizó su unidad en negro/rojo como el mítico Trombe.' },
          { stage: 'GEN 2', model: 'RTX-011L/R', name: 'Huckebein Mk-III (Boxer / Gunner)', pilot: 'Ryusei / Arado / Latooni', note: 'Modularidad extrema mediante módulos AM Boxer (combate cuerpo a cuerpo) y AM Gunner (artillería espacial).' },
          { stage: 'GEN 3', model: 'PTX-EX', name: 'Exbein / Exbein Ash', pilot: 'Ing Egret', note: 'Evolución encubierta tras la destrucción de los Mk-III en 2nd SRW OG, equipado con T-LINK System.' },
          { stage: 'GEN 4', model: 'PTX-EXH', name: 'ExExbein (Ash Savior Evolución)', pilot: 'Ing Egret', note: 'Forma definitiva armada con Black Hole Buster Cannon y Slider telekinético.' }
        ]
      },
      {
        id: 'tree-srx',
        title: 'Proyecto SRX · Super Robot X-Type',
        code: 'SRX-PROJECT',
        accent: 'amber',
        summary: 'El programa secreto de la Federación Terrestre diseñado por Ingram Prisken y Kirk Hamill para crear un Super Robot capaz de enfrentar a los Aerogaters combinando 3 máquinas independientes.',
        nodes: [
          { stage: 'UNIDAD 1', model: 'R-1 (Real Personal Trooper 1)', name: 'R-1 → R-Wing', pilot: 'Ryusei Date', note: 'Unidad de vanguardia transformable con T-LINK Knuckle; forma el torso y la cabeza del SRX.' },
          { stage: 'UNIDAD 2', model: 'R-2 Powered', name: 'R-2 Powered (Tronium Engine)', pilot: 'Raidiese F. Branstein', note: 'Unidad de artillería pesada que aporta el reactor Tronium y los hombros/brazos del SRX.' },
          { stage: 'UNIDAD 3', model: 'R-3 Powered', name: 'R-3 Powered (T-LINK System)', pilot: 'Aya Kobayashi', note: 'Unidad de apoyo telekinético con Strike Shields; forma las piernas y propulsores.' },
          { stage: 'COMBINACIÓN', model: 'SRX-00', name: 'SRX (Variable Formation)', pilot: 'Ryusei / Rai / Aya', note: 'Combinación definitiva capaz de empuñar el Z-O Sword y disparar el HTB Cannon junto al R-GUN Powered.' },
          { stage: 'SUCESOR', model: 'ART-1 / Banpreios', name: 'ART-1 → Banpreios (Plan Alpha 3)', pilot: 'Ryusei / Mai / Rai', note: 'Evolución sucesora del proyecto SRX vista en 3rd SRW Alpha y anticipada en el futuro del canon OG.' }
        ]
      },
      {
        id: 'tree-grungust',
        title: 'Serie Grungust & Dygenguar (Espada que Parte el Mal)',
        code: 'TYPE-ZERO → DGG',
        accent: 'gold',
        summary: 'La línea de Super Robots pesados de la Federación diseñada por Kazuki Miyatake, culminando en la serie DGG (Dynamic General Guardian) de Bian Zoldark y Masami Obari.',
        nodes: [
          { stage: 'GEN 0', model: 'Type-0', name: 'Grungust Type-0 (Reishiki)', pilot: 'Sanger Zonvolt / Rishu Togo', note: 'Prototipo original centrado en combate cuerpo a cuerpo con la primera espada Zankantou.' },
          { stage: 'GEN 1', model: 'SRG-01', name: 'Grungust (Type-1)', pilot: 'Irmgard Kazahara', note: 'Super Robot transformable en Wing Gust y Gust Lander, equipado con Keiryuuken y Final Beam.' },
          { stage: 'GEN 2', model: 'SRG-02 / 03', name: 'Grungust Type-2 & Type-3', pilot: 'Kusuha Mizuha / Bullet', note: 'Evoluciones tácticas: el Type-2 debutó en Alpha y el Type-3 sirvió de antesala al despertar de RyuKoOh.' },
          { stage: 'DGG-XAM1', model: 'DGG-XAM1', name: 'Dygenguar (Dynamic General Guardian 1)', pilot: 'Sanger Zonvolt', note: 'Obra maestra de Bian Zoldark: sin armas de fuego, pura fuerza colosal y la colosal Colossal Blade.' },
          { stage: 'DGG-XAM2', model: 'DGG-XAM2', name: 'Aussenseiter (Pferd Mode)', pilot: 'Elzam V. Branstein (Ratsel)', note: 'Compañero inseparable de Dygenguar; se transforma en corcel mecánico para ejecutar el Tatsumaki Zankantou.' }
        ]
      },
      {
        id: 'tree-masou',
        title: 'Elemental Lords de La Gias & Granzon',
        code: 'MASOU KISHIN',
        accent: 'emerald',
        summary: 'Máquinas alquímicas forjadas en el mundo subterráneo de La Gias impulsadas por espíritus elementales (y el reactor de antimateria/gravedad creado por Shu Shirakawa).',
        nodes: [
          { stage: 'VIENTO', model: 'AGX-05', name: 'Cybuster → Cybuster (Possession)', pilot: 'Masaki Andoh', note: 'El Señor Elemental del Viento (Cyphis). Se transforma en Cybird y alcanza su modo divino Possession en Masou Kishin III / Moon Dwellers.' },
          { stage: 'FUEGO / AGUA / TIERRA', model: 'Elemental Trio', name: 'Granveil · Goddess · Zamzeed', pilot: 'Yang Long · Tytti · Mio', note: 'Los otros tres Señores Elementales supremos que protegen el equilibrio espiritual de La Gias.' },
          { stage: 'GRAVEDAD', model: 'AGX-15', name: 'Granzon', pilot: 'Shu Shirakawa', note: 'Creado en paralelo con tecnología de agujeros negros y alquimia; rival eterno de Cybuster.' },
          { stage: 'SINGULARIDAD', model: 'AGX-15N', name: 'Neo Granzon', pilot: 'Shu Shirakawa', note: 'Considerado el jefe más temible y unidad secreta más poderosa de toda la saga SRW (Shukutaihou / Degeneracy Cannon).' }
        ]
      }
    ],
    timelines: [
      {
        id: 'tl-og', name: 'I. Continuidad Original Generation & Masou Kishin',
        era: '1991 → Presente', accent: 'gold',
        desc: 'Universo 100% Banpresto sin licencias externas. Unifica a todos los protagonistas originales de SRW en una sola macro-historia épica.',
        games: ['mk1', 'og1', 'og2', 'ogs', 'ogg', 'mk2', '2og', 'ogdp', 'mk3', 'mkf', 'ogmd', 'ef']
      },
      {
        id: 'tl-classic', name: 'II. Saga Clásica (Guerra de los Divine Crusaders)',
        era: '1991 – 1999', accent: 'amber',
        desc: 'La línea fundacional de Winkysoft (NES, SNES, Saturn y PS1) donde nacieron Masaki, Shu, Bian Zoldark y los primeros crossovers de Gundam, Mazinger y Getter.',
        games: ['srw2', 'srw3', 'srwex', 'srw4', 'srwf']
      },
      {
        id: 'tl-alpha', name: 'III. Saga Alpha (La Trilogía del Milenio)',
        era: '2000 – 2005', accent: 'sky',
        desc: 'El salto cinematográfico con animaciones de batalla dinámicas en PS1/PS2. Introdujo el Squad System, GaoGaiGar, Macross, Evangelion y SEED.',
        games: ['srwalpha', 'srwag', 'srwalpha2', 'srwalpha3']
      },
      {
        id: 'tl-z', name: 'IV. Saga Z (La Era Multiversal)',
        era: '2008 – 2015', accent: 'violet',
        desc: 'Macro-historia de dimensiones convergentes (ZEUTH / Z-BLUE) que reunió a Gundam 00, Code Geass, Gurren Lagann, VOTOMS, Macross Frontier y Big O.',
        games: ['srwz', 'srwz2', 'srwz3']
      }
    ]
  };
})(window);
