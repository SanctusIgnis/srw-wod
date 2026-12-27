# CHANGELOG_WIKI — SRW WoD (Enciclopedia Táctica de Super Robot Wars)

Bitácora de expansión incremental mantenida para continuidad entre sesiones y automatizaciones diarias.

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
