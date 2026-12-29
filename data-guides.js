/* =============================================================================
 * SRW WoD — GUÍA MAESTRA & WALKTHROUGH TÁCTICO (ESTILO GAMEFAQS / GUÍA OFICIAL)
 * Cobertura integral de las 25 entregas jugables (1991–2025) para exprimir al
 * 100% rutas, economía, upgrades, builds Tier S y secretos perdibles.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  var G = root.SRW_WOD.GUIDES_DB = {};

  G.og1 = {
    meta: {
      difficulty: 'Media–Alta (Hard con 32+ BM)',
      playtime: '35–50 h (ambas rutas)',
      coreMechanic: 'W-Gauge + Battle Mastery + Pilot Points (PP)',
      overview: 'OG1 GBA premia el dominio del sistema W-Gauge (armas intercambiables) y la gestión agresiva de Battle Masteries. A diferencia de otros SRW, muchos jefes huyen al bajar del 30%–40% de HP: dominar Support Attack + Valor + armas combinadas (Rampage Ghost / HTB Cannon) es obligatorio para rematarlos y cobrar sus partes y dinero.',
      goldenRules: [
        'Asigna siempre un arma de rango largo (Graviton Launcher o M950 Machine Gun) en el W-Gauge de unidades lentas para contraatacar.',
        'Sube Attacker (+20% daño a 130+ Will) y SP Regenerate en tus 4–5 ases principales con PP antes de invertir en stats planos.',
        'Para el Ep. 42 secreto (Shu Shirakawa / Granzon), mantén el contador en 32+ Battle Masteries (modo Hard) antes del Ep. 41.',
        'En Ruta Ryusei, sube a Ingram Prisken a Nivel 28+ y 50+ derribos antes del Ep. 29 si quieres el Huckebein 008L.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO · ELECCIÓN DE RUTA', recommended: '1.ª Partida: Ruta Ryusei', title: 'Ruta Ryusei (SRX) vs Ruta Kyosuke (ATX)', strategy: 'Ruta Ryusei tiene una curva más amigable, te entrega al R-1, Cybuster temprano y te prepara para el SRX y el Huckebein 008L. Ruta Kyosuke es más exigente al inicio pero ofrece el icónico combo Alteisen + Weissritter (Rampage Ghost) desde los primeros mapas.', warning: 'Ambas rutas convergen en el Ep. 21 (Operación SRW). Completa las dos para desbloquear Special Mode.' },
      { phase: 'CAMPAÑA MEDIA (EPS. 21–32)', recommended: 'Prioridad: Rematar Jefes que Huyen', title: 'Isla Aidoneus y la Deserción de Ingram', strategy: 'En Isla Aidoneus (Ep. 22) usa Surround (+10% daño por aliado adyacente) y Valor para rematar a Bian Zoldark. En el Ep. 30 (Ruta Ryusei) debes derribar el R-GUN de Ingram antes de que escape para conservar el R-GUN Powered con Viletta.', warning: 'Si Ingram huye en el Ep. 30 pierdes el HTB Cannon del SRX durante todo el endgame.' },
      { phase: 'ENDGAME (EPS. 33–42)', recommended: 'Meta: 32+ BM para Ep. 42', title: 'Asalto a White Star y Duelo contra Granzon', strategy: 'Equipa Solar Panels / EN Mega Generators en SRX, Cybuster y Alteisen. Contra Septuagint y el Granzon de Shu (Ep. 42) usa Armor Breaker (para reducir defensa), Daunt (bajar Will enemigo) y cadenas de Valor + Support Attack.', warning: 'El Granzon en Ep. 42 tiene barrera y altísimo daño; nunca lo ataques sin Flash/Alert o Iron Wall.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Movilidad (+4–5 barras) en Cybuster, Weissritter, R-1 y R-GUN para esquivar oleadas sin gastar SP.',
        '2.º EN (+5 barras) en SRX (R-1/R-2/R-3), Cybuster y Grungust para sostener ataques definitivos.',
        '3.º Armas (+5 a +7 barras) en Alteisen (Revolving Stake/Rampage Ghost), Cybuster (Cyflash/Cosmo Nova) y SRX.'
      ],
      pilotOrder: [
        'Comprar Attacker (PP) en Kyosuke, Ryusei, Masaki y Sanger lo antes posible.',
        'SP Regenerate en Excellen, Aya, Masaki y pilotos con Bless/Cheer/Resupply.',
        'In-Fight (Kyosuke, Sanger, Ryusei) y Gunfight (Excellen, Rai, Viletta) para aumentar daño y rango.'
      ],
      economyTip: 'Usa Luck/Bless en TODOS los jefes que huyen y limpia grupos con Cyflash + Luck de Masaki para duplicar tus ingresos de toda la campaña.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Limpieza MAP / Evasión', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster', why: 'Cyflash no daña aliados, permite farmear dinero/EXP masivamente y Akashic Buster/Cosmo Nova funden jefes.', build: 'Parts: High-Perf Radar + Booster/Solar Panel | PP: Attacker, SP Regen, Hit & Away.' },
      { tier: 'TIER S+', role: 'Jefe-Killer / Combinado', unit: 'SRX + R-GUN Powered', unitId: 'srx', why: 'Tres bancos de SP + HTB Cannon con Viletta producen el mayor pico de daño de todo OG1 GBA.', build: 'Parts: Mega Generator + EN Chip | PP: Attacker, In-Fight, SP Regen en Aya.' },
      { tier: 'TIER S', role: 'Asalto / Contraataque', unit: 'Alteisen + Weissritter', unitId: 'alteisen', why: 'Rampage Ghost es económico en EN, devastador contra jefes y aprovecha el altísimo crítico de Kyosuke.', build: 'Parts: Chobham Armor + Booster (Alteisen); Apogee Motor (Weissritter) | PP: Attacker, Counter.' },
      { tier: 'TIER S', role: 'Tanque / Daño Puro', unit: 'Grungust Type-0 / Valsione', unitId: 'r-gun-powered', why: 'R-GUN Powered aporta HTB Cannon y Viletta ofrece precisión letal a largo alcance con Strike/Valor.', build: 'Parts: Haro + EN Booster | PP: Gunfight, Attacker, Hit & Away.' }
    ],
    missables: [
      { title: 'Huckebein 008L (Exclusivo Ruta Ryusei)', when: 'Antes del Ep. 29', detail: 'Sube a Ingram a Nv. 28+ y 50+ kills antes de su deserción en el Ep. 29. De lo contrario se pierde para siempre en esa partida.' },
      { title: 'Conservar R-GUN Powered (HTB Cannon)', when: 'Episodio 30', detail: 'Debes derribar al R-GUN antes de que escape. Prepara Valor + Support Attack y un arma de alto daño en un solo turno.' },
      { title: 'Episodio 42 Secreto (Shu Shirakawa)', when: 'Acumular 32+ BM antes del Ep. 41', detail: 'Si terminas en modo Normal (<32 BM) el juego concluye en el Ep. 41 y te pierdes el combate legendario contra Granzon.' }
    ],
    sources: ['GameFAQs OG1 GBA Walkthrough & Secrets FAQ', 'SRW OG Official Perfect File (Enterbrain)', 'Akurasu Wiki — OG1 GBA']
  };

  G.og2 = {
    meta: {
      difficulty: 'Alta (Uno de los SRW más tácticos de GBA)',
      playtime: '45–60 h',
      coreMechanic: 'Full Upgrade Bonus (FUB) + W-Gauge + Battle Mastery',
      overview: 'OG2 GBA eleva notablemente el desafío respecto a OG1: enemigos con regeneración masiva (Einst / Shadow-Mirror), mapas con límite estricto de turnos y la incorporación del Full Upgrade Bonus (FUB) al llevar todas las barras base de un mecha al 100%.',
      goldenRules: [
        'Prioriza el Full Upgrade Bonus (FUB) en unidades baratas o clave: por ejemplo, Alteisen Riese, Dygenguar, Aussenseiter y Vysaga.',
        'Las decisiones de Lamia en los primeros 15 episodios determinan si obtienes el Ashsaviour o el letal Vysaga (recomendado).',
        'Equipa armas W-Gauge con efecto Armor Breaker (como Shishioh Blade / Boost Hammer) para destruir la defensa de los jefes Einst.',
        'Lleva siempre al menos 2 unidades con Repair/Resupply (como Excellen o Leona/Garnet) para mantener el EN en el tramo final.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (EPS. 01–14)', recommended: 'Objetivo: Ruta Vysaga + Arado/Seolla', title: 'Infiltración de Lamia y The School', strategy: 'Entrena a Lamia desde el Ep. 1 y elige las respuestas/combates que acumulan puntos para Vysaga. En los mapas de Neue DC, usa a Arado para convencer a Seolla y no descuides a Kyosuke ni Excellen.', warning: 'Si no cumples los flags tempranos de Lamia quedarás bloqueado al Ashsaviour en lugar de Vysaga.' },
      { phase: 'MITAD DE CAMPAÑA (EPS. 15–32)', recommended: 'Hito Clave: Ep. 28 Earth Cradle', title: 'Inspectors, Shadow-Mirror y el Dygenguar', strategy: 'Los Inspectores tienen enorme evasión y barreras; usa Strike/Focus. Al llegar al Ep. 28 recibirás a Sanger (Dygenguar) y Rätsel (Aussenseiter): invierte de inmediato en ellos porque Tatsumaki Zankantou destroza a casi cualquier jefe.', warning: 'No descuides a Ibis (Altairion) si buscas desbloquear la evolución completa de Project TD.' },
      { phase: 'ENDGAME (EPS. 33–43)', recommended: 'Hard Route: 34+ BM', title: 'Crisis Einst, Zweizergain y Stern Regisseur', strategy: 'Alteisen Riese y Rein Weissritter heredan tus mejoras de OG2. Contra Vindel (Zweizergain) y Stern Regisseur aplica Armor Breaker, Daunt (para bajar su Moral de 150) y encadena ataques combinados (Rampage Ghost + Tatsumaki Zankantou + HTB Cannon).', warning: 'Stern Regisseur regenera enormes cantidades de HP por turno: concéntralo todo en un solo turno explosivo.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Llevar al 100% (FUB) a Dygenguar, Alteisen Riese y Vysaga/Angelg.',
        '2.º Subir Armas al máximo en SRX, Dygenguar, Alteisen Riese y Cybuster.',
        '3.º Subir EN al máximo en unidades con ataques combinados y barreras (SRX, Aussenseiter, Rein Weissritter).'
      ],
      pilotOrder: [
        'SP Regenerate + Attacker en Sanger, Kyosuke, Lamia, Ryusei y Masaki.',
        'In-Fight Nv. 7+ en Sanger y Kyosuke para disparar el daño del Tatsumaki Zankantou y Revolving Bunker.',
        'Support Attack Nv. 3+ en Excellen, Rätsel y Viletta para maximizar los combos contra jefes.'
      ],
      economyTip: 'Vende partes de nivel bajo sobrantes solo si necesitas cerrar un FUB antes del Ep. 35, y usa Bless/Cheer de forma religiosa en cada jefe de Shadow-Mirror e Inspectores.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Destructor de Jefes', unit: 'Dygenguar + Aussenseiter', unitId: 'dygenguar', why: 'Tatsumaki Zankantou con Attacker + Valor + In-Fight borra barras de vida de jefes Einst e Inspectores en un golpe.', build: 'Parts: Haro + Solar Panel | PP: Attacker, In-Fight, SP Regen.' },
      { tier: 'TIER S+', role: 'Asalto / FUB', unit: 'Alteisen Riese + Rein Weissritter', unitId: 'alteisen-riese', why: 'Reconstrucción brutal del Alteisen; su Rampage Ghost mejorado y Revolving Bunker dominan la segunda mitad.', build: 'Parts: Tesla Drive + Chobham Armor | PP: Attacker, Counter, In-Fight.' },
      { tier: 'TIER S', role: 'Evasión / Barrera', unit: 'Vysaga / Angelg (Lamia)', unitId: 'angelg', why: 'Vysaga combina Mirror Image (50% evasión), altísimo crítico y movilidad de élite.', build: 'Parts: Apogee Motor + High-Perf Radar | PP: Attacker, SP Regen, Guard.' },
      { tier: 'TIER S', role: 'Escuadrón Doble', unit: 'Wildwurger + Wildfalken', unitId: 'wildwurger', why: 'Twin Bird Strike es rápido, barato y letal; Arado y Seolla escalan increíblemente bien al endgame.', build: 'Parts: Booster + Mega Generator | PP: Attacker, Support Attack.' }
    ],
    missables: [
      { title: 'Desbloquear Vysaga en lugar de Ashsaviour', when: 'Caps. 01–18', detail: 'Sigue la cadena exacta de puntos de Lamia y enfrenta a Axel en los mapas requeridos para obtener el Vysaga.' },
      { title: 'Rescatar a Seolla y Armamento Secreto Shishioh Blade', when: 'Arco Earth Cradle', detail: 'Usa a Arado para persuadir a Seolla y cumple los requisitos de derribos para conseguir la espada Shishioh Blade.' },
      { title: 'Jefe Secreto / Final Verdadero en Modo Hard', when: '34+ Battle Masteries', detail: 'Mantener el contador de BM alto activa la versión definitiva de los últimos mapas y recompensas ocultas.' }
    ],
    sources: ['GameFAQs OG2 GBA FAQ #35278 & #44601', 'SRW OG2 Official Complete Guide', 'Akurasu Wiki — OG2 GBA']
  };

  G.srw1 = {
    meta: {
      difficulty: 'Media–Alta (Clásico 8-bit exigente)',
      playtime: '12–18 h',
      coreMechanic: 'Sistema Persuadir (Settoku) + Bases de Curación',
      overview: 'El primer SRW (Game Boy, 1991) no tiene pilotos humanos ni tienda de mejoras entre mapas: tu éxito depende enteramente del carisma del líder elegido para persuadir unidades enemigas poderosas y del control táctico de las casillas de Base (que curan HP gratis cada turno).',
      goldenRules: [
        'Elegir a Gundam como líder ofrece el mejor carisma global para persuadir Mobile Suits enemigos de élite (Sazabi, Nu, Zeta, ZZ).',
        'Nunca avances a campo abierto sin asegurar las Bases/Torres de curación; dejar a Mazinger Z en una base lo vuelve casi inmortal.',
        'Usa la transformación de Getter-2 (Tierra) y Getter-3 (Agua) para moverte gratis por terrenos donde otros mechas se atascan.',
        'Persuade siempre a enemigos debilitados y con tu líder a máximo nivel para multiplicar el porcentaje de éxito.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESCENARIOS 01–04)', recommended: 'Líder Recomendado: Gundam', title: 'Construye tu Núcleo mediante Persuasión', strategy: 'En los primeros mapas no mates a los rivales reclutables: debilítalos y usa Persuadir con tu líder. Reclutar temprano a Zeta Gundam, Great Mazinger o Minerva X cambia radicalmente la curva.', warning: 'Si matas a una unidad única en vez de persuadirla, pierdes su potencial para el resto de la partida.' },
      { phase: 'MITAD DE CAMPAÑA (ESCENARIOS 05–09)', recommended: 'Prioridad: Nu Gundam y Sazabi', title: 'Control de Bases y Artillería', strategy: 'Coloca a Mazinger Z y Great Mazinger en primera línea absorbiendo golpes mientras Nu Gundam, F91 y Sazabi disparan a rango 3–5 sin recibir contraataque.', warning: 'Los mapas estrechos pueden rodear a tu líder: si muere el líder es Game Over instantáneo.' },
      { phase: 'ENDGAME (ESCENARIOS 10–13)', recommended: 'Preparación Anti-Gilgilgan', title: 'Batalla de 3 Fases contra Gilgilgan', strategy: 'Guarda los Spirit Commands de ataque doble y curación para la 2.ª y 3.ª transformación de Gilgilgan. Rodea al jefe y ataca primero con unidades de largo alcance para evitar su contraataque letal.', warning: 'Gilgilgan recupera vida al transformarse: no gastes todo tu SP en la primera forma.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Concentra la experiencia en tu Líder (Gundam/Mazinger/Getter) para subir su Carisma de persuasión.',
        '2.º Sube de nivel a Nu Gundam, Sazabi y Great Mazinger dejándoles dar los golpes finales.',
        '3.º Usa unidades de soporte (Minerva X / Aphrodite) para reparar y ahorrar turnos.'
      ],
      pilotOrder: [
        'En SRW 1 cada robot sube nivel de forma autónoma: prioriza los que desbloquean Spirit Commands de curación y ataque doble.',
        'Aprovecha los mapas tempranos para nivelar a tu escuadrón base antes de entrar a la fortaleza.'
      ],
      economyTip: 'No existe tienda de dinero clásica: los "recursos" son los turnos en Bases de curación y los reclutamientos exitosos con Persuadir.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Francotirador / Evasión', unit: 'Nu Gundam', unitId: 'nu-gundam', why: 'Fin Funnels de largo alcance y estadísticas de élite lo convierten en la mejor unidad ofensiva del juego.', build: 'Rol: Ataque a distancia fuera de rango de contraataque + remate de jefes.' },
      { tier: 'TIER S+', role: 'Reclutable de Élite', unit: 'Sazabi', unitId: 'sazabi', why: 'Combina blindaje de Super Robot con armas de largo alcance de Real Robot si logras persuadirlo.', build: 'Rol: Vanguardia pesada junto a Great Mazinger.' },
      { tier: 'TIER S', role: 'Muro Defensivo', unit: 'Great Mazinger', unitId: 'great-mazinger', why: 'Super Alloy New Z + Thunder Break le permiten aguantar oleadas completas en una casilla de Base.', build: 'Rol: Tanque frontal y cebo de enemigos.' },
      { tier: 'TIER S', role: 'Líder / Carisma', unit: 'RX-78-2 Gundam', unitId: 'rx-78-2', why: 'El líder más versátil para persuadir con éxito a los mejores Mobile Suits de Zeon.', build: 'Rol: Líder persuasor y apoyo táctico.' }
    ],
    missables: [
      { title: 'Persuadir a Sazabi y Nu Gundam', when: 'Escenarios medios', detail: 'Asegúrate de no destruirlos antes de intentar Persuadir con el líder.' },
      { title: 'Reclutar a Minerva X', when: 'Fortaleza Mecánica', detail: 'Aporta soporte invaluable si logras persuadirla antes de que avance sobre Mazinger.' },
      { title: 'Reserva de SP para Gilgilgan Fase 3', when: 'Escenario Final', detail: 'No agotes tus Spirit Commands en las formas 1 y 2; la forma final requiere ráfagas concentradas.' }
    ],
    sources: ['GameFAQs SRW 1 (GB) Complete Walkthrough', 'Manual Original Banpresto 1991', 'Akurasu Wiki — SRW 1']
  };

  G.srw2 = {
    meta: {
      difficulty: 'Alta (8-bit exigente)',
      playtime: '20–30 h',
      coreMechanic: 'Primeros Pilotos Humanos + Cyflash MAP + Mejoras de Tienda',
      overview: 'SRW 2 (NES/Famicom, 1991) introduce pilotos humanos, Spirit Commands y a Masaki Andoh (Cybuster). Su dificultad es notable en la segunda mitad contra los jefes de DC y Neo Zeon, por lo que saber invertir dinero solo en 5–6 unidades clave y explotar Cyflash es la llave de la victoria.',
      goldenRules: [
        'Invierte en el Cybuster en cuanto se una: Cyflash es la herramienta más rota de toda la era 8-bit.',
        'Amuro Ray (Nu Gundam), Kamille (Zeta) y Judau (ZZ) dominan el espacio gracias a su evasión Newtype.',
        'Guarda dinero en los primeros 8 escenarios; no malgastes créditos en unidades temporales que luego quedan obsoletas.',
        'En los mapas finales, usa Spirit Commands de acierto garantizado (Hit) contra Char y Shu Shirakawa.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESCENARIOS 01–08)', recommended: 'Ahorro estricto', title: 'Supervivencia del White Base', strategy: 'Apóyate en Mazinger Z y Getter Robo para aguantar golpes y usa a Amuro para rematar. Ahorra la mayor parte de tu dinero para cuando lleguen Cybuster, Zeta y Nu Gundam.', warning: 'Las unidades de soporte son frágiles; protégelas detrás de Mazinger.' },
      { phase: 'MITAD (ESCENARIOS 09–18)', recommended: 'Prioridad: Cybuster y Newtypes', title: 'Llegada de Masaki y Guerra Espacial', strategy: 'Usa el movimiento extremo del Cybuster para adentrarte en grupos enemigos y lanzar Cyflash (sin dañar aliados). Mejora las armas de Nu Gundam, ZZ y Great Mazinger.', warning: 'En los mapas espaciales los Super Robots sin terreno espacial pierden precisión: usa Spirit Commands.' },
      { phase: 'ENDGAME (ESCENARIOS 19–26)', recommended: 'Foco en Jefes', title: 'Asalto al Valsion y Duelo contra Granzon', strategy: 'Tanto Bian Zoldark (Valsion) como Shu Shirakawa (Granzon) tienen defensas altísimas. Rodea al jefe, usa Valor (Hot Blood) en tus 4 mejores atacantes y repara cada turno desde retaguardia.', warning: 'El Granzon puede destruir un Real Robot de un solo golpe si acierta.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Cybuster (HP/EN/Armas): el rey indiscutible del juego.',
        '2.º Nu Gundam y ZZ Gundam: evasión y potencia espacial.',
        '3.º Great Mazinger y Getter G: daño bruto contra jefes.'
      ],
      pilotOrder: [
        'Prioriza dar remates a Amuro, Masaki, Koji y Ryoma para desbloquear Valor/Hot Blood temprano.',
        'Usa a Bright Noa (White Base) para cubrir y reparar unidades dañadas.'
      ],
      economyTip: 'Usa Luck en los jefes de DC/Zeon y aprovecha Cyflash para barrer formaciones completas en 1 turno.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'MAP / Movilidad', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-srw2', why: 'Cyflash sin fuego amigo y movilidad superior rompen por completo el ritmo del juego.', build: 'Invertir en EN y Armas desde su llegada.' },
      { tier: 'TIER S', role: 'As Newtype', unit: 'Nu Gundam (Amuro Ray)', unitId: 'nu-srw2', why: 'Fin Funnels + estadísticas de Amuro garantizan supervivencia y daño constante en el espacio.', build: 'Priorizar movilidad y Fin Funnels.' },
      { tier: 'TIER S', role: 'Artillería / MAP', unit: 'ZZ Gundam (Judau Ashta)', unitId: 'zz-srw2', why: 'High Mega Cannon aporta gran daño de área en el tramo espacial.', build: 'Mejorar EN y potencia de fuego.' },
      { tier: 'TIER S', role: 'Tanque Frontal', unit: 'Mazinger Z / Great Mazinger', unitId: 'mazinger-z-srw2', why: 'Blindaje sólido para contener a los jefes de DC.', build: 'Subir HP, Blindaje y Breast Fire / Thunder Break.' }
    ],
    missables: [
      { title: 'Reclutamiento de Quattro / Personajes de Zeon', when: 'Arco Espacial', detail: 'Respeta las conversaciones de Amuro y Kamille en el mapa para sumar aliados de alto nivel.' },
      { title: 'Ahorro para Endgame (Valsion / Granzon)', when: 'Antes del Esc. 22', detail: 'Llega con al menos 4 armas definitivas mejoradas al máximo o el muro de HP del Valsion te frenará.' }
    ],
    sources: ['GameFAQs SRW 2 (NES/PS1 Complete Box) Guide', 'Akurasu Wiki — SRW 2']
  };

  G.srw3 = {
    meta: {
      difficulty: 'Muy Alta (Clásico SNES legendario)',
      playtime: '35–50 h',
      coreMechanic: 'Contador de Turnos (<420 para Ragnarok) + 5-Pilot Super Robots',
      overview: 'SRW 3 (SNES, 1993) es famoso por su exigente dificultad táctica y por el escenario secreto **Ragnarok** contra Neo Granzon, que exige terminar la campaña en menos de 420 turnos totales. El truco maestro es explotar a Combattler V (5 bancos de SP) y el trío Cybuster + Valsione + GP03 Dendrobium.',
      goldenRules: [
        'Juega agresivo en todos los mapas para mantener el total por debajo de 420 turnos y desbloquear Ragnarok (Neo Granzon).',
        'Combattler V tiene 5 pilotos: usa sus 5 reservas de SP para encadenar Valor + Luck + Strike en casi todos los jefes.',
        'Lleva siempre al GP03 Dendrobium y al Cybuster mejorados: sus ataques MAP ahorran decenas de turnos en la campaña.',
        'En SRW 3 los jefes regeneran HP: nunca dejes un jefe a mitad de vida al terminar el turno.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESCENARIOS 01–15)', recommended: 'Ritmo Rápido (<10 turnos/mapa)', title: 'Formación de Londo Bell', strategy: 'Sube el arma principal de Combattler V (Choudenji Spin), Reideen (God Bird) y Daitarn 3 (Sun Attack). Usa a Amuro y Kamille como cebos evasivos.', warning: 'Perder turnos farmeando en mapas tempranos puede costarte el acceso a Ragnarok.' },
      { phase: 'MITAD (ESCENARIOS 16–32)', recommended: 'Reclutamiento de Lune y GP03', title: 'Llegada de los Inspectors', strategy: 'Persuade a los personajes secretos disponibles en tu ruta (Four, Char/Quattro) y potencia a Lune (Valsione) y Masaki (Cybuster) para limpiar grupos de Inspectors con Psycho Blaster y Cyflash.', warning: 'Los generales Inspector (Mekibos, Vigaji) golpean muy duro: usa Flash/Alert antes de atacar.' },
      { phase: 'ENDGAME + RAGNAROK (ESCENARIOS 33–43)', recommended: 'Meta: <420 Turnos Totales', title: 'Wendolo y el Terror de Neo Granzon', strategy: 'Contra Neo Granzon (Ragnarok) su Shukutaihou (Cañón de Degeneración) puede destruir casi cualquier unidad. Usa Spirit Commands de defensa/evasión garantizada y remátalo en 1–2 turnos con Combattler V, Daitarn 3, GP03 y Nu Gundam.', warning: 'Guarda un archivo separado antes del escenario 41 por si necesitas ajustar tu equipo para Neo Granzon.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Combattler V (EN y Choudenji Spin): tu mejor cazador de jefes.',
        '2.º Cybuster y Valsione (EN y MAP): esenciales para ahorrar turnos rumbo a Ragnarok.',
        '3.º GP03 Dendrobium y Daitarn 3: potencia devastadora en el tramo final.'
      ],
      pilotOrder: [
        'Aprovecha los 5 pilotos de Combattler V para tener Luck, Valor, Strike y Trust disponibles en todo momento.',
        'Mantén alto el nivel de Amuro, Kamille, Judau y Kou para el tramo espacial.'
      ],
      economyTip: 'Usa Luck de los copilotos de Combattler V o Daitarn 3 sobre los jefes Inspector y fortalezas enemigas.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: '5-Pilot Boss Killer', unit: 'Combattler V (Hyouma Aoi)', unitId: 'combattler-v', why: 'Cinco reservas de SP y enorme daño con Choudenji Spin rompen cualquier muro de HP.', build: 'Subir EN, Blindaje y Choudenji Spin al máximo.' },
      { tier: 'TIER S+', role: 'Limpieza Rápida', unit: 'Valsione (Lune Zoldark)', unitId: 'valsione-srw3', why: 'Psycho Blaster MAP sin fuego amigo junto a Cybuster permite terminar mapas en tiempo récord.', build: 'EN + Movilidad + Psycho Blaster.' },
      { tier: 'TIER S', role: 'Fortaleza Espacial', unit: 'GP03 Dendrobium (Kou Uraki)', unitId: 'gp03-dendrobium', why: 'I-Field, enorme HP y Micro Missiles MAP dominan los mapas finales del espacio.', build: 'EN + Mega Beam Cannon + Micro Missiles.' },
      { tier: 'TIER S', role: 'Super Robot Puro', unit: 'Daitarn 3 (Banjo Haran)', unitId: 'daitarn-3', why: 'Sun Attack con Valor produce uno de los mayores daños de un solo golpe en SNES.', build: 'Blindaje + EN + Sun Attack.' }
    ],
    missables: [
      { title: 'Escenario Secreto Ragnarok (Neo Granzon)', when: 'Todo el juego (<420 turnos)', detail: 'Superar el límite de 420 turnos bloquea el escenario más famoso de la era SNES.' },
      { title: 'GP03 Dendrobium (Kou Uraki)', when: 'Arco Espacial', detail: 'Sigue la ruta correcta de Gundam 0083 para no perder la mejora al Dendrobium.' },
      { title: 'Reclutamiento de Four Murasame y Char', when: 'Rutas intermedias', detail: 'Lleva a Kamille/Amuro a hablar con ellos en sus mapas específicos antes de derrotarlos.' }
    ],
    sources: ['GameFAQs SRW 3 Complete Walkthrough & Secrets', 'SRW 3 Official Guide (SNES)', 'Akurasu Wiki — SRW 3']
  };

  G.srwex = {
    meta: {
      difficulty: 'Variable (Masaki Fácil / Lune Media / Shu Difícil)',
      playtime: '30–40 h (3 campañas)',
      coreMechanic: '3 Campañas Paralelas + Magia Elemental / Aura Battlers',
      overview: 'SRW EX ofrece tres campañas independientes en La Gias. La clave táctica es dominar el terreno elevado (que da bonos defensivos enormes), aprovechar a los cuatro Masou Kishin y convertir al Billbine (Shou Zama) en una máquina intocable.',
      goldenRules: [
        'Juega en orden recomendado: 1.º Ruta Masaki → 2.º Ruta Lune → 3.º Ruta Shu (se desbloquea al completar las anteriores o con truco).',
        'En La Gias, el Cybuster y los otros 3 Masou Kishin dominan el campo con armas de energía elemental; sube su EN cuanto antes.',
        'Shou Zama en el Billbine tiene evasión casi perfecta y Hyper Aura Slash letal: es el MVP de las rutas de Masaki y Lune.',
        'En la Ruta de Shu, el Granzon es un monstruo: úsalo como ariete principal mientras proteges a Saphine y Monica.'
      ]
    },
    routeGuide: [
      { phase: 'CAMPAÑA 1 · RUTA MASAKI', recommended: 'Ideal para empezar', title: 'Reunión de los Masou Kishin', strategy: 'Invierte en Cybuster, Granveil, Gaddes y Billbine. Usa Cyflash para acelerar mapas y recuerda guardar dinero para los mapas finales contra Shutedonias.', warning: 'No descuides la posición de las unidades de reparación.' },
      { phase: 'CAMPAÑA 2 · RUTA LUNE', recommended: 'Dificultad Media', title: 'Valsione R y los Héroes de la Superficie', strategy: 'Valsione R es ágil y posee Psycho Blaster; apóyala con Yanglong (Granveil) y los Mobile Suits de Gundam para superar mapas con muchos refuerzos.', warning: 'Algunos mapas tienen menos unidades aliadas que en Masaki: protege tus puntos de curación.' },
      { phase: 'CAMPAÑA 3 · RUTA SHU', recommended: 'Desafío Experto', title: 'El Granzon contra el Culto de Volkruss', strategy: 'Tienes un equipo reducido pero letal encabezado por el Granzon. Gestiona con cuidado el EN del Black Hole Cluster y posiciona a Shu para contraatacar a toda la pantalla. Al final desatarás al Neo Granzon.', warning: 'La menor cantidad de aliados hace que cada error de posicionamiento cueste caro.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Cybuster / Valsione R / Granzon según la campaña activa.',
        '2.º Billbine (Shou Zama): movilidad y Hyper Aura Slash.',
        '3.º Granveil (Yanglong) y Gaddes (Tytti): gran daño elemental y soporte.'
      ],
      pilotOrder: [
        'Prioriza subir a Masaki, Lune, Shou y Shu para desbloquear Valor y Spirit Commands de acierto.',
        'Usa a Mio (Zamzeed) y Tytti para cubrir flancos.'
      ],
      economyTip: 'Aplica Luck en los jefes de Shutedonias y en los avatares de Volkruss para maximizar las mejoras del arma definitiva.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista / MAP', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-srwex', why: 'Cyflash, Akashic Buster y movilidad aérea sin rival en La Gias.', build: 'EN + Movilidad + Cyflash/Cosmo Nova.' },
      { tier: 'TIER S+', role: 'Jefe Jugable', unit: 'Granzon / Neo Granzon (Shu)', unitId: 'neo-granzon-srwex', why: 'Poder absoluto en su propia campaña; distorsión gravitatoria y blindaje impenetrable.', build: 'EN + Black Hole Cluster / Shukutaihou.' },
      { tier: 'TIER S', role: 'Rey de la Evasión', unit: 'Billbine (Shou Zama)', unitId: 'billbine-srwex', why: 'Esquiva casi todo y Hyper Aura Slash destroza jefes por bajo coste.', build: 'Movilidad + Hyper Aura Slash.' },
      { tier: 'TIER S', role: 'Protagonista / MAP', unit: 'Valsione R (Lune Zoldark)', unitId: 'valsione-r-srwex', why: 'Evolución estilizada con enorme evasión y Psycho Blaster MAP.', build: 'Movilidad + EN + Psycho Blaster.' }
    ],
    missables: [
      { title: 'Desbloquear la Ruta de Shu Shirakawa', when: 'Menú Principal', detail: 'Completa las rutas de Masaki y Lune (o usa el código clásico de SNES) para acceder a la campaña del Granzon.' },
      { title: 'Despertar de Neo Granzon en Ruta Shu', when: 'Tramo Final Ruta Shu', detail: 'Sigue los eventos del Culto de Volkruss para controlar temporalmente a la bestia definitiva.' }
    ],
    sources: ['GameFAQs SRW EX Walkthrough (3 Routes)', 'SRW Complete Box Official Guide', 'Akurasu Wiki — SRW EX']
  };

  G.srw4 = {
    meta: {
      difficulty: 'Alta (Gran volumen de escenarios y jefes Guest)',
      playtime: '45–60 h',
      coreMechanic: 'Protagonista Personalizable (Fecha de Nacimiento) + Super Robots Clásicos',
      overview: '4th SRW (SNES, 1995) es el cierre de la era 16-bit. Su mayor secreto estratégico está en la pantalla de creación: elegir la fecha de nacimiento **11 de Noviembre, Tipo B** (Terada’s Birthday) otorga la mejor lista de Spirit Commands del juego (incluyendo Valor, Soul y Miracle a niveles bajos).',
      goldenRules: [
        'Truco clásico de GameFAQs: pon fecha de nacimiento 11/11 (Tipo B) al protagonista para obtener el mejor set de Spirit Commands de todo 4th SRW.',
        'La ruta Real Robot (Gespenst → Huckebein) ofrece mayor precisión y Black Hole Cannon; la ruta Super (Grungust) aporta daño masivo contra jefes.',
        'Dancouga (4 pilotos) y Daimos son tus mejores destructores de jefes Guest gracias a sus enormes bancos de SP.',
        'Recuerda que los Heavy Metals de Poseidal tienen Beam Coating: usa armas físicas o Super Robots contra ellos.'
      ]
    },
    routeGuide: [
      { phase: 'CREACIÓN Y ARCO I (ESC. 01–15)', recommended: 'Nacimiento: 11 Nov · Tipo B', title: 'Real vs Super y Defensa Terrestre', strategy: 'Decide si prefieres evasión (Huckebein) o blindaje (Grungust). Entrena temprano a Dancouga, Daimos, Billbine y L-Gaim para que lleguen fuertes al choque con los Guest.', warning: 'No repartas dinero entre 30 unidades; concéntrate en un núcleo de 10–12 mechas.' },
      { phase: 'ARCO II (ESC. 16–30)', recommended: 'Upgrade: Huckebein / Grungust', title: 'Invasión Guest y Poseidal', strategy: 'Recibirás la evolución de tu protagonista y el L-Gaim Mk-II. Contra Poseidal prioriza armas cuerpo a cuerpo y misiles físicos.', warning: 'Revisa los turnos exactos para reclutar a los personajes secretos de Gundam y L-Gaim.' },
      { phase: 'ENDGAME (ESC. 31–43)', recommended: 'Marte / Fortaleza Guest', title: 'Zezernan y el Cierre Clásico', strategy: 'Los jefes finales Guest tienen altísima evasión y daño. Combina Strike + Valor en Dancouga, Daimos, Grungust/Huckebein y Billbine para liquidarlos antes de que desgasten tu flota.', warning: 'Lleva unidades de Resupply (como Methuss/Boss Borot) para recargar el EN de Dancouga y Grungust.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Protagonista (Huckebein o Grungust): disponible en casi todos los mapas.',
        '2.º Dancouga y Daimos: daño colosal contra jefes Guest.',
        '3.º Billbine y L-Gaim Mk-II: reyes de la evasión y largo alcance.'
      ],
      pilotOrder: [
        'Sube de nivel al Protagonista y a Shinobu (Dancouga) para desbloquear Valor y Miracle.',
        'Explota el SP de los 4 pilotos de Dancouga en cada jefe.'
      ],
      economyTip: 'Usa Luck en los tres generales Guest y en Poseidal para duplicar los premios más altos del juego.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista Super / Real', unit: 'Grungust / Huckebein', unitId: 'grungust-srw4', why: 'Con el cumpleaños de Terada (11/11 B) el protagonista se convierte en una máquina imparable.', build: 'EN + Movilidad/Blindaje + Keiryuugeki / Black Hole Cannon.' },
      { tier: 'TIER S+', role: '4-Pilot Boss Killer', unit: 'Dancouga (Shinobu Fujiwara)', unitId: 'dancouga-srw4', why: 'Cuatro pilotos con SP independientes y Dankuuken / Dankuuhou pulverizan jefes.', build: 'EN + Blindaje + Dankuuken.' },
      { tier: 'TIER S', role: 'Artes Marciales', unit: 'Daimos (Kazuya Ryuzaki)', unitId: 'daimos-srw4', why: 'Fire Blizzard + Reppuu Seikenzuki con gran precisión cuerpo a cuerpo.', build: 'Movilidad + EN + Reppuu Seikenzuki.' },
      { tier: 'TIER S', role: 'Evasión Suprema', unit: 'Billbine (Shou Zama)', unitId: 'billbine-srw4', why: 'Intocable en tierra y aire; el mejor Real/Aura Battler del juego.', build: 'Movilidad + Hyper Aura Slash.' }
    ],
    missables: [
      { title: 'Fecha de Nacimiento Secreta (Terada 11/11 B)', when: 'Inicio de Partida', detail: 'Configura 11 de Noviembre, grupo sanguíneo B para obtener el set de Spirit Commands más poderoso.' },
      { title: 'L-Gaim Mk-II y Reclutamientos Secretos', when: 'Rutas Medias', detail: 'No dejes morir a los aliados de Pentagona y cumple las conversaciones clave.' },
      { title: 'Ruta Final Secreta (Marte)', when: 'Decisiones de Turno Final', detail: 'Mantén un ritmo eficiente de turnos para desbloquear el enfrentamiento completo del cierre.' }
    ],
    sources: ['GameFAQs 4th SRW Complete Walkthrough', 'SRW 4 Official Strategy Guide (SNES)', 'Akurasu Wiki — 4th SRW']
  };

  G.srwf = {
    meta: {
      difficulty: 'Extrema (F Final es el SRW más difícil de la saga)',
      playtime: '70–100 h (F + F Final)',
      coreMechanic: 'A-T Field + Ideon Gauge + Transferencia F → F Final',
      overview: 'SRW F y F Final (Saturn/PS1) representan el examen final del diseño clásico de Winkysoft. En F Final los enemigos escalan brutalmente en HP y evasión; la clave para sobrevivir es ahorrar dinero en SRW F y volcarlo en los titanes de F Final: Mazinkaiser, Shin Getter, Gunbuster, God Gundam, EVA-01 e Ideon.',
      goldenRules: [
        'NO malgastes millones en unidades de SRW F que quedan obsoletas en F Final; ahorra para Gunbuster, Mazinkaiser, Shin Getter y God Gundam.',
        'El A-T Field de EVA-01 (Shinji) anula ataques menores a 4000 de daño: úsalo como muro frontal mientras recargas su cable umbilical.',
        'Domina el Ideon Gauge: recibe golpes controlados para cargarlo y borra mapas imposibles con Ideon Sword / Ideon Gun (sin dejar que muera!).',
        'En F Final la evasión enemiga de Guest y Poseidal es absurda: Strike (Hit) y Valor (Hot Blood) son obligatorios en cada jefe.'
      ]
    },
    routeGuide: [
      { phase: 'DISCO 1 · SRW F (ESC. 01–34)', recommended: 'Mentalidad de Ahorro', title: 'Sobrevivir a los Ángeles y Preparar el Salto', strategy: 'Apóyate en EVA-01, Mazinger Z, Getter y los Gundam base. Completa los objetivos de ruta sin derrochar créditos en mechas secundarios.', warning: 'Tus fondos y mejoras se transfieren directamente a SRW F Final.' },
      { phase: 'DISCO 2 · F FINAL INICIO (ESC. 35–55)', recommended: 'Desbloqueo: Mazinkaiser & Shin Getter', title: 'El Despertar de los Titanes', strategy: 'Sigue la ruta de Mazinkaiser (exposición a Rayos Getter) y potencia inmediatamente a Gunbuster, Shin Getter y God Gundam. Estos cuatro mechas cargarán todo tu ejército.', warning: 'Si pierdes la ruta de Mazinkaiser, F Final se vuelve drásticamente más duro.' },
      { phase: 'DISCO 2 · F FINAL ENDGAME (ESC. 56–77)', recommended: 'Táctica Ideon + Super Robots', title: 'Buff Clan, Poseidal y Zezernan', strategy: 'Los mapas finales tienen decenas de enemigos con 20,000+ HP y jefes con 60,000+ HP. Usa al Ideon cargado para limpiar oleadas y remata jefes con Gunbuster (Super Inazuma Kick), Shin Getter (Stoner Sunshine) y Mazinkaiser.', warning: 'Si el Ideon es destruido con el medidor lleno, destruye el universo (Game Over inmediato).' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Gunbuster y Mazinkaiser: los reyes absolutos del daño y aguante en F Final.',
        '2.º Shin Getter Robo (3 bancos de SP) y God Gundam (Hyper Mode).',
        '3.º Wing Zero Custom y Nu Gundam para cubrir evasión y MAP.'
      ],
      pilotOrder: [
        'Aprovecha los 3 pilotos de Shin Getter y los 2 de Gunbuster para encadenar Valor + Strike + Luck.',
        'Sube la sincronización de Shinji (EVA-01) para maximizar el A-T Field.'
      ],
      economyTip: 'Farmea dinero con Ideon Gun + Luck en mapas masivos de F Final: un solo disparo puede darte cientos de miles de créditos.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Emperador Super Robot', unit: 'Mazinkaiser (Koji Kabuto)', unitId: 'mazinkaiser-srwf', why: 'Debut legendario; blindaje brutal, enorme regeneración/resistencia y Fire Blaster devastador.', build: 'EN + Blindaje + Fire Blaster / Kaiser Blade.' },
      { tier: 'TIER S+', role: 'Destructor Galáctico', unit: 'Gunbuster (Noriko Takaya)', unitId: 'gunbuster-srwf', why: 'Dos pilotos, Buster Shield, enorme HP y Super Inazuma Kick capaz de partir jefes por la mitad.', build: 'EN + Blindaje + Super Inazuma Kick.' },
      { tier: 'TIER S+', role: 'Arma Nuclear Táctica', unit: 'Ideon (Cosmo Yuki)', unitId: 'ideon-srwf', why: 'Ideon Gun e Ideon Sword son las armas MAP más fuertes de la historia de SRW.', build: 'HP + Blindaje para controlar la carga del Ideon Gauge sin morir.' },
      { tier: 'TIER S', role: '3-Pilot Boss Killer', unit: 'Shin Getter Robo (Ryoma)', unitId: 'shin-getter-srwf', why: 'Stoner Sunshine + 3 reservas de SP lo hacen indispensable contra Zezernan.', build: 'EN + Stoner Sunshine.' }
    ],
    missables: [
      { title: 'Obtener Mazinkaiser en F Final', when: 'Ruta Tierra en F Final', detail: 'Sigue los eventos del laboratorio Fotónico/Saotome para desbloquear el debut de Mazinkaiser.' },
      { title: 'Control del Ideon Gauge', when: 'Últimos 20 escenarios', detail: 'Nunca permitas que el Ideon muera con la barra al máximo o perderás la partida al instante.' },
      { title: 'Reclutamiento de Wing Zero Custom y Secretos de EVA', when: 'Rutas F Final', detail: 'Revisa las rutas de Endless Waltz y NERV para no perder unidades clave.' }
    ],
    sources: ['GameFAQs SRW F & F Final Complete Walkthrough', 'SRW F Final Official Perfect Guide (Saturn)', 'Akurasu Wiki — SRW F / F Final']
  };

  G.srwalpha = {
    meta: {
      difficulty: 'Media (Accesible y épica)',
      playtime: '50–65 h',
      coreMechanic: 'Skill Points (Dificultad Dinámica) + Animaciones Fluidas + Chokijin / SRX',
      overview: 'SRW Alpha (PS1, 2000) es el punto de entrada clásico de la era moderna. Es más amigable que F Final y premia enormemente la agresividad para acumular Skill Points, lo que desbloquea la ruta Hard, mejores recompensas y escenas clave contra los Aerogaters.',
      goldenRules: [
        'Ruta Super (Kusuha / Ryukooh) es ideal para principiantes por su aguante; Ruta Real (Ryusei / SRX) brilla en el endgame con Variable Formation.',
        'Gunbuster, Giant Robo, Shin Getter, Mazinkaiser y EVA-01 forman un muro Super Robot casi invencible.',
        'Los Valkyries de Macross (Hikaru VF-1S, Isamu YF-19) y los Gundam (Hi-Nu, Wing Zero EW) esquivan prácticamente todo si subes su movilidad.',
        'Acumula Skill Points (35+) si quieres ver los enfrentamientos más épicos y el verdadero desafío en White Star.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–20)', recommended: 'Super: Kusuha | Real: Ryusei', title: 'Guerra Zentradi y BF Group', strategy: 'Invierte en tu protagonista, Hikaru (VF-1S) y Daisaku (Giant Robo). Empieza a cazar Skill Points derrotando a los jefes antes de que huyan.', warning: 'Muchos jefes escapan al bajar del 30% HP; usa Valor + armas combinadas para rematarlos.' },
      { phase: 'MITAD (ESC. 21–45)', recommended: 'Despertar Chokijin / SRX', title: 'Traición de Ingram y Ángeles', strategy: 'Desbloquea al Ryukooh (Super) o al SRX (Real) y aprovecha al máximo el A-T Field de EVA-01 y el Macross Cannon de la SDF-1.', warning: 'Cuando Ingram deserta pierdes su unidad temporalmente: no concentres todo tu equipo solo en él.' },
      { phase: 'ENDGAME (ESC. 46–67)', recommended: 'Asalto a White Star', title: 'Astranagant y Judecca', strategy: 'Gunbuster, SRX, Ryukooh, Mazinkaiser y Hi-Nu Gundam arrasan en White Star. Usa Daunt sobre Judecca y coordina ráfagas de Valor/Soul.', warning: 'Lleva al menos dos reparadores/reabastecedores para la batalla prolongada final.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Protagonista (SRX o Ryukooh): eje de toda la campaña.',
        '2.º Gunbuster, Giant Robo y Mazinkaiser: pilares contra jefes.',
        '3.º YF-19 (Isamu), Hi-Nu Gundam y Wing Zero EW: evasión y limpieza MAP.'
      ],
      pilotOrder: [
        'Sube de nivel a los pilotos con Bless/Cheer y Daunt para el endgame.',
        'Aprovecha los 3 pilotos del SRX y los 2 de Gunbuster para multiplicar el uso de Valor.'
      ],
      economyTip: 'Wing Zero EW (Rolling Buster Rifle) y ZZ/SDF-1 con Bless/Luck limpian mapas llenos de Zentradi generando millones.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Fusión Suprema', unit: 'SRX (Ryusei / Rai / Aya)', unitId: 'srx-alpha', why: 'Tres pilotos, T-Link Field y Tenjou Tenga Ichigeki Hissatsu Hou dominan White Star.', build: 'EN + Armas + Mega Generator.' },
      { tier: 'TIER S+', role: 'Chokijin Divino', unit: 'Ryukooh (Kusuha Mizuha)', unitId: 'ryukooh-alpha', why: 'Regeneración, blindaje altísimo y Ryuo Hazaanken letal en la ruta Super.', build: 'EN + Blindaje + Armas.' },
      { tier: 'TIER S', role: 'Super Robot Clásico', unit: 'Giant Robo (Daisaku Kusama)', unitId: 'giant-robo-alpha', why: 'Poder bruto descomunal y enorme resistencia desde muy temprano.', build: 'EN + Blindaje + Armas.' },
      { tier: 'TIER S', role: 'As Aéreo', unit: 'YF-19 (Isamu Dyson)', unitId: 'vf19-alpha', why: 'Velocidad y evasión de otro planeta para interceptar jefes antes de que huyan.', build: 'Movilidad + Pin-Point Barrier + Armas.' }
    ],
    missables: [
      { title: 'Hi-Nu Gundam y Full Armor ZZ', when: 'Arco Espacial', detail: 'Cumple los requisitos de Skill Points y ruta espacial para desbloquear el Hi-Nu Gundam para Amuro.' },
      { title: 'Despertar de Ryukooh / SRX Completo', when: 'Arco Medio', detail: 'Sigue las misiones de historia de Kusuha/Ryusei y no dejes caer a los pilotos clave.' },
      { title: 'Final Verdadero en Modo Hard', when: '35+ Skill Points', detail: 'Mantener un conteo alto de Skill Points desbloquea la versión más completa del cierre en White Star.' }
    ],
    sources: ['GameFAQs SRW Alpha Complete Walkthrough', 'SRW Alpha Official Perfect Guide (PS1)', 'Akurasu Wiki — SRW Alpha']
  };

  G.srwag = {
    meta: {
      difficulty: 'Alta (Muy equilibrada y táctica)',
      playtime: '40–55 h',
      coreMechanic: 'Bazaar (Mercado de Partes/Unidades) + Skill Points (Hard = Neo Granzon)',
      overview: 'SRW Alpha Gaiden (PS1, 2001) es la joya de culto de PS1: elimina el relleno, exige posicionamiento inteligente y ofrece el sistema **Bazaar** para comprar partes raras y unidades secretas. Acumular Skill Points activa la ruta Hard, que añade duelos extra y el enfrentamiento final completo contra Magus y Neo Granzon.',
      goldenRules: [
        'Visita el Bazaar tras CADA escenario: allí aparecen partes exclusivas (Haro, Solar Panel) y mechas secretos como Hi-Nu o G-Bits.',
        'En mapas con Luna visible, el Twin Satellite Cannon de Gundam Double X (Garrod) es el arma más destructiva del juego.',
        'Turn A Gundam (Loran) tiene regeneración de HP por nanomáquinas y el temible Moonlight Butterfly MAP al final: inviértele desde el día 1.',
        'Jiron Amos (Xabungle / Walker Galliar) tiene 2–3 pilotos y un coste de mejora baratísimo: es la sorpresa Tier S del juego.'
      ]
    },
    routeGuide: [
      { phase: 'PRÓLOGO (ESC. 01–12)', recommended: 'No inviertas en Sanger', title: 'Plan Aegis y Salto al Futuro', strategy: 'Usa a Sanger (Grungust Type-3) como tanque gratuito al inicio, pero NO gastes dinero en él porque desertará al bando de los Ancestors más adelante.', warning: 'Todo crédito invertido en el Grungust Type-3 se pierde temporalmente tras la deserción.' },
      { phase: 'FUTURO (ESC. 13–28)', recommended: 'Bazaar + Turn A / Double X', title: 'Vultures, Moonrace y Ancestors', strategy: 'Potencia a Turn A Gundam, Gundam Double X, Xabungle/Walker Galliar y Cybuster. Compra partes de movilidad y EN en el Bazaar.', warning: 'Asegúrate de conseguir suficientes Skill Points si quieres la ruta Hard (donde está el verdadero final).' },
      { phase: 'ENDGAME (ESC. 29–41)', recommended: 'Ruta Hard: 28+ Skill Points', title: 'Thrudgelmir, Turn X y Magus', strategy: 'Usa el Moonlight Butterfly y Twin Satellite Cannon para barrer las defensas de Earth Cradle. Contra Thrudgelmir, Turn X y Magus aplica Armor Breaker y cadenas de Support Attack.', warning: 'Gym Ghingham (Turn X) y Sanger (Thrudgelmir) tienen regeneración y contraataques mortales.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Turn A Gundam (Regeneración + Moonlight Butterfly).',
        '2.º Gundam Double X (Twin Satellite Cannon) y Walker Galliar (Xabungle).',
        '3.º Cybuster y Wing Zero Custom para limpieza MAP y movilidad.'
      ],
      pilotOrder: [
        'Sube a Loran, Garrod, Jiron y Masaki; sus Spirit Commands definen el tramo final.',
        'Aprovecha los pilotos de soporte con Bless/Cheer para financiar las compras del Bazaar.'
      ],
      economyTip: 'Vende partes repetidas de bajo nivel en el Bazaar y compra las piezas de élite (Haro, Mega Booster) en cuanto aparezcan.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Todoterreno / MAP', unit: 'Turn A Gundam (Loran Cehack)', unitId: 'turn-a-srwag', why: 'Regeneración pasiva de HP, I-Field y Moonlight Butterfly MAP lo vuelven el MVP absoluto.', build: 'EN + Movilidad + Moonlight Butterfly.' },
      { tier: 'TIER S+', role: 'Cañón Orbital', unit: 'Gundam Double X (Garrod Ran)', unitId: 'gundam-dx-srwag', why: 'Twin Satellite Cannon arrasa líneas enteras de enemigos y jefes cuando hay Luna.', build: 'EN + Movilidad + G-Falcon / Twin Satellite.' },
      { tier: 'TIER S', role: 'Sorpresa Multi-Piloto', unit: 'Xabungle / Walker Galliar (Jiron)', unitId: 'xabungle-srwag', why: 'Coste de mejora ridículamente bajo, 3 pilotos y daño sorprendente en tierra.', build: 'Blindaje + Armas + ICBM.' },
      { tier: 'TIER S', role: 'Veterano MAP', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-srwag', why: 'Cyflash sigue siendo indispensable para limpiar oleadas y asegurar Skill Points por límite de turnos.', build: 'EN + Movilidad + Cyflash.' }
    ],
    missables: [
      { title: 'No malgastar créditos en Sanger al inicio', when: 'Escenarios 01–15', detail: 'Sanger abandona tu bando para unirse a los Ancestors en el Thrudgelmir.' },
      { title: 'Objetos y Mechas Exclusivos del Bazaar', when: 'Entre cada escenario', detail: 'Revisa siempre el Bazaar para no perder unidades/armas secretas de ventana limitada.' },
      { title: 'Ruta Hard (Neo Granzon / Final Completo)', when: 'Acumular 28+ Skill Points', detail: 'Solo en dificultad Hard desbloqueas el enfrentamiento extendido final.' }
    ],
    sources: ['GameFAQs SRW Alpha Gaiden Complete Guide (Aeon Genesis Translation)', 'Akurasu Wiki — SRW Alpha Gaiden']
  };

  G.srwa = {
    meta: {
      difficulty: 'Media (GBA) / Alta (A Portable PSP)',
      playtime: '35–45 h',
      coreMechanic: '5 Mechas Originales + Support Attack/Defense + Shadow-Mirror',
      overview: 'SRW A (GBA, 2001) destaca por la elección entre 5 mechas originales excelentes y un sistema de Support Attack/Defense muy limpio. La clave para dominar el juego es elegir bien tu unidad inicial (Soulgain para Axel o Vysaga/Angelg para Lamia) y encadenar Support Attacks contra los jefes de Shadow-Mirror.',
      goldenRules: [
        'Para Axel Almer, **Soulgain** (HP Regen M + Kirin) es casi inmortal; para Lamia, **Vysaga** (espejismo + espada) es una bestia evasiva.',
        'El Nadesico (Yurika) con Distortion Field es un tanque móvil que además recarga EN a sus aliados de Nadesico por ondas gravitatorias.',
        'Domon Kasshu (God Gundam) + Master Asia (si cumples el secreto) forman el dúo de jefes más letal del cartucho.',
        'Agrupa siempre tus unidades en parejas adyacentes para disparar Support Attack en cada turno contra Vindel Mauser.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–12)', recommended: 'Axel (Soulgain) o Lamia (Vysaga)', title: 'Amnesia y Primeras Batallas', strategy: 'Invierte en tu mecha original y en Shining/God Gundam desde el inicio. Usa el Nadesico para absorber fuego enemigo.', warning: 'Anota las rutas necesarias si quieres reclutar a Master Asia (es el mejor secreto del juego).' },
      { phase: 'MITAD (ESC. 13–26)', recommended: 'Prioridad: God Gundam & Wing Zero', title: 'Devil Gundam y Ofensiva de Giganos', strategy: 'Domon desbloquea el God Gundam y Heero el Wing Zero. Combina ataques MAP con Support Attacks para limpiar los mapas de Neo Zeon y Jovian Lizards.', warning: 'No descuides la precisión (Hit) contra los ases de Shadow-Mirror.' },
      { phase: 'ENDGAME (ESC. 27–39)', recommended: 'Preparación Anti-Zweizergain', title: 'Asalto a Shadow-Mirror y Vindel Mauser', strategy: 'El Zweizergain de Vindel tiene HP Regen alto y enorme daño. Rodéalo con 4 unidades con Support Attack, usa Valor + Strike y derríbalo en 1–2 turnos.', warning: 'En la versión PSP (A Portable) la evasión enemiga es extrema: sube siempre precisión/movilidad.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Tu Mecha Original (Soulgain o Vysaga): disponible en el 95% de los mapas.',
        '2.º God Gundam (Domon) y Master Gundam (si lo reclutas).',
        '3.º Wing Zero y Nadesico (Distortion Field + Gravity Blast).'
      ],
      pilotOrder: [
        'Prioriza nivelar a Axel/Lamia, Domon, Heero y Yurika.',
        'Aprovecha el Spirit Command Bless/Luck de Yurika y los pilotos de soporte en cada jefe.'
      ],
      economyTip: 'Usa el ataque MAP de Wing Zero o Nadesico con Bless/Luck en los mapas saturados de Jovian Lizards y Giganos.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista Tanque', unit: 'Soulgain (Axel Almer)', unitId: 'soulgain-srwa', why: 'Regeneración pasiva de HP, blindaje brutal y Kirin capaz de destrozar jefes en solitario.', build: 'Blindaje + EN + Kirin.' },
      { tier: 'TIER S+', role: 'Protagonista Evasión', unit: 'Vysaga (Lamia Loveless)', unitId: 'vysaga-srwa', why: 'Altísima evasión, barrera defensiva y ataques críticos devastadores.', build: 'Movilidad + EN + Armas.' },
      { tier: 'TIER S+', role: 'Rey del Combate Cercano', unit: 'God Gundam (Domon Kasshu)', unitId: 'god-gundam-srwa', why: 'Hyper Mode + Sekiha Tenkyoken + combo con Master Asia rompen el endgame.', build: 'Movilidad + EN + Sekiha Tenkyoken.' },
      { tier: 'TIER S', role: 'Secreto Legendario', unit: 'Master Gundam (Master Asia)', unitId: 'master-gundam-srwa', why: 'Si cumples su cadena secreta, aporta estadísticas de jefe en tu propio bando.', build: 'Movilidad + Armas.' }
    ],
    missables: [
      { title: 'Reclutar a Master Asia (Master Gundam)', when: 'Rutas G Gundam (Caps. 15–30)', detail: 'Sigue estrictamente la ruta de Domon y acumula los flags de enfrentamiento/diálogo con Master Asia.' },
      { title: 'Full Armor Gundam y Secretos de UC', when: 'Arco Espacial', detail: 'Asegúrate de elegir las rutas espaciales correctas para las armas/unidades secretas de Amuro y Char.' }
    ],
    sources: ['GameFAQs SRW A (GBA) & A Portable Walkthrough', 'Akurasu Wiki — SRW A']
  };

  G.srwr = {
    meta: {
      difficulty: 'Fácil–Media (Muy ágil y rejugable)',
      playtime: '30–40 h',
      coreMechanic: 'Excellence Frames Intercambiables + Gear Fighter Dendoh (Data Weapons)',
      overview: 'SRW R (GBA, 2002) es uno de los SRW más divertidos y dinámicos de GBA. Su mayor ventaja táctica es que **las mejoras del Excellence se transfieren entre TODOS sus chasis** (Striker, Gunner, Flyer, Diver, Cosmodriver, Lightning/Eternal), convirtiéndolo en la mejor inversión del juego.',
      goldenRules: [
        'Invierte sin miedo en el Excellence: cada barra mejorada aplica a todos sus frames intercambiables y a su forma final Lightning/Eternal.',
        'Gear Fighter Dendoh tiene 2 pilotos (Hokuto y Ginga) y Data Weapons devastadoras; llévalo siempre cerca de una unidad de Resupply por su alto gasto de batería/EN.',
        'Black Sarena (Akito) tiene Distortion Field y enorme potencia: úsalo como punta de lanza en el espacio.',
        'Combattler V y Voltes V juntos suman 10 bancos de Spirit Commands y ataques combinados brutales.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–12)', recommended: 'Raul (Lightning) o Fiona (Eternal)', title: 'Salto de 5 Años y Debut de Dendoh', strategy: 'Cambia el frame del Excellence según el mapa (Flyer en aire, Diver en agua, Striker en tierra). Potencia a Dendoh y God Gundam.', warning: 'Vigila la batería (EN) de Dendoh en mapas largos; acompáñalo con el Nadesico B.' },
      { phase: 'MITAD (ESC. 13–25)', recommended: 'Reclutar Data Weapons y Black Sarena', title: 'Guerra contra Galfa y Mars Successors', strategy: 'Desbloquea todas las Data Weapons de Dendoh y suma a Akito (Black Sarena) y Garrod (Gundam Double X).', warning: 'Cumple las condiciones de Master Asia si buscas su reclutamiento secreto.' },
      { phase: 'ENDGAME (ESC. 26–36)', recommended: 'Excellence Definitivo', title: 'Duelo Temporal contra Duminas', strategy: 'Con Excellence Lightning/Eternal, Black Sarena, Dendoh, God Gundam y Double X, encadena Valor + Support Attack para derribar a los homúnculos y a la forma final de Duminas.', warning: 'Los homúnculos de Duminas tienen buena evasión; aplica Strike antes de tus ataques pesados.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Excellence (Raul/Fiona): inversión 100% rentable durante todo el juego.',
        '2.º Gear Fighter Dendoh (EN y Armas): bestia de daño con 2 pilotos.',
        '3.º Black Sarena (Akito) y God Gundam (Domon).'
      ],
      pilotOrder: [
        'Aprovecha los 5 pilotos de Combattler V / Voltes V para Bless, Cheer y Resupply.',
        'Sube a Raul/Fiona y Hokuto para desbloquear Soul/Valor temprano.'
      ],
      economyTip: 'Usa el Twin Satellite Cannon de Gundam Double X y Bless de Ruri (Nadesico B) para maximizar fondos en mapas espaciales.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Chasis Modular', unit: 'Excellence Lightning / Eternal', unitId: 'excellence-srwr', why: 'Adaptable a cualquier terreno (S) y con mejoras compartidas entre todos sus frames.', build: 'EN + Movilidad + Armas + Booster.' },
      { tier: 'TIER S+', role: '2-Pilot Super Robot', unit: 'Gear Fighter Dendoh (Hokuto)', unitId: 'dendoh-srwr', why: 'Las Data Weapons (Unicorn Drill, Phoenix) y sus dos bancos de SP destruyen cualquier jefe.', build: 'EN al máximo + Solar Panel / EN Chip.' },
      { tier: 'TIER S', role: 'Asalto Blindado', unit: 'Black Sarena (Akito Tenkawa)', unitId: 'black-sarena-srwr', why: 'Distortion Field + altísima movilidad y potencia concentrada.', build: 'Movilidad + Armas + Booster.' },
      { tier: 'TIER S', role: 'Cañón Orbital', unit: 'Gundam Double X (Garrod Ran)', unitId: 'gundam-dx-srwr', why: 'Twin Satellite Cannon domina los mapas con Luna.', build: 'EN + Movilidad + Armas.' }
    ],
    missables: [
      { title: 'Todas las Data Weapons de Dendoh', when: 'Arco Galfa', detail: 'No pierdas los eventos de captura de Data Weapons para liberar el máximo potencial de Dendoh.' },
      { title: 'Reclutamiento Secreto de Master Asia', when: 'Rutas G Gundam', detail: 'Sigue los enfrentamientos de Domon contra Master Asia sin fallar sus diálogos.' }
    ],
    sources: ['GameFAQs SRW R Complete Walkthrough & Secrets', 'Akurasu Wiki — SRW R']
  };

  G.srwd = {
    meta: {
      difficulty: 'Media–Alta (Gran profundidad táctica en GBA)',
      playtime: '35–45 h',
      coreMechanic: 'Song Energy (Basara / Fire Bomber) + Forte Gigas + Ataques Combinados',
      overview: 'SRW D (GBA, 2003) es famoso por la mecánica más divertida y poderosa de GBA: **Song Energy de Basara Nekki (Macross 7)**. Sus canciones suben masivamente las estadísticas y la Moral de todo tu ejército desde el turno 1, permitiendo que unidades como The Big O, V2 Assault Buster, Shin Getter y Forte Gigas borren a los Ruina.',
      goldenRules: [
        'Despliega SIEMPRE a Basara Nekki (Fire Valkyrie): su canción Planet Dance / Try Again sube ataque, defensa y Moral a tus ases sin gastar turnos de combate.',
        'The Big O (Roger Smith) es lento pero con partes de movilidad/movimiento (+2 Move) se vuelve un tanque demoledor con Sudden Impact y Final Stage.',
        'V2 Assault Buster (Uso Ewin) es el mejor Real Robot del juego: I-Field, altísima evasión y Wings of Light.',
        'Los ataques combinados de Joshua y Rim (o su fusión Forte Gigas) brillan especialmente en el tramo final contra Perfectio.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–12)', recommended: 'Joshua (Aile Chevalier) o Rim', title: 'Escape de la Tierra Helada', strategy: 'Apóyate en The Big O, Victory Gundam y tu protagonista original. Equipa Booster en The Big O cuanto antes para compensar su bajo movimiento.', warning: 'Los Ruina en el inicio golpean duro; usa terreno defensivo y Support Defense.' },
      { phase: 'MITAD (ESC. 13–26)', recommended: 'Prioridad: Basara + Shin Getter', title: 'Llegada de Fire Bomber y Shin Getter', strategy: 'En cuanto se una Basara (Macross 7), mejora su EN y úsalo cada turno para potenciar a todo tu escuadrón. Desbloquea al V2 Assault Buster y a Shin Getter Armageddon.', warning: 'Contra los Protodeviln las canciones de Basara son vitales para bajar su moral y debilitarlos.' },
      { phase: 'ENDGAME (ESC. 27–39)', recommended: 'Forte Gigas + V2 AB', title: 'Asalto a Fabula Fores y Perfectio', strategy: 'Buffea a todo tu ejército con Basara en los turnos 1–2, luego lanza a Forte Gigas, V2 Assault Buster, Shin Getter y The Big O con Valor/Soul sobre Perfectio.', warning: 'Perfectio posee gran resistencia y ataques de área: mantén a tus unidades de reparación fuera de su rango MAP.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Protagonista (Aile Chevalier / Ganador → Forte Gigas).',
        '2.º V2 Assault Buster (Uso) y Shin Getter Armageddon (Ryoma).',
        '3.º The Big O (Blindaje/EN/Armas) y Fire Valkyrie (EN/Movilidad para cantar sin riesgo).'
      ],
      pilotOrder: [
        'Sube a Basara mediante canciones (gana EXP cantando!) para desbloquear sus mejores temas temprano.',
        'Prioriza Valor/Soul en Uso, Ryoma, Roger Smith y Joshua/Rim.'
      ],
      economyTip: 'Usa Bless/Luck en los jefes Melior Esse de Ruina y en los acorazados de Zanscare.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Soporte Roto (Song Energy)', unit: 'Fire Valkyrie (Basara Nekki)', unitId: 'fire-valkyrie-srwd', why: 'Sus canciones multiplican el poder de todo tu ejército y neutralizan Protodeviln.', build: 'EN + Movilidad + Booster para alcanzar a todos tus ases.' },
      { tier: 'TIER S+', role: 'Rey Real Robot', unit: 'V2 Assault Buster (Uso Ewin)', unitId: 'v2-gundam-srwd', why: 'Wings of Light, I-Field y estadísticas de élite lo vuelven intocable y letal.', build: 'Movilidad + EN + Armas.' },
      { tier: 'TIER S', role: 'Tanque Megadeus', unit: 'The Big O (Roger Smith)', unitId: 'big-o-srwd', why: 'Blindaje colosal y Final Stage / Sudden Impact capaces de demoler jefes Ruina.', build: 'Partes de +Movimiento (Booster) + EN + Blindaje.' },
      { tier: 'TIER S', role: 'Super Robot Salvaje', unit: 'Shin Getter Armageddon (Ryoma)', unitId: 'shin-getter-arm-srwd', why: '3 bancos de SP + Stoner Sunshine garantizan el mayor daño bruto del endgame.', build: 'EN + Armas + Solar Panel.' }
    ],
    missables: [
      { title: 'Evolución a Forte Gigas', when: 'Arco Antártida / Fabula Fores', detail: 'Entrena tanto a Joshua como a Rim para aprovechar al máximo su combinación definitiva.' },
      { title: 'Reclutamiento Secreto de Katejina / Personajes de UC', when: 'Rutas Espaciales', detail: 'Cumple las condiciones de diálogo con Uso y Char/Amuro.' }
    ],
    sources: ['GameFAQs SRW D Complete Walkthrough & Secrets', 'Akurasu Wiki — SRW D']
  };

  G.srwj = {
    meta: {
      difficulty: 'Fácil–Media (Muy disfrutable y visualmente glorioso)',
      playtime: '40–55 h',
      coreMechanic: 'Zeorymer (Meiou) + 3 Copilotos + Orgone Cloud / Laplace Wall',
      overview: 'SRW J (GBA, 2005) es el pináculo técnico de GBA y uno de los más gratificantes de optimizar. Tiene la unidad más legendariamente rota de la era portátil (**Zeorymer**, y su secreto **Great Zeorymer**), además de la brutal dupla Freedom/Justice, Arbalest (Lambda Driver) y el protagonista con Orgone Cloud.',
      goldenRules: [
        'Zeorymer (Masato) tiene regeneración masiva de HP/EN, teleportación y el ataque MAP Meiou que borra pantallas enteras: inviértele sin dudar.',
        'Sigue la ruta exacta de los Hakkeshu si quieres desbloquear al mítico **Great Zeorymer** (requiere derrotar a los jefes de Hau Dragon en el orden correcto).',
        'Para el protagonista (Touya o Calvina), elige **Coustwell** o **Granteed** si quieres romper jefes, y lleva a **Festenia** como copiloto si buscas agresividad (o Katia/Melua para soporte).',
        'El modo SEED de Kira (Freedom) y Athrun (Justice) los hace virtualmente intocables al pasar de 130 Will.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–16)', recommended: 'Protagonista: Granteed / Coustwell', title: 'Llegada de Fury y Primeros Pasos', strategy: 'Invierte en tu mecha original, Arbalest (Sousuke) y Strike Gundam (Kira). En cuanto aparezca Zeorymer, concéntrate en seguir sus eventos de Hau Dragon.', warning: 'No descuides el orden de escenarios de Zeorymer o perderás a Great Zeorymer.' },
      { phase: 'MITAD (ESC. 17–36)', recommended: 'Desbloqueo: Freedom & Great Zeorymer', title: 'Alianza Tres Naves y Velo Lunar', strategy: 'Con Freedom Gundam, Justice, Zeorymer, Mazinkaiser y Tekkaman Blade, tu ejército se vuelve imparable. Usa el ataque combinado de Freedom + Justice y el Meiou de Zeorymer.', warning: 'El Laplace Wall de Al-Van Lanks anula ataques débiles: golpéalo con tus armas más fuertes o penetradores de barrera.' },
      { phase: 'ENDGAME (ESC. 37–52)', recommended: 'Dracodeus / Brigandi / Brachium', title: 'Asalto a la Luna y Gu-Landon Goetz', strategy: 'Tu mecha original evoluciona y obtiene el poder para atravesar el Laplace Wall. Combina a Great Zeorymer, Freedom, Mazinkaiser y tu protagonista para derrumbar al Zui-Gamud.', warning: 'Gu-Landon tiene altísimo HP y Laplace Wall: usa Valor + Strike y ataca con tus unidades de mayor penetración.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Zeorymer (Armas y EN): capaz de solear mapas completos.',
        '2.º Protagonista (Granteed / Bellzelute / Coustwell): disponible en casi toda la campaña.',
        '3.º Freedom Gundam (Kira), Arbalest (Sousuke) y Mazinkaiser.'
      ],
      pilotOrder: [
        'Sube a Masato (Zeorymer), Kira, Sousuke y tu protagonista.',
        'Aprovecha los Spirit Commands de tu copiloto elegida (Katia/Festenia/Melua) para duplicar utilidad.'
      ],
      economyTip: 'Teletransporta a Zeorymer al centro del mapa enemigo, activa Bless/Luck y lanza Meiou MAP para hacer fortunas en un turno.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Dios Mecánico MAP', unit: 'Zeorymer / Great Zeorymer (Masato)', unitId: 'zeorymer-srwj', why: 'Regeneración masiva de HP/EN, Dimensional Coupler (evasión/defensa), teleportación y Meiou MAP.', build: 'EN + Armas + Booster.' },
      { tier: 'TIER S+', role: 'Protagonista Orgone', unit: 'Granteed Dracodeus / Coustwell', unitId: 'granteed-srwj', why: 'Orgone Cloud, doble piloto (con copiloto) y enorme daño contra el Laplace Wall.', build: 'EN + Movilidad/Blindaje + Armas.' },
      { tier: 'TIER S+', role: 'As SEED / MAP', unit: 'Freedom Gundam (Kira Yamato)', unitId: 'freedom-srwj', why: 'Modo SEED + HiMAT Full Burst MAP + combo con Justice Gundam.', build: 'Movilidad + EN + Armas.' },
      { tier: 'TIER S', role: 'Lambda Driver', unit: 'ARX-7 Arbalest (Sousuke Sagara)', unitId: 'arbalest-srwj', why: 'El Lambda Driver a alta Moral multiplica exponencialmente su daño y resistencia.', build: 'Movilidad + EN + Armas.' }
    ],
    missables: [
      { title: 'Desbloquear Great Zeorymer', when: 'Cadena de escenarios Hau Dragon', detail: 'Debes elegir las rutas de Zeorymer y derrotar a todos los Hakkeshu en sus mapas específicos.' },
      { title: 'Desbloquear el 4.º Mecha Original (Vorlent / Raftclans)', when: 'NG+ (Completar 3 veces)', detail: 'Tras completar el juego con los 3 mechas originales, se desbloquea el poderoso Vorlent/Raftclans.' }
    ],
    sources: ['GameFAQs SRW J Complete Walkthrough & Secrets (English Patch)', 'Akurasu Wiki — SRW J']
  };
})(window);

(function (root) {
  'use strict';
  var G = root.SRW_WOD.GUIDES_DB;

  G.srwalpha2 = {
    meta: {
      difficulty: 'Media–Alta (Dominar el Squad System de PS2)',
      playtime: '55–70 h',
      coreMechanic: 'Squad System (Pelotones de 4) + Pilot Points (PP) + Ataques ALL/PLA',
      overview: '2nd SRW Alpha introduce el Squad System de PS2: puedes desplegar hasta 70+ unidades agrupadas en pelotones de 4. La clave de GameFAQs para romper el juego es diseñar pelotones temáticos (un líder con ataque ALL fuerte + 3 sub-unidades que aporten bonos de coste, movimiento, Bless/Cheer o Support Attack).',
      goldenRules: [
        'Agrupa siempre a Sanger (Dygenguar) y Rätsel (Aussenseiter) en el mismo pelotón o adyacentes para explotar Tatsumaki Zankantou.',
        'Compra **SP Regenerate** y **Attacker** con Pilot Points (PP) en tus líderes de pelotón principales: cambia completamente la dificultad.',
        'Aprovecha los líderes con ataques ALL potentes (Crossbone X1, Wing Zero EW, Star GaoGaiGar, Hi-Nu) para borrar pelotones enteros de 4 enemigos de un solo golpe.',
        'La ruta de Sanger Zonvolt ofrece la mejor progresión de Super Robots y desbloquea temprano el mítico dúo DGG.'
      ]
    },
    routeGuide: [
      { phase: 'ELECCIÓN DE PROTAGONISTA (ESC. 01–16)', recommended: '1.ª Partida: Sanger o Kusuha', title: 'Cuatro Perspectivas en el Squad System', strategy: 'Sanger (Dygenguar) y Kusuha (Ryukooh) son los favoritos por potencia pura; Arado (Wildwurger) e Ibis (Altairion) ofrecen una experiencia Real Robot más técnica.', warning: 'Aprende a balancear el coste de cada pelotón (máx. límite de coste) para incluir unidades de soporte sin frenar el movimiento.' },
      { phase: 'CAMPAÑA MEDIA (ESC. 17–40)', recommended: 'Prioridad: GGG + Crossbone + DGG', title: 'Guerra Zonder y Crossbone Vanguard', strategy: 'Star GaoGaiGar (Goldion Hammer) y Crossbone Gundam X1 (Kincade) dominan los mapas intermedios. Usa a tus sub-pilotos de pelotón para lanzar Bless, Cheer, Accel y Gain gratis para el líder.', warning: 'Varios jefes Primeval y Gozzo huyen si no los rematas en un turno con Valor + PLA.' },
      { phase: 'ENDGAME (ESC. 41–59)', recommended: 'Hard Route: 38+ Skill Points', title: 'Gan Eden y la Vanguardia Balmar', strategy: 'Con Dygenguar + Aussenseiter, Star GaoGaiGar, Ryukooh, Hi-Nu Gundam y Mazinkaiser al máximo de armas y Attacker, los jefes de 200,000+ HP caen en 1–2 turnos.', warning: 'Equipa siempre partes de EN Regen/Solar Panel en los líderes de pelotón que disparan ataques ALL.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Dygenguar / Protagonista elegido + Star GaoGaiGar (Armas y EN).',
        '2.º Crossbone Gundam X1, Hi-Nu Gundam y Wing Zero EW (Movilidad y Armas ALL).',
        '3.º Mazinkaiser y Shin Getter para cobertura de jefes.'
      ],
      pilotOrder: [
        'PP prioritarios: Attacker, SP Regenerate, In-Fight (Sanger/Guy/Kusuha) y Gunfight (Kincade/Amuro).',
        'Compra E-Save en usuarios intensivos de energía como GaoGaiGar y Dygenguar.'
      ],
      economyTip: 'Mete a un piloto con Bless/Luck como sub-miembro dentro del pelotón de tu mejor atacante ALL (como Wing Zero o Hi-Nu) para multiplicar el dinero cada turno.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Líder DGG', unit: 'Dygenguar + Aussenseiter (Sanger)', unitId: 'dygenguar-a2', why: 'Tatsumaki Zankantou es el estándar de oro contra jefes en PS2.', build: 'PP: Attacker, In-Fight, SP Regen, E-Save.' },
      { tier: 'TIER S+', role: 'Rey de los Valientes', unit: 'Star GaoGaiGar (Guy Shishioh)', unitId: 'star-gaogaigar-a2', why: 'Goldion Hammer + Protect Shade + coraje infinito destrozan a los Primevals y Gan Eden.', build: 'PP: Attacker, E-Save, Guard | Parts: Solar Panel.' },
      { tier: 'TIER S', role: 'Chokijin', unit: 'Ryukooh (Kusuha Mizuha)', unitId: 'ryukooh-a2', why: 'Gran resistencia, regeneración y ataque ALL/Single de primer nivel.', build: 'PP: Attacker, SP Regen, In-Fight.' },
      { tier: 'TIER S', role: 'As Real Robot', unit: 'Crossbone Gundam X1 (Kincade)', unitId: 'crossbone-x1-a2', why: 'Evasión brutal, Beam Cloak y excelente ataque ALL cercano.', build: 'PP: Attacker, Counter, In-Fight.' }
    ],
    missables: [
      { title: 'Desbloquear Hi-Nu Gundam y Full Armor ZZ', when: 'Rutas Espaciales / Skill Points', detail: 'Sigue la ruta espacial y acumula suficientes Skill Points para obtener las versiones definitivas de UC.' },
      { title: 'Evolución Completa de Project TD (Hyperion)', when: 'Ruta Ibis / Arco Final', detail: 'Entrena a Ibis y cumple los eventos de Sleigh Presty para maximizar el Altairion.' }
    ],
    sources: ['GameFAQs 2nd SRW Alpha Complete Walkthrough & Squad Guide', 'Official Perfect Guide PS2', 'Akurasu Wiki — Alpha 2']
  };

  G.srwalpha3 = {
    meta: {
      difficulty: 'Media–Alta (Campaña épica con jefes de 500,000+ HP)',
      playtime: '65–85 h',
      coreMechanic: 'Squad System Refinado + Ideon + Basara (Song Energy) + 4 Protagonistas',
      overview: '3rd SRW Alpha es el cénit de PS2. Combina el Squad System perfeccionado con la sinergia más rota de toda la saga: **Basara Nekki (Macross 7)** elevando a 150 Will a tus pelotones en el turno 1 mientras **Ideon**, **Genesic GaoGaiGar**, **Dis Astranagant**, **SRX**, **Dygenguar** y **Gunbuster** pulverizan el trono de Keisar Ephes.',
      goldenRules: [
        'Despliega a Basara (Fire Bomber) en TODOS los mapas posibles: sus canciones llevan a tus pelotones a 150 Will y disparan stats al máximo.',
        'Cobray Gordon (Dis Astranagant) ofrece el cierre narrativo más directo del arco de Ingram/Balmar; Touma (DaiRaiOh) es la bestia Super Robot más espectacular.',
        'Para jefes de 500,000+ HP (Keisar Ephes), combina Armor Breaker + Daunt + pelotones con Attacker/Soul/Valor + Ideon Gun.',
        'Lleva el SRX, Genesic GaoGaiGar, Dygenguar, Gunbuster y EVA-01 en pelotones dedicados a derribar jefes en 1 turno.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–18)', recommended: '1.ª Partida: Cobray o Touma', title: 'Cuatro Caminos hacia el Fin de la Galaxia', strategy: 'Familiarízate con tu protagonista y organiza 12–14 pelotones equilibrados (siempre incluyendo un soporte con Bless/Cheer/Accel dentro de cada pelotón).', warning: 'No repartas PP al azar: céntralos en tus 12 líderes de pelotón.' },
      { phase: 'MITAD (ESC. 19–42)', recommended: 'Despertar: Genesic GGG + Dis Astranagant', title: 'Guerra SEED, Protodeviln y Sol Masters', strategy: 'Con la llegada de Genesic GaoGaiGar, Freedom Gundam, Basara y la evolución definitiva de tu protagonista, tu potencia de fuego se dispara.', warning: 'Asegúrate de completar los requisitos secretos para salvar personajes de SEED y desbloquear a Evangelion/Ideon completos.' },
      { phase: 'ENDGAME (ESC. 43–60)', recommended: 'Asalto al Trono de Keisar Ephes', title: 'El Fin de la Galaxia', strategy: 'Los últimos 5 escenarios son una maratón de jefes colosales. Usa a Basara para subir la Moral al turno 1, limpia la pantalla con Ideon / Wing Zero / Freedom MAP y concentra el fuego de Genesic GGG, Dis Astranagant, SRX, Dygenguar y Gunbuster sobre Keisar Ephes.', warning: 'Keisar Ephes tiene múltiples fases y regeneración: guarda el SP de tus soportes de Resupply y Valor para su última forma.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Protagonista (Dis Astranagant / DaiRaiOh / Shin Ryukooh) y Genesic GaoGaiGar.',
        '2.º SRX, Dygenguar, Gunbuster y Freedom Gundam (MAP).',
        '3.º Ideon (HP/Blindaje) y Fire Valkyrie (EN para cantar).'
      ],
      pilotOrder: [
        'PP obligatorios en líderes: Attacker, SP Regenerate, E-Save / B-Save y In-Fight / Gunfight.',
        'Compra Resolve / Will+ en tus atacantes clave para activar barreras y ataques definitivos en el turno 1.'
      ],
      economyTip: 'Un pelotón con Ideon Gun o Freedom HiMAT Full Burst + Bless/Gain en un mapa repleto de enemigos de Balmar resuelve tus finanzas para todo el endgame.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Protagonista Galáctico', unit: 'Dis Astranagant (Cobray Gordon)', unitId: 'dis-astranagant-a3', why: 'Heredero de Ingram con barrera de energía negativa, regeneración y el colosal Ain Soph Aur.', build: 'PP: Attacker, SP Regen, E-Save, Gunfight.' },
      { tier: 'TIER S++', role: 'Destructor Supremo', unit: 'Genesic GaoGaiGar (Guy Shishioh)', unitId: 'genesic-gaogaigar-a3', why: 'Goldion Crusher y Hell and Heaven son capaces de borrar medio millón de HP con buffs.', build: 'PP: Attacker, E-Save, In-Fight, SP Regen.' },
      { tier: 'TIER S+', role: 'Fusión Icónica', unit: 'SRX + Dygenguar', unitId: 'srx-a3', why: 'Los dos estandartes históricos de la tetralogía Alpha en su versión más poderosa.', build: 'PP: Attacker, SP Regen, E-Save.' },
      { tier: 'TIER S+', role: 'Super Robot Marcial', unit: 'DaiRaiOh (Touma Kanou)', unitId: 'dairaihoh-a3', why: 'Jinrai y una agresividad cuerpo a cuerpo descomunal lo hacen favorito de PS2.', build: 'PP: Attacker, In-Fight, Guard.' }
    ],
    missables: [
      { title: 'Final Verdadero / Hard Route', when: 'Acumular 42+ Skill Points', detail: 'Mantén un alto conteo de Skill Points para disfrutar de la batalla final extendida en todo su esplendor.' },
      { title: 'Secretos de Gundam SEED y Gunbuster', when: 'Rutas Intermedias', detail: 'Sigue las condiciones de diálogo de Kira/Athrun y Noriko para no perder unidades ni ataques ocultos.' }
    ],
    sources: ['GameFAQs 3rd SRW Alpha Complete Walkthrough & Squad FAQ', 'Official Complete Guide PS2', 'Akurasu Wiki — Alpha 3']
  };

  G.srwz = {
    meta: {
      difficulty: 'Media–Alta (Táctica pura con Tri-Battle)',
      playtime: '55–70 h',
      coreMechanic: 'Tri-Battle System (Tri / Center / Wide) + Ruta If (ZEUTH)',
      overview: 'SRW Z (PS2, 2008) reemplazó los pelotones de 4 por el ágil **Tri-Battle System** (escuadrones de 3). El secreto de la guía oficial es usar **Center Formation** contra jefes (multiplica el daño enfocado), **Tri Formation** para ataques ALL y **Wide Formation** al recibir ataques enemigos para minimizar el daño.',
      goldenRules: [
        'Cambia siempre a **Tri Formation** al atacar con ataques ALL/Tri-Charge y a **Center Formation** al rematar jefes.',
        'Sigue los puntos secretos de **Ruta If** (salvar a Four, Stella, Rey, Talia y derrotar a Asakim) para ver el verdadero cierre narrativo de ZEUTH.',
        'Rand Travis (Gunleon) es el tanque-reparador más divertido de la saga (tiene Repair incluido y Magna Mode rompe jefes); Setsuko (Balgora Glory) ofrece la historia más emotiva.',
        'Shinn Asuka (Destiny Gundam), Apollo (Solar Aquarion con 3 bancos de SP) y Renton (Nirvash) son pilares indiscutibles del endgame.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–16)', recommended: '1.ª Partida: Rand | 2.ª: Setsuko', title: 'Break the World y Formación de Tri-Squads', strategy: 'Organiza tus tríos combinando unidades con el mismo rango de terreno y movimiento. En Ruta Rand tendrás un inicio más cómodo; en Ruta Setsuko prepárate para mapas dramáticos más tensos.', warning: 'No dejes unidades aisladas fuera de un Tri-Squad o perderán bonos clave de formación.' },
      { phase: 'MITAD (ESC. 17–40)', recommended: 'Objetivo: Acumular Puntos Ruta If', title: 'ZEUTH, SEED Destiny y el Acoso de Asakim', strategy: 'Asegúrate de usar a Kamille para hablar con Four y a Shinn para los eventos de Stella/Rey si buscas la Ruta If. Mejora al Balgora Glory / Gunleon Magna en cuanto evolucionen.', warning: 'Asakim Dowin (Shurouga) tiene altísima evasión y regeneración: usa Strike + Center Formation.' },
      { phase: 'ENDGAME (ESC. 41–60)', recommended: 'Ruta If vs Ruta Normal', title: 'Chimera, Shurouga y The Edel', strategy: 'Con Solar Aquarion (Mugen Punch a rango absurdo), Destiny Gundam, Turn A, Gundam Double X y tu protagonista con su Esfera despierta, concentra el fuego en Center Formation sobre The Edel.', warning: 'The Edel tiene ataques MAP peligrosos; mantén Wide Formation en la fase enemiga si estás a su alcance.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Protagonista (Gunleon Magna o Balgora Glory) y Solar Aquarion (3 pilotos!).',
        '2.º Destiny Gundam (Shinn), Nirvash typeZERO y King Gainer.',
        '3.º Turn A Gundam, Gundam Double X y Sol Gravion.'
      ],
      pilotOrder: [
        'PP clave: Continuous Action (si está disponible), E-Save, SP Up, Attacker y Hit & Away en francotiradores.',
        'Sube la habilidad Over-Skill de Gainer (King Gainer) y el modo SEED de Shinn.'
      ],
      economyTip: 'Activa Bless/Luck antes de usar Tri-Charge o ataques MAP (Turn A / Double X / Nirvash) sobre tríos enemigos para multiplicar el dinero x3.'
    },
    squadTierS: [
      { tier: 'TIER S+', role: 'Protagonista / Reparador', unit: 'Gunleon Magna (Rand Travis)', unitId: 'gunleon-z', why: 'Tiene Repair integrado, enorme blindaje y Pain Sharer/Magna Mode devastador.', build: 'PP: Attacker, E-Save, Guard | Parts: Solar Panel.' },
      { tier: 'TIER S+', role: '3-Pilot Mugen Punch', unit: 'Solar Aquarion (Apollo)', unitId: 'solar-aquarion-z', why: '3 reservas de SP, cambio de formación entre 3 vectores y Mugen Punch de alcance legendario.', build: 'PP: Attacker, E-Save, SP Up.' },
      { tier: 'TIER S', role: 'As Redimido', unit: 'Destiny Gundam (Shinn Asuka)', unitId: 'destiny-gundam-z', why: 'Evasión extrema, Mirage Colloid y daño altísimo en Center Formation.', build: 'PP: Attacker, E-Save, Counter.' },
      { tier: 'TIER S', role: 'MAP / Movilidad', unit: 'Nirvash typeZERO (Renton & Eureka)', unitId: 'nirvash-z', why: 'Dos pilotos, movilidad aérea sobresaliente y Seven Swell MAP.', build: 'PP: Hit & Away, E-Save, Attacker.' }
    ],
    missables: [
      { title: 'Ruta If (Rescate de Four, Stella, Rey y Talia)', when: 'Caps. 20–48', detail: 'Acumula los puntos secretos de SEED Destiny/Zeta Gundam y derrota a los jefes clave en las rutas indicadas.' },
      { title: 'Desbloquear el Especial Disk / Bonos de Ruta', when: 'Completar ambas rutas', detail: 'Terminar con Rand y Setsuko revela toda la historia de las Esferas antes de saltar a Z2.' }
    ],
    sources: ['GameFAQs SRW Z Complete Walkthrough & If Route Guide', 'SRW Z Official Perfect Guide (PS2)', 'Akurasu Wiki — SRW Z']
  };

  G.srww = {
    meta: {
      difficulty: 'Fácil–Media (Muy satisfactorio y accesible)',
      playtime: '45–60 h',
      coreMechanic: 'Valzacard (6 Pilotos) + Salto Temporal en 2 Partes + Skill Parts',
      overview: 'SRW W (Nintendo DS, 2007) es una carta de amor a los fans. Es relativamente permisivo en dificultad, pero exprimirlo al 100% implica dominar los combos de **Valzacard** (6 bancos de SP!), las partes de habilidad en **Genesic GaoGaiGar**, **Astray Red Frame**, **Golion** (5 pilotos) y **Detonator Orgun**.',
      goldenRules: [
        'Todas las mejoras que hagas en el Valhawk y el Valstork se heredan al **Valguard** y luego al colosal **Valzacard**: invierte sin miedo desde el mapa 1.',
        'Valzacard tiene 6 pilotos (Kazuma, Mihiro, Shihoru, Akane, Caries, etc.) y Golion tiene 5: entre solo dos unidades tienes 11 bancos de Spirit Commands!',
        'Equipa Skill Parts de **E-Save**, **SP Up** y **Hit & Away** en tus unidades insignia desde la primera mitad.',
        'No descuides los eventos de Tekkaman Blade y Gundam SEED Astray si quieres reclutar a todos los personajes secretos.'
      ]
    },
    routeGuide: [
      { phase: 'PARTE I (ESC. 01–28)', recommended: 'Inversión Segura: Valhawk/Valstork', title: 'Viajes de la Familia Ardygun', strategy: 'Potencia a Valhawk/Valguard, GaoGaiGar, Astray Red Frame (Lowe), Arbalest (Sousuke) y Golion. Recolecta dinero y Skill Parts para el salto temporal.', warning: 'En el punto medio hay un giro narrativo fuerte que reordena tu escuadrón temporalmente.' },
      { phase: 'TRANSICIÓN (ESC. 29–38)', recommended: 'Reagrupación Post-Salto', title: 'El Golpe de Database y el Renacimiento', strategy: 'Mantén la calma cuando tu equipo esté dividido; aprovecha las unidades disponibles para subir niveles y desbloquear las evoluciones de la Parte II.', warning: 'Asegúrate de completar los flags de rescate de personajes de SEED y Tekkaman Blade.' },
      { phase: 'PARTE II Y ENDGAME (ESC. 39–55)', recommended: 'Valzacard + Genesic GGG', title: 'Asalto a Database (Inference)', strategy: 'Con Valzacard (tamaño 2L + 6 pilotos), Genesic GaoGaiGar, Freedom/Justice, Golion y Orgun, ningún jefe de Database aguanta más de 2 turnos de ataques combinados con Valor/Soul.', warning: 'Inference tiene gran resistencia y ataques de área: usa Iron Wall/Flash en unidades frágiles.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Valhawk / Valstork → Valzacard: la mejor inversión de toda la era DS.',
        '2.º Genesic GaoGaiGar y Golion (5 pilotos!).',
        '3.º Gundam Astray Red Frame (Lowe), Freedom Gundam y Detonator Orgun.'
      ],
      pilotOrder: [
        'Equipa Skill Parts de Attacker, E-Save y Counter en Kazuma, Guy, Lowe y Sousuke.',
        'Usa las reservas de SP de los 6 pilotos del Valzacard para Bless/Cheer constantes.'
      ],
      economyTip: 'Freedom Gundam (MAP) y Valzacard con Bless de las hermanas Ardygun generan montañas de dinero en la Parte II.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Coloso 6-Pilotos', unit: 'Valzacard (Familia Ardygun)', unitId: 'valzacard-w', why: '6 bancos de SP, tamaño 2L, barrera masiva y ataques que rompen el contador de daño.', build: 'EN + Armas + E-Save + Attacker.' },
      { tier: 'TIER S+', role: 'Rey de los Valientes', unit: 'Genesic GaoGaiGar (Guy Shishioh)', unitId: 'genesic-gaogaigar-w', why: 'Goldion Hammer/Crusher + Hell and Heaven pulverizan jefes en DS.', build: 'EN + Armas + Solar Panel.' },
      { tier: 'TIER S', role: '5-Pilot Super Robot', unit: 'Golion (Akira Kogane)', unitId: 'golion-w', why: 'Cinco bancos de Spirit Commands y Juuouken letal contra jefes.', build: 'EN + Blindaje + Armas.' },
      { tier: 'TIER S', role: 'As Astray', unit: 'Gundam Astray Red Frame (Lowe)', unitId: 'astray-red-w', why: 'Gerbera Straight con altísimo crítico y movilidad de élite.', build: 'Movilidad + Armas + Counter.' }
    ],
    missables: [
      { title: 'Reclutamiento de Tekkaman Rapier / Personajes de SEED', when: 'Parte I y II', detail: 'Cumple los diálogos de D-Boy y Kira en sus escenarios clave para desbloquear aliados ocultos.' },
      { title: 'Partes Exclusivas de GaoGaiGar FINAL', when: 'Parte II', detail: 'Derrota a los jefes Sol Masters sin dejarlos escapar para cobrar sus mejores Skill Parts.' }
    ],
    sources: ['GameFAQs SRW W Complete Walkthrough (English Fan Translation)', 'Akurasu Wiki — SRW W']
  };

  G.srwz2 = {
    meta: {
      difficulty: 'Media (Equilibrada, con picos épicos en Saisei-hen)',
      playtime: '90–120 h (Hakai-hen + Saisei-hen)',
      coreMechanic: 'Continuous Action + Zero Tactical Command + Ace Bonuses (70 Kills)',
      overview: '2nd SRW Z (PSP: Hakai-hen + Saisei-hen) abandona los pelotones y vuelve al combate individual ultra-rápido. La habilidad que literalmente rompe el juego es **Continuous Action** (si matas un enemigo con 120+ Will puedes volver a moverte), combinada con el **Tactical Command de Lelouch (Zero)** y los **Ace Bonuses** al llegar a 70 derribos.',
      goldenRules: [
        'Compra **Continuous Action** con PP en tus ases principales (Crowe, Setsuna, Kallen, Simon, Alto): podrán limpiar medio mapa en 1 solo turno.',
        'Lleva SIEMPRE a **Lelouch (Shinkiro)** por su comando táctico gratuito que da +daño, +precisión/evasión o +defensa a toda la flota ZEXIS.',
        'Sube a 70 derribos (Ace Bonus) a Crowe (da dinero extra!), Setsuna, Chirico (Abnormal Survivor), Simon y Kallen lo antes posible.',
        'En Saisei-hen, guarda un archivo antes de la bifurcación de Code Geass para jugar tanto la Ruta Zero Requiem como la Ruta Secreta de rescate.'
      ]
    },
    routeGuide: [
      { phase: 'HAKAI-HEN (ESC. 01–50)', recommended: 'Objetivo: Ace Bonus en Crowe & Zero', title: 'Deudas de Crowe y el Nacimiento de ZEXIS', strategy: 'Paga las metas de deuda de Crowe usando su Ace Bonus y Luck. Potencia a Brasta, Gurren Lagann, Exia/00, Guren (Kallen) y VF-25F (Alto).', warning: 'Tu partida completada de Hakai-hen da jugosos bonos de dinero, PP y emblemas al importarla en Saisei-hen.' },
      { phase: 'SAISEI-HEN MEDIO (ESC. 01–40)', recommended: 'Desbloqueo: 00 Raiser + Li-Brasta', title: 'Regreso de ZEUTH y la Rebelión de Zero', strategy: 'Con la llegada de 00 Raiser, Gurren Lagann (Arc/Chouginga), Li-Brasta, Lancelot Albion (Suzaku) y Chirico (Scopedog con Abnormal Survivor), ZEXIS alcanza poder divino.', warning: 'Si quieres la Ruta Secreta de Code Geass (rescatar a Lelouch), cumple todos los Zero Requiem points.' },
      { phase: 'SAISEI-HEN FINAL (ESC. 41–60)', recommended: 'Tengen Toppa Gurren Lagann', title: 'Caída de Insalaum y Gaiou', strategy: 'Usa el Tactical Command de ataque de Zero, activa Continuous Action para limpiar escoltas y remata a Uther Insalaum y Gaiou con Simon, Crowe, Setsuna y Shin Mazinger.', warning: 'Gaiou tiene barrera masiva y contraataques brutales: usa Valor/Soul + Armor Breaker.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º 5 barras base en tus 8 unidades principales para desbloquear su **Custom Bonus** (especialmente Brasta, Gurren Lagann, 00 Raiser, Guren y Scopedog).',
        '2.º Armas al máximo en Li-Brasta, Gurren Lagann, 00 Raiser y Shin Mazinger.',
        '3.º Movilidad en Chirico (Scopedog), Kallen y Alto.'
      ],
      pilotOrder: [
        'PP obligatorios: **Continuous Action**, **E-Save**, **Dash** y **Morale Limit Break**.',
        'En Chirico (Scopedog) prioriza **Potential L9** para que al bajar del 10% HP sea literalmente inmortal.'
      ],
      economyTip: 'El Ace Bonus de Crowe + Emblemas de Dinero + MAP de Wing Zero / 00 Raiser te permiten comprar el Custom Bonus de todo tu ejército.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Soporte Global / Estratega', unit: 'Shinkiro (Lelouch / Zero)', unitId: 'shinkiro-z2', why: 'Su Tactical Command potencia gratuitamente a todo el ejército cada turno y su ataque MAP limpia grupos.', build: 'PP: SP Up, Hit & Away, Continuous Action.' },
      { tier: 'TIER S++', role: 'Energía Espiral', unit: 'Gurren Lagann (Simon)', unitId: 'gurren-lagann-z2', why: 'Regeneración masiva, 2 pilotos, Spiral Power y daño escala galáctica contra jefes.', build: 'PP: Continuous Action, E-Save, Attacker, Morale Limit Break.' },
      { tier: 'TIER S+', role: 'Innovator / Trans-Am', unit: '00 Raiser (Setsuna F. Seiei)', unitId: 'oo-raiser-z2', why: 'Trans-Am Burst, evasión casi absoluta, ataque MAP y daño colosal.', build: 'PP: Continuous Action, E-Save, Dash.' },
      { tier: 'TIER S+', role: 'Inmortal (VOTOMS)', unit: 'Scopedog (Chirico Cuvie)', unitId: 'scopedog-z2', why: 'Con Abnormal Survivor + Potential L9 al bajar de HP esquiva 100% y hace críticos garantizados.', build: 'PP: Potential L9, Continuous Action, Guard.' }
    ],
    missables: [
      { title: 'Ruta Secreta de Zero (Rescatar a Lelouch)', when: 'Saisei-hen (Caps. 35–48)', detail: 'Acumula los puntos secretos de Code Geass para evitar el Zero Requiem y conservar a Lelouch/Suzaku/Kallen juntos.' },
      { title: 'Importación de Clear Data Hakai-hen → Saisei-hen', when: 'Al iniciar Saisei-hen', detail: 'Usa tu archivo completado de Hakai-hen para recibir bonos masivos de dinero y PP.' }
    ],
    sources: ['GameFAQs 2nd SRW Z Hakai-hen & Saisei-hen Walkthrough', 'Akurasu Wiki — SRW Z2.1 / Z2.2']
  };

  G.srwux = {
    meta: {
      difficulty: 'Media–Alta (Muy táctica con Partner System)',
      playtime: '50–65 h',
      coreMechanic: 'Partner Unit (Parejas) + Tactical Command + Skill Parts Ilimitadas',
      overview: 'SRW UX (3DS, 2013) brilla por su **Tactical Command** (puedes elegir un comandante pasivo con bonos globales para todo el ejército) y el sistema de **Skill Parts** (puedes apilar habilidades libremente). La clave para dominar UX es formar parejas (Partner Units) con bonos complementarios y potenciar a **Mark Sein**, **Demonbane**, **00 Qan[T]** y **Mazinkaiser SKL**.',
      goldenRules: [
        'Cambia tu **Tactical Command** según el mapa: Richard/Saya para ataque y movimiento, o Alvis/Ptolemaios para defensa y SP.',
        'Kazuki (Mark Sein) puede neutralizar la asimilación de los Festum y tiene un daño explosivo: inviértele Skill Parts de Attacker y E-Save.',
        'Mazinkaiser SKL (Kaidou & Magami) tiene 2 pilotos y destrucción pura sin barreras: ideal como compañero de ataque contra jefes.',
        'Fei-Yen HD (Hatsune Miku) es el mejor soporte oculto del juego: sus canciones curan, restauran SP y potencian a todo el equipo.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–16)', recommended: 'Tactical Command: Ofensivo', title: 'Isla Tatsumiya y los Mercenarios UX', strategy: 'Forma parejas estables desde el inicio (un atacante principal + un soporte con movimiento/daño). Entrena a Orphes, Mark Sein, Linebarrel y Heroman.', warning: 'Los Festum pueden leer mentes y golpear fuerte: no dejes unidades frágiles aisladas.' },
      { phase: 'MITAD (ESC. 17–34)', recommended: 'Prioridad: Secretos de Fafner', title: 'Demonbane, Mazinkaiser SKL y ELS', strategy: 'Sigue las guías de secretos para salvar a Shouko, Kouyou y varios rivales (como Master Therion / Jin) que enriquecen enormemente tu plantilla.', warning: 'Desbloquea los ataques combinados y mejoras de Demonbane antes de entrar al tramo final.' },
      { phase: 'ENDGAME (ESC. 35–52)', recommended: '00 Qan[T] + Mark Sein + SKL', title: 'Juicio contra Kali-Yuga', strategy: 'Con 00 Qan[T] (diálogo cuántico), Mark Sein, Demonbane, Mazinkaiser SKL y Orphes evolucionado, usa las canciones de Fei-Yen HD y cadenas de Valor/Soul para destruir a Kali-Yuga.', warning: 'Kali-Yuga posee enorme HP y ataques MAP de gran radio: posiciona tus parejas con cuidado.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º Orphes (Agnes/Saya) y Mark Sein (Kazuki Makabe).',
        '2.º 00 Qan[T] (Setsuna), Demonbane (Kurou) y Mazinkaiser SKL.',
        '3.º Fei-Yen HD (EN/Movilidad para soporte constante) y Linebarrel.'
      ],
      pilotOrder: [
        'Asigna tus mejores Skill Parts (Attacker, E-Save, SP Up, Guard) a Kazuki, Kurou, Setsuna, Kaidou y Agnes.',
        'Sube los derribos para activar el Ace Bonus de cada piloto clave.'
      ],
      economyTip: 'Empareja a tus mejores limpiadores de mapa con socios que tengan Bless/Cheer/Luck para financiar el Full Upgrade de tus 6 parejas principales.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Anti-Festum / Daño', unit: 'Fafner Mark Sein (Kazuki Makabe)', unitId: 'mark-sein-ux', why: 'Lunger Cannon + asimilación inversa lo convierten en el pilar de UX.', build: 'Skill Parts: Attacker, E-Save, Counter.' },
      { tier: 'TIER S++', role: 'Deus Machina', unit: 'Demonbane (Kurou & Al Azif)', unitId: 'demonbane-ux', why: 'Dos pilotos, barrera mágica y Shining Trapezohedron capaz de borrar jefes.', build: 'Skill Parts: E-Save, Attacker, SP Up.' },
      { tier: 'TIER S+', role: 'Destructor Brutal', unit: 'Mazinkaiser SKL (Kaidou & Magami)', unitId: 'mazinkaiser-skl-ux', why: '2 pilotos, blindaje salvaje e Inferno Blaster de daño absurdo.', build: 'Skill Parts: Attacker, In-Fight, E-Save.' },
      { tier: 'TIER S+', role: 'Innovator Cuántico', unit: '00 Qan[T] (Setsuna F. Seiei)', unitId: 'oo-qant-ux', why: 'Evasión extrema, Quantum Burst y movilidad imparable en el endgame.', build: 'Skill Parts: Attacker, Dash, E-Save.' }
    ],
    missables: [
      { title: 'Salvar a los Pilotos de Fafner (Shouko / Kouyou)', when: 'Arco Tatsumiya (Caps. 10–30)', detail: 'Cumple los derribos y diálogos exactos de Kazuki para cambiar el destino trágico del anime.' },
      { title: 'Reclutamiento de Master Therion y Rivales Secretos', when: 'Rutas Intermedias', detail: 'Enfrenta a Master Therion con Demonbane y sigue las rutas indicadas para sumarlo a UX.' }
    ],
    sources: ['GameFAQs SRW UX Complete Walkthrough & Secrets FAQ', 'Akurasu Wiki — SRW UX']
  };

  G.srwv = {
    meta: {
      difficulty: 'Fácil–Media (Ideal para dominar el sistema moderno ExC)',
      playtime: '45–60 h',
      coreMechanic: 'ExC (Multi Action / Smash Hit / Direct Attack) + TAC Management + Yamato',
      overview: 'SRW V (2017) inaugura la era HD moderna. La clave absoluta para exprimir SRW V al 100% es dominar **ExC Multi Action** (gastas 3 ExC para volver a actuar tras matar un enemigo) junto a **TAC Customization** (compra cuanto antes los bonos de SP+ y TacP/Dinero extra) y convertir al **Yamato**, **Mazinger ZERO** y **Villkiss** en máquinas de barrido de 1 turno.',
      goldenRules: [
        'En TAC Management (TacP), prioriza **SP Rise**, **Money/TacP Gain** y **ExC Boost**: aceleran exponencialmente todo el juego.',
        'Lleva todas tus unidades principales a **5 barras base (50%)** para desbloquear su **Custom Bonus** (el del Yamato, Villkiss, Unicorn y VangNex son brutales).',
        'El **Yamato (Okita)** tiene la orden **Exciting / Emergency Retrieval** y el **Wave Motion Gun**: mételo al frente con Guard/Iron Wall y borra ejércitos.',
        'Para la **Ruta Secreta (If Route / Mazinger ZERO verdadero)**, acumula **25+ puntos secretos** y **35+ SR Points** antes del Ep. 45.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–16)', recommended: 'Meta: Custom Bonus (5 Barras)', title: 'Partida del Yamato y las Tres Tierras', strategy: 'Invierte tus primeros créditos en llevar a 5 barras a VangRay, Yamato, Villkiss (Ange) y Might Gaine (Maito da TacP gratis por mapa!).', warning: 'Despliega SIEMPRE a Great Might Gaine (Maito): su Ace Bonus te regala +50 TacP al terminar cada escenario.' },
      { phase: 'MITAD (ESC. 17–36)', recommended: 'Elegir VangNex (Velocidad) o GranVang', title: 'Gamilas, Embryo y el Despertar de Mazinger ZERO', strategy: 'VangNex es superior por movilidad/evasión con ExC Multi Action; GranVang pega más duro a jefes. Desbloquea al Full Armor Unicorn y al ARX-8 Laevatein.', warning: 'Asegúrate de sumar puntos secretos de Nine, Embryo y Mazinger ZERO para abrir la Ruta If.' },
      { phase: 'ENDGAME (ESC. 37–52)', recommended: 'Ruta Secreta: 35+ SR Points', title: 'Iscandar, Nebanlinna y Mazinger ZERO', strategy: 'Usa Direct Attack (ExC) para ignorar las barreras de Embryo/Nebanlinna, Smash Hit para críticos garantizados y encadena Wave Motion Gun + Mazinger ZERO + Laevatein + Villkiss.', warning: 'En la Ruta Secreta el enfrentamiento contra ZERO y Nebanlinna exige alta reserva de SP: lleva a pilotos con Rouse y Resupply.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º 5 barras base (Custom Bonus) en Yamato, Villkiss, VangNex/GranVang, Unicorn, Laevatein y Might Gaine.',
        '2.º Armas al máximo en Mazinger ZERO, Yamato, Villkiss y Laevatein.',
        '3.º EN al máximo en usuarios de MAP y ataques definitivos.'
      ],
      pilotOrder: [
        'Skill Program obligatorios: **Attacker**, **E-Save**, **SP Up**, **Hit & Away** (Yamato/Unicorn) y **Resolve**.',
        'Sube a 60 kills (Ace Bonus) a Maito (TacP gratis), Ange (dinero/daño), Soji/Chitose y Okita.'
      ],
      economyTip: 'Despliega a Maito (Might Gaine) en TODOS los mapas para farmear TacP pasivamente y usa el Wave Motion Gun MAP con Bless/Fortune.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Acorazado Dios', unit: 'Space Battleship Yamato (Okita)', unitId: 'yamato-v', why: 'Wave Motion Gun, altísimo HP/blindaje, órdenes de ExC para aliados y múltiples bancos de SP.', build: 'Custom Bonus + Hit & Away + Attacker + E-Save.' },
      { tier: 'TIER S++', role: 'Apocalipsis', unit: 'Mazinger ZERO (Koji Kabuto)', unitId: 'mazinger-zero-v', why: 'Regeneración brutal, barrera masiva y Breast Fire/Final Breast Nova que borra cualquier jefe.', build: 'Custom Bonus + Attacker + E-Save + Potential L9.' },
      { tier: 'TIER S+', role: 'As Inmortal', unit: 'Villkiss (Ange)', unitId: 'villkiss-v', why: 'Custom Bonus rotísimo, evasión perfecta, resurrección y Dischord Phaser.', build: 'Custom Bonus + Attacker + Dash + SP Up.' },
      { tier: 'TIER S+', role: 'Protagonista / Farm TacP', unit: 'VangNex / Great Might Gaine', unitId: 'vangnex-v', why: 'VangNex domina con Multi Action y Might Gaine financia todo tu árbol de TAC Management.', build: 'Custom Bonus + Attacker + Hit & Away.' }
    ],
    missables: [
      { title: 'Ruta Secreta (If Route) y Final Verdadero', when: 'Antes del Ep. 45', detail: 'Acumula 25+ puntos secretos y 35+ SR Points para acceder al clímax completo.' },
      { title: 'Reclutamiento de Jill, Full Frontal / Secretos V', when: 'Rutas Intermedias', detail: 'Cumple los requisitos de kills de Ange, Banagher y Sousuke en los mapas señalados en la sección Secretos.' }
    ],
    sources: ['GameFAQs SRW V Complete Walkthrough & Secrets', 'Akurasu Wiki — SRW V']
  };

  G.srwx = {
    meta: {
      difficulty: 'Fácil–Media (Dominio de Magia Dogma + Cybuster temprano)',
      playtime: '45–60 h',
      coreMechanic: 'Magia Dogma (Xelguard) + ExC + Cybuster Invitado desde el Inicio',
      overview: 'SRW X (2018) refina el motor de SRW V y regala dos herramientas extraordinarias desde los primeros capítulos: la **Magia Dogma del Xelguard** (comandos mágicos gratuitos por turno para curar, dar ExC o potenciar) y el regreso temprano de **Masaki Andoh (Cybuster)** con su Cyflash MAP para limpiar mapas en segundos.',
      goldenRules: [
        'Usa la **Magia Dogma** del Xelguard en TODOS los turnos: no gasta SP y permite dar +2 ExC o buffs masivos a tus mejores atacantes.',
        'Lleva a 5 barras (Custom Bonus) al **Cybuster**, **Xelguard**, **G-Self (Perfect Pack)**, **Ryujinmaru**, **Mazinkaiser** y **Mazin Emperor G**.',
        'En SRW X el **Tactical Command de Lelouch (Zero)** regresa en todo su esplendor: combínalo con Dogma para duplicar el daño de tu ejército.',
        'Acumula los puntos secretos de X-Cross y 35+ SR Points para desbloquear la Ruta Secreta y la batalla completa contra Ende y Mazinger ZERO.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–16)', recommended: 'Prioridad: Cybuster + Xelguard', title: 'Llegada a Al-Warth', strategy: 'Desbloquea el Custom Bonus de Cybuster y Xelguard cuanto antes. Cyflash + Multi Action te permite conseguir casi todos los SR Points de límite de turnos sin sudar.', warning: 'No descuides a Wataru (Ryujinmaru): es obligatorio en varios mapas clave y escala brutalmente.' },
      { phase: 'MITAD (ESC. 17–36)', recommended: 'G-Self Perfect Pack + Mazin Emperor G', title: 'Soukaizan, Neo-Atlantis y los Clásicos', strategy: 'Suma a Mazinkaiser, Mazin Emperor G, Gurren Lagann, Code Geass (Shinkiro/Guren/Lancelot) y Hi-Nu Gundam. Equipa Photon Torpedo MAP en G-Self cuando llegue el Perfect Pack.', warning: 'Revisa los flags secretos de Todd, Bizon y Master/Rivales en las bifurcaciones de Al-Warth.' },
      { phase: 'ENDGAME (ESC. 37–52)', recommended: 'Ruta Secreta: 35+ SR Points', title: 'Rebelión contra Ende', strategy: 'Aplica los buffs de Dogma + Zero Tactical Command en el turno 1, limpia escoltas con Cyflash / Photon Torpedo y remata a Ende con Mazin Emperor G, Mazinkaiser, Gurren Lagann y Ryujinmaru.', warning: 'Ende tiene enormes defensas mágicas y regeneración: usa Direct Attack (ExC) y Smash Hit.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º 5 barras base (Custom Bonus) en Cybuster, Xelguard, Ryujinmaru, G-Self y Mazin Emperor G.',
        '2.º Armas al máximo en Mazinkaiser, Mazin Emperor G, Gurren Lagann y Cybuster.',
        '3.º EN al máximo para sostener ataques MAP y Dogmas.'
      ],
      pilotOrder: [
        'Skill Program: **Attacker**, **E-Save**, **SP Up**, **Dash** y **Resolve**.',
        'Sube a Masaki (Cybuster) a Ace Bonus (60 kills) cuanto antes para potenciar Cyflash.'
      ],
      economyTip: 'Cybuster (Cyflash) + Bless + Fortune + TAC Management de dinero te hacen millonario antes del capítulo 25.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Limpieza MAP Gratis', unit: 'Cybuster (Masaki Andoh)', unitId: 'cybuster-x', why: 'Disponible desde temprano; Cyflash + Multi Action + Custom Bonus rompen el ritmo del juego.', build: 'Custom Bonus + Attacker + E-Save + Dash.' },
      { tier: 'TIER S++', role: 'Soporte Mágico / Daño', unit: 'Xelguard (Iori / Amari)', unitId: 'xelguard-x', why: 'Magia Dogma gratuita cada turno + alto daño mágico en el endgame.', build: 'Custom Bonus + SP Up + Attacker + Hit & Away.' },
      { tier: 'TIER S+', role: 'Emperador Super Robot', unit: 'Mazin Emperor G + Mazinkaiser', unitId: 'mazin-emperor-g-x', why: 'Dúo indestructible con ataque combinado devastador contra Ende.', build: 'Custom Bonus + Attacker + E-Save.' },
      { tier: 'TIER S+', role: 'MAP / Perfect Pack', unit: 'G-Self Perfect Pack (Bellri)', unitId: 'g-self-x', why: 'Photon Torpedo MAP + enorme versatilidad ofensiva y defensiva.', build: 'Custom Bonus + Attacker + Hit & Away.' }
    ],
    missables: [
      { title: 'Ruta Secreta (Final Verdadero contra Ende)', when: 'Antes del Ep. 45', detail: 'Acumula los puntos secretos de Al-Warth y 35+ SR Points.' },
      { title: 'Desbloquear Mazinger ZERO como Aliado/Secreto', when: 'Tramo Final', detail: 'Cumple las condiciones de Koji/Tetsuya en los mapas finales de Mazinger.' }
    ],
    sources: ['GameFAQs SRW X Complete Walkthrough & Secrets', 'Akurasu Wiki — SRW X']
  };

  G.srwt = {
    meta: {
      difficulty: 'Fácil–Media (El más pulido de la trilogía VXT)',
      playtime: '45–60 h',
      coreMechanic: 'Supporter Commands + ExC + VTX Union (Tyranado Rex) + Arcadia',
      overview: 'SRW T (2019) perfecciona la fórmula HD introduciendo los **Supporter Commands** (personajes de apoyo no combatientes como Rami, Jet, Mokona o Rain que dan buffs pasivos y activos globales) y potenciando los **Ace Bonuses** hasta el extremo (Harlock, Van, Domon, Spike y Saizo/Sagiri son auténticas bestias).',
      goldenRules: [
        'Activa siempre tus **Supporter Commands** (especialmente los que dan Valor/Soul gratis, +ExC o curación global) usando los SSP acumulados.',
        'El **Capitán Harlock (Arcadia)** es literalmente un jefe en tu propio equipo: Custom Bonus + Attacker + Hit & Away lo hacen imparable.',
        '**Van (Dann of Thursday)** con Counter y Attacker destroza jefes en la fase enemiga, y **Domon (God Gundam)** + **Master Asia** (secreto) dominan el combate cercano.',
        'En el TAC Management prioriza los bonos de **ExC al inicio** y **Generación de TacP/Dinero**.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO (ESC. 01–16)', recommended: 'Prioridad: Tyranado + Arcadia + Rayearth', title: 'Contrato de Pruebas VTX Union', strategy: 'Lleva a 5 barras (Custom Bonus) a Tyranado, Swordfish II (Spike), Rayearth (Hikaru) y Arcadia (Harlock). Spike con movilidad al máximo esquiva prácticamente el 100% de ataques.', warning: 'Empieza a acumular los puntos secretos de Master Asia y Ruta If desde los primeros arcos.' },
      { phase: 'MITAD (ESC. 17–36)', recommended: 'Desbloqueo: Tyranado Rex + Gunbuster', title: 'Cefiro, The Claw e Illumidas', strategy: 'Con la llegada de Tyranado Rex, Gunbuster, Star GaoGaiGar, Dann of Thursday (Van) y Mazinger Infinity, el equipo T3 alcanza su apogeo.', warning: 'Asegúrate de desbloquear el Mashin Combinado de Rayearth y los ataques combinados de G Gundam.' },
      { phase: 'ENDGAME (ESC. 37–54)', recommended: 'Ruta Secreta: 35+ SR Points', title: 'Juicio Galáctico de UND', strategy: 'Usa los Supporter Commands para dar ExC y Valor a toda tu vanguardia, limpia oleadas con Arcadia / Nu Gundam / Rayearth y derrite a Dyma con Tyranado Rex, Gunbuster, God Gundam y Van.', warning: 'Si tienes el DLC de Expansión Post-Juego, guarda dinero y TacP porque eleva el nivel de dificultad hasta Nv. 99+.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º 5 barras base (Custom Bonus) en Tyranado Rex, Arcadia, Dann of Thursday, God Gundam, Gunbuster y Rayearth.',
        '2.º Armas al máximo en Gunbuster, God Gundam, Tyranado Rex y Arcadia.',
        '3.º Movilidad en Swordfish II (Spike) y New Arhan (Angela).'
      ],
      pilotOrder: [
        'Skill Program: **Attacker**, **E-Save**, **Hit & Away** (Arcadia/Nu), **Counter** (Van) y **SP Up**.',
        'Sube a 60 kills (Ace) a Harlock, Saizo/Sagiri, Van, Domon y Spike cuanto antes.'
      ],
      economyTip: 'Usa los Supporter Commands de dinero/TacP junto a Bless/Fortune en los acorazados de Illumidas y UND.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Acorazado Pirata', unit: 'Arcadia (Capitán Harlock)', unitId: 'arcadia-t', why: 'HP masivo, daño absurdo, Custom Bonus brutal y ataques que limpian el mapa.', build: 'Custom Bonus + Hit & Away + Attacker + E-Save.' },
      { tier: 'TIER S++', role: 'Asesino de Jefes', unit: 'Dann of Thursday (Van)', unitId: 'dann-t', why: 'Counter + Attacker + Soul lo vuelven el mejor duelista individual de SRW T.', build: 'Custom Bonus + Counter + Attacker + E-Save.' },
      { tier: 'TIER S+', role: 'Protagonista VTX', unit: 'Tyranado Rex (Saizo / Sagiri)', unitId: 'tyranado-t', why: 'Gran alcance, daño brutal y versatilidad en cada escenario.', build: 'Custom Bonus + Attacker + E-Save + SP Up.' },
      { tier: 'TIER S+', role: 'Rey del Combate / Evasión', unit: 'God Gundam / Swordfish II', unitId: 'swordfish-t', why: 'Spike esquiva todo con estilo mientras Domon y Gunbuster funden jefes.', build: 'Custom Bonus + Attacker + Dash / In-Fight.' }
    ],
    missables: [
      { title: 'Reclutar a Master Asia (Master Gundam)', when: 'Arco G Gundam', detail: 'Cumple todos los enfrentamientos y derribos requeridos de Domon para sumar al legendario maestro.' },
      { title: 'Ruta Secreta (If Route) de SRW T', when: 'Antes del Ep. 45', detail: 'Acumula los puntos secretos de T3 y 35+ SR Points para el final definitivo.' }
    ],
    sources: ['GameFAQs SRW T Complete Walkthrough & Secrets', 'Akurasu Wiki — SRW T']
  };

  G.srw30 = {
    meta: {
      difficulty: 'Personalizable (Super Expert+ disponible) — Mundo Abierto',
      playtime: '70–120 h (con misiones opcionales y Reliquias)',
      coreMechanic: 'AOS Update (Dreisträger) + Tactical Area Select + Relic Missions',
      overview: 'SRW 30 (2021) cambia las reglas de toda la saga con **Tactical Area Select** y el árbol **AOS Update** del Dreisträger. La estrategia maestra de GameFAQs es **subir primero las ramas de MxP, Dinero y EXP del AOS Update** (y equipar el módulo que genera MxP por casilla recorrida en el Dreisträger): en pocas horas tendrás recursos casi infinitos para dominar incluso el modo Super Expert.',
      goldenRules: [
        'Prioridad #1 absoluta en AOS Update: **Research Lab (MxP / Dinero / EXP)** y **Training Room**. Todo MxP invertido ahí se multiplica por diez durante la campaña.',
        'Haz las **Relic Missions (Misiones de Reliquia)** en cuanto estén disponibles: otorgan las mejores Power Parts del juego (como Prana Converter y Soul of Steel).',
        '**Lelouch (Lancelot siN / Tactical Command)** y **Mitsuba (Dreisträger con AOS al máximo)** convierten tu flota en una apisonadora imparable.',
        '**Ikaruga (Ernesti)**, **Full Powered Gridman**, **Huckebein 30th** y **Final GaoGaiGar** son tus 4 pilares para destruir jefes de 300,000+ HP.'
      ]
    },
    routeGuide: [
      { phase: 'APERTURA (TIERRA O ESPACIO)', recommended: '1.ª Partida: Edge (Tierra) | Az (Espacio)', title: 'Priorizar AOS Update y Reclutamiento Temprano', strategy: 'Elige Tierra si quieres a Gridman, J-Decker y Mazinkaiser temprano; elige Espacio para Majestic Prince, Gundam y L-Gaim. Desbloquea misiones de reclutamiento antes de avanzar la trama principal.', warning: 'Algunas misiones secundarias tienen icono de reloj (caducan si avanzas demasiado la historia principal): hazlas primero!' },
      { phase: 'EXPANSIÓN (MAPA LIBRE)', recommended: 'Prioridad: Misiones con Reloj + Reliquias', title: 'Huckebein 30th, Ikaruga y Final GaoGaiGar', strategy: 'Con el AOS de laboratorio subido, desbloquea el Custom Bonus (5 barras) de tus 12 unidades principales y completa las misiones de evolución (Huckebein 30th, Full Powered Gridman, Red Five Full Burst, Final GaoGaiGar).', warning: 'En modos Expert/Super Expert, los jefes Quaestors pegan muy duro: usa Persist/Flash y Wall.' },
      { phase: 'ENDGAME Y POST-JUEGO', recommended: 'AOS al 100% + Prana Converter', title: 'Caída de Caruleum y Quest', strategy: 'El Dreisträger con AOS completo es prácticamente un jefe jugable con MAP devastador y órdenes de ExC. Coordina a Huckebein 30th, Ikaruga, Final GaoGaiGar y V2 Assault Buster para barrer el cierre.', warning: 'Si juegas DLC (Cybuster, SRX, Alteisen, Sakura Wars, Ultraman), sus misiones pueden hacerse desde muy temprano para reforzar tu escuadrón.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º 5 barras base (Custom Bonus) en Dreisträger, Huckebein 30, Ikaruga, Gridman, Red Five y V2 AB.',
        '2.º Armas al máximo en Huckebein 30th, Final GaoGaiGar, Ikaruga y Dreisträger.',
        '3.º EN y Movilidad en tus limpiadores de mapa con ExC Multi Action.'
      ],
      pilotOrder: [
        'Skill Program esenciales: **Attacker**, **E-Save**, **SP Up**, **Resolve**, **Hit & Away** y **Potential L9**.',
        'Equipa la Power Part **Prana Converter** (doble dinero/PP a 150 Will) en tu mayor asesino de enemigos.'
      ],
      economyTip: 'Sube la rama MxP del AOS Update y mueve al Dreisträger 5+ casillas cada turno con la parte de generación de MxP: desbloquearás todo el árbol AOS mucho antes del endgame.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'Acorazado AOS', unit: 'Dreisträger (Mitsuba Greyvalley)', unitId: 'dreistrager-30', why: 'Con el árbol AOS al máximo es una fortaleza volante invencible con órdenes de ExC y daño brutal.', build: 'AOS 100% + Hit & Away + Attacker + E-Save.' },
      { tier: 'TIER S++', role: 'Monstruo de Movilidad', unit: 'Ikaruga (Ernesti Echevarria)', unitId: 'ikaruga-30', why: 'Movilidad absurda, enorme rango, altísimo daño y Custom Bonus que lo hace intocable.', build: 'Custom Bonus + Attacker + E-Save + Dash.' },
      { tier: 'TIER S+', role: 'Héroe 30º Aniv.', unit: 'Huckebein 30th (Edge / Az)', unitId: 'huckebein-30-30', why: 'Black Hole Cannon y Leap Slasher con excelente escalado y Custom Bonus.', build: 'Custom Bonus + Attacker + SP Up + Resolve.' },
      { tier: 'TIER S+', role: 'Coloso Brave', unit: 'Final GaoGaiGar / Full Powered Gridman', unitId: 'final-gaogaigar-30', why: 'Dos titanes con múltiples bancos de SP y remates capaces de vaporizar a Quest.', build: 'Custom Bonus + Attacker + E-Save + Solar Panel.' }
    ],
    missables: [
      { title: 'Misiones Secundarias con Icono de Reloj', when: 'Mapa Táctico (Todo el juego)', detail: 'Completa siempre las misiones marcadas con temporizador antes de aceptar misiones clave con estrella roja.' },
      { title: 'Misiones de Reliquia (Power Parts de Élite)', when: 'Tierra y Espacio', detail: 'Contienen las partes más fuertes del juego para el endgame y Super Expert.' },
      { title: 'Desbloqueo de Huckebein 30th y Secretos de Ruta', when: 'Arco Medio–Tardío', detail: 'Asegúrate de subir el conteo de derribos de Edge/Az, Mitsuba, Uso y Lelouch.' }
    ],
    sources: ['GameFAQs SRW 30 Complete Walkthrough & AOS Guide', 'Akurasu Wiki — SRW 30']
  };

  G.srwy = {
    meta: {
      difficulty: 'Personalizable (Nueva Generación 2025)',
      playtime: '55–80 h',
      coreMechanic: 'Assist Link (A.Advent Crew) + ExC + Permet Score / Dynazenon / Getter Arc',
      overview: 'SRW Y (2025) inaugura la nueva era de Super Robot Wars con el innovador sistema **Assist Link** liderado por Echika Y. Franburnett y la ciudad móvil **A.Advent**. La clave para exprimir SRW Y es subir de rango rápidamente a tu **Assist Crew** (personajes de apoyo activos que desbloquean pasivas y comandos en combate) y explotar las sinergias de **Gundam Aerial**, **Dynazenon**, **Getter Arc**, **VF-31J Siegfried** y **Lunedrache**.',
      goldenRules: [
        'Sube de rango cuanto antes a tus **Assist Crew** clave (como Miorine, Echika, Walküre y Mei Kamino): sus bonos pasivos y comandos activos de Assist Link transforman el combate.',
        '**Gundam Aerial (Suletta)** con Permet Score alto y GUND-BITs es el Real Robot más versátil de 2025: prioriza su Custom Bonus (5 barras).',
        '**Dynazenon** (4 pilotos = 4 bancos de SP) y **Getter Arc** (3 pilotos) forman tu núcleo demoledor de jefes junto a **God Gundam** y **Combattler V**.',
        '**Jet Jaguar PP (Yun Arikawa)** y **VF-31J Siegfried (Hayate)** aportan habilidades únicas contra las anomalías de Godzilla Ultima y los frentes aéreos.'
      ]
    },
    routeGuide: [
      { phase: 'INICIO · DESPLIEGUE DE A.ADVENT', recommended: 'Prioridad: Subir Rangos Assist Link', title: 'Lunedrache, G-Witch y Dynazenon', strategy: 'Invierte en el Custom Bonus (5 barras) de Lunedrache (Cross), Gundam Aerial (Suletta), A.Advent (Echika) y Dynazenon (Yomogi). Rota tu Assist Crew para subir sus rangos rápidamente.', warning: 'No ignores el menú de Assist Link entre misiones: gran parte del poder de tu ejército vive ahí.' },
      { phase: 'MITAD · SINGULAR POINT Y WALKÜRE', recommended: 'Sinergia: VF-31J + Getter Arc + Jet Jaguar', title: 'Polvo Rojo, Kaiju y Clásicos de Retorno', strategy: 'Aprovecha el canto de Walküre (Macross Delta) para potenciar al escuadrón y contrarrestar amenazas aéreas, mientras Jet Jaguar PP, Getter Arc y God Gundam rompen las defensas de los Kaiju y el Imperio Andrómeda.', warning: 'Las batallas contra Godzilla Ultima y los Kaiju gigantes tienen enormes barras de HP: lleva Armor Breaker y Direct Attack.' },
      { phase: 'ENDGAME · GENERACIÓN Y', recommended: 'Assist Crew Rango Máx. + Custom Bonus', title: 'Victoria sobre la Singularidad', strategy: 'Con tu Assist Crew al máximo rango, A.Advent mejorada, Lunedrache evolucionado, Gundam Aerial, Dynazenon, Getter Arc, God Gundam y Nu Gundam, encadena comandos de Assist Link + ExC Smash Hit + Valor/Soul para liquidar a los jefes finales.', warning: 'Guarda los usos de Assist Link más potentes (recuperación de SP/ExC y daño extra) para las fases finales del jefe.' }
    ],
    upgradePriority: {
      mechaOrder: [
        '1.º 5 barras base (Custom Bonus) en Lunedrache, A.Advent, Gundam Aerial, Dynazenon, Getter Arc y VF-31J Siegfried.',
        '2.º Armas al máximo en Getter Arc, God Gundam, Dynazenon, Lunedrache y Gundam Aerial.',
        '3.º EN y Movilidad en VF-31J Siegfried, Billbine y Red Five.'
      ],
      pilotOrder: [
        'Prioriza subir **Assist Link Ranks** junto a las habilidades **Attacker**, **E-Save**, **SP Up** y **Hit & Away**.',
        'Lleva rápido a Ace Bonus a Cross, Suletta, Takuma, Hayate y Domon.'
      ],
      economyTip: 'Activa comandos de Assist Link que bonifiquen créditos/recursos antes de rematar Kaijus, acorazados y jefes con Bless/Fortune.'
    },
    squadTierS: [
      { tier: 'TIER S++', role: 'GUND-Format / Data Storm', unit: 'Gundam Aerial (Suletta Mercury)', unitId: 'aerial-y', why: 'Permet Score + GUND-BITs + altísima evasión y precisión la consagran como MVP de SRW Y.', build: 'Custom Bonus + Attacker + Hit & Away + E-Save.' },
      { tier: 'TIER S++', role: '4-Pilot Combinado', unit: 'Dynazenon (Yomogi & Gauma)', unitId: 'dynazenon-y', why: 'Cuatro bancos de Spirit Commands, gran resistencia y Rex Roar devastador contra jefes.', build: 'Custom Bonus + Attacker + E-Save + SP Up.' },
      { tier: 'TIER S+', role: 'Protagonista Ninja', unit: 'Lunedrache + A.Advent (Cross & Echika)', unitId: 'lunedrache-y', why: 'Movilidad ninja extrema en Lunedrache respaldada por el motor táctico Assist Link de A.Advent.', build: 'Custom Bonus + Attacker + Dash + Counter.' },
      { tier: 'TIER S+', role: 'Furia Evolutiva / Caza', unit: 'Getter Arc / VF-31J Siegfried', unitId: 'getter-arc-y', why: 'Getter Arc (3 pilotos) aporta daño bruto salvaje mientras Hayate domina el cielo con Walküre.', build: 'Custom Bonus + Attacker + E-Save.' }
    ],
    missables: [
      { title: 'Subir el Rango Máximo de la Assist Crew Clave', when: 'Toda la Campaña', detail: 'Despliega y activa regularmente a tus personajes de Assist Link para desbloquear sus pasivas de rango máximo antes del endgame.' },
      { title: 'Eventos Secretos de G-Witch, Dynazenon y Godzilla SP', when: 'Arco Medio–Tardío', detail: 'Cumple los enfrentamientos directos con Suletta, Yomogi, Yun y Takuma para desbloquear ataques y escenas ocultas.' }
    ],
    sources: ['Guía Oficial SRW Y (Bandai Namco 2025)', 'Akurasu Wiki — SRW Y', 'Comunidad Internacional SRW Y']
  };
})(window);
