// Referencias a elementos HTML
const videoCamara = document.getElementById('videoCamara');
const videoPubli = document.getElementById('videoPubli');
const publicidad = document.getElementById('publicidad');
const camara = document.getElementById('camara');
const mensaje = document.getElementById('mensaje');

// Variables de control
let ultimaDeteccion = 0;
const TIEMPO_SIN_PERSONA = 5000; // 5 segundos
let modoActual = "publicidad"; // publicidad o deteccion

// Inicializa la cámara y el detector de rostro
async function iniciarDeteccion() {
  const faceDetection = new FaceDetection({
    locateFile: (file) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4.1646425229/${file}`;
    }
  });

  faceDetection.setOptions({
    model: 'short', // más rápido
    minDetectionConfidence: 0.6
  });

  faceDetection.onResults(onResults);

  const camera = new Camera(videoCamara, {
    onFrame: async () => {
      await faceDetection.send({ image: videoCamara });
    },
    width: 1080,
    height: 1920
  });
  camera.start();
}

// Función que se ejecuta al detectar algo
function onResults(results) {
  const hayCara = results.detections && results.detections.length > 0;

  if (hayCara) {
    ultimaDeteccion = Date.now();
    if (modoActual === "publicidad") {
      mostrarCamara();
      modoActual = "deteccion";
    }
    mostrarMensajeMotivador();
  } else {
    if (modoActual === "deteccion" && Date.now() - ultimaDeteccion > TIEMPO_SIN_PERSONA) {
      mostrarPublicidad();
      modoActual = "publicidad";
    }
  }
}

// Mostrar la cámara en pantalla
function mostrarCamara() {
  publicidad.classList.add('oculto');
  camara.classList.remove('oculto');
}

// Volver a los videos publicitarios
function mostrarPublicidad() {
  camara.classList.add('oculto');
  publicidad.classList.remove('oculto');
}

// Mensajes motivacionales
function mostrarMensajeMotivador() {
  const frases = [
    "¡Te verías increíble con este producto!",
    "¡Atrévete a probar algo nuevo!",
    "¡Este estilo es para ti!",
    "¡Destaca con confianza!",
    "¡Inspírate y brilla!"
  ];
  const random = frases[Math.floor(Math.random() * frases.length)];
  mensaje.innerText = random;

  // Refrescar animación
  mensaje.style.opacity = 0;
  setTimeout(() => {
    mensaje.style.opacity = 1;
    mensaje.style.animation = "fadeIn 1s ease-in-out";
  }, 50);
}

// Inicia el sistema
iniciarDeteccion();
