---
name: srw-editorial-design
description: Dirección de arte "Official Perfect File & Bandai Namco Dual-Universe Master Edition" para SRW WoD (Enciclopedia Táctica y Museo de Coleccionismo de Super Robot Wars). Complementa a web-design-director con las reglas específicas de los dos grandes universos SRW.
---

# SRW WoD — Biblia de Dirección de Arte (Dual-Universe Master Edition)

## 1. Concepto Rector
Fusión entre el portal oficial japonés **`srw.suparobo.jp` (Bandai Namco / Banpresto)** y un libro de arte de lujo **Enterbrain / ASCII Media Works (*Official Perfect File* & *Dengeki Spirits*)**.

## 2. Arquitectura Dual Canónica de Super Robot Wars
La franquicia se divide estrictamente en **dos universos independientes** desde la portada misma (`Gateway Mode`):

### Universo I — SAGA ORIGINAL GENERATION (OG & Masou Kishin)
- **Definición**: El universo 100% original de Banpresto sin licencias de anime externas.
- **Firma Cromática**: **Oro Champán Imperial (`#d4b46a` / `#f3dfad`)** + **Carmesí ATX (`#e63946`)** sobre obsidiana cálida (`#0b090d`).
- **Arte Protagonista**: Pinturas oficiales al óleo digital de **Yuji Kaida (開田裕治)** (*Alteisen, Dygenguard & Aussenseiter Pferd Mode, SRX, Cybuster, Wildwürger & Wildfalken*) y láminas de **Sachiko Kouno / Hiroshi Ando** (*Official Perfect File 2007*).
- **Mechas Insignia**: `PTX-003C Alteisen / Riese`, `SRX-00 SRX`, `Cybuster`, `DGG-XAM1 Dygenguard & Aussenseiter`, `Granzon`, `Weissritter`.
- **Catálogo Exclusivo OG**:
  - *Enciclopedia Táctica Activa*: `SRW OG 1 (GBA 2002)` y `SRW OG 2 (GBA 2005)` (con dossiers maestros y 121 láminas `JP → ES`).
  - *Árbol Completo de Variantes y Entregas OG en Museo (11 títulos)*: `OG1 GBA`, `OG2 GBA`, `OG: Original Generations (PS2)`, `OG Gaiden (PS2)`, `2nd SRW OG (PS3)`, `OG: The Moon Dwellers (PS4)`, `OG Saga: Endless Frontier (DS)` y la tetralogía `Masou Kishin I, II, III y F`.

### Universo II — SAGA CROSSOVER & LETRAS (Licencias de Anime)
- **Definición**: La línea histórica y portátil con letras donde colisionan las mayores franquicias del anime mecha japonés (1991–2025).
- **Firma Cromática**: **Azul Cobalto Plasma (`#38bdf8` / `#7dd3fc`)** + **Platino Acero (`#e2e8f0`)** sobre obsidiana espacial (`#060a14`).
- **Arte Protagonista**: Key Visuals corales oficiales en alta definición de **Bandai Namco** (`cx-srw30-cluster.jpg`, `cx-srwy-cluster.jpg`) donde aparecen juntos *Mazinger Z / Mazinkaiser, Nu Gundam / Gundam Aerial, Shin Getter / Getter Arc, Combattler V, Final GaoGaiGar, Gridman, Dynazenon, Lancelot (Code Geass), Raideen y Dunbine*.
- **Organización Exclusiva por Sub-Sagas y Letras (23 Volúmenes Enciclopedia + 33 Ediciones Museo — CERO juegos OG mezclados)**:
  1. **Saga Clásica DC (8 & 16/32-Bit)**: `SRW 1`, `SRW 2`, `SRW 3`, `SRW EX`, `4th SRW`, `SRW F / F Final`.
  2. **Saga Alpha (PS1 & PS2)**: `SRW Alpha`, `Alpha Gaiden`, `2nd Alpha`, `3rd Alpha`.
  3. **Portátiles con Letra (GBA / DS / 3DS)**: `SRW A`, `SRW R`, `SRW D`, `SRW J`, `SRW W`, `SRW UX` (+ `BX`, `A Portable`, `Compact 2` en Museo).
  4. **Saga Z Dimensional (PS2 & PSP)**: `SRW Z`, `2nd SRW Z (Hakai-hen & Saisei-hen)`.
  5. **Era HD Internacional & Nueva Generación**: `SRW V`, `SRW X`, `SRW T`, `SRW 30`, `SRW Y`.

## 3. Reglas de Experiencia de Portada (Landing Gateway vs Universe Hub)
1. **Landing Gateway (`state.homeMode === 'gateway'`)**:
   - Al entrar al portal, el usuario ve el **Gran Díptico Cinematográfico de los Dos Universos** a gran escala (`min-h-[640px]`), con cortina flex expansiva al hover, triptych de pinturas/clusters mecha en alta definición, mini-cajas físicas reales de cada linaje y CTAs joya con barrido especular.
   - Debajo del díptico, una única banda arquitectónica limpia de acceso directo al **Museo Físico Global (44 Ediciones)** y métricas vivas del archivo. **Prohibido** mostrar un juego aleatorio debajo mientras el usuario aún no eligió su universo.
2. **Universe Hub (`state.homeMode === 'hub'`)**:
   - Al pulsar el **Portal OG** o el **Portal Crossover**, el usuario entra al **Hub Dedicado** de esa saga:
     - Barra superior con retorno inmediato `❖ VOLVER AL PORTAL DE SAGAS` y switch rápido `◆ SAGA OG` ↔ `◆ SAGA CROSSOVER`.
     - Hero de Doble Página del volumen activo, sus 4 accesos editoriales (Hangar, Pilotos, Guía Maestra, Historia), sus 4 Láminas Destacadas, el **Catálogo de Volúmenes exclusivo de esa saga** y la **Vitrina del Museo filtrada a esa saga**!
   - El selector de juegos de la barra lateral izquierda también agrupa o resalta claramente la saga activa para mantener coherencia total.
