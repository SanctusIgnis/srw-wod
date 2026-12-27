---
name: srw-editorial-design
description: Dirección de arte y estándares de diseño visual de alta gama para SRW WoD (Enciclopedia Táctica y Museo de Coleccionismo de Super Robot Wars). Usar al diseñar o rediseñar el landing page, portadas, vitrinas del museo o fichas destacadas de la wiki.
---

# SRW WoD — Dirección de Arte Editorial (Tactical Mecha Museum)

## Identidad Visual
- **Concepto:** Museo táctico de alto calibre + puente de mando espacial (*Tactical Mecha Command* mezclado con revista de arte japonesa de lujo tipo *Official Perfect File*).
- **Atmósfera:** Oscura, profunda, con iluminación direccional sutil por acento de juego (`sky` OG1, `violet` OG2, `amber` SRW1, `emerald` SRW2, `rose` SRW3) y contraste nítido sobre fondos `#070a10` / `#0b101b`.
- **Tipografía:** Jerarquía marcada entre títulos display (`Rajdhani` / geométrica técnica en mayúsculas para códigos), datos numéricos tabulares (`JetBrains Mono` / `tabular-nums`) y lectura cómoda para lore e historia (`Inter`).

## Principios de Composición para Landing Pages y Portadas
1. **Hero Cinematográfico con Mecha Protagonista:**
   - El mecha insignia del juego activo (o el dúo emblema) debe ocupar un lugar protagónico real en gran formato a la derecha, sobre una bahía táctica con profundidad (resplandor radial del color de acento, retícula sutil y badge de código/año).
   - Nunca rellenar el hero con bloques genéricos de texto plano: usar eyebrow técnico, título monumental, frase icónica / BGM del juego, 2–3 CTA claros y métricas compactas integradas.
2. **Línea de Tiempo Interactiva de la Saga (`1991 → 2025`):**
   - Mostrar visualmente la evolución cronológica de los juegos activos en la enciclopedia (`SRW 1 GB 1991`, `SRW 2 NES 1991`, `SRW 3 SNES 1993`, `OG1 GBA 2002`, `OG2 GBA 2005`) y el salto al **Museo de Coleccionismo (42 títulos)** para que un jugador nuevo entienda la historia de inmediato.
3. **Vitrina de Alto Impacto (Mechas + Pilotos + Ediciones Coleccionistas):**
   - Tarjetas grandes con relación visual equilibrada, `object-contain` con resplandor sutil en hover para mechas, y un bloque dedicado a destacar el **Archivo Global / Museo de Coleccionismo** con portadas reales de cajas físicas y Ediciones Coleccionistas.
4. **Rigor Funcional e Integración:**
   - Todo elemento visual debe ser **100% funcional** y conectado a `navigate(...)`, `switchGame(...)`, `state` y los assets auditados de `STATIC_ASSETS` y `COLLECTION_DB`.
   - Mantener estricta separación de mecánicas según el juego activo (`getGameFeatures(g)`).
   - Verificar siempre en el navegador que todas las imágenes carguen (`naturalWidth > 0`) y que el diseño sea limpio en desktop (`1366px+`) y responsive.
