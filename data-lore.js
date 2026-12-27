/* =============================================================================
 * SRW WoD — MÓDULO DE LORE, HISTORIA COMPLETA POR ACTOS Y EVOLUCIÓN OG1<->OG2
 * Diseñado para que tanto veteranos como nuevos jugadores entiendan el universo
 * Original Generation con rigor documental (GBA 2002 / GBA 2005).
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};

  root.SRW_WOD.LORE_DB = {
    storyActs: {
      og1: [
        {
          act: 'ACTO 0 — PRÓLOGO (S.E. 171–186)',
          title: 'Meteor 3, el EOT y la Sombra de una Invasión',
          chapters: 'Antecedentes históricos',
          summary: 'Dos siglos después del inicio de la Era Espacial (Space Era), dos meteoritos azotan la Tierra y hunden a la humanidad en el caos. En S.E. 179 cae un tercer objeto cerca de las Islas Marquesas: Meteor 3. El brillante científico Dr. Bian Zoldark descubre que no es una roca, sino un contenedor alienígena cargado con Extra-Over Technology (EOT) y advertencias de que sus creadores vendrán a subyugar la Tierra. Al ver que los políticos de la Federación Terrestre ignoran el peligro, Bian transforma su agencia EOTI en una fuerza militar rebelde llamada Divine Crusaders (DC) para obligar a la humanidad a fortalecerse mediante la guerra.',
          highlights: [
            'Incidente Vanishing Trooper (S.E. 183): El prototipo Huckebein 008R desaparece al estallar su Motor de Agujero Negro, causando pánico y retrasando el proyecto.',
            'Incidente Elpis: Un ataque con gas venenoso sobre una colonia espacial marca profundamente a Raidiese F. Branstein y a la Familia Branstein.',
            'Dos filosofías de defensa: Proyecto SRX (Base Izu, apostando por EOT y telequinesis) vs Proyecto ATX (Base Langley, apostando por potencia física sin EOT).'
          ],
          gbaNote: 'Establecido en el Manual Oficial de OG1 GBA (pág. 5) y ampliado en Official Perfect File.',
          status: 'Verified'
        },
        {
          act: 'ACTO I — GUERRA DC EN DOS FRENTES',
          title: 'Ruta Ryusei (SRX) y Ruta Kyosuke (ATX)',
          chapters: 'Episodios 01 al 20',
          summary: 'En S.E. 186, Divine Crusaders declara la guerra a la Federación y toma bases estratégicas en todo el planeta. La historia se vive desde dos perspectivas paralelas: en Japón (Base Izu), el joven gamer campeón de Burning PT Ryusei Date es reclutado por el enigmático Mayor Ingram Prisken para pilotar el R-1 junto a Rai y Aya; mientras tanto, en Norteamérica (Base Langley), el estoico Kyosuke Nanbu y la alegre Excellen Browning defienden el frente con el Alteisen y el Weissritter. Ambas rutas se cruzan con el visitante de otro mundo Masaki Andoh (Cybuster), quien persigue a Shu Shirakawa desde el reino subterráneo de La Gias.',
          highlights: [
            'Alianza DC y Colonias: Las Fuerzas de Integración de Colonias de Maier V. Branstein se alían con DC por desprecio a la corrupción federal.',
            'Los dos acorazados insignia: El Hagane (Capitán Daitetsu Minase) lidera la ofensiva de Ruta Ryusei y el Hiryu Custom (Capitana Lefina Enfield) respalda la Ruta Kyosuke.',
            'Traumas y vínculos: Kyosuke y Excellen sobrevivieron juntos a un misterioso accidente de transbordador años atrás, hecho que oculta una verdad mucho más oscura.'
          ],
          gbaNote: 'OG1 GBA permite elegir Ruta Ryusei o Ruta Kyosuke al iniciar; ambas convergen en el Ep. 21.',
          status: 'Verified'
        },
        {
          act: 'ACTO II — OPERACIÓN SRW',
          title: 'La Caída de Isla Aidoneus y el Testamento de Bian',
          chapters: 'Episodios 21 al 24',
          summary: 'Las flotas del Hagane y el Hiryu Custom convergen en el Pacífico Sur para lanzar la Operación SRW contra el cuartel general de DC en Isla Aidoneus. En el clímax de la batalla, Bian Zoldark sale personalmente en el colosal Valsion. Antes de caer derrotado, revela su verdadero propósito: DC no era un imperio de conquista, sino un crisol para forjar guerreros capaces de sobrevivir a los verdaderos invasores alienígenas que ya observan la Tierra desde el espacio. Su hija Lune Zoldark hereda el Valsione y se une a los héroes para honrar el deseo de su padre.',
          highlights: [
            'Muerte de Bian Zoldark: Deja tras de sí el legado de los proyectos secretos de defensa planetaria (que serán clave en OG2).',
            'Integración de Lune y Masaki: Ambos pasan a ser pilares ofensivos de la flota unificada.',
            'Despertar de la amenaza real: Apenas cae DC, los sensores orbitales detectan actividad hostil masiva en el punto Lagrange L5.'
          ],
          gbaNote: 'Punto de convergencia narrativa obligatorio en ambas rutas de OG1 GBA.',
          status: 'Verified'
        },
        {
          act: 'ACTO III — CAMPAÑA L5 Y LA TRAICIÓN DE INGRAM',
          title: 'Los Aerogaters, la Deserción y el Nacimiento del SRX',
          chapters: 'Episodios 25 al 35',
          summary: 'Los invasores extraterrestres —conocidos como Aerogaters— desatan su ofensiva desde el planetoide automático White Star (Neviim), revelando que enviaron el Meteor 3 para monitorear y cosechar el potencial militar humano. El golpe más duro llega cuando el Mayor Ingram Prisken revela ser un agente artificial (Balmar) creado por los invasores: deserta robando el R-GUN y secuestra a Aya/Mai para completar el arma definitiva enemiga. Sin embargo, Ingram oculta su propia agenda para liberarse de su creador y fuerza a Ryusei, Rai y Aya a dominar la combinación Variable Formation, dando nacimiento al SRX.',
          highlights: [
            'Verdad sobre Levi Tolar: La piloto estrella de los Aerogaters (Judecca) es en realidad Mai Kobayashi, hermana menor de Aya sometida a lavado mental.',
            'Alianza con ex-rivales: Ases de las Colonias como Elzam V. Branstein y Leona Garstein se suman a la defensa de la Tierra.',
            'R-GUN Powered: Si se derrota al R-GUN en el Ep. 30, Viletta Vadim (clon femenino de Ingram que elige a la humanidad) se une con el arma capaz de ejecutar el HTB Cannon.'
          ],
          gbaNote: 'En Ruta Ryusei, el nivel y derribos de Ingram antes del Ep. 29 definen el desbloqueo secreto del Huckebein 008L.',
          status: 'Verified'
        },
        {
          act: 'ACTO IV — ASALTO A WHITE STAR',
          title: 'Septuagint y el Epílogo Secreto de Shu Shirakawa',
          chapters: 'Episodios 36 al 41 (+ Ep. 42 Secreto)',
          summary: 'La flota combinada del Hagane y el Hiryu Custom penetra en el núcleo de White Star. Tras liberar a Mai Kobayashi y enfrentar el sacrificio final de Ingram en el R-GUN Rivale (que le permite romper sus cadenas), los héroes destruyen la computadora central Septuagint, poniendo fin a la invasión Aerogater. Si el jugador demostró maestría táctica manteniendo la ruta Difícil (32+ Battle Masteries), Shu Shirakawa emerge en el Ep. 42 a bordo del Granzon para poner a prueba el verdadero límite de la humanidad.',
          highlights: [
            'Victoria de la Campaña L5: La Tierra sobrevive, pero el poder político federal queda fracturado y el equilibrio dimensional debilitado.',
            'Ep. 42 (Star of Hope): Exclusivo de OG1 GBA al acumular 32+ Battle Masteries; combate opcional contra Shu Shirakawa.',
            'Puente hacia OG2: Seis meses después, las secuelas de L5 atraerán a Neue DC, Shadow-Mirror, los Inspectores y los Einst.'
          ],
          gbaNote: 'El Ep. 42 con 32+ BM es exclusivo de la estructura de dificultad dinámica de OG1 GBA.',
          status: 'Verified'
        }
      ],
      og2: [
        {
          act: 'ACTO I — SEIS MESES DESPUÉS DE L5',
          title: 'La Infiltración de W-17 y el Alzamiento de Neue DC',
          chapters: 'Episodios 01 al 14',
          summary: 'Medio año tras White Star, la paz es solo aparente. Los remanentes de Divine Crusaders se reorganizan como Neue DC bajo el mando de Van Vat Tran y el científico Egret Feff, operando desde el refugio subterráneo Earth Cradle. Simultáneamente, una misteriosa piloto llamada Lamia Loveless (realmente la androide W-17 creada por Shadow-Mirror) se infiltra en el ATX Team pilotando el Angelg. Aunque su misión es espiar y desestabilizar a la Federación, la convivencia con Kyosuke, Excellen y Bullet despierta en ella verdadera empatía humana.',
          highlights: [
            'Debut de Lamia Loveless: Su arco emocional es el corazón de OG2 GBA.',
            'The School: Aparecen los jóvenes pilotos mejorados Arado Balanga, Seolla Schweizer y Ouka Nagisa, manipulados por el programa militar del Dr. Adler.',
            'Nuevos rostros federales: Project TD (Ibis Douglas) y los prototipos Wildwurger / Wildfalken entran en escena.'
          ],
          gbaNote: 'En OG2 GBA las decisiones tempranas y combates de Lamia definen la ruta secreta Ashsaviour vs Vysaga.',
          status: 'Verified'
        },
        {
          act: 'ACTO II — GUERRA EN TRES FRENTES',
          title: 'Inspectores Alienígenas y la Dimensión Shadow-Mirror',
          chapters: 'Episodios 15 al 27',
          summary: 'La crisis escala a escala global cuando dos nuevas facciones entran en guerra: los Inspectores (auditores del Imperio Zuvorg enviados para castigar a la Tierra tras la derrota de White Star) y Shadow-Mirror, un ejército proveniente de un universo paralelo donde la guerra eterna es el único camino de evolución. Liderados por Vindel Mauser y Lemon Browning, Shadow-Mirror cuenta con Axel Almer (obsesionado con un Kyosuke alterno) y Wodan Ymir (un clon alterado de Sanger).',
          highlights: [
            'Captura de White Star: Los Inspectores (Wendolo, Mekibos, Vigaji, Sikarog, Agiha) toman la fortaleza orbital y lanzan ofensivas terrestres.',
            'Rivalidad Kyosuke vs Axel: Axel Almer pilotando el Soulgain busca destruir al Kyosuke de esta dimensión.',
            'Redención de Lamia: W-17 decide traicionar a Shadow-Mirror y luchar definitivamente por el ATX Team.'
          ],
          gbaNote: 'OG2 GBA unifica la narrativa en una campaña principal con bifurcaciones temporales (Tierra / Espacio).',
          status: 'Verified'
        },
        {
          act: 'ACTO III — EL DESPERTAR DE EARTH CRADLE',
          title: 'Dygenguar, Aussenseiter y el Duelo de Espadas',
          chapters: 'Episodios 28 al 33',
          summary: 'Las fuerzas aliadas descienden al complejo subterráneo Earth Cradle para detener a Neue DC y a las Machine Cells del Dr. Egret Feff. Allí se revela la última obra maestra diseñada por Bian Zoldark: los Dynamic General Guardians (DGG). Sanger Zonvolt reclama el Dygenguar ("La Espada que Corta el Mal") y, junto a su eterno camarada Rätsel Feinschmecker (Elzam V. Branstein) en el Aussenseiter, derrota a Wodan Ymir en un duelo legendario de Zankantou.',
          highlights: [
            'Episodio 28: Uno de los momentos más icónicos de toda la franquicia SRW; debut del ataque combinado Tatsumaki Zankantou.',
            'Sacrificio y cierre de Neue DC: Cae el liderazgo de Earth Cradle y los sobrevivientes de The School (Arado y Seolla) se reúnen en el bando aliado.',
            'Heridas del ATX Team: El Alteisen queda severamente dañado por los Einst, preparando su reconstrucción.'
          ],
          gbaNote: 'Verificado con Perfect File y walkthrough de OG2 GBA (#35278).',
          status: 'Verified'
        },
        {
          act: 'ACTO IV — CRISIS EINST Y RENACIMIENTO DEL ATX',
          title: 'Alteisen Riese, Rein Weissritter y el Secreto de Excellen',
          chapters: 'Episodios 34 al 39',
          summary: 'Mientras los Inspectores y Shadow-Mirror colisionan por el control de White Star, emerge la verdadera amenaza dimensional: los Einst, entidades biomecánicas capaces de asimilar materia y reescribir la realidad. Se revela que Excellen Browning sobrevivió al antiguo accidente de transbordador porque fue reconstruida parcialmente por los Einst, lo que explica el vínculo obsesivo de su emisaria Alfimi hacia ella y Kyosuke. Para rescatar a Excellen y resistir la asimilación, la Dra. Marion Radom reconstruye el Alteisen como Alteisen Riese, mientras Weissritter evoluciona al Rein Weissritter.',
          highlights: [
            'Rescate de Excellen: El clímax emocional de Kyosuke y Excellen frente a Alfimi y el Persoenlichkeit.',
            'Caída de los Inspectores y Shadow-Mirror: Wendolo y Vindel Mauser son derrotados en el asalto definitivo a White Star.',
            'Sacrificio de Lemon Browning: Permite que Lamia continúe viviendo como un ser libre.'
          ],
          gbaNote: 'En GBA OG2 la evolución a Alteisen Riese y Rein Weissritter ocurre por evento de historia.',
          status: 'Verified'
        },
        {
          act: 'ACTO V — EPÍLOGO ORBITAL',
          title: 'Stern Regisseur y el Futuro de la Era Espacial',
          chapters: 'Episodios 40 al 43',
          summary: 'Con White Star recuperada y los portales dimensionales colapsando, el núcleo colectivo de los Einst se manifiesta en la órbita terrestre como Stern Regisseur para purgar y unificar toda existencia. Toda la coalición de la Tierra (SRX, ATX, Dygenguar, Cybuster, Hagane y Hiryu Custom) une fuerzas para destruir la amenaza definitiva y cerrar la brecha entre dimensiones, asegurando la supervivencia de la humanidad.',
          highlights: [
            'Desenlace de OG2 GBA: Cierra los arcos de Neue DC, Shadow-Mirror, Inspectores y Einst.',
            'Post-Game GBA: Completar la campaña desbloquea EX-Hard Mode; superar EX-Hard desbloquea Special Mode (15 barras de mejora).'
          ],
          gbaNote: 'ATENCIÓN GBA vs PS2: En PS2 OGs existe un epílogo extra (OG2.5) que NO forma parte de OG2 GBA.',
          status: 'Verified'
        }
      ]
    },

    keyCharacters: {
      og1: [
        { name: 'Ryusei Date', role: 'Protagonista', faction: 'SRX Team', importance: 'Campeón del simulador Burning PT con enorme potencial telequinético latente. Su pasión por los Super Robots le permite sincronizar el T-Link System y liderar la formación del SRX.', relations: 'Compañero de Rai y Aya; pupilo traicionado por Ingram; rival amistoso de Kyosuke.', pilotId: 'ryusei', status: 'Verified' },
        { name: 'Kyosuke Nanbu', role: 'Protagonista', faction: 'ATX Team', importance: 'Táctico frío y jugador de alto riesgo. Pilota el inestable Alteisen compensando su falta de movilidad con valor puro. Su vínculo con Excellen es el eje emocional de su ruta.', relations: 'Pareja táctica y sentimental de Excellen; subordinado de Sanger.', pilotId: 'kyosuke', status: 'Verified' },
        { name: 'Excellen Browning', role: 'Protagonista', faction: 'ATX Team', importance: 'Francotiradora prodigio de personalidad bromista que oculta el trauma del accidente de transbordador que casi le cuesta la vida. Mitad indispensable del ataque Rampage Ghost.', relations: 'Pareja de Kyosuke; mentora afectuosa de Bullet.', pilotId: 'excellen', status: 'Verified' },
        { name: 'Dr. Bian Zoldark', role: 'Antagonista', faction: 'Divine Crusaders', importance: 'Antagonista trágico de la primera mitad. Genio científico que comprendió el peligro del Meteor 3 y creó DC para templar a la humanidad mediante la guerra antes de la llegada Aerogater.', relations: 'Padre de Lune Zoldark; mentor de Sanger y antiguo colega de Shu Shirakawa.', pilotId: null, status: 'Verified' },
        { name: 'Mayor Ingram Prisken', role: 'Antagonista', faction: 'SRX Team → Aerogaters', importance: 'Comandante original del SRX Team y verdadero arquitecto del entrenamiento de Ryusei. Siendo un agente artificial Balmar, traiciona a la Tierra solo para crear el arma y los pilotos capaces de liberarlo de su propio creador.', relations: 'Mentor de Ryusei; contraparte genética de Viletta Vadim.', pilotId: 'ingram', status: 'Verified' },
        { name: 'Levi Tolar (Mai Kobayashi)', role: 'Antagonista', faction: 'Aerogaters', importance: 'Piloto principal de las fuerzas alienígenas en White Star. Su identidad real es Mai Kobayashi, hermana menor de Aya, manipulada psíquicamente por los Aerogaters.', relations: 'Hermana de Aya Kobayashi; clave emocional del tramo final de OG1.', pilotId: null, status: 'Verified' },
        { name: 'Shu Shirakawa', role: 'Antagonista', faction: 'Independiente / La Gias', importance: 'Físico enigmático y piloto del Granzon. Manipula los acontecimientos desde las sombras con objetivos propios y actúa como jefe secreto definitivo en el Ep. 42.', relations: 'Némesis de Masaki Andoh; antiguo colaborador de Bian Zoldark.', pilotId: null, status: 'Verified' },
        { name: 'Masaki Andoh', role: 'Aliado Clave', faction: 'La Gias (Cybuster)', importance: 'Piloto del Señor Elemental del Viento, Cybuster. Llega desde el mundo subterráneo persiguiendo a Shu y se convierte en un aliado veloz y decisivo para la flota terrestre.', relations: 'Enemigo jurado de Shu; acompañado por sus familiares Shiro y Kuro.', pilotId: 'masaki', status: 'Verified' }
      ],
      og2: [
        { name: 'Lamia Loveless (W-17)', role: 'Protagonista', faction: 'Shadow-Mirror → ATX Team', importance: 'Androide de combate de la Serie W infiltrada en el ATX Team. Su evolución desde máquina obediente hasta defensora apasionada de sus compañeros articula toda la trama de OG2.', relations: 'Creada por Lemon Browning; rival de Axel Almer; compañera de Kyosuke y Excellen.', pilotId: 'lamia', status: 'Verified' },
        { name: 'Sanger Zonvolt', role: 'Protagonista', faction: 'Fuerza de Defensa / Earth Cradle', importance: 'Conocido como "La Espada que Corta el Mal". Heredero espiritual del proyecto DGG de Bian Zoldark y piloto del Dygenguar.', relations: 'Eterno compañero de Rätsel (Elzam); némesis especular de Wodan Ymir.', pilotId: 'sanger', status: 'Verified' },
        { name: 'Arado Balanga', role: 'Aliado Clave', faction: 'The School → ATX Team', importance: 'Piloto impulsivo de gran corazón proveniente de The School. Al desertar hacia los aliados piloto del Wildwurger, demuestra que la voluntad supera a la manipulación genética.', relations: 'Compañero de Seolla Schweizer; hermano adoptivo de Ouka Nagisa.', pilotId: 'arado', status: 'Verified' },
        { name: 'Vindel Mauser', role: 'Antagonista', faction: 'Shadow-Mirror', importance: 'Comandante supremo de Shadow-Mirror. Cree firmemente que la paz estanca a la humanidad y busca instaurar un estado de guerra perpetua en la Tierra usando el poder del Zweizergain.', relations: 'Líder de Lemon Browning, Axel Almer y Wodan Ymir.', pilotId: null, status: 'Verified' },
        { name: 'Axel Almer', role: 'Antagonista', faction: 'Shadow-Mirror', importance: 'As de Shadow-Mirror y piloto del Soulgain. Arrastra una obsesión personal contra el Kyosuke de su dimensión original (Beowulf) y choca repetidamente con Kyosuke y Lamia.', relations: 'Rival de Kyosuke Nanbu; antiguo camarada de Lamia.', pilotId: null, status: 'Verified' },
        { name: 'Wodan Ymir', role: 'Antagonista', faction: 'Shadow-Mirror / Earth Cradle', importance: 'Clon artificial de Sanger (W-15) modificado con Machine Cells. Pilota el Thrudgelmir y busca probar quién es el verdadero portador de la espada.', relations: 'Contraparte de Sanger Zonvolt; protector de Sophia Nate.', pilotId: null, status: 'Verified' },
        { name: 'Alfimi', role: 'Antagonista', faction: 'Einst', importance: 'Enigmática emisaria de los Einst a bordo del Persoenlichkeit. Posee una conexión directa con Excellen Browning y sirve de puente hacia el desenlace contra Stern Regisseur.', relations: 'Vínculo directo con Excellen Browning y Kyosuke Nanbu.', pilotId: null, status: 'Verified' }
      ]
    },

    factions: {
      og1: [
        { id: 'fac-og1-srx', name: 'SRX Team', type: 'Aliado / Proyecto Federal', status: 'Verified', source: 'Manual GBA / Perfect File', summary: 'Unidad especial de la Base Izu encargada de desarrollar y pilotar los Personal Troopers Serie R para formar el SRX.', members: ['Ryusei Date', 'Raidiese F. Branstein', 'Aya Kobayashi', 'Ingram Prisken', 'Viletta Vadim'], note: 'Protagonistas de la Ruta Ryusei en OG1 GBA.' },
        { id: 'fac-og1-atx', name: 'ATX Team', type: 'Aliado / Proyecto Federal', status: 'Verified', source: 'Manual GBA / Perfect File', summary: 'Escuadrón de pruebas de Base Langley centrado en potencia de fuego directa sin depender de tecnología EOT.', members: ['Kyosuke Nanbu', 'Excellen Browning', 'Brooklyn Luckfield', 'Sanger Zonvolt'], note: 'Protagonistas de la Ruta Kyosuke en OG1 GBA.' },
        { id: 'fac-og1-efg', name: 'Federación Terrestre (EFG)', type: 'Fuerza Global', status: 'Verified', source: 'Manual GBA p.5', summary: 'Gobierno y ejército terrestre que opera el Hagane y el Hiryu Custom frente a DC y la invasión Aerogater.', members: ['Daitetsu Minase', 'Lefina Enfield', 'Kai Kitamura', 'Gilliam Yeager', 'Irmgard Kazahara'], note: 'Eje logístico de toda la campaña.' },
        { id: 'fac-og1-dc', name: 'Divine Crusaders (DC)', type: 'Antagonista (Arco 1)', status: 'Verified', source: 'Manual GBA p.5', summary: 'Organización rebelde fundada por Bian Zoldark para forzar el rearme planetario ante la amenaza alienígena.', members: ['Bian Zoldark', 'Adler Koch', 'Tempest Hawker', 'Tenzan Nakajima'], note: 'Derrotados en Isla Aidoneus (Ep. 22).' },
        { id: 'fac-og1-colony', name: 'Colony Integration Force', type: 'Facción Orbital', status: 'Verified', source: 'Perfect File p.87', summary: 'Fuerzas militares coloniales lideradas por Maier V. Branstein, inicialmente aliadas a DC antes de enfrentar a los Aerogaters.', members: ['Maier V. Branstein', 'Elzam V. Branstein', 'Leona Garstein'], note: 'Aportan ases clave durante la Campaña L5.' },
        { id: 'fac-og1-aerogater', name: 'Aerogaters (White Star)', type: 'Antagonista Final (Arco L5)', status: 'Verified', source: 'Perfect File p.90', summary: 'Invasores extraterrestres responsables del Meteor 3. Operan desde el planetoide automático Neviim en L5.', members: ['Levi Tolar', 'Attad Shamran', 'Garoin Mehabel', 'Ingram Prisken'], note: 'Shadow-Mirror, Inspectors y Einst NO existen en OG1 GBA.' }
      ],
      og2: [
        { id: 'fac-og2-efg', name: 'Coalición de Defensa (Hagane / Hiryu)', type: 'Aliado', status: 'Verified', source: 'OG2 GBA', summary: 'Alianza de veteranos de L5 (ATX, SRX, Project TD y ex-alumnos de The School) reunidos 6 meses después de White Star.', members: ['Kyosuke Nanbu', 'Lamia Loveless', 'Sanger Zonvolt', 'Arado Balanga', 'Ryusei Date'], note: 'Fuerza jugable principal de OG2 GBA.' },
        { id: 'fac-og2-ndc', name: 'Neue DC', type: 'Antagonista (Arco 1)', status: 'Verified', source: 'Perfect File p.88', summary: 'Remanentes de Divine Crusaders agrupados en Earth Cradle bajo Van Vat Tran y el Dr. Egret Feff.', members: ['Van Vat Tran', 'Archibald Grims', 'Egret Feff', 'Ouka Nagisa'], note: 'Exclusivo de OG2 (posterior a la caída de Bian).' },
        { id: 'fac-og2-sm', name: 'Shadow-Mirror', type: 'Antagonista Dimensional', status: 'Verified', source: 'Perfect File p.92', summary: 'Ejército de un universo paralelo liderado por Vindel Mauser y Lemon Browning que busca perpetuar la guerra.', members: ['Vindel Mauser', 'Lemon Browning', 'Axel Almer', 'Wodan Ymir', 'Lamia (W-17)'], note: 'Debuta en OG2 GBA.' },
        { id: 'fac-og2-inspectors', name: 'Inspectors', type: 'Antagonista Alienígena', status: 'Verified', source: 'Perfect File p.91', summary: 'Auditores galácticos enviados tras la derrota Aerogater para someter la Tierra y ocupar White Star.', members: ['Wendolo', 'Mekibos', 'Vigaji', 'Sikarog', 'Agiha'], note: 'Debuta en OG2 GBA.' },
        { id: 'fac-og2-einst', name: 'Einst', type: 'Amenaza Final', status: 'Verified', source: 'Perfect File p.93', summary: 'Entidades biomecánicas dimensionales capaces de asimilar máquinas y seres vivos.', members: ['Alfimi', 'Einst Regisseur', 'Stern Regisseur'], note: 'Amenaza climática del final de OG2 GBA.' }
      ]
    },

    chronology: {
      og1: [
        { era: 'S.E. 176', title: 'Fundación de Mao Industries en la Luna', desc: 'Kirk Hamill y Marion Radom sientan las bases técnicas de los robots humanoides.', status: 'Verified', source: 'Perfect File p.94' },
        { era: 'S.E. 179', title: 'Caída de Meteor 3 y descubrimiento del EOT', desc: 'Bian Zoldark descubre tecnología alienígena y advierte sobre una invasión inminente.', status: 'Verified', source: 'Manual GBA p.5' },
        { era: 'S.E. 180', title: 'Rollout del PTX-001 Gespenst', desc: 'Primer Personal Trooper operativo equipado con TC-OS.', status: 'Verified', source: 'Perfect File p.99' },
        { era: 'S.E. 183', title: 'Incidente Vanishing Trooper', desc: 'El Huckebein 008R desaparece tras una sobrecarga del Black Hole Engine.', status: 'Verified', source: 'Perfect File p.95' },
        { era: 'S.E. 186', title: 'Estallido de la Guerra DC (Caps. 01–20)', desc: 'Ryusei (SRX) y Kyosuke (ATX) combaten en frentes paralelos contra Divine Crusaders.', status: 'Verified', source: 'OG1 GBA Campaña' },
        { era: 'S.E. 186', title: 'Operación SRW e Isla Aidoneus (Caps. 21–22)', desc: 'Caída de Bian Zoldark en el Valsion y revelación de la amenaza alienígena.', status: 'Verified', source: 'OG1 GBA Campaña' },
        { era: 'S.E. 186–187', title: 'Campaña L5 y Asalto a White Star (Caps. 23–41/42)', desc: 'Traición de Ingram, debut del SRX, destrucción de Septuagint y Ep. 42 secreto contra Shu.', status: 'Verified', source: 'OG1 GBA Campaña' }
      ],
      og2: [
        { era: 'Post-L5 (+6 meses)', title: 'Infiltración de W-17 y Alzamiento de Neue DC', desc: 'Lamia Loveless se infiltra en el ATX Team mientras Neue DC reaparece desde Earth Cradle.', status: 'Verified', source: 'OG2 GBA Campaña' },
        { era: 'Arco Medio', title: 'Llegada de Inspectores y Shadow-Mirror', desc: 'Los Inspectores ocupan White Star y Shadow-Mirror irrumpe desde otra dimensión.', status: 'Verified', source: 'OG2 GBA Campaña' },
        { era: 'Ep. 28', title: 'Despertar de Earth Cradle (Dygenguar)', desc: 'Sanger hereda el Dygenguar de Bian Zoldark y combate contra Wodan Ymir junto a Rätsel.', status: 'Verified', source: 'OG2 GBA / Perfect File' },
        { era: 'Arco Final', title: 'Crisis Einst y Stern Regisseur (Caps. 34–43)', desc: 'Evolución a Alteisen Riese / Rein Weissritter y batalla final en órbita contra los Einst.', status: 'Verified', source: 'OG2 GBA Campaña' }
      ]
    },

    glossary: [
      { term: 'EOT (Extra-Over Technology)', games: ['og1', 'og2'], def: 'Tecnología extraterrestre sellada en Meteor 3. Impulsó motores Tronium, Tesla Drives y armamento avanzado.', status: 'Verified', source: 'Manual GBA p.5' },
      { term: 'Personal Trooper (PT)', games: ['og1', 'og2'], def: 'Arma móvil humanoide versátil (~20m) capaz de intercambiar armamento W-Gauge. Inaugurada por el Gespenst.', status: 'Verified', source: 'Perfect File p.96' },
      { term: 'Armored Module (AM)', games: ['og1', 'og2'], def: 'Unidades de alta movilidad desarrolladas por DC (serie Lion, Guarlion, Fairlion) basadas en el Tesla Drive.', status: 'Verified', source: 'Perfect File p.47' },
      { term: 'T-Link System', games: ['og1', 'og2'], def: 'Amplificador psíquico creado por el Dr. Kenzo Kobayashi que permite operar armas remotas y fusionar el SRX.', status: 'Verified', source: 'Manual GBA p.60' },
      { term: 'W-Gauge / W-Space', games: ['og1', 'og2'], def: 'Capacidad de carga de armamento intercambiable en los cartuchos GBA. Cada arma equipable consume W-Size.', status: 'Verified', source: 'Manual GBA p.33/46' },
      { term: 'Battle Mastery (BM)', games: ['og1', 'og2'], def: 'Objetivo táctico opcional por mapa. Define la dificultad dinámica y desbloquea armas, partes y el Ep. 42.', status: 'Verified', source: 'Manual GBA p.42' },
      { term: 'La Gias y Prana', games: ['og1', 'og2'], def: 'Mundo subterráneo donde reside el Reino de Langran; el Prana es la energía vital que potencia al Cybuster.', status: 'Verified', source: 'Manual GBA p.63' },
      { term: 'The School', games: ['og2'], def: 'Instalación secreta federal que entrenaba niños mediante mejoras artificiales (Arado, Seolla, Ouka).', status: 'Verified', source: 'OG2 GBA' },
      { term: 'Serie W (W-Numbers)', games: ['og2'], def: 'Androides de combate creados por Lemon Browning en Shadow-Mirror (W-15 Wodan, W-17 Lamia).', status: 'Verified', source: 'OG2 GBA / Perfect File' },
      { term: 'Earth Cradle', games: ['og2'], def: 'Refugio subterráneo diseñado por Bian Zoldark que resguarda el proyecto DGG y la supercomputadora Magus.', status: 'Verified', source: 'OG2 GBA / Perfect File' },
      { term: 'Full Upgrade Bonus (FUB)', games: ['og2'], def: 'Bonificación única desbloqueada en OG2 GBA al mejorar todas las barras base de un mecha al 100%.', status: 'Secondary Source', source: 'GameFAQs OG2 #44601' }
    ],

    evolution: [
      {
        id: 'evo-alteisen', type: 'unit', title: 'Alteisen → Alteisen Riese',
        og1Id: 'alteisen', og1Label: 'Alteisen (PTX-003C)',
        og2Id: 'alteisen-riese', og2Label: 'Alteisen Riese (PTX-003C-SP1)',
        gbaChanges: 'Tras sufrir daños críticos contra los Einst en OG2 GBA, la Dra. Radom lo reconstruye con Revolving Bunker y Avalanche Claymore.',
        ps2Warning: 'En GBA son cartuchos separados sin transferencia de partida; en PS2 OGs comparten campaña.',
        status: 'Verified'
      },
      {
        id: 'evo-sanger-unit', type: 'unit', title: 'Grungust Type-0 → Dygenguar',
        og1Id: 'grungust-type0', og1Label: 'Grungust Type-0 (SRG-00)',
        og2Id: 'dygenguar', og2Label: 'Dygenguar (DGG-XAM1)',
        gbaChanges: 'En OG1 GBA Sanger pilota el Grungust Type-0. En OG2 GBA (Ep. 28) hereda el Dygenguar con Tatsumaki Zankantou.',
        ps2Warning: 'Daño y costes de EN difieren entre GBA OG2 y PS2 OGs.',
        status: 'Verified'
      },
      {
        id: 'evo-kyosuke', type: 'pilot', title: 'Kyosuke Nanbu (OG1 → OG2)',
        og1Id: 'kyosuke', og1Label: 'Subteniente (ATX Team · OG1)',
        og2Id: 'kyosuke-og2', og2Label: 'Teniente (ATX Team · OG2)',
        gbaChanges: 'Asciende de rango tras L5, mantiene su perfil Melee/Counter y desarrolla rivalidad central con Axel Almer en OG2 GBA.',
        ps2Warning: 'En PS2 OGs su rendimiento depende del Twin System (inexistente en GBA).',
        status: 'Verified'
      },
      {
        id: 'evo-sanger-pilot', type: 'pilot', title: 'Sanger Zonvolt (OG1 → OG2)',
        og1Id: 'sanger', og1Label: 'Comandante ATX / Aliado (OG1)',
        og2Id: 'sanger', og2Label: 'La Espada que Corta el Mal (OG2)',
        gbaChanges: 'En OG1 GBA tiene participación parcial; en OG2 GBA se convierte en eje narrativo central con Dygenguar.',
        ps2Warning: 'No mezclar habilidades PP de GBA OG2 con las añadidas en PS2 OGs.',
        status: 'Verified'
      },
      {
        id: 'evo-lamia', type: 'pilot', title: 'Lamia Loveless & Angelg (Debut OG2)',
        og1Id: null, og1Label: 'No aparece en OG1 GBA',
        og2Id: 'lamia', og2Label: 'Lamia Loveless (ATX Team · OG2)',
        gbaChanges: 'Protagonista inicial de OG2 GBA (Ep. 01) y clave de los secretos Ashsaviour / Vysaga.',
        ps2Warning: 'Históricamente debuta en OG2 (2005), no en OG1 (2002).',
        status: 'Verified'
      }
    ]
  };
})(window);