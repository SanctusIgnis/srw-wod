# CHANGELOG_WIKI — SRW WoD (Enciclopedia Táctica de Super Robot Wars)

Bitácora de expansión incremental mantenida para continuidad entre sesiones y automatizaciones diarias.

## 2026-12-28 (Local) — Era Dorada de Game Boy Advance Completa: SRW R (2002), SRW D (2003) y SRW J (2005)
- **¡Las 6 entregas históricas de GBA completas en Enciclopedia Activa (ahora 14 juegos jugables)!**
  - `data-srwr.js` (**Super Robot Wars Reversal / R — GBA, 2002**): `14` unidades (debut de *Excellence* con 6 frames, *GEAR Fighter Dendoh*, *Black Sarena* y *Nadesico B* de *Prince of Darkness*, junto a *Master Gundam*, *God Gundam*, *Gundam DX*, *Wing Zero EW*, *Daitarn 3*, *Zambot 3*, *Combattler V*, *Voltes V* y *Shin Getter*), `14` pilotos, `3` secretos y `3` **Ataques Combinados**.
  - `data-srwd.js` (**Super Robot Wars Destiny / D — GBA, 2003**): `14` unidades (debut de *Aile Chevalier*, *Ganador/Forte Gigas*, *Blanche Neige*, *VF-19 Kai Fire Valkyrie* con canciones de *Basara Nekki*, *The Big O*, *V2 Assault Buster*, *Getter Robo Armageddon*, *Black Getter*, *Daltanious*, *Garland Megazone 23* y *Char Aznable* aliado permanente en el *Sazabi*), `12` pilotos, `3` secretos y `3` **Ataques Combinados** (incl. *Double Funnel Attack* de Amuro & Char).
  - `data-srwj.js` (**Super Robot Wars Judgement / J — GBA, 2005**): `15` unidades (debut de *Granteed*, *Bellzelute*, *Coustwell*, *Raftclans*, *Freedom Gundam*, *Justice Gundam*, *ARX-7 Arbalest*, *Zeorymer / Great Zeorymer*, *Tekkaman Blade* y *Mazinkaiser OVA*), `14` pilotos, `3` secretos (*Great Zeorymer*, *Bonta-kun*, *Raftclans NG+3*) y `3` **Ataques Combinados**.
- **Auditoría Estricta de Arte Oficial (`assets/manifest.js`) y Visor 3D (`data-inspect.js`):**
  - `457` assets totales con cobertura `100%` (`srwr` 28/28, `srwd` 26/26, `srwj` 29/29).
  - Añadidos `5` nuevos modelos 3D reales en Sketchfab (*Freedom Gundam*, *Justice Gundam*, *V2 Gundam*, *ARX-7 Arbalest* y *Tekkaman Blade*), llegando a `71` fichas de mechas con inspección 3D `360°`.
- **UI Adaptativa (`index.html`, `app.js`):**
  - Los **14 selectores rápidos** (`1 2 3 EX 4 F α αG A R OG1 D OG2 J`) caben en una sola fila y la **Línea Temporal de la Saga (1991 → 2025)** presenta `15` tarjetas en cuadrícula simétrica `5×3` (`14` juegos jugables + `★ MUSEO 42`).

## 2026-12-27 (Local) — Integración de la Trilogía Sega Saturn / PS1: SRW F & F Final (1997–98), SRW Alpha (2000) y SRW Alpha Gaiden (2001)
- **Nuevos juegos completos en Enciclopedia Activa (ahora 11 entregas jugables):**
  - `data-srwf.js` (**Super Robot Wars F / F Final — Sega Saturn, 1997–1998**): `16` unidades (debut de *Evangelion Unit-01/02/00*, *Gunbuster*, *Space Runaway Ideon*, *Mazinkaiser* creado originalmente para F Final, *Shin Getter-1*, *God Gundam* y *Wing Gundam Zero Custom EW*), `16` pilotos, 2 discos (`F` + `F Final`, 10 escenarios clave), `4` secretos e historia completa.
  - `data-srwalpha.js` (**Super Robot Wars Alpha / α — PlayStation 1, 2000**): `16` unidades (consagración animada de *SRX*, debut de *Ryukooh*, *Huckebein Mk-II*, *Grungust Type-2*, *Astranagant*, *VF-1S Strike Valkyrie*, *YF-19 Excalibur*, *Giant Robo*, *Hi-Nu Gundam* y *Voltes V*), `15` pilotos, sistema de **Skill Points (Jukurendo)**, `4` secretos y `4` **Ataques Combinados**.
  - `data-srwag.js` (**Super Robot Wars Alpha Gaiden — PlayStation 1, 2001**): `15` unidades (debut de *Turn A Gundam*, *Turn X*, *Gundam Double X*, *Xabungle*, *Galaxy Cyclone Braiger* y el nacimiento de *Sanger Zonvolt* con *Grungust Type-3* / *Thrudgelmir*), `14` pilotos, `3` secretos y `3` **Ataques Combinados**.
