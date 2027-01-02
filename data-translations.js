/* =============================================================================
 * SRW WoD — GUÍA VERIFICADA DE TRADUCCIONES OFICIALES Y PARCHES DE LA COMUNIDAD
 * Estado real de jugabilidad en inglés/español para fans hispanos y occidentales.
 * Sin enlaces piratas: información curatorial de versiones, equipos y notas.
 * ============================================================================= */
(function (root) {
  'use strict';
  var NS = root.SRW_WOD = root.SRW_WOD || {};

  NS.TRANSLATIONS_DB = {
    meta: {
      title: 'Guía de Traducciones y Parches — ¿Qué SRW Puedes Jugar Hoy?',
      subtitle: 'Mapa verificado de entregas con localización oficial en inglés y parches completos de la comunidad (fan-translations) para consolas clásicas y portátiles.'
    },
    entries: [
      // === OFICIAL EN INGLÉS ===
      { gameId: 'srwy', status: 'official', lang: 'EN (Oficial Global)', platform: 'Switch / PS5 / PC (Steam)', team: 'Bandai Namco Entertainment', year: '2025', notes: 'Lanzamiento mundial simultáneo en Steam y consolas con localización oficial completa en inglés.' },
      { gameId: 'srw30', status: 'official', lang: 'EN (Oficial Global)', platform: 'PC (Steam) / Switch / PS4', team: 'Bandai Namco Entertainment', year: '2021', notes: 'Primer SRW principal lanzado oficialmente en Occidente en Steam. Ideal como puerta de entrada moderna.' },
      { gameId: 'srwt', status: 'official', lang: 'EN (Oficial SEA)', platform: 'PS4 / Switch', team: 'Bandai Namco Asia', year: '2019', notes: 'Edición física y digital del Sudeste Asiático (Singapur/HK) completamente en inglés; funciona en cualquier PS4/Switch region-free.' },
      { gameId: 'srwx', status: 'official', lang: 'EN (Oficial SEA / Steam)', platform: 'PS4 / Vita / Switch / PC', team: 'Bandai Namco Asia', year: '2018', notes: 'Versión asiática en inglés en consola y versión PC/Switch con todos los escenarios extra incluidos.' },
      { gameId: 'srwv', status: 'official', lang: 'EN (Oficial SEA / Steam)', platform: 'PS4 / Vita / Switch / PC', team: 'Bandai Namco Asia', year: '2017', notes: 'Primer SRW Crossover moderno en recibir traducción oficial completa al inglés (Asia). Excelente punto de inicio.' },
      { gameId: 'ogmd', status: 'official', lang: 'EN (Oficial SEA)', platform: 'PS4', team: 'Bandai Namco Asia', year: '2016', notes: 'Único SRW OG en HD con lanzamiento oficial en inglés (edición física/digital de Asia). Su traducción es funcional aunque algo literal.' },
      { gameId: 'og1', status: 'official', lang: 'EN (Oficial NA/EU)', platform: 'Game Boy Advance', team: 'Atlus USA', year: '2006', notes: 'Lanzamiento oficial en Norteamérica y Europa. Traducción cuidada con gran personalidad en los diálogos de Kyosuke y Excellen.' },
      { gameId: 'og2', status: 'official', lang: 'EN (Oficial NA)', platform: 'Game Boy Advance', team: 'Atlus USA', year: '2006', notes: 'Lanzamiento oficial norteamericano en GBA. Excelente traducción, aunque superado técnicamente por el remake OGs de PS2.' },
      { gameId: 'ef', status: 'official', lang: 'EN (Oficial NA)', platform: 'Nintendo DS', team: 'Atlus USA', year: '2009', notes: 'RPG por turnos del universo OG lanzado oficialmente en Norteamérica con doblaje y textos completos en inglés.' },

      // === PARCHES COMPLETOS DE LA COMUNIDAD (100% HISTORIA + MENÚS) ===
      { gameId: 'ogs', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'PlayStation 2', team: 'SRW OGs Translation Project', year: '2021', notes: '¡Obra maestra de la preservación! Traduce al 100% el remake definitivo de OG1 + OG2 + OG2.5 en PS2. La mejor forma de vivir el inicio de OG.' },
      { gameId: 'srwj', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'Game Boy Advance', team: 'Aeris / SRW J Translation Team', year: '2010', notes: 'Uno de los parches más famosos y pulidos de toda la escena retro. Historia, menús y todas las rutas 100% jugables en inglés.' },
      { gameId: 'srww', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'Nintendo DS', team: 'SRW W English Patch Team', year: '2022', notes: 'Traducción completa de uno de los SRW portátiles más queridos (GaoGaiGar FINAL, Gundam SEED Astray, Tekkaman Blade, FMP).' },
      { gameId: 'srwap', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'PSP', team: 'Steins;Gate / Steel Soul Team', year: '2018', notes: 'Parche completo al inglés para el desafiante remake de SRW A en PSP. Muy recomendado para veteranos.' },
      { gameId: 'srwag', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'PlayStation 1', team: 'Aeon Genesis', year: '2008', notes: 'Parche histórico que abrió el universo Alpha al público occidental. 100% historia, diálogos y enciclopedia traducidos.' },
      { gameId: 'srwgc', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'Nintendo GameCube', team: 'SRW GC English Team', year: '2023', notes: 'Traducción integral del singular SRW en 3D de GameCube con sistema de daños por partes corporales.' },
      { gameId: 'srw1', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'Game Boy', team: 'Aeon Genesis', year: '2006', notes: 'El origen de 1991 completamente traducido al inglés.' },
      { gameId: 'srw2', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'NES / Famicom', team: 'Aeon Genesis', year: '2003', notes: 'Traducción completa de la entrega donde debutaron Masaki Andoh (Cybuster) y Bian Zoldark.' },
      { gameId: 'srw3', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'SNES / Super Famicom', team: 'Aeon Genesis', year: '2003', notes: 'Clásico de 16 bits completamente en inglés; exigente y con múltiples rutas.' },
      { gameId: 'srwex', status: 'fan-complete', lang: 'EN (Parche 100% Completo)', platform: 'SNES / Super Famicom', team: 'Aeon Genesis', year: '2018', notes: 'Permite disfrutar en inglés las 3 campañas en La Gias (Masaki, Lune y Shu).' },
      { gameId: 'srw4', status: 'fan-complete', lang: 'EN (Menús + Historia Parcial/Avanzada)', platform: 'SNES / Super Famicom', team: 'Varios proyectos retro', year: '2005–2020', notes: 'Menús 100% en inglés y guiones extensos traducidos; jugable sin barreras técnicas.' },
      { gameId: 'mk1', status: 'fan-complete', lang: 'EN (Parche Completo SNES)', platform: 'SNES / Super Famicom', team: 'Aeon Genesis', year: '2014', notes: 'Traducción completa al inglés de la versión original de Masou Kishin: The Lord of Elemental en SNES.' },

      // === EN PROGRESO / SOLO MENÚS / JAPONÉS ===
      { gameId: 'srwz2', status: 'partial', lang: 'EN (Menús 100% + Guías Akurasu)', platform: 'PSP', team: 'Comunidad PSP / Akurasu', year: '2013–2024', notes: 'Existen parches de menús/habilidades para Hakai-hen y Saisei-hen que facilitan el gameplay acompañados de resúmenes de historia.' },
      { gameId: 'srwalpha', status: 'partial', lang: 'EN (Menús / Proyecto en curso)', platform: 'PlayStation 1', team: 'Comunidad SRW', year: 'En progreso', notes: 'Historia traducida en guías escritas completas; parches de menús disponibles para facilitar el juego.' },
      { gameId: 'srwmx', status: 'jp-only', lang: 'JP (Sin parche completo aún)', platform: 'PS2 / PSP', team: 'Solo Japonés', year: '2004', notes: 'Muy accesible por iconos visuales y guías de Akurasu, pero sin traducción completa de diálogos.' },
      { gameId: '2og', status: 'jp-only', lang: 'JP (Guías de historia completas en EN)', platform: 'PlayStation 3', team: 'Solo Japonés', year: '2012', notes: 'Considerado el pináculo técnico de la saga OG. Jugable apoyándose en las traducciones de guion de la comunidad.' },
      { gameId: 'ogg', status: 'jp-only', lang: 'JP (En radar de la comunidad)', platform: 'PlayStation 2', team: 'Solo Japonés', year: '2007', notes: 'Su primera mitad adapta el OVA The Animation (subtitulado en español/inglés), lo que facilita seguir la trama.' }
    ]
  };
})(window);
