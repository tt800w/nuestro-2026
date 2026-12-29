/* ==========================================================================
   LÓGICA INTERACTIVA DEL ÁLBUM SCRAPBOOK
   Lee los datos desde `window.DATOS_ALBUM` (datos.js)
   ========================================================================== */

(function () {
  "use strict";

  const datos = window.DATOS_ALBUM;
  if (!datos) {
    console.error("No se encontró window.DATOS_ALBUM. Verifica que datos.js esté cargado.");
    return;
  }

  // --------------------------------------------------------------------------
  // 1. SISTEMA DE PARTÍCULAS (CORAZONES, ESTRELLAS Y CONFETI EN CANVAS)
  // --------------------------------------------------------------------------
  const canvasEfectos = document.getElementById("efectos-canvas");
  const ctxEfectos = canvasEfectos.getContext("2d");
  let particulas = [];
  let animandoParticulas = false;

  function ajustarCanvasEfectos() {
    canvasEfectos.width = window.innerWidth;
    canvasEfectos.height = window.innerHeight;
  }
  window.addEventListener("resize", ajustarCanvasEfectos);
  ajustarCanvasEfectos();

  function lanzarParticulas(opciones = {}) {
    const cantidad = opciones.cantidad || 28;
    const origenX = opciones.x ?? window.innerWidth / 2;
    const origenY = opciones.y ?? window.innerHeight * 0.45;
    const emojis = opciones.emojis || ["❤️", "💖", "✨", "🥰", "🌸", "💕"];

    for (let i = 0; i < cantidad; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const velocidad = 2.2 + Math.random() * 6.5;
      particulas.push({
        x: origenX + (Math.random() - 0.5) * 40,
        y: origenY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad - 3.2,
        gravedad: 0.13 + Math.random() * 0.06,
        tamano: 16 + Math.random() * 15,
        rotacion: (Math.random() - 0.5) * 0.6,
        velRotacion: (Math.random() - 0.5) * 0.06,
        opacidad: 1,
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      });
    }

    if (!animandoParticulas) {
      animandoParticulas = true;
      requestAnimationFrame(bucleParticulas);
    }
  }

  function bucleParticulas() {
    ctxEfectos.clearRect(0, 0, canvasEfectos.width, canvasEfectos.height);

    particulas = particulas.filter((p) => p.opacidad > 0.03 && p.y < canvasEfectos.height + 60);

    for (const p of particulas) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravedad;
      p.rotacion += p.velRotacion;
      p.opacidad -= 0.011;

      ctxEfectos.save();
      ctxEfectos.globalAlpha = Math.max(0, p.opacidad);
      ctxEfectos.translate(p.x, p.y);
      ctxEfectos.rotate(p.rotacion);
      ctxEfectos.font = `${p.tamano}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctxEfectos.textAlign = "center";
      ctxEfectos.textBaseline = "middle";
      ctxEfectos.fillText(p.emoji, 0, 0);
      ctxEfectos.restore();
    }

    if (particulas.length > 0) {
      requestAnimationFrame(bucleParticulas);
    } else {
      animandoParticulas = false;
    }
  }

  // Botón superior "Enviar Amor" y stickers interactivos de portada
  const btnLluviaAmor = document.getElementById("btn-lluvia-amor");
  if (btnLluviaAmor) {
    btnLluviaAmor.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      lanzarParticulas({
        x: rect.left + rect.width / 2,
        y: rect.bottom + 10,
        cantidad: 32
      });
    });
  }

  document.querySelectorAll(".sticker-flotante").forEach((sticker) => {
    sticker.addEventListener("click", (e) => {
      const icono = sticker.getAttribute("data-sticker") || "💖";
      const rect = e.currentTarget.getBoundingClientRect();
      lanzarParticulas({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        cantidad: 18,
        emojis: [icono, "✨", "💕"]
      });
    });
  });

  // --------------------------------------------------------------------------
  // 2. CARGAR DATOS DE PORTADA Y CARTA FINAL
  // --------------------------------------------------------------------------
  function inicializarTextosPrincipales() {
    const p = datos.pareja;
    const insignia = document.getElementById("insignia-nombres");
    if (insignia && p) {
      insignia.innerHTML = `<span>${escaparHTML(p.tuNombre)}</span> ❤️ <span>${escaparHTML(p.nombrePareja)}</span>`;
    }
    asignarTexto("titulo-album", p.tituloAlbum);
    asignarTexto("subtitulo-portada", p.subtituloPortada);
    asignarTexto("nota-portada", p.notaPortada);
    asignarTexto("etiqueta-contador", p.etiquetaContador);

    // Carta final
    if (datos.cartaFinal) {
      asignarTexto("carta-saludo", datos.cartaFinal.saludo);
      asignarTexto("carta-despedida", datos.cartaFinal.despedida);
      asignarTexto("carta-firma", datos.cartaFinal.firma);

      const cuerpo = document.getElementById("carta-cuerpo");
      if (cuerpo && Array.isArray(datos.cartaFinal.parrafos)) {
        cuerpo.innerHTML = datos.cartaFinal.parrafos
          .map((parrafo) => `<p>${escaparHTML(parrafo)}</p>`)
          .join("");
      }
    }

    const btnCelebrar = document.getElementById("btn-celebrar-final");
    if (btnCelebrar) {
      btnCelebrar.addEventListener("click", (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        lanzarParticulas({
          x: rect.left + rect.width / 2,
          y: rect.top,
          cantidad: 55,
          emojis: ["🥂", "✨", "❤️", "🎉", "💖", "🌟"]
        });
      });
    }
  }

  // --------------------------------------------------------------------------
  // 3. CONTADOR EN TIEMPO REAL + NOTAS ADHESIVAS DE ESTADÍSTICAS
  // --------------------------------------------------------------------------
  function iniciarContadorTiempo() {
    const fechaInicio = new Date(datos.pareja.fechaInicio);
    const elDias = document.getElementById("cnt-dias");
    const elHoras = document.getElementById("cnt-horas");
    const elMinutos = document.getElementById("cnt-minutos");
    const elSegundos = document.getElementById("cnt-segundos");

    function actualizarReloj() {
      const ahora = new Date();
      let diff = Math.max(0, ahora - fechaInicio);
      if (Number.isNaN(diff)) diff = 0;

      const segTotales = Math.floor(diff / 1000);
      const dias = Math.floor(segTotales / 86400);
      const horas = Math.floor((segTotales % 86400) / 3600);
      const minutos = Math.floor((segTotales % 3600) / 60);
      const segundos = segTotales % 60;

      if (elDias) elDias.textContent = dias.toLocaleString("es");
      if (elHoras) elHoras.textContent = String(horas).padStart(2, "0");
      if (elMinutos) elMinutos.textContent = String(minutos).padStart(2, "0");
      if (elSegundos) elSegundos.textContent = String(segundos).padStart(2, "0");
    }

    actualizarReloj();
    setInterval(actualizarReloj, 1000);
  }

  function renderizarEstadisticas() {
    const contenedor = document.getElementById("contenedor-estadisticas");
    if (!contenedor || !Array.isArray(datos.estadisticas)) return;

    contenedor.innerHTML = datos.estadisticas
      .map(
        (est, idx) => `
        <article class="post-it" style="background-color: ${est.colorNota || "#fff3b0"}">
          <span class="post-it-chincheta" aria-hidden="true"></span>
          <div class="post-it-icono">${est.icono || "✨"}</div>
          <div class="post-it-valor" data-meta="${Number(est.numero) || 0}" data-sufijo="${escaparHTML(est.sufijo || "")}" id="stat-val-${idx}">
            0${escaparHTML(est.sufijo || "")}
          </div>
          <h3 class="post-it-titulo">${escaparHTML(est.titulo)}</h3>
          <p class="post-it-detalle">${escaparHTML(est.detalle)}</p>
        </article>
      `
      )
      .join("");

    // Animar conteo numérico cuando entra en pantalla
    const observer = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            animarNumero(entrada.target);
            obs.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    contenedor.querySelectorAll(".post-it-valor").forEach((el) => observer.observe(el));
  }

  function animarNumero(elemento) {
    const meta = Number(elemento.getAttribute("data-meta")) || 0;
    const sufijo = elemento.getAttribute("data-sufijo") || "";
    const duracion = 1300;
    const inicio = performance.now();

    function paso(ahora) {
      const progreso = Math.min(1, (ahora - inicio) / duracion);
      const ease = 1 - Math.pow(1 - progreso, 3);
      const valorActual = Math.round(meta * ease);
      elemento.textContent = `${valorActual.toLocaleString("es")}${sufijo}`;
      if (progreso < 1) {
        requestAnimationFrame(paso);
      }
    }
    requestAnimationFrame(paso);
  }

  // --------------------------------------------------------------------------
  // 4. ILUSTRACIONES ROMÁNTICAS SVG (PLACEHOLDERS CUANDO AÚN NO PONEN FOTO)
  // --------------------------------------------------------------------------
  function obtenerIlustracionSVG(tipo) {
    const escenas = {
      fuegos_artificiales: `
        <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2b2d5c"/>
              <stop offset="100%" stop-color="#6b4984"/>
            </linearGradient>
          </defs>
          <rect width="320" height="260" fill="url(#bg1)"/>
          <circle cx="85" cy="72" r="32" fill="none" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="4 7"/>
          <circle cx="85" cy="72" r="16" fill="none" stroke="#ff8fa3" stroke-width="2.5" stroke-dasharray="3 5"/>
          <circle cx="228" cy="64" r="38" fill="none" stroke="#ff9ebb" stroke-width="2.5" stroke-dasharray="4 8"/>
          <circle cx="228" cy="64" r="20" fill="none" stroke="#ffe599" stroke-width="2.5" stroke-dasharray="3 6"/>
          <circle cx="160" cy="45" r="3" fill="#fff"/>
          <circle cx="50" cy="120" r="2" fill="#ffe599"/>
          <circle cx="275" cy="115" r="2.5" fill="#fff"/>
          <path d="M0 215 Q90 190 170 210 T320 205 L320 260 L0 260 Z" fill="#1d1b38"/>
          <text x="160" y="168" text-anchor="middle" font-size="44">🥂✨</text>
          <text x="160" y="242" text-anchor="middle" fill="#fcefb4" font-family="Nunito, sans-serif" font-size="12" font-weight="700">Pon tu foto en datos.js</text>
        </svg>`,
      atardecer: `
        <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ff9a76"/>
              <stop offset="55%" stop-color="#ffeadb"/>
              <stop offset="100%" stop-color="#f7c59f"/>
            </linearGradient>
          </defs>
          <rect width="320" height="260" fill="url(#bg2)"/>
          <circle cx="160" cy="138" r="46" fill="#ffbe55" opacity="0.9"/>
          <path d="M0 175 Q80 140 165 170 T320 158 L320 260 L0 260 Z" fill="#c97b63"/>
          <path d="M0 205 Q110 178 215 202 T320 192 L320 260 L0 260 Z" fill="#8d5548"/>
          <text x="160" y="105" text-anchor="middle" font-size="38">🚗🌅</text>
          <text x="160" y="242" text-anchor="middle" fill="#fff5eb" font-family="Nunito, sans-serif" font-size="12" font-weight="700">Pon tu foto en datos.js</text>
        </svg>`,
      cafe: `
        <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="260" fill="#fde8e9"/>
          <circle cx="160" cy="122" r="74" fill="#fff8f2" stroke="#f3c6ce" stroke-width="4"/>
          <text x="160" y="138" text-anchor="middle" font-size="52">🍰☕</text>
          <text x="72" y="65" font-size="22">🍓</text>
          <text x="235" y="190" font-size="22">💖</text>
          <text x="160" y="236" text-anchor="middle" fill="#9e5a63" font-family="Nunito, sans-serif" font-size="12" font-weight="700">Pon tu foto en datos.js</text>
        </svg>`,
      peliculas: `
        <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="260" fill="#e6e4f8"/>
          <rect x="46" y="42" width="228" height="140" rx="14" fill="#2f2d4a" stroke="#fff" stroke-width="5"/>
          <text x="160" y="126" text-anchor="middle" font-size="48">🍿🎬</text>
          <text x="70" y="212" font-size="24">🛋️</text>
          <text x="230" y="212" font-size="24">🌧️</text>
          <text x="160" y="238" text-anchor="middle" fill="#5e578c" font-family="Nunito, sans-serif" font-size="12" font-weight="700">Pon tu foto en datos.js</text>
        </svg>`,
      estrellas: `
        <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1f315c"/>
              <stop offset="100%" stop-color="#48639c"/>
            </linearGradient>
          </defs>
          <rect width="320" height="260" fill="url(#bg5)"/>
          <circle cx="65" cy="58" r="2.5" fill="#fff"/>
          <circle cx="120" cy="40" r="2" fill="#ffe699"/>
          <circle cx="245" cy="52" r="3" fill="#fff"/>
          <circle cx="270" cy="105" r="2" fill="#ffe699"/>
          <circle cx="48" cy="128" r="2" fill="#fff"/>
          <text x="160" y="132" text-anchor="middle" font-size="52">🌙✨</text>
          <path d="M0 212 Q160 185 320 212 L320 260 L0 260 Z" fill="#15213d"/>
          <text x="160" y="242" text-anchor="middle" fill="#d7e3fc" font-family="Nunito, sans-serif" font-size="12" font-weight="700">Pon tu foto en datos.js</text>
        </svg>`,
      invierno: `
        <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="260" fill="#fce4ec"/>
          <circle cx="160" cy="120" r="76" fill="#fffdf9" stroke="#f8bbd0" stroke-width="4"/>
          <text x="160" y="136" text-anchor="middle" font-size="52">🎄❤️</text>
          <text x="64" y="64" font-size="22">❄️</text>
          <text x="242" y="72" font-size="22">✨</text>
          <text x="160" y="236" text-anchor="middle" fill="#ad4b6c" font-family="Nunito, sans-serif" font-size="12" font-weight="700">Pon tu foto en datos.js</text>
        </svg>`
    };

    return escenas[tipo] || escenas.invierno;
  }

  // --------------------------------------------------------------------------
  // 5. GALERÍA POLAROID 3D + VISOR DE FOTO COMPLETA + FILTROS + ME ENCANTA
  // --------------------------------------------------------------------------
  const likesGuardados = new Set();
  let visorOverlay = null;

  function abrirVisorFoto(src, titulo) {
    if (!src) return;
    if (!visorOverlay) {
      visorOverlay = document.createElement("div");
      visorOverlay.className = "visor-foto-overlay";
      visorOverlay.setAttribute("role", "dialog");
      visorOverlay.setAttribute("aria-modal", "true");
      visorOverlay.innerHTML = `
        <div class="visor-foto-marco">
          <button type="button" class="visor-foto-cerrar" aria-label="Cerrar foto">✕</button>
          <img src="" alt="" />
          <p class="visor-foto-caption"></p>
        </div>
      `;
      document.body.appendChild(visorOverlay);

      visorOverlay.addEventListener("click", (e) => {
        if (e.target === visorOverlay || e.target.closest(".visor-foto-cerrar")) {
          visorOverlay.classList.remove("activo");
        }
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && visorOverlay.classList.contains("activo")) {
          visorOverlay.classList.remove("activo");
        }
      });
    }

    const imgEl = visorOverlay.querySelector("img");
    const capEl = visorOverlay.querySelector(".visor-foto-caption");
    imgEl.src = src;
    imgEl.alt = titulo || "Recuerdo";
    capEl.textContent = titulo || "";
    visorOverlay.classList.add("activo");
  }

  function renderizarPolaroids(filtro = "todos") {
    const galeria = document.getElementById("galeria-polaroids");
    if (!galeria || !Array.isArray(datos.recuerdos)) return;

    const lista =
      filtro === "todos"
        ? datos.recuerdos
        : datos.recuerdos.filter((r) => r.categoria === filtro);

    galeria.innerHTML = lista
      .map((recuerdo) => {
        const claseCinta = `washi-${recuerdo.cinta || "rosa"}`;
        const tieneFoto = Boolean(recuerdo.foto && recuerdo.foto.trim() !== "");
        const esLiked = likesGuardados.has(recuerdo.id);

        const rutaSegura = escaparHTML(recuerdo.foto);
        const tituloSeguro = escaparHTML(recuerdo.titulo);

        const contenidoVisual = tieneFoto
          ? `
            <img class="polaroid-foto-fondo" src="${rutaSegura}" alt="" aria-hidden="true" loading="lazy" />
            <img class="polaroid-foto-principal" src="${rutaSegura}" alt="${tituloSeguro}" loading="lazy" />
            <button type="button" class="polaroid-btn-zoom" data-zoom-src="${rutaSegura}" data-zoom-titulo="${tituloSeguro}" title="Ver foto en grande" aria-label="Ampliar foto ${tituloSeguro}">🔍</button>
          `
          : `<div class="polaroid-ilustracion">${obtenerIlustracionSVG(recuerdo.ilustracion)}</div>`;

        return `
          <div class="polaroid-escena" data-id="${recuerdo.id}">
            <div class="washi-tape ${claseCinta}" aria-hidden="true"></div>
            <div class="polaroid-tarjeta" tabindex="0" role="button" aria-label="Voltear recuerdo ${escaparHTML(recuerdo.titulo)}">
              <!-- FRENTE DE LA POLAROID -->
              <div class="polaroid-cara polaroid-frente">
                <div class="polaroid-marco-foto">
                  ${contenidoVisual}
                  <span class="polaroid-mes-badge">${escaparHTML(recuerdo.mes)}</span>
                  <span class="polaroid-sticker">${recuerdo.sticker || "💖"}</span>
                </div>
                <div class="polaroid-pie">
                  <div>
                    <h3 class="polaroid-titulo">${escaparHTML(recuerdo.titulo)}</h3>
                    <p class="polaroid-frase">${escaparHTML(recuerdo.fraseFrente)}</p>
                  </div>
                  <span class="polaroid-pista-giro">↻ Toca para leer nuestra nota</span>
                </div>
              </div>

              <!-- REVERSO DE LA POLAROID -->
              <div class="polaroid-cara polaroid-reverso">
                <div class="reverso-fecha-lugar">
                  <span>📅 ${escaparHTML(recuerdo.fecha)}</span>
                  <span>📍 ${escaparHTML(recuerdo.lugar || "")}</span>
                </div>
                <p class="reverso-historia">“${escaparHTML(recuerdo.mensajeReverso)}”</p>
                <div class="reverso-acciones">
                  <button type="button" class="btn-me-encanta ${esLiked ? "liked" : ""}" data-like-id="${recuerdo.id}">
                    ${esLiked ? "💖 ¡Mi favorito!" : "🤍 Me encanta"}
                  </button>
                  <span class="volver-frente">↺ Volver a foto</span>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Si una ruta de foto falla, mostrar ilustración SVG automáticamente
    galeria.querySelectorAll(".polaroid-marco-foto .polaroid-foto-principal").forEach((img) => {
      img.addEventListener("error", () => {
        const escena = img.closest(".polaroid-escena");
        const idRecuerdo = Number(escena?.getAttribute("data-id"));
        const recuerdo = lista.find((r) => r.id === idRecuerdo);
        const contenedor = img.parentElement;
        if (contenedor) {
          contenedor.querySelectorAll("img, .polaroid-btn-zoom").forEach((el) => el.remove());
          contenedor.insertAdjacentHTML(
            "afterbegin",
            `<div class="polaroid-ilustracion">${obtenerIlustracionSVG(recuerdo?.ilustracion)}</div>`
          );
        }
      });
    });

    // Botón lupa para abrir foto completa en grande sin voltear la Polaroid
    galeria.querySelectorAll(".polaroid-btn-zoom").forEach((btnZoom) => {
      btnZoom.addEventListener("click", (e) => {
        e.stopPropagation();
        abrirVisorFoto(
          btnZoom.getAttribute("data-zoom-src"),
          btnZoom.getAttribute("data-zoom-titulo")
        );
      });
    });

    // Evento para voltear la Polaroid al hacer clic (o con Enter/Espacio)
    galeria.querySelectorAll(".polaroid-escena").forEach((escena) => {
      const tarjeta = escena.querySelector(".polaroid-tarjeta");
      escena.addEventListener("click", (e) => {
        if (e.target.closest(".btn-me-encanta") || e.target.closest(".polaroid-btn-zoom")) return;
        tarjeta.classList.toggle("volteada");
      });

      tarjeta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          tarjeta.classList.toggle("volteada");
        }
      });
    });

    // Botón "Me encanta" en el reverso
    galeria.querySelectorAll(".btn-me-encanta").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(btn.getAttribute("data-like-id"));
        const rect = btn.getBoundingClientRect();

        if (likesGuardados.has(id)) {
          likesGuardados.delete(id);
          btn.classList.remove("liked");
          btn.textContent = "🤍 Me encanta";
        } else {
          likesGuardados.add(id);
          btn.classList.add("liked");
          btn.textContent = "💖 ¡Mi favorito!";
          lanzarParticulas({
            x: rect.left + rect.width / 2,
            y: rect.top,
            cantidad: 22,
            emojis: ["💖", "❤️", "✨", "🥰"]
          });
        }
      });
    });
  }

  function inicializarFiltrosPolaroid() {
    const botones = document.querySelectorAll(".btn-filtro");
    botones.forEach((btn) => {
      btn.addEventListener("click", () => {
        botones.forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");
        renderizarPolaroids(btn.getAttribute("data-filtro"));
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. TRIVIA INTERACTIVA
  // --------------------------------------------------------------------------
  let indiceTrivia = 0;
  let puntajeTrivia = 0;
  let respondidaActual = false;

  function renderizarPreguntaTrivia() {
    const contenedor = document.getElementById("trivia-contenido");
    const preguntas = datos.trivia || [];
    if (!contenedor || preguntas.length === 0) return;

    if (indiceTrivia >= preguntas.length) {
      mostrarResultadoTrivia(contenedor, preguntas.length);
      return;
    }

    respondidaActual = false;
    const item = preguntas[indiceTrivia];
    const porcentaje = Math.round(((indiceTrivia + 1) / preguntas.length) * 100);

    contenedor.innerHTML = `
      <div class="trivia-progreso-barra">
        <div class="trivia-progreso-relleno" style="width: ${porcentaje}%"></div>
      </div>
      <div class="trivia-meta">
        <span>Pregunta ${indiceTrivia + 1} de ${preguntas.length}</span>
        <span>Aciertos: ${puntajeTrivia} 💖</span>
      </div>
      <h3 class="trivia-pregunta">${escaparHTML(item.pregunta)}</h3>
      <div class="trivia-opciones">
        ${item.opciones
          .map(
            (op, idx) => `
            <button type="button" class="btn-opcion-trivia" data-idx="${idx}">
              ${escaparHTML(op)}
            </button>
          `
          )
          .join("")}
      </div>
      <div id="trivia-feedback" class="trivia-feedback"></div>
      <div class="trivia-acciones">
        <button type="button" id="btn-siguiente-trivia" class="btn-primario" style="display: none;">
          ${indiceTrivia + 1 === preguntas.length ? "Ver nuestro resultado ✨" : "Siguiente pregunta →"}
        </button>
      </div>
    `;

    const botonesOpcion = contenedor.querySelectorAll(".btn-opcion-trivia");
    const cajaFeedback = document.getElementById("trivia-feedback");
    const btnSiguiente = document.getElementById("btn-siguiente-trivia");

    botonesOpcion.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (respondidaActual) return;
        respondidaActual = true;

        const seleccion = Number(btn.getAttribute("data-idx"));
        const esCorrecta = seleccion === item.correcta;

        botonesOpcion.forEach((b, i) => {
          b.disabled = true;
          if (i === item.correcta) {
            b.classList.add("correcta");
          } else if (i === seleccion) {
            b.classList.add("incorrecta");
          }
        });

        if (esCorrecta) {
          puntajeTrivia++;
          cajaFeedback.textContent = item.mensajeAcierto;
          const rect = e.currentTarget.getBoundingClientRect();
          lanzarParticulas({
            x: rect.left + rect.width / 2,
            y: rect.top,
            cantidad: 22,
            emojis: ["🎉", "💖", "✨", "🥳"]
          });
        } else {
          cajaFeedback.textContent = item.mensajeFallo;
        }

        cajaFeedback.classList.add("visible");
        btnSiguiente.style.display = "inline-flex";
      });
    });

    btnSiguiente.addEventListener("click", () => {
      indiceTrivia++;
      renderizarPreguntaTrivia();
    });
  }

  function mostrarResultadoTrivia(contenedor, total) {
    const esPerfecto = puntajeTrivia === total;
    const mensajeFinal = esPerfecto
      ? "¡Puntaje perfecto! Te sabes nuestra historia de memoria. Te ganaste mil besos extra y todos los cupones de abajo 🥰🏆"
      : "¡Nos complementamos increíble! Lo mejor es que tenemos todo el próximo año para seguir creando recuerdos inolvidables 💕✨";

    contenedor.innerHTML = `
      <div class="trivia-resultado-final">
        <div class="trivia-trofeo">${esPerfecto ? "🏆💖" : "🥰✨"}</div>
        <h3 class="trivia-puntaje-grande">¡Acertaste ${puntajeTrivia} de ${total}!</h3>
        <p style="color: var(--ink-soft); max-width: 480px; margin: 0 auto 24px; font-size: 1.05rem;">
          ${escaparHTML(mensajeFinal)}
        </p>
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <a href="#sorpresas" class="btn-primario">🎁 Ir a rascar mis cupones</a>
          <button type="button" id="btn-reiniciar-trivia" class="btn-secundario">↻ Jugar otra vez</button>
        </div>
      </div>
    `;

    const rect = contenedor.getBoundingClientRect();
    lanzarParticulas({
      x: rect.left + rect.width / 2,
      y: rect.top + 80,
      cantidad: 42,
      emojis: ["🏆", "💖", "✨", "🎉", "❤️"]
    });

    document.getElementById("btn-reiniciar-trivia").addEventListener("click", () => {
      indiceTrivia = 0;
      puntajeTrivia = 0;
      renderizarPreguntaTrivia();
    });
  }

  // --------------------------------------------------------------------------
  // 7. RASCA Y GANA EN CANVAS + SOBRES SECRETOS ("ÁBRELO CUANDO...")
  // --------------------------------------------------------------------------
  function renderizarCuponesRasca() {
    const contenedor = document.getElementById("contenedor-cupones");
    if (!contenedor || !Array.isArray(datos.cuponesRasca)) return;

    contenedor.innerHTML = datos.cuponesRasca
      .map(
        (cupon, idx) => `
        <article class="tarjeta-rasca">
          <div class="rasca-encabezado">
            <span class="rasca-etiqueta">${escaparHTML(cupon.etiqueta)}</span>
            <button type="button" class="btn-revelar-rapido" data-revelar="${idx}">
              Revelar ya ✨
            </button>
          </div>
          <div class="rasca-area" id="rasca-area-${idx}">
            <div class="rasca-premio-contenido">
              <span class="rasca-icono">${cupon.icono || "🎁"}</span>
              <h3 class="rasca-titulo-premio">${escaparHTML(cupon.premio)}</h3>
              <p class="rasca-detalle-premio">${escaparHTML(cupon.detalle)}</p>
              <span class="rasca-codigo">CÓDIGO: ${escaparHTML(cupon.codigo)}</span>
            </div>
            <canvas class="rasca-canvas" id="rasca-canvas-${idx}" aria-label="Área para rascar cupón ${idx + 1}"></canvas>
          </div>
        </article>
      `
      )
      .join("");

    datos.cuponesRasca.forEach((_, idx) => {
      inicializarCanvasRasca(idx);
    });
  }

  function inicializarCanvasRasca(idx) {
    const area = document.getElementById(`rasca-area-${idx}`);
    const canvas = document.getElementById(`rasca-canvas-${idx}`);
    const btnRevelar = document.querySelector(`[data-revelar="${idx}"]`);
    if (!area || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let rascando = false;
    let yaRevelado = false;
    let conteoTrazos = 0;

    function pintarCapaMetalica() {
      if (yaRevelado) return;
      const rect = area.getBoundingClientRect();
      canvas.width = Math.max(240, Math.floor(rect.width));
      canvas.height = Math.max(170, Math.floor(rect.height));

      // Degradado dorado / oro rosa tipo boleto rasca y gana
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#f3c68f");
      grad.addColorStop(0.35, "#fbe0b8");
      grad.addColorStop(0.68, "#e7a99b");
      grad.addColorStop(1, "#f4c995");

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Patrón sutil de estrellitas decorativas sobre la capa
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      for (let x = 18; x < canvas.width; x += 34) {
        for (let y = 18; y < canvas.height; y += 34) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Texto de instrucción centrado
      ctx.fillStyle = "#5c3b28";
      ctx.font = "800 17px Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✨ Rasca aquí con amor ✨", canvas.width / 2, canvas.height / 2 - 10);

      ctx.font = "700 13px Nunito, sans-serif";
      ctx.fillStyle = "rgba(92, 59, 40, 0.78)";
      ctx.fillText("(Desliza tu mouse o tu dedo)", canvas.width / 2, canvas.height / 2 + 16);
    }

    pintarCapaMetalica();

    window.addEventListener("resize", () => {
      if (!yaRevelado && conteoTrazos === 0) {
        pintarCapaMetalica();
      }
    });

    function obtenerPosicion(evento) {
      const rect = canvas.getBoundingClientRect();
      const clienteX = evento.touches ? evento.touches[0].clientX : evento.clientX;
      const clienteY = evento.touches ? evento.touches[0].clientY : evento.clientY;
      return {
        x: ((clienteX - rect.left) / rect.width) * canvas.width,
        y: ((clienteY - rect.top) / rect.height) * canvas.height
      };
    }

    function rascarEn(x, y) {
      if (yaRevelado) return;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      conteoTrazos++;
      if (conteoTrazos % 10 === 0) {
        verificarPorcentajeRascado();
      }
    }

    function verificarPorcentajeRascado() {
      if (yaRevelado) return;
      const datosImg = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparentes = 0;
      const pasoMuestreo = 16; // Muestreo ligero cada 4 píxeles
      const totalMuestras = Math.floor(datosImg.length / pasoMuestreo);

      for (let i = 3; i < datosImg.length; i += pasoMuestreo) {
        if (datosImg[i] < 128) transparentes++;
      }

      if (transparentes / totalMuestras > 0.45) {
        completarRevelado();
      }
    }

    function completarRevelado() {
      if (yaRevelado) return;
      yaRevelado = true;
      canvas.classList.add("revelado");
      if (btnRevelar) {
        btnRevelar.textContent = "¡Desbloqueado! 🎉";
        btnRevelar.disabled = true;
      }
      const rect = area.getBoundingClientRect();
      lanzarParticulas({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        cantidad: 28,
        emojis: ["🎁", "✨", "💖", "🎉"]
      });
    }

    // Eventos Mouse
    canvas.addEventListener("mousedown", (e) => {
      rascando = true;
      const pos = obtenerPosicion(e);
      rascarEn(pos.x, pos.y);
    });
    window.addEventListener("mousemove", (e) => {
      if (!rascando) return;
      const pos = obtenerPosicion(e);
      rascarEn(pos.x, pos.y);
    });
    window.addEventListener("mouseup", () => {
      if (rascando) {
        rascando = false;
        verificarPorcentajeRascado();
      }
    });

    // Eventos Touch (Celular)
    canvas.addEventListener(
      "touchstart",
      (e) => {
        rascando = true;
        const pos = obtenerPosicion(e);
        rascarEn(pos.x, pos.y);
      },
      { passive: true }
    );
    canvas.addEventListener(
      "touchmove",
      (e) => {
        if (!rascando) return;
        e.preventDefault();
        const pos = obtenerPosicion(e);
        rascarEn(pos.x, pos.y);
      },
      { passive: false }
    );
    canvas.addEventListener("touchend", () => {
      rascando = false;
      verificarPorcentajeRascado();
    });

    if (btnRevelar) {
      btnRevelar.addEventListener("click", completarRevelado);
    }
  }

  function renderizarSobresSecretos() {
    const contenedor = document.getElementById("contenedor-sobres");
    if (!contenedor || !Array.isArray(datos.capsulasSecretas)) return;

    contenedor.innerHTML = datos.capsulasSecretas
      .map(
        (cap) => `
        <article class="sobre-capsula" tabindex="0" role="button" aria-expanded="false">
          <div class="sobre-cabecera">
            <h4 class="sobre-titulo">${escaparHTML(cap.titulo)}</h4>
            <span class="sobre-sello-lacre" aria-hidden="true">${cap.sello || "💌"}</span>
          </div>
          <p class="sobre-estado-hint">Toca el sello para abrir el sobre ✨</p>
          <div class="sobre-mensaje-interno">
            “${escaparHTML(cap.mensaje)}”
          </div>
        </article>
      `
      )
      .join("");

    contenedor.querySelectorAll(".sobre-capsula").forEach((sobre) => {
      function alternarSobre(e) {
        const estabaAbierto = sobre.classList.contains("abierto");
        sobre.classList.toggle("abierto");
        sobre.setAttribute("aria-expanded", String(!estabaAbierto));

        if (!estabaAbierto) {
          const rect = sobre.getBoundingClientRect();
          lanzarParticulas({
            x: rect.right - 35,
            y: rect.top + 35,
            cantidad: 16,
            emojis: ["💌", "✨", "💕"]
          });
        }
      }

      sobre.addEventListener("click", alternarSobre);
      sobre.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          alternarSobre(e);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 8. RESALTADO ACTIVO EN LA BARRA DE NAVEGACIÓN AL HACER SCROLL
  // --------------------------------------------------------------------------
  function inicializarScrollSpy() {
    const secciones = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-link");
    const contenedorNav = document.querySelector(".nav-capsula");

    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            const id = entrada.target.getAttribute("id");
            links.forEach((link) => {
              const esActivo = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("activo", esActivo);
              if (esActivo && contenedorNav && contenedorNav.scrollWidth > contenedorNav.clientWidth) {
                const desplazamiento =
                  link.offsetLeft - contenedorNav.clientWidth / 2 + link.clientWidth / 2;
                contenedorNav.scrollTo({ left: Math.max(0, desplazamiento), behavior: "smooth" });
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    secciones.forEach((sec) => obs.observe(sec));
  }

  // Utilidades seguras
  function asignarTexto(id, texto) {
    const el = document.getElementById(id);
    if (el && typeof texto === "string") {
      el.textContent = texto;
    }
  }

  function escaparHTML(texto) {
    if (texto === null || texto === undefined) return "";
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // --------------------------------------------------------------------------
  // INICIALIZACIÓN GENERAL
  // --------------------------------------------------------------------------
  inicializarTextosPrincipales();
  iniciarContadorTiempo();
  renderizarEstadisticas();
  renderizarPolaroids("todos");
  inicializarFiltrosPolaroid();
  renderizarPreguntaTrivia();
  renderizarCuponesRasca();
  renderizarSobresSecretos();
  inicializarScrollSpy();
})();

