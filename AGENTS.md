---
description: Reglas permanentes de exhaustividad, fotografía real de productos físicos, paridad editorial y verificación de producción para SRW WoD.
---

# SRW WoD — Reglas Permanentes de Calidad y Exhaustividad

## 1. Fotografías Reales para Productos Físicos (Nunca Sustitutos Genéricos)
- Cuando se agreguen o amplíen artículos físicos (**Model Kits / Plamo**, ediciones físicas del Museo, cajas coleccionistas), **nunca sustituir** la foto real del producto por ilustraciones 2D del videojuego o placeholders genéricos.
- Obtener las fotografías reales del producto (**caja/boxart + modelo armado o contenido físico**) desde tiendas o catálogos verificados, **descargarlas localmente** (ej. `assets/plamo/`, `assets/museum/`) para evitar enlaces rotos por hotlinking/CORS, y verificar que cada archivo descargado sea una imagen válida.
- Al verificar galerías, comprobar no solo que el archivo exista en disco, sino que corresponda realmente a lo solicitado por el usuario (caja, producto armado, capturas reales).

## 2. Paridad Editorial Obligatoria Desde la Primera Entrega
- Toda expansión de juegos, personajes, mechas, Museo o Plamo debe entregarse **desde el primer commit** con el mismo estándar de profundidad que el resto de la enciclopedia:
  - **Juegos**: rosters completos de unidades y pilotos, escenarios, secretos, historia/lore (`LORE_DB`), guía maestra táctica (`GUIDES_DB`), ataques combinados y arte verificado.
  - **Museo**: galerías multi-foto (mínimo 2 imágenes verificadas), fechas/regiones, códigos de catálogo, diferencias de versión y ediciones de coleccionista reales (`specialEditions`).
  - **Plamo**: fotos reales de caja y kit armado, fecha exacta de publicación, comparativa **Precio de Salida (MSRP)** vs **Precio Estimado Actual**, especificaciones de modelista (escala, altura, runners/piezas, accesorios) y enlace referencial de tienda.
- No entregar versiones "esqueleto" o resumidas esperando una segunda iteración para completarlas.

## 3. Verificación Real de Infraestructura y Producción
- Antes de confirmar que un cambio está "en productivo", verificar el estado real del pipeline de despliegue:
  - Repositorio GitHub: `SanctusIgnis/srw-wod` (rama `main`).
  - Despliegue automático hacia Cloudflare Pages (`srw-wod` → `https://srw-wod.pages.dev`) mediante `.github/workflows/deploy-cloudflare-pages.yml`.
- Comprobar siempre que el workflow de GitHub Actions haya iniciado/completado sin errores y que no se suban archivos pesados innecesarios (`.blend`, `.blend1`, temporales).
