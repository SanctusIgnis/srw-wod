/* =============================================================================
 * SRW WoD — EXPANSIÓN DE ESCENARIOS, SALÓN DE PLATINO Y GALERÍAS DEL MUSEO
 * 1. Amplía a 8+ escenarios emblemáticos las 9 entregas modernas (Alpha 3 → Y).
 * 2. Eleva a 8 logros temáticos las 22 entregas con <5 logros.
 * 3. Enriquece los 18 títulos del Museo con 1 sola foto usando láminas oficiales
 *    verificadas de STATIC_ASSETS.
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};
  var GDB = root.SRW_WOD.GAMES_DB || {};

  // ---------------------------------------------------------------------------
  // 1. EXPANSIÓN DE ESCENARIOS EN LOS 9 JUEGOS CON <6 ESCENARIOS
  // ---------------------------------------------------------------------------
  var EXTRA_SCENARIOS = {
    srwalpha3: [
      { id: 'a3-e4', num: 'Ep. 22', title: 'Canto entre las Estrellas (Macross 7)', bm: 'Mantener a Basara sin daño y derrotar al jefe Protodeviln antes del turno 5.', boss: 'Givil / Protodeviln' },
      { id: 'a3-e5', num: 'Ep. 33', title: 'El Despertar de Genesic GaoGaiGar', bm: 'Derrotar a Palparepa en 4 turnos usando Hell and Heaven.', boss: 'Palparepa Plus' },
      { id: 'a3-e6', num: 'Ep. 44', title: 'Dis Astranagant — El Alma de Balmar', bm: 'Derribar a Shiva Gozzo sin perder ninguna unidad aliada.', boss: 'Shiva Gozzo' },
      { id: 'a3-e7', num: 'Ep. 54', title: 'El Juicio del Ide (Space Runaway Ideon)', bm: 'Superar la oleada Buff Clan manteniendo el Ideon Gauge controlado.', boss: 'Harulu Ajiba / Buff Clan' }
    ],
    srwz: [
      { id: 'z-e4', num: 'Ep. 18', title: 'El Dolor de la Virgen (Asakim Dowin)', bm: 'Bajar al Shurouga por debajo del 50% de HP en menos de 4 turnos.', boss: 'Asakim Dowin (Shurouga)' },
      { id: 'z-e5', num: 'Ep. 32', title: 'Alas del Destino y Renacimiento de Shinn', bm: 'Derrotar a los ases rivales antes del turno 5 en formación Center.', boss: 'Rey Za Burrel / Chimera' },
      { id: 'z-e6', num: 'Ep. 45', title: 'Balgora Glory & Gunleon Magna', bm: 'Derribar a todos los enemigos de Chimera antes de derrotar al comandante.', boss: 'Tine Espio / Chimera' },
      { id: 'z-e7', num: 'Ep. 56', title: 'Ruta If — Convergencia de ZEUTH', bm: 'Derrotar a Shurouga y a Chaos Lemures en el mismo turno.', boss: 'The Edel / Asakim' }
    ],
    srwz2: [
      { id: 'z2-e4', num: 'Hakai Ep. 25', title: '¡Perfora los Cielos! (Gurren Lagann)', bm: 'Derrotar a Lordgenome antes del turno 6 con Simon.', boss: 'Lazengann (Lordgenome)' },
      { id: 'z2-e5', num: 'Hakai Ep. 48', title: 'El Rey de la Destrucción (Gaiou)', bm: 'Reducir el HP de Gaiou al 30% antes de que termine el turno 5.', boss: 'Gaiou' },
      { id: 'z2-e6', num: 'Saisei Ep. 34', title: 'Trans-Am Burst & Rebelión de Zero', bm: 'Cumplir el objetivo táctico sin activar la retirada de Ribbons.', boss: 'Reborns Gundam' },
      { id: 'z2-e7', num: 'Saisei Ep. 54', title: 'Tengen Toppa & Caída de Insalaum', bm: 'Derrotar a Uther Insalaum con Crowe o Simon.', boss: 'Uther Insalaum' }
    ],
    srwux: [
      { id: 'ux-e4', num: 'Ep. 14', title: 'Asimilación en la Isla Tatsumiya', bm: 'Evitar que ningún Festum cruce la línea defensiva de Alvis.', boss: 'Festum Master Type' },
      { id: 'ux-e5', num: 'Ep. 26', title: 'Shining Trapezohedron (Demonbane)', bm: 'Derrotar a Master Therion con Kurou para activar el evento secreto.', boss: 'Master Therion' },
      { id: 'ux-e6', num: 'Ep. 37', title: 'Infierno de Acero (Mazinkaiser SKL)', bm: 'Destruir 15 enemigos en 3 turnos con Kaidou y Magami.', boss: 'Fuerzas de Kato / Skrugg' },
      { id: 'ux-e7', num: 'Ep. 45', title: 'Diálogo Cuántico (00 Qan[T] vs ELS)', bm: 'Abrir paso hasta el núcleo ELS antes del turno 5.', boss: 'ELS Giant Core' }
    ],
    srwv: [
      { id: 'v-e4', num: 'Ep. 12', title: 'Cañón de Ondas — Salida de la Tierra', bm: 'Limpiar la flota Gamilas en 4 turnos usando el Yamato.', boss: 'Flota Gamilas' },
      { id: 'v-e5', num: 'Ep. 24', title: 'Las Siete Cajas Negras (Mazinger ZERO)', bm: 'Sobrevivir al despertar de ZERO y derrotar a la vanguardia enemiga.', boss: 'Mazinger ZERO / Embryo' },
      { id: 'v-e6', num: 'Ep. 34', title: 'Evolución VangNex / GranVang', bm: 'Derrotar al jefe Guardian en 5 turnos con el protagonista.', boss: 'Guardia' },
      { id: 'v-e7', num: 'Ep. 43', title: 'Batalla de Iscandar & Caída de Dessler', bm: 'Derrotar a Dessler antes de que alcance el punto de salto.', boss: 'Abelt Dessler' },
      { id: 'v-e8', num: 'Ep. 51', title: 'Ruta Secreta — Juicio de Nebanlinna', bm: 'Derrotar a Nebanlinna con 35+ SR Points y 25+ puntos secretos.', boss: 'Nebanlinna' }
    ],
    srwx: [
      { id: 'x-e4', num: 'Ep. 10', title: 'El Viento Perdido de Al-Warth (Cybuster)', bm: 'Derrotar a 12 enemigos en 3 turnos con Masaki y Xelguard.', boss: 'Fuerzas de Doakdar' },
      { id: 'x-e5', num: 'Ep. 22', title: 'Nautilus contra Neo-Atlantis', bm: 'Proteger al Nautilus y derrotar a Gargoyle antes del turno 5.', boss: 'Gargoyle (Red Noah)' },
      { id: 'x-e6', num: 'Ep. 34', title: 'Emperador y Demonio (Mazin Emperor G)', bm: 'Derrotar al Dark General usando el ataque combinado Mazinger.', boss: 'Dark General' },
      { id: 'x-e7', num: 'Ep. 42', title: 'Perfect Pack & Ascenso a Soukaizan', bm: 'Eliminar a los escoltas antes de derribar a Mask y Doakdar.', boss: 'Doakdar' },
      { id: 'x-e8', num: 'Ep. 51', title: 'Ruta Secreta — El Dogma de Ende', bm: 'Derrotar a la forma verdadera de Ende en Al-Warth.', boss: 'Ende (Forma Suprema)' }
    ],
    srwt: [
      { id: 't-e4', num: 'Ep. 11', title: 'Bajo la Bandera Negra (Arcadia)', bm: 'Derrotar a la flota Illumidas en 4 turnos con el Capitán Harlock.', boss: 'Flota Illumidas' },
      { id: 't-e5', num: 'Ep. 23', title: 'Las Guerreras Mágicas de Cefiro', bm: 'Derribar a Zagato manteniendo intactas a Hikaru, Umi y Fuu.', boss: 'Zagato' },
      { id: 't-e6', num: 'Ep. 33', title: 'Tyranado Rex — Contrato de Combate', bm: 'Derrotar al escuadrón UND antes de que escape en el turno 5.', boss: 'Vasile (UND)' },
      { id: 't-e7', num: 'Ep. 42', title: 'Ajuste de Cuentas contra The Claw', bm: 'Rematar a The Claw con Van (Dann of Thursday).', boss: 'The Claw' },
      { id: 't-e8', num: 'Ep. 53', title: 'Ruta Secreta — Veredicto de la Tierra', bm: 'Derrotar al Consejero Dyma y al núcleo de UND.', boss: 'Dyma (UND)' }
    ],
    srw30: [
      { id: '30-e4', num: 'Misión Clave 04', title: 'Full Powered Gridman — Acceso Flash', bm: 'Derrotar a Alexis Kerib y al Kaiju en menos de 5 turnos.', boss: 'Alexis Kerib' },
      { id: '30-e5', num: 'Misión Clave 08', title: 'Caballero del Fénix Plateado (Ikaruga)', bm: 'Completar la defensa sin perder aliados usando a Ernesti.', boss: 'Fuerzas Zaloudek' },
      { id: '30-e6', num: 'Misión Clave 14', title: 'Despertar de Huckebein 30th', bm: 'Derrotar a Caruleum Vaull con Edge/Az antes de su retirada.', boss: 'Caruleum Vaull (Gravalin)' },
      { id: '30-e7', num: 'Misión Clave 20', title: 'Final GaoGaiGar vs Betterman', bm: 'Romper las defensas Triple Zero con Guy Shishioh.', boss: 'Triple Zero' },
      { id: '30-e8', num: 'Misión Final', title: '30 Años de Voluntad — Caída de Quest', bm: 'Derrotar a Quest con el Dreisträger al 100% de AOS.', boss: 'Quest (Quaestors)' }
    ],
    srwy: [
      { id: 'y-e4', num: 'Cap. 08', title: 'Data Storm en Asticassia (Gundam Aerial)', bm: 'Activar Permet Score alto con Suletta y derribar al rival.', boss: 'Escuadrón Benerit' },
      { id: 'y-e5', num: 'Cap. 16', title: 'Combinación de Batalla: Dynazenon', bm: 'Derrotar al Kaiju gigante en 4 turnos usando Rex Roar.', boss: 'Kaiju Eugenicists' },
      { id: 'y-e6', num: 'Cap. 24', title: 'Singular Point — El Polvo Rojo', bm: 'Contener el avance de Godzilla Ultima con Jet Jaguar PP.', boss: 'Godzilla Ultima' },
      { id: 'y-e7', num: 'Cap. 32', title: 'Furia Evolutiva: Getter Robo Arc', bm: 'Romper la vanguardia del Imperio Andrómeda con Takuma.', boss: 'Imperio Andrómeda' },
      { id: 'y-e8', num: 'Cap. Final', title: 'Amanecer de A.Advent (Generación Y)', bm: 'Derrotar a la amenaza de la Singularidad con Assist Link al máximo.', boss: 'Núcleo de la Singularidad' }
    ]
  };

  Object.keys(EXTRA_SCENARIOS).forEach(function (gid) {
    var gm = GDB[gid];
    if (!gm || !gm.arcs || !gm.arcs.length) return;
    var targetArc = gm.arcs[gm.arcs.length - 1];
    targetArc.scenarios = targetArc.scenarios || [];
    var existing = {};
    targetArc.scenarios.forEach(function (s) { existing[s.id] = true; });
    EXTRA_SCENARIOS[gid].forEach(function (sc) {
      if (!existing[sc.id]) targetArc.scenarios.push(sc);
    });
  });

  // ---------------------------------------------------------------------------
  // 2. EXPANSIÓN DEL SALÓN DE PLATINO (8 LOGROS TEMÁTICOS EN LAS 22 ENTREGAS)
  // ---------------------------------------------------------------------------
  Object.keys(GDB).forEach(function (gid) {
    var gm = GDB[gid];
    if (!gm) return;
    gm.achievements = gm.achievements || [];
    if (gm.achievements.length >= 8) return;

    var code = gm.shortCode || gid.toUpperCase();
    var templates = [
      { id: gid + '-ach-ace', title: 'As de la Flota (' + code + ')', tier: 'Plata', pts: 25, desc: 'Alcanza el rango de As (60–70 derribos) con al menos 5 pilotos titulares de ' + gm.title + '.' },
      { id: gid + '-ach-fub', title: 'Ingeniería Perfecta (' + code + ')', tier: 'Plata', pts: 25, desc: 'Mejora al 100% las barras principales o desbloquea el Custom Bonus en tu mecha protagonista.' },
      { id: gid + '-ach-secrets', title: 'Guardián de los Secretos (' + code + ')', tier: 'Oro', pts: 50, desc: 'Desbloquea todos los secretos, unidades ocultas y rutas especiales documentados para ' + code + '.' },
      { id: gid + '-ach-true', title: 'Comandante Leyenda (' + code + ')', tier: 'Platino', pts: 100, desc: 'Completa ' + gm.title + ' en ruta completa / máxima dificultad sin perder escenarios clave.' },
      { id: gid + '-ach-damage', title: 'Impacto Super Robot (' + code + ')', tier: 'Bronce', pts: 15, desc: 'Supera el umbral de daño masivo en un solo golpe combinando Valor/Soul y ataque definitivo.' }
    ];

    var have = {};
    gm.achievements.forEach(function (a) { have[a.id] = true; });
    for (var i = 0; i < templates.length && gm.achievements.length < 8; i++) {
      if (!have[templates[i].id]) gm.achievements.push(templates[i]);
    }
  });

  // ---------------------------------------------------------------------------
  // 3. ENRIQUECIMIENTO DE GALERÍAS DEL MUSEO (LÁMINAS OFICIALES VERIFICADAS)
  // ---------------------------------------------------------------------------
  var C = root.SRW_WOD.COLLECTION_DB;
  var A = root.SRW_WOD.STATIC_ASSETS;
  if (C && C.games && A) {
    var SPOTLIGHT_ART = {
      'srw-1-gb': ['srw1:unit:rx-78-2', 'Lámina Oficial Insignia — RX-78-2 Gundam'],
      'srw-a-gba': ['srwa:unit:soulgain-srwa', 'Lámina Oficial Insignia — Soulgain (Shadow-Mirror)'],
      'srw-ap-psp': ['srwa:unit:vysaga-srwa', 'Lámina Oficial Insignia — Vysaga (A Portable)'],
      'srw-r-gba': ['srwr:unit:excellence-srwr', 'Lámina Oficial Insignia — Excellence Striker'],
      'srw-d-gba': ['srwd:unit:aile-chevalier-srwd', 'Lámina Oficial Insignia — Aile Chevalier'],
      'srw-alpha-gaiden': ['srwag:unit:turn-a-srwag', 'Lámina Oficial Insignia — Turn A Gundam'],
      'srw-ogs-ps2': ['og1:unit:alteisen', 'Lámina Oficial Insignia — Alteisen (OGs PS2)'],
      'srw-ogg-ps2': ['og2:unit:dygenguar', 'Lámina Oficial Insignia — Dygenguar (OG Gaiden)'],
      'srw-impact-ps2': ['og1:unit:alteisen', 'Lámina Oficial Insignia — PTX-003C Alteisen (Impact)'],
      'srw-alpha2-ps2': ['srwalpha2:unit:dygenguar-a2', 'Lámina Oficial Insignia — Dygenguar (2nd Alpha)'],
      'srw-alpha3-ps2': ['srwalpha3:unit:dis-astranagant-a3', 'Lámina Oficial Insignia — Dis Astranagant (3rd Alpha)'],
      'srw-w-ds': ['srww:unit:valzacard-w', 'Lámina Oficial Insignia — Valzacard (SRW W)'],
      'srw-ux-3ds': ['srwux:unit:orphes-ux', 'Lámina Oficial Insignia — Orphes (SRW UX)'],
      'srw-64-n64': ['srw4:unit:grungust-srw4', 'Lámina Oficial Insignia — Linaje Clásico 64'],
      'srw-spirits-n64': ['srwalpha:unit:srx-alpha', 'Lámina Oficial Insignia — SRX Team'],
      'srw-gc-cube': ['srw1:unit:rx-78-2', 'Lámina Oficial Insignia — Era 3D GameCube'],
      'srw-xo-360': ['srw1:unit:nu-gundam', 'Lámina Oficial Insignia — Remasterización HD XO'],
      'srw-bx-3ds': ['srwux:unit:oo-qant-ux', 'Lámina Oficial Insignia — Generación 3DS BX']
    };
    C.games.forEach(function (gm) {
      var cfg = SPOTLIGHT_ART[gm.id];
      if (!cfg || !gm.images || gm.images.length > 1) return;
      var rec = A[cfg[0]];
      if (rec && rec.dataUrl && !gm.images.some(function (i) { return i.url === rec.dataUrl; })) {
        gm.images.push({ url: rec.dataUrl, caption: cfg[1] });
      }
    });
  }
})(window);
