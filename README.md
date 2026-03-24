# PaginaWebAntiGravity
Pruebas con Antigravity.

Crea un juego web completo, standalone y 100% funcional llamado "GameClicker Pro" (tipo Cookie Clicker pero con tema de videojuegos y esports). Usa SOLO HTML5, CSS3 (con animaciones fluidas, responsive para mobile/desktop usando flex/grid/media queries) y vanilla JavaScript (ES6+, sin librerías externas como React o jQuery). El archivo debe ser un único index.html con <style> y <script> embebidos, listo para abrir en cualquier navegador y persistir progreso con localStorage.

**Tema visual y UX (profundo y inmersivo):**
- Fondo degradado oscuro (negro a azul neon gaming, con partículas flotantes sutiles via CSS o canvas simple).
- Fuentes Google: 'Orbitron' para títulos (gaming futurista), 'Roboto Mono' para números/texto.
- Paleta: negro (#0a0a0a), azul neon (#00ffff), púrpura (#ff00ff), verde XP (#00ff00), dorado loot (#ffd700).
- Botón central grande (400x400px en desktop, 80% viewport en mobile): imagen de un joystick/controller retro-pixelado (dibújalo con CSS o usa SVG inline con iconos de gamepad). Texto overlay "¡JUGAR UNA PARTIDA!" en negrita 32px, con glow neon.
- Efectos: Cada clic escala el botón 110% + shake rápido (0.1s), partículas de "XP" explotando (5-10 divs animados radiales con @keyframes), sonido click opcional via Web Audio API (beep gaming corto, con toggle mute).
- Panel derecho: Lista de mejoras como cards gamer (borde neon, hover glow, iconos SVG: mouse gaming, bot gamer, router wifi).
- Barra superior: Puntos totales XX XP (grande, con contador animado), botón Reset (confirma con modal), botón Save/Load auto.
- Responsive: Mobile-first, botón central full-width, cards stack vertical.

**Mecánicas exactas (balanceadas para adicción progresiva, sin bugs):**
1. **Botón principal "Jugar una partida"**: Cada clic da base 1 XP (multiplicado por Mejoras). Actualiza contador real-time. Título pestaña del navegador: "GameClicker Pro - XX XP".
2. **Mejoras comprables (en panel derecho, scrollable si crecen)**:
   - **Auto-Farmeo (Bot Gamer)**: Icono robot. Costo inicial 15 XP, genera 0.1 XP/seg base (aumenta +0.1 por compra). Compra múltiple (ilimitada, precio *1.15 cada vez). Muestra "Propiedad: X bots (Y XP/seg)".
   - **Mejor Mouse**: Icono mouse RGB. Costo inicial 50 XP, +1 XP por clic base (acumulativo). Compra múltiple. Muestra "Nivel: X (+Y XP/clic)".
   - **Boost de Red**: Icono router/antena. Costo inicial 200 XP, +10% multiplicador global de XP mientras tab en background (detecta via document.visibilityState o focus/blur). Única compra (toggle on/off). Efecto visual: overlay semi-transparente "BOOST ACTIVO" cuando background.
3. **Progreso y economía**:
   - Precios exponenciales: nuevo_precio = precio_anterior * 1.15 (redondea a entero).
   - Actualización real-time: setInterval(100ms) para auto-farmeo y UI.
   - Notificaciones toast (arriba derecha, fade out 2s): "¡Bot comprado!", "¡Boost activado!".
   - Logros simples: Al 1000 XP: "Novato" (+5% perm bonus), 10k: "Pro Gamer" (+10%). Icono trofeo.
   - Reset: Borra localStorage, confirma modal.
4. **Persistencia**: localStorage con {xp, autoCount, autoGen, mouseLevel, mousePower, boostBought, achievements}. Auto-save cada 5s, load on init.
5. **Optimizaciones anti-bug**:
   - Manejo números grandes: usa BigInt o Number con toFixed(1) para decimales.
   - Prevenir clics múltiples: debounce 50ms.
   - Visibility API para boost background.
   - Accesibilidad: ARIA labels, keyboard nav (Enter para clics).
   - Performance: RAF para animaciones, no leaks.

**Estructura código limpia (comenta secciones)**:
- HTML: <div id="game"> con contenedor flex (main-btn left 60%, upgrades right 40%).
- CSS: Variables root para colores/números. Animations: pulse, shake, particles (@keyframes).
- JS: 
  - Objetos estado: let gameState = {...};
  - Funcs: updateUI(), buyUpgrade(id), clickHandler(), gameLoop(), save/load.
  - Event listeners limpios.

**Pruebas integradas**: Incluye console.log inicial "Game loaded OK" y errores caught. Balance: Debe llegar a 1k XP en ~5min casual.

Genera el código COMPLETO, sin errores de sintaxis, probado mentalmente. Al final, explica cómo deployar en GitHub Pages y customizar (e.g. agregar más upgrades).
