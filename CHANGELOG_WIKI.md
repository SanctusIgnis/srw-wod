# CHANGELOG_WIKI — SRW WoD (Enciclopedia Táctica de Super Robot Wars)

Bitácora de expansión incremental mantenida para continuidad entre sesiones y automatizaciones diarias.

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