- **Auditoría Estricta de Arte Oficial (`assets/manifest.js`) y Visor 3D (`data-inspect.js`):**
  - `374` assets totales con `100%` de cobertura (`srwf` 32/32, `srwalpha` 31/31, `srwag` 29/29).
  - Añadidos `7` nuevos modelos 3D reales en Sketchfab (*EVA-01*, *EVA-02*, *Gunbuster*, *Wing Zero EW*, *VF-1 Valkyrie*, *Hi-Nu Gundam* y *Gundam Double X*), alcanzando `57` fichas de mechas con inspección 3D `360°`.
- **UI Adaptativa (`index.html`, `app.js`):**
  - Barra superior con los **11 selectores rápidos** (`1`, `2`, `3`, `EX`, `4`, `F`, `α`, `αG`, `A`, `OG1`, `OG2`) en una sola fila y **Línea Temporal de la Saga (1991 → 2025)** en cuadrícula simétrica `6×2` (`11` juegos + Museo Global).

## 2026-12-27 — Integración de SRW EX (SNES, 1994), 4th SRW (SNES, 1995) y SRW Advance / A (GBA, 2001)
- **Nuevos juegos completos en Enciclopedia Activa (ahora 8 entregas jugables):**
  - `data-srwex.js` (**Super Robot Wars EX — Super Famicom/SNES, 1994**): `14` unidades (Cybuster, Granveil, Gaddes, Zamzeed, Valsione R, Granzon, Neo Granzon jugable, Billbine, Dunbine, GoShogun y veteranos UC/Nagai), `12` pilotos, **3 rutas seleccionables** (*Masaki*, *Ryune* y *Shu* — 10 escenarios clave), `3` secretos e historia completa en La Gias.
  - `data-srw4.js` (**4th Super Robot Wars — Super Famicom/SNES, 1995**): `15` unidades (debut histórico de Grungust, Gespenst, Huckebein, Dancouga, Daimos, L-Gaim Mk-II y Zambot 3), `14` pilotos (incl. Irmgard Kazahara y Ring Mao), `7` escenarios clave del desenlace de la Guerra DC y `3` secretos.
  - `data-srwa.js` (**Super Robot Wars Advance / A — Game Boy Advance, 2001**): `15` unidades (debut de Shadow-Mirror: Soulgain, Angelg, Vysaga, Ashsaviour, Zweizergain + God Gundam, Master Gundam, Wing Gundam Zero, Deathscythe Hell, Nadesico, Grendizer, Voltes V y Daimos), `13` pilotos, `7` escenarios clave, `3` secretos y `4` **Ataques Combinados** (*Final Dynamic Special*, *Double Burning Fire*, *Shuffle Doumei Ken*, *Choukyuu Haou Deneidan*).
- **Auditoría Estricta de Arte Oficial (`assets/manifest.js`):**
  - `282` assets totales con cobertura `100%` en `srwex` (`26/26`), `srw4` (`29/29`) y `srwa` (`28/28`), además de corregir el retrato roto de *Hyouma Aoi* (`srw3`/`srw4`).
- **Expansión 3D (`data-inspect.js`) y UI (`app.js`, `data-combat.js`):**
  - Añadidos 6 nuevos modelos 3D verificados en Sketchfab (*God Gundam*, *Wing Zero TV*, *Deathscythe Hell TV*, *Grendizer*, *Voltes V*, *Dunbine*), elevando la cobertura 3D a `41` fichas de mechas.
  - Barra superior con los 8 selectores rápidos en una sola fila y nueva **Línea Temporal de la Saga (1991 → 2025)** de 8 archivos jugables + portal Museo Coleccionista (`42` títulos).

