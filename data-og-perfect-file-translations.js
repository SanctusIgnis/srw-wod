/* SRW WoD — Traducciones Fieles (JP → ES) de las Hojas de Diseño del Official Perfect File (2007)
 * Se inyectan directamente en SRW_WOD.OG_PERFECT_FILE_PLATES.pilots[id].jpName / .jpTranslation
 * Traducido directamente del texto japonés original impreso en SRW OG Official Perfect File (MediaWorks, 2007).
 */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};
  var plates = NS.OG_PERFECT_FILE_PLATES && NS.OG_PERFECT_FILE_PLATES.pilots;
  if (!plates) return;

  var TRANSLATIONS = {
    'ryusei': {
      jpName: 'リュウセイ・ダテ (RYUSEI)',
      jpTranslation: 'Piloto del Equipo SRX y estudiante de preparatoria. Posee un talento excepcional para los videojuegos, especialmente los de combate con robots, y fue reclutado por el ejército tras ganar el torneo de "Burning PT". Es un chico apasionado y de gran sentido de la justicia, aunque algo ingenuo en temas románticos. Tiene 18 años; rango: Alférez.'
    },
    'rai': {
      jpName: 'ライディース・F・ブランシュタイン (RAI)',
      jpTranslation: 'Piloto del Equipo SRX, conocido por el apodo de "Rai". Segundo hijo de la prestigiosa familia militar Branstein de las colonias espaciales. Es sereno, reservado y perfeccionista, y suele chocar con la impulsividad de Ryusei, aunque en el fondo reconoce su talento. Perdió su mano izquierda en un accidente previo del Motor Tronium. Tiene 19 años; rango: Alférez.'
    },
    'aya': {
      jpName: 'アヤ・コバヤシ (AYA)',
      jpTranslation: 'Piloto del Equipo SRX e hija mayor del Dr. Kenzo Kobayashi, creador del sistema T-Link. Posee fuertes poderes psicokinéticos y fue sometida desde joven a experimentos del Proyecto SRX, lo que a veces le provoca inestabilidad emocional. De carácter serio, amable y muy responsable, actúa como hermana mayor dentro del equipo. Tiene 21 años; rango: Teniente Primero.'
    },
    'mai': {
      jpName: 'マイ・コバヤシ (MAI)',
      jpTranslation: 'Hermana menor de Aya Kobayashi y segunda hija del Dr. Kenzo Kobayashi. Posee un potencial psicokinético aún mayor que el de su hermana. Tras sufrir un grave trauma durante los eventos previos a la guerra, perdió parte de sus recuerdos, pero su naturaleza dulce y pura le permite abrirse gradualmente a Ryusei y al Equipo SRX. Tiene 15 años.'
    },
    'ingram': {
      jpName: 'イングラム・プリスケン (INGRAM)',
      jpTranslation: 'Comandante del Equipo SRX y figura central del Proyecto SRX. Máxima autoridad en el análisis de EOT y además un piloto sobresaliente. Siempre mantiene una actitud fría y serena, pero guarda un aire enigmático e insondable. En el pasado fungió como capitán del "PTX Team", unidad especial de Personal Troopers. Sin embargo, su historial exacto antes de ingresar al ejército es desconocido. Edad desconocida; rango: Mayor.'
    },
    'viletta': {
      jpName: 'ヴィレッタ・バディム (VILETTA)',
      jpTranslation: 'Oficial perteneciente a la división de inteligencia del Ejército de la Federación Terrestre. Mujer serena, cerebral y de excelente capacidad analítica y de pilotaje. Actúa tras bambalinas apoyando al Equipo SRX y vigilando los movimientos de Ingram Prisken, con quien comparte un misterioso pasado en común. Edad: 25 años; rango: Capitán.'
    },
    'kyosuke': {
      jpName: 'キョウスケ・ナンブ (KYOSUKE)',
      jpTranslation: 'Piloto del ATX Team asignado a la Base Langley. Hombre callado, estoico y de temperamento frío, aunque en los momentos decisivos no duda en apostar todo a una sola jugada arriesgada. Pilota el desequilibrado prototipo Alteisen gracias a sus reflejos excepcionales. Mantiene una relación cercana con su compañera Excellen. Edad: 22 años; rango: Alférez.'
    },
    'excellen': {
      jpName: 'エクセレン・ブロウニング (EXCELLEN)',
      jpTranslation: 'Piloto del ATX Team y compañera inseparable de Kyosuke Nanbu. De personalidad alegre, bromista y encantadora, siempre logra relajar la tensión del escuadrón con sus ocurrencias. Sobrevivió de forma milagrosa a un accidente de transbordador en el pasado, un hecho que guarda una conexión oculta con los Einst. Edad: 23 años; rango: Teniente Segundo.'
    },
    'bullet': {
      jpName: 'ブルックリン・ラックフィールド (BULLET)',
      jpTranslation: 'Joven piloto del ATX Team apodado "Bullet". De carácter recto, apasionado y noble, admira profundamente a Kyosuke y a Sanger. Aunque al principio es algo impulsivo y novato, su dedicación al entrenamiento lo convierte en un piloto de primer nivel. Siente un fuerte afecto por Kusuha Mizuha. Edad: 18 años; rango: Alférez.'
    },
    'kusuha': {
      jpName: 'クスハ・ミズハ (KUSUHA)',
      jpTranslation: 'Compañera de preparatoria de Ryusei y voluntaria del Ejército Federal. Chica dulce, amable y muy atenta con los demás, aunque posee una voluntad sorprendentemente firme. Despierta un poderoso potencial psicokinético (Psychodriver) y es famosa entre sus compañeros por preparar sus temibles "bebidas energéticas caseras". Edad: 18 años.'
    },
    'masaki': {
      jpName: 'マサキ・アンドー (MASAKI)',
      jpTranslation: 'Joven proveniente del mundo subterráneo de La Gias y piloto elegido del Masouki Cybuster (Señor Elemental del Viento). De temperamento impulsivo y justiciero, odia las injusticias y persigue sin descanso a Shu Shirakawa. Su mayor debilidad es un sentido de la orientación catastrófico. Viaja siempre junto a sus familiares felinos Kuro y Shiro. Edad: 17 años.'
    },
    'kuro': {
      jpName: 'クロ (KURO)',
      jpTranslation: 'Gato negro familiar creado mágicamente para asistir a Masaki Andoh en la cabina del Cybuster. De carácter serio, sensato y a veces gruñón, suele regañar a Masaki cuando se pierde o actúa sin pensar. Junto a Shiro controla los subsistemas y los ataques High Familiar.'
    },
    'shiro': {
      jpName: 'シロ (SHIRO)',
      jpTranslation: 'Gato blanco familiar que acompaña a Masaki Andoh junto a Kuro en el Cybuster. Más alegre, optimista y tranquilo que Kuro, actúa como mediador entre Masaki y su compañero negro, además de asistir en la navegación y el control de los familiares en combate.'
    },
    'lune': {
      jpName: 'リューネ・ゾルダーク (LUNE)',
      jpTranslation: 'Hija única del Dr. Bian Zoldark, fundador de Divine Crusaders. Chica atlética, decidida y de carácter fuerte, entrenada desde niña en combate. Aunque inicialmente desconfía del ejército federal, tras conocer la verdad sobre los planes de su padre se une a los protagonistas a bordo del Valsione. Edad: 16 años.'
    },
    'tasuku': {
      jpName: 'タスク・シングウジ (TASUKU)',
      jpTranslation: 'Joven piloto del Ejército Federal destacado por su increíble suerte en el campo de batalla. De carácter relajado y bromista, se enamora perdidamente a primera vista de Leona Garstein y hace todo lo posible por protegerla a bordo del pesado Giganscudo. Edad: 18 años; rango: Alférez.'
    },
    'leona': {
      jpName: 'レオナ・ガーシュタイン (LEONA)',
      jpTranslation: 'Prima de Elzam y Raidiese perteneciente a la familia noble Garstein de las colonias espaciales. Al principio sirve en la Fuerza Integrada Colonial (DC) por sentido del honor, pero tras comprobar la rectitud de Tasuku y de la tripulación del Hagane decide unir fuerzas con ellos. Piloto excelente de Armored Modules. Edad: 18 años.'
    },
    'ryoto': {
      jpName: 'リョウト・ヒカワ (RYOTO)',
      jpTranslation: 'Joven civil de personalidad amable y tranquila que se ve envuelto en la Guerra DC y descubre poseer un talento natural sobresaliente como piloto de Personal Troopers. Gracias a la tutoría de Rin Mao e Irmgard, se convierte en piloto de pruebas de Mao Industries. Edad: 17 años.'
    },
    'rio': {
      jpName: 'リオ・メイロン (RIO)',
      jpTranslation: 'Hija del presidente de Mao Industries (y pariente cercana de Rin Mao). Chica enérgica, decidida y de gran espíritu competitivo que acompaña a Ryoto tras quedar atrapada en el conflicto. Pilota Personal Troopers con agresividad y apoya a Ryoto en los momentos críticos. Edad: 17 años.'
    },
    'latooni': {
      jpName: 'ラトゥーニ・スゥボータ (LATOONI)',
      jpTranslation: 'Niña prodigio que escapó de la institución de entrenamiento de pilotos "The School" (Clase 11). Extremadamente tímida y de pocas palabras debido a los traumas de su infancia, pero poseedora de reflejos y precisión de pilotaje extraordinarios. Encuentra un verdadero hogar junto a Garnet, Giada y Ryusei. Edad: 14 años.'
    },
    'gilliam': {
      jpName: 'ギリアム・イェーガー (GILLIAM)',
      jpTranslation: 'Oficial de la oficina de inteligencia del Ejército Federal y miembro fundador del legendario Escuadrón de Instructores (Aggressors). Hombre sereno, enigmático y siempre bien informado sobre amenazas que escapan a la comprensión común. Pilota el Gespenst Type-RV con maestría. Edad: 31 años; rango: Mayor.'
    },
    'irm': {
      jpName: 'イルムガルト・カザハラ (IRM)',
      jpTranslation: 'Piloto veterano del Ejército Federal e hijo del Dr. Jonathan Kazahara, creador del Grungust. Hombre relajado, caballeroso y coqueto que actúa como mentor de los jóvenes pilotos como Ryoto y Rio, demostrando una templanza ejemplar cuando entra en combate. Edad: 23 años; rango: Teniente Primero.'
    },
    'sanger': {
      jpName: 'ゼンガー・ゾンボルト (SANGER)',
      jpTranslation: 'Ex-líder del Escuadrón de Instructores (Aggressors) y maestro indiscutible de la esgrima con mecha. Hombre de honor férreo, voz atronadora y convicciones inquebrantables que se autodenomina "La espada que corta el mal". Antiguo amigo de armas de Elzam V. Branstein y discípulo de Rishu Tougou. Edad: 29 años; rango: Mayor.'
    },
    'kai': {
      jpName: 'カイ・キタムラ (KAI)',
      jpTranslation: 'Comandante veterano del Escuadrón de Instructores (Aggressors) y símbolo viviente de los pilotos de Personal Trooper. Estricto en el entrenamiento pero profundamente respetado por todos sus subordinados, demuestra que un piloto experimentado en un Gespenst puede plantar cara a cualquier prototipo. Edad: 37 años; rango: Mayor.'
    },
    'daitetsu': {
      jpName: 'ダイテツ・ミナセ (DAITETSU)',
      jpTranslation: 'Capitán del acorazado espacial de clase Space Noah "Hagane". Oficial veterano de gran carisma, temple imperturbable y brillante criterio táctico. Confía plenamente en la juventud de sus pilotos y asume toda la responsabilidad de sus decisiones ante el alto mando federal. Edad: 54 años; rango: Capitán.'
    },
    'tetsuya': {
      jpName: 'テツヤ・オノデラ (TETSUYA)',
      jpTranslation: 'Primer oficial del acorazado Hagane y mano derecha del Capitán Daitetsu Minase. Oficial estricto, metódico y apasionado por la disciplina naval, que supervisa las operaciones de combate del puente y asume el mando cuando la situación lo exige. Edad: 27 años; rango: Teniente Comandante.'
    },
    'eita': {
      jpName: 'エイタ・ナダカ (EITA)',
      jpTranslation: 'Operador de comunicaciones y radar del puente del acorazado Hagane. Joven oficial atento, diligente y de gran sangre fría que analiza los datos tácticos en tiempo real y coordina los despliegues de los escuadrones desde la consola principal. Edad: 22 años; rango: Subteniente.'
    },
    'giada': {
      jpName: 'ジャーダ・ベネルディ (GIADA)',
      jpTranslation: 'Piloto veterano del Ejército Federal asignado al acorazado Hiryu Custom. Hombre afable, bromista y de gran corazón que cuida de los novatos como un hermano mayor y mantiene una estrecha relación sentimental con su compañera Garnet Sandi. Edad: 25 años; rango: Teniente Segundo.'
    },
    'garnet': {
      jpName: 'ガーネット・サンディ (GARNET)',
      jpTranslation: 'Piloto del Ejército Federal destinada al Hiryu Custom y pareja de Giada Venerdi. Mujer alegre, maternal y de gran calidez humana que acoge y protege a la pequeña Latooni Subbota desde su llegada a la unidad, ayudándola a superar sus miedos. Edad: 23 años; rango: Teniente Segundo.'
    },
    'lefina': {
      jpName: 'レフィーナ・エンフィールド (LEFINA)',
      jpTranslation: 'Joven capitana del crucero espacial remodelado Hiryu Custom. Pese a su corta edad y su trato dulce y educado, posee un mando firme, gran lucidez táctica y la admiración incondicional de toda su tripulación. Edad: 22 años; rango: Teniente Comandante.'
    },
    'sean': {
      jpName: 'ショーン・ウェブリー (SEAN)',
      jpTranslation: 'Primer oficial y asesor estratégico del Hiryu Custom. Oficial veterano de maneras refinadas, humor seco y enorme experiencia militar que respalda discretamente a la joven capitana Lefina en cada batalla crítica. Edad: 36 años; rango: Mayor.'
    },
    'eun': {
      jpName: 'ユン・ヒョジン (YUN / EUN)',
      jpTranslation: 'Operadora de comunicaciones y radar del puente del crucero espacial Hiryu Custom. Asiste a la capitana Lefina Enfield y al primer oficial Sean Webley coordinando sensores y despliegues en batalla.'
    },
    'katina': {
      jpName: 'カチーナ・タラスク (KATINA)',
      jpTranslation: 'Líder del escuadrón Octopus del Ejército Federal. Mujer impulsiva, malhablada y ferozmente competitiva que pinta su mecha de color rojo carmesí y carga siempre en primera línea. Pese a su carácter explosivo, protege con lealtad feroz a sus subordinados. Edad: 22 años; rango: Teniente Primero.'
    },
    'russell': {
      jpName: 'ラッセル・バーグマン (RUSSELL)',
      jpTranslation: 'Subordinado directo de Katina Tarask en el escuadrón Octopus. Hombre tranquilo, educado y paciente que soporta el temperamento volcánico de su capitana y se especializa en apoyo defensivo y cobertura para sus compañeros. Edad: 21 años; rango: Alférez.'
    },
    'kirk': {
      jpName: 'カーク・ハミル (KIRK)',
      jpTranslation: 'Ingeniero jefe de Mao Industries y figura clave en el desarrollo del primer Personal Trooper (Gespenst) y del sistema operativo TC-OS. También colabora estrechamente en la ingeniería del Proyecto SRX. Edad: 45 años.'
    },
    'rishu': {
      jpName: 'リシュウ・トウゴウ (RISHU)',
      jpTranslation: 'Maestro legendario de la escuela de esgrima Jigen-ryu y mentor tanto de Sanger Zonvolt como de Brooklyn "Bullet" Luckfield. Veterano sabio y de disciplina inquebrantable que guía a los pilotos en el camino de la espada.'
    },
    'kenzo': {
      jpName: 'ケンゾウ・コバヤシ (KENZO)',
      jpTranslation: 'Doctor en ciencias, director técnico del Proyecto SRX, creador del sistema psicokinético T-Link y padre de Aya y Mai Kobayashi. Científico reservado que carga con el peso moral de haber involucrado a sus propias hijas en el proyecto.'
    },
    'marion': {
      jpName: 'マリオン・ラドム (MARION)',
      jpTranslation: 'Doctora en ingeniería motriz y responsable del Proyecto ATX en la Base Langley. Defensora acérrima de la tecnología terrestre frente a la dependencia de la tecnología alienígena EOT; creadora del Alteisen y del Weissritter.'
    },
    'norman': {
      jpName: 'ノーマン・スレイ (NORMAN)',
      jpTranslation: 'Mayor General del Ejército de la Federación Terrestre e impulsor del Plan de Defensa de la Esfera Terrestre (S.E. 182), del Plan PT-X y de la fundación del Proyecto SRX en la Base Izu.'
    },
    'sakae': {
      jpName: 'サカエ・タカナカ (SAKAE)',
      jpTranslation: 'Oficial operativo de la Base Izu adscrito al Proyecto SRX bajo el mando de Laker Randolph. Supervisa la seguridad, las pruebas y la coordinación militar de la base frente a los ataques de DC y los Aerogaters.'
    },
    'laker': {
      jpName: 'レイカー・ランドルフ (LAKER)',
      jpTranslation: 'Coronel del Ejército de la Federación Terrestre y comandante supremo del Proyecto SRX en la Base Izu. Hombre íntegro y de gran criterio estratégico elegido por Norman Slay para respaldar al Equipo SRX.'
    },
    'bian': {
      jpName: 'ビアン・ゾルダーク (BIAN)',
      jpTranslation: 'Científico genio de la robótica y comandante supremo de DC (Divine Crusaders). Realista dispuesto a cualquier medio por su objetivo, pero también idealista y romántico de gran carisma. Preocupado por una invasión alienígena incluso antes de la caída del Meteor-3, fundó el Instituto Tesla Leicht con su fortuna personal y dirigió la agencia EOTI antes de declarar la guerra a la Federación. Edad: 44 años.'
    },
    'shu': {
      jpName: 'シュウ・シラカワ / 白河 愁 (SHU)',
      jpTranslation: 'Científico prodigio poseedor de una decena de doctorados pese a su juventud. Hombre apuesto, frío, calculador y dueño de una confianza descomunal. Detesta ser utilizado por otros y jamás perdona a quien lo intenta. Bajo las órdenes del Dr. Bian en la agencia EOTI diseñó el Granzon y actúa también como su piloto de pruebas. Su verdadera identidad y pasado son un misterio. Edad: 22 años.'
    },
    'tenzan': {
      jpName: 'テンザン・ナカジマ / 仲嶋 天山 (TENZAN)',
      jpTranslation: 'Piloto de Divine Crusaders. Hombre arrogante que disfruta la guerra como si fuera un videojuego, tratando las vidas humanas como simples piezas y ejecutando sin pestañear tácticas que sacrifican aliados. Posee una adaptabilidad excepcional capaz de exprimir cualquier máquina por encima de sus especificaciones. Reclutado por DC gracias a su destreza en Burning PT, al igual que Ryusei. Edad: 21 años; trato equivalente a Capitán.'
    },
    'elzam': {
      jpName: 'エルザム・V・ブランシュタイン (ELZAM)',
      jpTranslation: 'Comandante de combate cedido por la Fuerza Integrada Colonial a DC. Primogénito de la prestigiosa familia militar Branstein y hermano mayor de Raidiese. Orgulloso, sereno y fiel a sus principios, es considerado un genio en el pilotaje de armas humanoides y posee gran visión estratégica. Aficionado a la equitación, bautiza sus máquinas como "Trombe" (Tornado) en honor a su amado caballo. También es un gran gourmet y excelente cocinero. Enviudó de su esposa Cattleya. Edad: 29 años; rango: Mayor.'
    },
    'levi': {
      jpName: 'レビ・トーラー (LEVI)',
      jpTranslation: 'Líder de los Aerogaters dotada de una extraordinaria fuerza psíquica ("Telequinesis / Nendouryoku"). Es además el núcleo biológico de la superarma móvil Judecca, corazón del planeta automatizado Neviim. Aunque tiene apariencia de niña, su edad mental es mucho mayor. Al haber perdido la mayor parte de sus recuerdos pasados, en ocasiones cae en estados de fuerte inestabilidad psicológica.'
    },
    'attad': {
      jpName: 'アタッド・シャムラン (ATTAD)',
      jpTranslation: 'Asistente directa de Levi Tolar. Mujer cruel y astuta que desprecia a los terrícolas como bárbaros. Posee un poder mental especial capaz de leer los recuerdos y emociones de los demás y manipularlos a voluntad, confrontando a sus enemigos con sus propios traumas para desconcertarlos en batalla.'
    },
    // --- OG2 PILOTS (JP → ES) ---
    'lamia': {
      jpName: 'ラミア・ラヴレス (LAMIA)',
      jpTranslation: 'Piloto misteriosa transferida al ATX Team a bordo del Angelg. De carácter sereno y formal, en realidad es un androide de combate de la serie W (W17) enviado desde otra dimensión por Shadow-Mirror. Un fallo en su módulo de lenguaje la hace hablar de manera peculiarmente arcaica, pero poco a poco desarrolla sentimientos humanos genuinos.'
    },
    'kyosuke-og2': {
      jpName: 'キョウスケ・ナンブ (KYOSUKE · OG2)',
      jpTranslation: 'Comandante del ATX Team tras la Guerra L5. Pilota el Alteisen Riese tras la reconstrucción de su máquina por Marion Radom. Mantiene su temple frío y su instinto de apostador frente a Shadow-Mirror, los Inspectores y los Einst.'
    },
    'excellen-og2': {
      jpName: 'エクセレン・ブロウニング (EXCELLEN · OG2)',
      jpTranslation: 'Subcomandante del ATX Team y piloto del Rein Weissritter. Pese al trauma de ser secuestrada y modificada por los Einst, mantiene su humor chispeante y su devoción incondicional por Kyosuke.'
    },
    'ratsel': {
      jpName: 'レーツェル・ファインシュメッカー (RÄTSEL)',
      jpTranslation: 'Misterioso piloto enmascarado que acude en auxilio de la Federación y de Sanger Zonvolt a bordo de máquinas negras y rojas llamadas "Trombe" (Huckebein Mk-III Trombe y Aussenseiter). Comparte la elegancia, genio táctico y pasión culinaria de Elzam V. Branstein.'
    },
    'arado': {
      jpName: 'アラド・バランガ (ARADO)',
      jpTranslation: 'Soldado de los remanentes de DC formado en la academia de pilotos "The School", dirigida antiguamente por el vicepresidente de DC Adler Koch. De carácter positivo, alegre y aparentemente despreocupado pero serio en el fondo. Pese a recibir entrenamiento especial tras disolverse The School, siempre fue considerado un rezagado ("Bronzo"). Aparece como enemigo de Kyosuke y Ryusei, pero su destino cambia en batalla.'
    },
    'seolla': {
      jpName: 'ゼオラ・シュバイツァー (SEOLLA)',
      jpTranslation: 'Procedente de "The School" al igual que Arado, con quien forma dúo. Estudiante modelo, seria, de carácter fuerte, impaciente y temible cuando se enfada; sin embargo, en el fondo es una chica muy considerada que siempre se preocupa por el rezagado Arado. Piloto sobresaliente que logra robar el Wildfalken a la Federación, aunque su encuentro con Latooni en el campo de batalla alterará su destino.'
    },
    'ibis': {
      jpName: 'アイビス・ダグラス (IBIS)',
      jpTranslation: 'Piloto de pruebas del Proyecto TD en el Instituto Tesla Leicht y piloto principal del Astelion / Altairion. Chica tenaz y apasionada que sueña con alcanzar las estrellas junto a su mentor Filio Presti y su copiloto Tsugumi.'
    },
    'tsugumi': {
      jpName: 'ツグミ・タカクラ (TSUGUMI)',
      jpTranslation: 'Joven ingeniera del Proyecto TD en el Instituto Tesla Leicht y compañera de cabina de Ibis Douglas. De trato dulce y mente brillante, gestiona los sistemas del Tesla Drive y sostiene emocionalmente a Ibis en cada vuelo.'
    },
    'sleigh': {
      jpName: 'スレイ・プレスティ (SLEIGH)',
      jpTranslation: 'Hermana menor del Dr. Filio Presti y piloto prodigio de alta velocidad. Orgullosa y perfeccionista, entra en rivalidad con Ibis Douglas por el derecho a heredar las alas del Proyecto TD.'
    },
    'shine': {
      jpName: 'シャイン・ハウゼン (SHINE)',
      jpTranslation: 'Princesa heredera del Principado europeo de Riksent. Dotada de una misteriosa capacidad de previsión (Precognition), decide pilotar el Fairlion Type-G junto a su inseparable amiga Latooni Subbota.'
    },
    'latooni-og2': {
      jpName: 'ラトゥーニ・スゥボータ (LATOONI · OG2)',
      jpTranslation: 'Ex-prodigio de "The School" ahora integrada plenamente en el Ejército Federal a bordo del Fairlion Type-S. En OG2 juega un papel clave para rescatar a sus antiguos compañeros Arado y Seolla.'
    },
    'kusuha-og2': {
      jpName: 'クスハ・ミズハ (KUSUHA · OG2)',
      jpTranslation: 'Piloto Psychodriver elegida por el Choukijin RyuOhKi para pilotar el RyuKoOh junto a Bullet durante la crisis de Earth Cradle y los Einst.'
    },
    'bullet-og2': {
      jpName: 'ブルックリン・ラックフィールド (BULLET · OG2)',
      jpTranslation: 'Piloto del Grungust Type-3 y del KoRyuOh junto a Kusuha Mizuha. Discípulo de Sanger y Kyosuke, alcanza su madurez como guerrero protegiendo a Kusuha.'
    },
    'ryusei-og2': {
      jpName: 'リュウセイ・ダテ (RYUSEI · OG2)',
      jpTranslation: 'As Psychodriver del Equipo SRX. Comienza OG2 probando el R-Blade antes de reunirse con el R-1 y liderar nuevamente la formación Variable Formation del SRX.'
    },
    'ryoto-og2': {
      jpName: 'リョウト・ヒカワ (RYOTO · OG2)',
      jpTranslation: 'Piloto de pruebas de Mao Industries asignado al Huckebein Mk-III Type-L y a sus configuraciones modulares AM Boxer y AM Gunner.'
    },
    'masaki-og2': {
      jpName: 'マサキ・アンドー (MASAKI · OG2)',
      jpTranslation: 'Señor Elemental del Viento que regresa desde La Gias a bordo del Cybuster junto a Kuro y Shiro para frenar las distorsiones dimensionales de Shadow-Mirror.'
    },
    'tasuku-og2': {
      jpName: 'タスク・シングウジ (TASUKU · OG2)',
      jpTranslation: 'Piloto del Giganscudo Duro y guardián incansable de la línea frontal junto a Leona Garstein, combinando su suerte prodigiosa con el blindaje más pesado de la Federación.'
    },
    'gilliam-og2': {
      jpName: 'ギリアム・イェーガー (GILLIAM · OG2)',
      jpTranslation: 'Agente de Inteligencia Federal y viajero interdimensional que identifica de inmediato la naturaleza real de Shadow-Mirror y de su líder Vindel Mauser.'
    },
    'ouka': {
      jpName: 'オウカ・ナギサ / 桜花 凪沙 (OUKA)',
      jpTranslation: 'Piloto perteneciente a los remanentes de DC y egresada de la institución especial "The School". Posee las mejores habilidades de combate y pilotaje de todo su grupo y, al ser la mayor, era querida como una hermana mayor por Arado, Seolla y Latooni. De trato suave aunque distante, solo abre su corazón a sus compañeros de The School. En plena guerra descubre que su querida Latooni sigue viva en el Ejército Federal y trata de recuperarla.'
    },
    'axel': {
      jpName: 'アクセル・アルマー (AXEL)',
      jpTranslation: 'Capitán de la unidad especial de operaciones de los remanentes de DC (Shadow-Mirror). Posee una técnica sobresaliente de pilotaje y artes marciales. Aunque en apariencia es frío, esconde una pasión ardiente en su interior. Guarda una profunda y misteriosa rencilla con Kyosuke Nanbu y se obsesiona con saldar cuentas con él en combate. Además, llama al Alteisen por su nombre descartado: "Gespenst Mk-III".'
    },
    'vindel': {
      jpName: 'ヴィンデル・マウザー (VINDEL)',
      jpTranslation: 'Comandante supremo de la unidad especial Shadow-Mirror. Sostiene la convicción de que "la fuerza es la justicia" y, preocupado por el destino del mundo, resulta una figura noble a su manera y un militar puro, lo que le gana la profunda devoción de sus subordinados. Planea perpetuar un estado de guerra continuo donde los guerreros encuentren su razón de ser, temiendo que una paz prolongada corrompa a la humanidad.'
    },
    'echidna': {
      jpName: 'エキドナ・イーサッキ (ECHIDNA)',
      jpTranslation: 'Agente especial de la unidad de operaciones de Shadow-Mirror y piloto de armas humanoides. Mujer serena, fría y con un aura algo inhumana. Cumple con lealtad absoluta las órdenes de la científica Lemon Browning y guarda un estrecho vínculo oculto con Lamia Loveless.'
    },
    'wodan': {
      jpName: 'ウォーダン・ユミル (WODAN)',
      jpTranslation: 'Hombre misterioso perteneciente a los remanentes de DC. De muy pocas palabras en la vida diaria, pero en el campo de batalla lucha como un demonio. Pilota la enorme arma humanoide Thrudgelmir para bloquear el paso a Kyosuke y sus aliados; su forma de hablar y actuar recuerdan inquietantemente a cierto espadachín.'
    },
    'alfimi': {
      jpName: 'アルフィミィ (ALFIMI)',
      jpTranslation: 'Única entidad con apariencia cercana a la humana dentro de la misteriosa serie enemiga "Einst". Pilota la unidad humanoide Persoenlichkeit para acercarse a Kyosuke y sus compañeros. Su rostro y su voz son sorprendentemente parecidos a los de Excellen, lo que sugiere un profundo vínculo con ella y con Kyosuke.'
    },
    'mekibos': {
      jpName: 'メキボス (MEKIBOS)',
      jpTranslation: 'Comandante de combate de los Inspectores y hermano mayor de sangre del Comandante Supremo Wendolo. Aunque habla de forma brusca, en el fondo es un hombre serio. Posee juicio sereno para leer el campo de batalla y la frialdad necesaria para cumplir su objetivo sin reparar en medios, pero también tiene gran sentido del honor e incluso resultó herido en el pasado al proteger a su hermano menor Wendolo. Pilota el "Grayterkin", desarrollado tomando como referencia las armas humanoides terrestres.'
    },
    'kenzo-og2': {
      jpName: 'ケンゾウ・コバヤシ (KENZO · OG2)',
      jpTranslation: 'Director científico del Proyecto SRX y padre de Aya y Mai Kobayashi. Supervisa el ajuste del Motor Tronium y del sistema T-Link frente a las nuevas amenazas de OG2.'
    }
  };

  Object.keys(TRANSLATIONS).forEach(function (id) {
    if (plates[id]) {
      plates[id].jpName = TRANSLATIONS[id].jpName;
      plates[id].jpTranslation = TRANSLATIONS[id].jpTranslation;
    }
  });

  // ===========================================================================
  // TRADUCCIONES FIELES (JP → ES) DE LAS 52 LÁMINAS DE MECHAS (OG1 & OG2)
  // ===========================================================================
  var unitPlates = NS.OG_PERFECT_FILE_PLATES && NS.OG_PERFECT_FILE_PLATES.units;
  if (!unitPlates) return;

  var UNIT_TRANSLATIONS = {
    'srx': {
      jpName: 'SRX / SRX-00',
      specs: 'Altura: 51.2 m · Peso: 388.8 t · Diseño: Hajime Katoki',
      jpTranslation: 'Super Robot de combate contra invasores alienígenas nacido de la combinación (Variable Formation) de R-1, R-2 Powered y R-3 Powered. Impulsado por el Motor Tronium y el doble sistema T-Link, despliega una potencia descomunal encabezada por el HTB Cannon junto al R-GUN Powered, aunque la tensión extrema sobre los materiales terrestres restringe su operación a máxima potencia.'
    },
    'srx-og2': {
      jpName: 'SRX / SRX-00 (OG2)',
      specs: 'Altura: 51.2 m · Peso: 388.8 t · Diseño: Hajime Katoki',
      jpTranslation: 'Forma definitiva combinada de la Serie R (R-1 + R-2 Powered + R-3 Powered). Tras la Guerra L5, sus sistemas de control de salida Tronium y enlace T-Link fueron afinados para enfrentar la invasión de los Inspectores, Shadow-Mirror y los Einst.'
    },
    'r-1': {
      jpName: 'R-1 / R-WING (R-1)',
      specs: 'Altura: 19.1 m · Peso: 50.2 t · Diseño: Hajime Katoki',
      jpTranslation: 'Real Personal Trooper Type-1 desarrollado en el Proyecto SRX como unidad de combate cercano y alta movilidad. Equipado con sistema T-Link para amplificar las ondas psicokinéticas de Ryusei Date, puede transformarse en el modo de alta velocidad R-Wing y conforma la cabeza y el núcleo superior del SRX.'
    },
    'r-2-powered': {
      jpName: 'R-2 / R-2 パワード (R-2 POWERED)',
      specs: 'Altura: 19.1 m (Powered: 24.2 m) · Peso: 50.2 t (Powered: 152.4 t) · Diseño: Hajime Katoki',
      jpTranslation: 'Unidad artillera de media y larga distancia equipada con el Motor Tronium (planta motriz EOT). En su configuración Powered añade los Plus Parts (Hi-Zol Launcher y escudos masivos) que pasan a formar el torso y los hombros del SRX. Pilotado por Raidiese F. Branstein.'
    },
    'r-3-powered': {
      jpName: 'R-3 / R-3 パワード (R-3 POWERED)',
      specs: 'Altura: 15.3 m (Powered: 24.7 m) · Peso: 49.4 t (Powered: 186.2 t) · Diseño: Hajime Katoki',
      jpTranslation: 'Personal Trooper especializado en apoyo a larga distancia y guerra psíquica mediante el sistema T-Link y sus Strike Shields telekinéticos. Al equipar los módulos Powered (que conforman la cintura, piernas y alas del SRX), se encarga de sostener el campo telekinético durante la combinación. Pilotado por Aya Kobayashi.'
    },
    'r-gun-powered': {
      jpName: 'R-GUN / R-GUN パワード (R-GUN POWERED)',
      specs: 'Altura: 16.8 m (Powered: 29.8 m) · Peso: 46.2 t (Powered: 66.2 t) · Diseño: Hajime Katoki',
      jpTranslation: 'Cuarto Personal Trooper del Proyecto SRX, desarrollado en secreto en Mao Industries bajo el nombre en clave "ARGAN". Puede transformarse en el cañón gigante "Metal Genocider Mode" para ser empuñado por el SRX y disparar el Tenjou Tenga Ichigeki Hissatsu Hou. En modo Powered equipa el Hi-Twin Launcher.'
    },
    'r-blade': {
      jpName: 'アルブレード / PTX-014-03 (ALBLADE)',
      specs: 'Altura: 19.0 m · Peso: 45.8 t · Diseño: Hitoshi Kanamaru',
      jpTranslation: 'Personal Trooper desarrollado como versión estandarizada y sin T-Link del R-1, destinado a llevar las prestaciones de la Serie R a pilotos convencionales. Mantiene el perfil ágil y el G-Railgun, y es probado en combate por Ryusei Date al inicio de OG2.'
    },
    'angelg': {
      jpName: 'アンジュルグ / SMSC (ANGELG)',
      specs: 'Altura: 43.7 m · Peso: 98.2 t · Diseño: Kazue Saito & Daisei Fujii (Layup)',
      jpTranslation: 'Arma humanoide alada traída desde el universo Shadow-Mirror por Lamia Loveless. Con una silueta estilizada y femenina de altísima movilidad aérea, emplea el arco energético Illusion Arrow y el cañón de haces Phantom Phoenix para dominar el combate de media y larga distancia.'
    },
    'alteisen': {
      jpName: 'アルトアイゼン / PTX-003C (ALTEISEN)',
      specs: 'Altura: 22.3 m · Peso: 85.4 t · Diseño: Kazue Saito',
      jpTranslation: 'Personal Trooper prototipo del Proyecto ATX concebido por la Dra. Marion Radom sobre el chasis del Gespenst Mk-II bajo el concepto extremo de "abrumadora potencia de fuego frontal". Descarta la tecnología EOT, carece de vuelo autónomo y monta el Revolving Stake, Square Claymore y Heat Horn; solo Kyosuke Nanbu logra domar su desequilibrio.'
    },
    'alteisen-riese': {
      jpName: 'アルトアイゼン・リーゼ / PTX-003C-SP1 (ALTEISEN RIESE)',
      specs: 'Altura: 23.8 m · Peso: 99.7 t · Diseño: Kazue Saito',
      jpTranslation: 'Reconstrucción radical del Alteisen realizada por Marion Radom tras el asalto de los Einst ("Riese" = Gigante en alemán). Aumenta drásticamente su masa y potencia con el Revolving Bunker de carga pesada, Avalanche Claymore en ambos hombros, cañón de 5 tubos y propulsores auxiliares de estabilización.'
    },
    'weissritter': {
      jpName: 'ヴァイスリッター / PTX-007-03C (WEISSRITTER)',
      specs: 'Altura: 21.7 m · Peso: 60.3 t · Diseño: Kazue Saito',
      jpTranslation: 'Contraparte de apoyo y alta movilidad del Alteisen en el Proyecto ATX ("Caballero Blanco" en alemán). Equipa un Tesla Drive integrado que le permite vuelo sostenido y combate a larga distancia con su Oxtongue Launcher (modos B, E y W). Pilotado por Excellen Browning.'
    },
    'rein-weissritter': {
      jpName: 'ライン・ヴァイスリッター / PTX-007-03UN (REIN WEISSRITTER)',
      specs: 'Altura: 21.9 m · Peso: 65.5 t · Diseño: Kazue Saito',
      jpTranslation: 'Forma remodelada del Weissritter tras ser capturado y fusionado con tejido biomecánico Einst ("Rein" = Puro). Adquiere regeneración celular, estética orgánica blanca y dorada y el poderoso Howling Launcher capaz de disparar haces de energía Einst.'
    },
    'wildwurger': {
      jpName: 'ビルトビルガー / PTX-015R (WILDWURGER)',
      specs: 'Altura: 20.6 m · Peso: 56.9 t · Diseño: Hajime Katoki',
      jpTranslation: 'Personal Trooper de combate cercano desarrollado como sucesor del concepto Alteisen con capacidad de vuelo real mediante Tesla Drive. Puede eyectar su blindaje pesado Jacket Armor para aumentar drásticamente su agilidad. Equipa el Stag Beetle Crusher y opera en pareja con el Wildfalken.'
    },
    'wildfalken': {
      jpName: 'ビルトファルケン / PTX-016R (WILDFALKEN)',
      specs: 'Altura: 21.7 m · Peso: 50.0 t · Diseño: Hitoshi Kanamaru',
      jpTranslation: 'Unidad gemela de alta velocidad del Wildwurger, concebida como sucesora del Weissritter para combate aéreo e intercepción a media/larga distancia. Armada con el Oxtongue Rifle y cuchillas Roche Saber, ejecuta el ataque combinado Twin Bird Strike junto al Wildwurger.'
    },
    'grungust-type0': {
      jpName: 'グルンガスト零式 / SRG-00 (GRUNGUST TYPE-0)',
      specs: 'Altura: 50.3 m · Peso: 380.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Prototipo cero de la serie Super Robot Grungust desarrollado por el Instituto Tesla Leicht. Prescinde de los mecanismos de transformación de sus sucesores para priorizar robustez estructural y combate cuerpo a cuerpo extremo con la colosal espada Zankanto.'
    },
    'grungust': {
      jpName: 'グルンガスト / SRG-01-1 (GRUNGUST)',
      specs: 'Altura: 48.7 m · Peso: 357.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Primera unidad operativa de la serie Super Robot Grungust diseñada por el Dr. Jonathan Kazahara. Capaz de transformarse en el caza pesado Wing Gust y en el tanque Gust Lander, combina blindaje superpesado con el Keiraku Hiko Ken (Final Beam) y la espada Keiraku.'
    },
    'grungust-type2': {
      jpName: 'グルンガスト弐式 / SRG-02-1 (GRUNGUST TYPE-2)',
      specs: 'Altura: 50.0 m · Peso: 300.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Segunda generación de la línea Grungust, más esbelta y ágil que la unidad 1, con transformación en el caza G-Hawk y equipada con el Shishioh Blade y el cañón Maxi Blaster. Diseñada en el Instituto Tesla Leicht para combate táctico de alta potencia.'
    },
    'grungust-type3': {
      jpName: 'グルンガスト参式 / SRG-03-1 (GRUNGUST TYPE-3)',
      specs: 'Altura: 60.2 m · Peso: 390.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Tercera generación de la serie Grungust y la unidad de mayor envergadura de la línea (60.2 m). Construida con arquitectura modular separable (G-Bison y G-Raptor), emplea el Drill Boost Knuckle y el Omega Blaster.'
    },
    'ryukooh': {
      jpName: '龍虎王 (RYUKOOH)',
      specs: 'Altura: 49.9 m · Peso: 158.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Super Robot Choukijin nacido de la fusión de las máquinas vivientes RyuOhKi y KoOhKi con el Grungust Type-3. En esta forma domina el espíritu del Dragón, otorgando poder espiritual, control elemental y la técnica definitiva Ryuo Ha Zan Ken bajo el mando de Kusuha Mizuha.'
    },
    'koryuoh': {
      jpName: '虎龍王 (KORYUOH)',
      specs: 'Altura: 45.1 m · Peso: 158.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Forma alternativa del RyuKoOh en la que KoOhKi (el Tigre) toma el control principal. Cambia el enfoque hacia velocidad supersónica y artes marciales de combate cercano (Sonic Javelin y Tyrant Over Break) bajo el pilotaje de Brooklyn "Bullet" Luckfield.'
    },
    'dygenguar': {
      jpName: 'ダイゼンガー / DGG-XAM1 (DYGENGUAR)',
      specs: 'Altura: 55.4 m · Peso: 142.7 t · Diseño: Hiroshi Ando',
      jpTranslation: 'Unidad 1 del proyecto "Dynamic General Guardian" concebida por el Dr. Bian Zoldark. Equipado con sistema DML (Direct Motion Link) que replica cada movimiento corporal de Sanger Zonvolt, renuncia a las armas de fuego para dedicarse por entero a la espada Colossal Blade (Sanshikizankanto).'
    },
    'aussenseiter': {
      jpName: 'アウセンザイター / DGG-XAM2 (AUSSENSEITER)',
      specs: 'Altura: 54.9 m · Peso: 165.5 t · Diseño: Hiroshi Ando',
      jpTranslation: 'Unidad 2 de la serie "Dynamic General Guardian", máquina personal de Rätsel Feinschmecker. Comparte el chasis base del Dygenguard pero porta dos cañones largos Lanze Kanone de altísima potencia artillera y ruedas Ferse Rad en los talones para desplazarse a gran velocidad en tierra. Puede transformarse en modo equino "Pferd Mode".'
    },
    'gespenst-type-r': {
      jpName: 'ゲシュペンスト / PTX-001 (GESPENST & TYPE-RV)',
      specs: 'Altura: 21.2 m (RV: 22.8 m) · Peso: 75.2 t (RV: 75.9 t) · Diseño: Kunio Okawara / Takuya Io',
      jpTranslation: 'Primer Personal Trooper desarrollado por Mao Industries. Destaca por sus manipuladores intercambiables, locomoción bípeda y el revolucionario sistema operativo TC-OS. La unidad 1 recibió el código Type-R (Rapidity) para maximizar agilidad y tiempo de planeo; durante la guerra recibió mejoras continuas y dio origen al plan de refuerzo "Halloween Plan" (Type-RV con Tesla Drive y Mega Buster Cannon).'
    },
    'gespenst-type-s': {
      jpName: 'ゲシュペンスト タイプS / PTX-002 (GESPENST TYPE-S)',
      specs: 'Altura: 21.2 m · Peso: 75.2 t · Diseño: Kunio Okawara',
      jpTranslation: 'Segunda unidad del PTX-001 Gespenst asignada al código Type-S (Strength), orientada a potenciar la fuerza estructural y el combate cuerpo a cuerpo con el Blaster Cannon y el icónico ataque Jet Magnum.'
    },
    'gespenst-mk2-m': {
      jpName: '量産型ゲシュペンストMk-II / RPT-007 (MASS PRODUCT MODEL)',
      specs: 'Altura: 21.2 m · Peso: 69.1 t · Diseño: Kunio Okawara',
      jpTranslation: 'Modelo de transición a producción en masa del Gespenst Mk-II. Mantiene prestaciones equivalentes al prototipo Type-R pero con sensores mejorados y el Plasma Stake (Jet Magnum) en el brazo izquierdo en lugar del Plasma Cutter. Adoptado como arma móvil principal de nueva generación del Ejército Federal, existen variantes personalizadas (Kai, Katina) y el prototipo Type-TT.'
    },
    'gespenst-mk2-s': {
      jpName: 'ゲシュペンストMk-II タイプS / PTX-007-02',
      specs: 'Altura: 21.2 m · Peso: 72.4 t · Diseño: Kunio Okawara',
      jpTranslation: 'Prototipo de producción limitada Type-S (Strength) del Gespenst Mk-II, reforzado en blindaje y combate cercano sobre el chasis PTX-007.'
    },
    'gespenst-mk2-r': {
      jpName: 'ゲシュペンストMk-II タイプR / PTX-007-01',
      specs: 'Altura: 21.2 m · Peso: 72.4 t · Diseño: Kunio Okawara',
      jpTranslation: 'Sucesor directo del PTX-001 Gespenst (unidad 1 Type-R: Rapidity), con propulsores dorsales mejorados para prolongar el planeo bajo gravedad. Al estallar la Guerra DC se sustituyó su reactor por un Generador de Plasma y fue desplegado en combate real como unidad del Mayor Gilliam Yeager.'
    },
    'gespenst-mk2-tt': {
      jpName: '量産型ゲシュペンストMk-II タイプTT (T-LINK TEST)',
      specs: 'Altura: 21.2 m · Peso: 69.1 t · Diseño: Kunio Okawara',
      jpTranslation: 'Variante experimental de color blanco del Gespenst Mk-II de producción en masa equipada con un prototipo del sistema T-Link (amplificador de ondas psicokinéticas) para pruebas de campo.'
    },
    'cybuster': {
      jpName: 'サイバスター (CYBASTER)',
      specs: 'Altura: 28.48 m · Peso: 38.4 t · Diseño: Junichi Moriya',
      jpTranslation: 'Unidad desarrollada en el Reino Sagrado de Langran (mundo subterráneo de La Gias) bajo la protección del Espíritu Elemental del Viento, Cyfis ("Señor Elemental del Viento"). Su motor principal es una máquina perpetua tipo Fulcanelli que requiere el prana ("ki" o "aura") del piloto; usa el éter como medio mágico de propulsión. Su blindaje es Orichalconium sellado a nivel de partícula metálica con patrones geométricos numerológicos, y su computadora central tipo "Laplace Demon" calcula la causalidad para predecir sucesos. Además, "Cybuster" no es su nombre verdadero, sino un nombre guardián para repeler ataques mágicos.'
    },
    'cybuster-og2': {
      jpName: 'サイバスター (CYBASTER · OG2)',
      specs: 'Altura: 28.48 m · Peso: 38.4 t · Diseño: Junichi Moriya',
      jpTranslation: 'Señor Elemental del Viento proveniente de La Gias, impulsado por el motor perpetuo Fulcanelli y el prana de Masaki Andoh. Su blindaje de Orichalconium con sellos mágicos y su computadora Laplace Demon le permiten operar tanto en la atmósfera como bajo el agua y en el espacio.'
    },
    'granzon': {
      jpName: 'グランゾン (GRANZON)',
      specs: 'Altura: 27.3 m · Peso: 42.8 t · Diseño: Kenta Aoki',
      jpTranslation: 'Armored Module anti-alienígena desarrollado en la agencia EOT. Su planta motriz es un Motor de Aniquilación creado por Shu Shirakawa tomando como referencia la tecnología EOT Aerogater del Meteor-3; además, Shu insertó en secreto el "Programa Kabbalah" que permite usar energía astral y control remoto por ondas mentales. Su blindaje es Titanio de Ultra-Alta Resistencia reforzado a nivel subatómico. Uno de sus diseñadores, Eric Wang, declaró: "Si el piloto poseyera una capacidad más allá de la comprensión humana, el Granzon podría aniquilar todas las fuerzas militares del mundo en un solo día."'
    },
    'valsione': {
      jpName: 'ヴァルシオーネ (VALSIONE)',
      specs: 'Altura: 24.6 m · Peso: 39.7 t · Diseño: Junichi Moriya & Nobuhiro Tsuchiya',
      jpTranslation: 'Unidad 2 de la serie Valsion, diseñada por el comandante supremo de DC Bian Zoldark exclusivamente para su hija Lune. Emplea músculos artificiales en toda su estructura, logrando movimientos flexibles y humanos incomparables con cualquier PT o AM convencional (llegando incluso a cambiar la expresión facial). Equipa un Tesla Drive miniaturizado para vuelo autónomo, el arma de área Psycho Blaster, Cross Masher y Divine Arm.'
    },
    'valsion': {
      jpName: 'ヴァルシオン (VALSION)',
      specs: 'Altura: 57.0 m · Peso: 55.0 t · Diseño: Junichi Moriya',
      jpTranslation: 'Robot gigante insignia de DC creado por el Dr. Bian Zoldark y apodado el "Robot Definitivo". Aplica tecnología de punta inspirada en el Meteor-3 sin integrar directamente piezas EOT (a diferencia del Granzon). Armado con Cross Masher y Mega Graviton Wave y propulsado por Tesla Drive, posee potencia suficiente para cambiar el curso de una guerra por sí solo. Se dice que su forma busca un efecto psicológico sobre enemigos inteligentes —o bien refleja el gusto personal de Bian—; existe además un modelo de producción limitada llamado Valsion Custom.'
    },
    'hagane': {
      jpName: 'スペースノア級万能戦闘母艦弐番艦 ハガネ (HAGWANE)',
      specs: 'Clase Space Noah · Nave N.º 2 · Nombre clave: "Steel 2" · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Segunda nave de la clase Space Noah, acorazado multipropósito construido para combatir invasores alienígenas. Levita con Tesla Drive y se propulsa con 8 motores cohete principales, logrando vuelo atmosférico, navegación espacial e inmersión submarina. Encarna la doctrina federal ISA (Integrated Synchronizing Attack) y adopta una proa modular: la del Hagane aloja el cañón de partículas de metal pesado Tronium Buster Cannon, uno de los más poderosos de toda la flota federal.'
    },
    'kurogane': {
      jpName: 'スペースノア級万能戦闘母艦参番艦 クロガネ (KULOGWANE)',
      specs: 'Clase Space Noah · Nave N.º 3 · Nombre clave: "Iron 3" · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Tercera nave de la clase Space Noah. Su módulo de proa monta un colosal ariete giratorio perforador de roca ("Ariete Taladro Excalibur antibuque/antirroca") para embestidas cercanas y despeje de obstáculos. Al elevar la salida del Tesla Drive genera el "Break Field" (campo T-Dot Array alrededor del casco) que, combinado con el taladro, le permite atravesar barreras energéticas de fortalezas enemigas. Sirvió como nave insignia de DC durante la Guerra DC.'
    },
    'hiryu-custom': {
      jpName: 'ヒリュウ級汎用戦闘母艦 ヒリュウ改 (HIRYUKWAI)',
      specs: 'Clase Hiryu · Nombre clave: "Dragon 2" · Diseño: Seiji Ono',
      jpTranslation: 'Crucero de combate polivalente remodelado a partir de la primera nave espacial de exploración profunda de la humanidad, el "Hiryu" (primera nave en equipar Tesla Drive). En S.E. 179 fue emboscada y gravemente dañada por fuerzas Aerogater en la órbita de Plutón; tras regresar con enormes pérdidas a la Base Icarus, fue reconstruida bajo la doctrina ISA como "Hiryu Custom", incorporando un Cañón de Impacto Supergravitatorio EOT en proa.'
    },
    'wildraubtier': {
      jpName: 'ビルトシュバイン / ビルトラプター (WILDRAUBTIER · PTX-006(L))',
      specs: 'Altura: 17.9 m · Peso: 55.1 t · Diseño: Hajime Katoki',
      jpTranslation: 'Primer Personal Trooper transformable desarrollado por Mao Industries (capaz de pasar al modo caza "Flyer"). Originalmente se planearon dos unidades (Type-R y Type-L), pero el Type-R fue cancelado por presupuesto y donó sus componentes al Type-L. Sus datos de transformación sirvieron directamente de base para diseñar el R-1.'
    },
    'giganscudo': {
      jpName: 'ジガンスクード / GS-1 (GIGANSCUDO)',
      specs: 'Altura: 70.3 m · Peso: 481.9 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Originalmente desarrollada por la Federación en S.E. 171 como arma móvil superpesada para sofocar el movimiento independentista colonial NID4. Fue embarcada en el crucero Hiryu hacia Plutón y, tras el ataque Aerogater, fue reconstruida con brazos y piernas para combatir armas humanoides alienígenas.'
    },
    'giganscudo-duro': {
      jpName: 'ジガンスクード・ドゥロ / GS-1D (GIGANSCUDO DURO)',
      specs: 'Altura: 70.3 m · Peso: 487.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Reforma reforzada del Giganscudo planeada por la Dra. Marion Radom ("Duro" significa fuerte/firme en italiano; apodado "Ganduro"). Incorpora el campo defensivo gravitatorio G-Territory y armamento de demolición pesada para resistir en primera línea.'
    },
    'schutzwald': {
      jpName: 'シュッツバルト / PTX-004 (SCHUTZWALD)',
      specs: 'Altura: 22.1 m · Peso: 92.6 t · Diseño: Kunio Okawara',
      jpTranslation: 'Personal Trooper pesado de apoyo artillero desarrollado en S.E. 182 con blindaje grueso y cañones de haces dobles sobre los hombros. Aunque demostró excelente potencia de fuego, solo se fabricaron 3 unidades debido a su elevado coste de mantenimiento.'
    },
    'wildschwein': {
      jpName: 'ビルトシュバイン / PTX-005 (WILDSCHWEIN)',
      specs: 'Altura: 19.6 m · Peso: 57.6 t · Diseño: Hajime Katoki',
      jpTranslation: 'Personal Trooper experimental de Mao Industries que fusionó datos del Gespenst y del prototipo Huckebein ("Jabalí Salvaje" en alemán). Equipa el rifle Circle Zanber y sirvió de puente tecnológico hacia los Personal Troopers de nueva generación.'
    },
    'fairlion-s': {
      jpName: 'フェアリオン・タイプS / XAM-007S (FAIRLION TYPE-S)',
      specs: 'Altura: 15.4 m · Peso: 28.3 t · Diseño: Kazue Saito',
      jpTranslation: 'Armored Module desarrollado por el Instituto Tesla Leicht con financiación del Principado de Riksent, aligerado al extremo (15.4 m) para alcanzar una agilidad vertiginosa. Incorpora la interfaz especial hombre-máquina "W-I³NK System" para sincronizarse en combate con su unidad hermana Type-G.'
    },
    'fairlion-g': {
      jpName: 'フェアリオン・タイプG / XAM-007G (FAIRLION TYPE-G)',
      specs: 'Altura: 15.4 m · Peso: 28.3 t · Diseño: Kazue Saito',
      jpTranslation: 'Unidad gemela dorada del Fairlion Type-S construida para la princesa Shine Hausen. Comparte la estructura ultraligera y el sistema "W-I³NK System", ejecutando maniobras evasivas extremas y el ataque combinado Royal Heart Breaker.'
    },
    'astelion': {
      jpName: 'アステリオン / YAM-007-1 (ASTELION)',
      specs: 'Altura: 20.2 m · Peso: 38.0 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Armored Module de pruebas de hipervelocidad del Proyecto TD. Diseñado por el Dr. Filio Presti con cabina biplaza (Ibis Douglas al mando y Tsugumi Takakura en navegación) para alcanzar aceleraciones espaciales inéditas.'
    },
    'altairion': {
      jpName: 'アステリオンAX / アルテリオン (ASTELION AX / ALTAIRION)',
      specs: 'Altura: 26.4 m · Peso: 31.6 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Evolución radical del Astelion ("AX" = advanced-X). Elimina los motores a reacción convencionales para propulsarse exclusivamente mediante Tesla Drive de alta salida, superando ampliamente los límites de aceleración y alcance del prototipo original.'
    },
    'guarlion-custom': {
      jpName: 'ガーリオン / DCAM-006 (GUARLION)',
      specs: 'Altura: 18.9 m · Peso: 30.4 t · Diseño: Seiji Ono',
      jpTranslation: 'Armored Module de mando y combate cercano de Divine Crusaders. Concentra el campo T-Dot Array en un escudo frontal y fija partículas metálicas calentadas por inducción electromagnética en la proa para ejecutar su emblemático Sonic Breaker.'
    },
    'guarlion-trombe': {
      jpName: 'ガーリオン・トロンベ / DCAM-006VT (GUARLION TROMBE)',
      specs: 'Altura: 18.9 m · Peso: 30.4 t · Diseño: Seiji Ono',
      jpTranslation: 'Guarlion personalizado en negro, rojo y dorado para Elzam V. Branstein, afinado en respuesta de aceleración y equipado con Railgun de precisión para el estilo de combate de "Trombe".'
    },
    'calion': {
      jpName: 'カリオン / DCAM-006V (CALION)',
      specs: 'Altura: 18.9 m · Peso: 29.8 t · Diseño: Seiji Ono',
      jpTranslation: 'Variante de altísima velocidad del Guarlion optimizada para maniobras aéreas extremas y combate de intercepción, utilizada por pilotos de élite como Sleigh Presty y oficiales superiores.'
    },
    'lion-type-f': {
      jpName: 'リオン / DCAM-004 (LION)',
      specs: 'Altura: 18.1 m · Peso: 27.6 t · Diseño: Seiji Ono',
      jpTranslation: 'Primer Armored Module de producción en serie diseñado por Bian Zoldark y Filio Presti combinando el Tesla Drive miniaturizado y el sistema semi-autónomo LIEON sobre la aviónica del caza F-32 Schwert.'
    },
    'thrudgelmir': {
      jpName: 'スレードゲルミル (SLADEGELMIR / THRUDGELMIR)',
      specs: 'Altura: 53.7 m · Peso: 402.3 t · Diseño: Kazutaka Miyatake',
      jpTranslation: 'Super Robot pilotado por Wodan Ymir. Porta armamento similar al del Grungust Type-3 (Drill Boost Knuckle y una gigantesca espada Zankanto), pero su estructura está recubierta por células metálicas autorreparables "Machine Cell" que le confieren una regeneración y apariencia monstruosas.'
    },
    'ashsaviour': {
      jpName: 'アシュセイヴァー / ASK-AD02 (ASHSAVIOUR)',
      specs: 'Altura: 21.2 m · Peso: 53.4 t · Diseño: Kazue Saito',
      jpTranslation: 'Arma humanoide de Shadow-Mirror clasificada como "Assault Dragoon". Incorpora un sistema de retroalimentación de ondas cerebrales que le permite controlar los drones remotos Sword Breaker alojados en ambos hombros, junto al Halberd Launcher y el Gun Rapier.'
    },
    'soulgain': {
      jpName: 'ソウルゲイン / EG-X (SOULGAIN)',
      specs: 'Altura: 41.2 m · Peso: 129.6 t · Diseño: Kazue Saito & Daisei Fujii (Layup)',
      jpTranslation: 'Arma humanoide de combate cuerpo a cuerpo puro de Shadow-Mirror que ejecuta todos sus ataques únicamente con los "puños" y los "codos", empleando músculos artificiales para transmitir su potencia con movimientos flexibles. Curiosamente, por la forma de su cabeza, en el Ejército Federal recibe el apodo de "Mustache Man" (Hombre Bigote).'
    }
  };

  Object.keys(UNIT_TRANSLATIONS).forEach(function (id) {
    if (unitPlates[id]) {
      unitPlates[id].jpName = UNIT_TRANSLATIONS[id].jpName;
      unitPlates[id].specs = UNIT_TRANSLATIONS[id].specs;
      unitPlates[id].jpTranslation = UNIT_TRANSLATIONS[id].jpTranslation;
    }
  });
})(window);
