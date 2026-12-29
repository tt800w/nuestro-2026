// ============================================================================
// ✨ ARCHIVO DE PERSONALIZACIÓN DE TU ÁLBUM 2026 ✨
// ============================================================================
// ¡Hola! Aquí puedes cambiar TODOS los textos, fechas, fotos, preguntas y
// cupones sin tener que tocar el resto del código.
//
// 📸 ¿CÓMO PONER TUS PROPIAS FOTOS?
// 1. Guarda tus fotos dentro de la carpeta "fotos" (por ejemplo: "fotos/cita1.jpg").
// 2. En la sección de "recuerdos" más abajo, cambia el campo `foto` por la ruta
//    de tu imagen, por ejemplo: foto: "fotos/cita1.jpg"
// (Mientras no pongas una foto real, se mostrará una ilustración bonita de ejemplo).
// ============================================================================

window.DATOS_ALBUM = {
  // 1. DATOS PRINCIPALES Y PORTADA
  pareja: {
    tuNombre: "Pedro",
    nombrePareja: "Tatiana",
    tituloAlbum: "Nuestro 2026 Juntos",
    subtituloPortada: "Un pequeño álbum con mis momentos favoritos a tu lado, risas inevitables y todo lo que nos falta por vivir.",
    // Fecha en la que empezaron a salir o su fecha especial (Formato: AÑO-MES-DÍA T HORA:MINUTO:00)
    fechaInicio: "2026-06-13T00:00:00",
    etiquetaContador: "Tiempo construyendo nuestra historia",
  },

  // 2. ESTADÍSTICAS TIERNAS Y GRACIOSAS DEL AÑO (Notas adhesivas)
  estadisticas: [
    {
      icono: "🫂",
      numero: 1450,
      sufijo: "+",
      titulo: "Abrazos recargadores",
      detalle: "Y aun así me siguen pareciendo poquitos",
      colorNota: "#fff3b0" // Amarillo pastel
    },
    {
      icono: "😂",
      numero: 999,
      sufijo: " mil",
      titulo: "Ataques de risa",
      detalle: "Por chistes malos que solo nosotros entendemos",
      colorNota: "#d8f3dc" // Verde menta pastel
    },

  ],

  // 3. LÍNEA DE TIEMPO / POLAROIDS DEL AÑO
  // Al hacer clic en cada Polaroid, se voltea para mostrar el `mensajeReverso`!
  // Colores de cinta (washi tape) sugeridos: "rosa", "menta", "amarillo", "lavanda", "durazno"
  recuerdos: [
    {
      id: 1,
      mes: "Junio",
      fecha: "Junio 2026",
      categoria: "citas",
      titulo: "El dia que empezo esta aventura 🦥",
      foto: "fotos/junio.jpeg", // Ejemplo: "fotos/enero.jpg"
      ilustracion: "fuegos_artificiales",
      sticker: "🥂",
      cinta: "amarillo",
      fraseFrente: "Nuestro primer encuentro",
      mensajeReverso: "La primera vez que logramos coincidir y pasar tiempo juntos, desde ese día supe que este 2026 iba a ser inolvidable a tu lado.",
      lugar: "Finca de Ferreira"
    },
    {
      id: 2,
      mes: "Julio",
      fecha: "Julio 2026",
      categoria: "aventuras",
      titulo: "Aquella escapada improvisada 🚗",
      foto: "fotos/julio.jpeg", // Ejemplo: "fotos/marzo.jpg"
      ilustracion: "atardecer",
      sticker: "🏞️",
      cinta: "durazno",
      fraseFrente: "Perdidos pero felices",
      mensajeReverso: "Al inicio ibamos como 20 personas, pero terminamos yendo los necesarios y encontrarnos con este lugar tan bello y pasar tiempo de calidad juntos.",
      lugar: "Cascada La Rosa"
    },
    {
      id: 3,
      mes: "Septiembre",
      fecha: "Septiembre 2026",
      categoria: "comida",
      titulo: "Cumpleaños de mi Hermana 🎂",
      foto: "fotos/septiembre.jpeg", // Ejemplo: "fotos/mayo.jpg"
      ilustracion: "cafe",
      sticker: "🍔",
      cinta: "rosa",
      fraseFrente: "Barriga llena, corazón contento",
      mensajeReverso: "La primera vez que conociste y hablaste con tus suegros, fue muy lindo ver como estabas nerviosa por no saber que decir.",
      lugar: "El Menor"
    },
    {
      id: 4,
      mes: "Octubre",
      fecha: "Octubre 2026",
      categoria: "aventuras",
      titulo: "Nuestro primer viaje estando juntos 🏐",
      foto: "fotos/octubre.jpeg", // Ejemplo: "fotos/julio.jpg"
      ilustracion: "peliculas",
      sticker: "🚌",
      cinta: "lavanda",
      fraseFrente: "Una linda travesia",
      mensajeReverso: "Se que nuestro primer viaje realmente fue Yondo, pero Cundi me parecio mas memorable y fue cuando pasamos mas tiempo juntos.",
      lugar: "El Colegio"
    },
    {
      id: 5,
      mes: "Noviembre",
      fecha: "Noviembre 2026",
      categoria: "comida",
      titulo: "El dia que conociste a toda mi familia 🎁",
      foto: "fotos/noviembre.jpeg", // Ejemplo: "fotos/octubre.jpg"
      ilustracion: "estrellas",
      sticker: "🎉",
      cinta: "menta",
      fraseFrente: "Nerviosa como siempre",
      mensajeReverso: "Si te pusiste nerviosa cuando conociste a tus suegros ese dia fue peor jskj.",
      lugar: "Reunion familiar"
    },
    {
      id: 6,
      mes: "Diciembre",
      fecha: "Diciembre 2026",
      categoria: "citas",
      titulo: "Cerrando nuestro año 🎄",
      foto: "fotos/diciembre.jpeg", // Ejemplo: "fotos/diciembre.jpg"
      ilustracion: "invierno",
      sticker: "❤️",
      cinta: "rosa",
      fraseFrente: "Y vamos por muchos más...",
      mensajeReverso: "Mirar atrás y ver todo lo que crecimos, reímos y compartimos este año me hace la persona más afortunada. ¡Te amo!",
      lugar: "Juntos en Navidad"
    }
  ],

  // 4. TRIVIA INTERACTIVA: "¿CUÁNTO RECUERDAS DE NUESTRO AÑO?"
  // `correcta` es la posición de la respuesta correcta empezando desde 0 (0 = primera, 1 = segunda, 2 = tercera...)
  trivia: [
    {
      pregunta: "¿Qué es lo que SIEMPRE pasa cuando intentamos elegir qué comer?",
      opciones: [
        "Elegimos en 30 segundos como profesionales",
        "Decimos 'lo que tú quieras' durante media hora y pedimos lo de siempre",
        "Terminamos cocinando un platillo gourmet de 5 estrellas"
      ],
      correcta: 1,
      mensajeAcierto: "¡JAJAJA exacto! Nos conocemos demasiado bien 😂💖",
      mensajeFallo: "¡Ojalá! Sabes perfectamente que tardamos media hora diciendo 'lo que tú quieras' 🤭"
    },
    {
      pregunta: "¿Cuál fue uno de nuestros mejores planes caseros de este año?",
      opciones: [
        "Tarde de pelis, cobijita, comida rica y plática infinita",
        "Limpiar toda la casa a las 6:00 AM en silencio",
        "Estudiar matemáticas avanzadas sin descanso"
      ],
      correcta: 0,
      mensajeAcierto: "¡Obvio! No cambio esos planes contigo por nada del mundo 🥰",
      mensajeFallo: "¡Ey! ¿En qué universo? Claramente son nuestras tardes de pelis y cobijita 🍿"
    },
    {
      pregunta: "Si tuvieras que adivinar qué fue mi parte favorita de este 2026, ¿cuál sería?",
      opciones: [
        "Dormir hasta tarde los domingos",
        "El clima del año",
        "Haberlo compartido contigo en cada momento bueno y loco"
      ],
      correcta: 2,
      mensajeAcierto: "¡100% correcto! Tú hiciste que este año brillara distinto ✨❤️",
      mensajeFallo: "Pista: empieza con 'Haberlo compartido' y termina con 'contigo' 😘"
    },
    {
      pregunta: "¿Qué nos espera para el próximo año juntos?",
      opciones: [
        "Más viajes, más citas bonitas, más risas y mil recuerdos nuevos",
        "Aburrirnos (spoiler: imposible)",
        "Quedarnos sin temas de conversación"
      ],
      correcta: 0,
      mensajeAcierto: "¡SÍ! Y apenas estamos empezando nuestra lista de aventuras 🚀💕",
      mensajeFallo: "¡Imposible aburrirse contigo! Se vienen mil aventuras más ✨"
    }
  ],

  // 5. RASCA Y GANA: CUPONES ROMÁNTICOS (Se rascan con el mouse o el dedo)
  cuponesRasca: [
    {
      id: "cupon-1",
      etiqueta: "Cupón Secreto #1",
      icono: "🍽️",
      premio: "Vale por tu comida o postre favorito",
      detalle: "Sin preguntar '¿qué quieres comer?'. Yo invito, tú solo disfrutas.",
      codigo: "AMOR-DELICIOSO-2026"
    },
    {
      id: "cupon-2",
      etiqueta: "Cupón Secreto #2",
      icono: "🎬",
      premio: "Control total de la noche de pelis",
      detalle: "Tú eliges la película/serie + snacks incluidos + mimos ilimitados.",
      codigo: "CINE-VIP-CONTIGO"
    },
    {
      id: "cupon-3",
      etiqueta: "Cupón Secreto #3",
      icono: "💆✨",
      premio: "Comodín de mimos y masaje relajante",
      detalle: "Canjeable en cualquier día pesado sin fecha de vencimiento.",
      codigo: "MIMOS-INFINITOS"
    }
  ],

  // 6. CÁPSULAS / SOBRES SECRETOS ("Ábrelo cuando...")
  capsulasSecretas: [
    {
      titulo: "Ábrelo cuando quieras sonreír 😊",
      sello: "💛",
      mensaje: "Solo quería recordarte que tu sonrisa es mi lugar seguro favorito. Cada vez que te ríes a carcajadas me vuelvo a enamorar un poquito más de ti."
    },
    {
      titulo: "Ábrelo si tuviste un día pesado 🌧️",
      sello: "🫂",
      mensaje: "Respira hondo, mi amor. Eres increíble, capaz y fuerte. Aquí estoy yo para abrazarte todo el tiempo que necesites y escucharte siempre."
    },
    {
      titulo: "Ábrelo mirando hacia el 2027 🌟",
      sello: "✨",
      mensaje: "Si este año juntos fue así de bonito, no tienes idea de la ilusión que me hace todo lo que vamos a construir, viajar y vivir el próximo año."
    }
  ],

  // 7. NOTA / CARTA FINAL DEL ÁLBUM
  cartaFinal: {
    saludo: "Para mi persona favorita,",
    parrafos: [
      "Quise hacerte este pequeño rincón interactivo porque un año tan especial contigo merecía guardarse de una forma diferente.",
      "Primero que nada agradecerle a Dios por poder guiarnos en este camino e ir mejorando mutuamente para seguir juntos.", 
      "Y segundo agradecerte a ti por aparecer en mi vida demostrarme lo que es amar de verdad ayudarme a mejorar y quererme sin importar que.",
      "Este álbum tiene mis recuerdos favoritos de este año, pero mi recuerdo favorito siempre termina siendo el próximo que vamos a crear juntos."
    ],
    despedida: "Con todo mi corazón,",
    firma: "Tu persona que te quiere muchísimo ❤️"
  }
};