## 2026-12-27 — Integración de 2nd SRW (NES, 1991), 3rd SRW (SNES, 1993), Menú Adaptativo y Auditoría Rigurosa de Imágenes
- **Nuevos juegos completos en Enciclopedia Activa:**
  - `data-srw2.js` (**2nd Super Robot Wars — Famicom/NES, 1991**): `15` unidades (debut de Cybuster, Valsion, Granzon, Hyaku Shiki, Psyco Gundam, White Base), `13` pilotos humanos (primer SRW con pilotos: Masaki, Amuro, Kamille, Judau, Seabook, Quattro, Bright, Koji, Tetsuya, Ryoma, Four, Bian, Shu), `10` escenarios clave, `3` secretos e historia completa de la Guerra DC.
  - `data-srw3.js` (**3rd Super Robot Wars — Super Famicom/SNES, 1993**): `14` unidades (debut de Valsione, Combattler V, Reideen, Daitarn 3, GP03 Dendrobium y Neo Granzon), `14` pilotos (Lune, Hyouma, Akira, Banjo, Kou y elenco clásico), `8` escenarios clave incluyendo el mapa secreto *Ragnarok*, `3` secretos y `16` Partes Equipables clásicas habilitadas en `data-combat.js`.
- **Selector Escalable y Menú Adaptativo por Juego (`index.html`, `app.js`):**
  - Nuevo `<select id="game-switcher">` escalable para 5 entregas activas (`SRW1`, `SRW2`, `SRW3`, `OG1`, `OG2`).
  - Etiquetas, pestañas de *Enciclopedia de Combate*, *Herramientas Tácticas*, *Dashboard* y *Breadcrumb* se adaptan a las mecánicas reales de cada juego (oculta W-Gauge, PP, Battle Mastery y Ataques Combinados en SRW 1/2/3; habilita Partes Equipables en SRW 3; muestra "Robots Conscientes" en SRW 1).
- **Auditoría Estricta de Imágenes SRW 1, 2 y 3 (`assets/manifest.js`):**
  - Reemplazadas todas las miniaturas erróneas de SRW 1 (YouTube `All_Attacks`, posters de DVD, manga gifs y *Shin Getter Dragon* por *Getter Dragon 1975*).
  - Resueltas al `100%` todas las ilustraciones oficiales de alta resolución: `srw1` (`27/27`), `srw2` (`28/28`), `srw3` (`28/28`), totalizando `199` assets oficiales auditados en `assets/manifest.js`.

## 2026-12-26 — Integración de Super Robot Wars (Game Boy, 1991) + Base OG1/OG2/Museo
- **Nuevo juego completo en Enciclopedia Activa:** `data-srw1.js` (**Super Robot Wars — Game Boy, 1991**):
  - `16` unidades fundacionales (Gundam, Zeta, ZZ, Nu, F91, Sazabi, Mazinger Z, Great Mazinger, Minerva X, Aphrodite A, Boss Borot, Getter-1, Getter Dragon, Texas Mack, Zeong y Mecha Gilgilgan).
  - `11` perfiles de robots conscientes (sin pilotos humanos en 1991).
  - `13` escenarios completos, `5` secretos/reclutamientos por Persuasión, `3` actos de Historia/Lore y `6` logros.
  - Selector de 3 juegos en barra lateral (`SRW1 GB 1991` / `OG1 GBA 2002` / `OG2 GBA 2005`).
- **OG1 GBA (2002):** `36/36` unidades, `32/32` pilotos, `62/62` escenarios, `12/12` secretos, historia completa y BGM/frases.
- **OG2 GBA (2005):** `28` unidades, `24` pilotos, `43/43` escenarios, `10` secretos, historia completa y artworks oficiales.
- **Museo de Coleccionismo (Archivo Global):** `42` juegos en `7` categorías de consola, `100` imágenes oficiales, `26` fotos de Ediciones Coleccionistas (`19` respaldadas localmente en `assets/museum/`), filtros de idioma/wishlist y Backup V3 integrado.

## Próximos pasos sugeridos para las siguientes corridas diarias
1. Integrar el siguiente título cronológico en la enciclopedia activa: **Super Robot Wars EX (Super Famicom, 1994)** (las 3 rutas de La Gias: Masaki, Ryune y Shu).
2. Añadir recomendaciones tácticas de mejora/PP para el resto del elenco de OG2 GBA y la tabla de **Full Upgrade Bonuses (FUB)** en Enciclopedia de Combate.
3. Completar los 12 secretos restantes de OG2 GBA (armas/partes y tabla de puntos Ashsaviour vs Vysaga).
