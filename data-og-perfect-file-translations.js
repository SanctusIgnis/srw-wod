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
})(window);
