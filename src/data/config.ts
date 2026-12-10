import type { InvitacionConfig } from '../types/invitacion';

export const clienteMock: InvitacionConfig = {
  slug: "AJ-wedding",
  adminPassword: "aj2027",
  paquete: "premium",
  tema: {
    bg: "#f8f9fa",
    primary: "#31496a",
    primaryHover: "#243750",
    accent: "#d9a362",
    text: "#1e293b",
    fondoUrl: "/Fondo.png",
    fondoTemplateUrl: "/FondoTemplate.png",
    footerTemplateUrl: "/footerTemplateXV.png",
    divisorFloresUrl: "/flores-divisor.png",
    colorTextoPrincipal: "#31496a",
    colorFrase: "#d9a362",
    fuenteElegante: "Cormorant Garamond",
    tamanoNombre: "text-5xl",
    tamanoTitulo: "text-2xl"
  },
  general: {
    nombre: "Andrea & Julio",
    evento: "Nuestra Boda",
    frase: "",
    fechaIso: "2027-04-24T17:00:00",
    fechaTexto: "24 de Abril de 2027",
    fechaLimite: "",
  },
  padres: {
    frasePadres: "",
    mama: "",
    papa: "",
    padrinos: []
  },
  media: {
    fotoHero: "/AJ-wedding.png",
    tiaraUrl: "/tiara.png",
    galeria: [
      "/sesionFotos/XV-2.png",
      "/sesionFotos/XV-3.png",
      "/sesionFotos/XV-4.png",
      "/sesionFotos/XV-5.png"
    ],
    cancionUrl: "/musica.mp3",
    videoUrl: ""
  },
  ceremonia: {
    lugar: "Parroquia Nuestra Señora de Guadalupe",
    direccion: "Calle 5 de Febrero 315, Centro, 85000 Cdad. Obregón, Son.",
    hora: "5:00 PM",
    googleMapsUrl: "https://maps.google.com/?q=Parroquia+Nuestra+Senora+de+Guadalupe+Ciudad+Obregon"
  },
  recepcion: {
    lugar: "Quinta Flor",
    direccion: "C. Francisco I. Madero 150, Benito Juárez, 85060 Cdad. Obregón, Son.",
    hora: "21:00 hrs"
  },
  dressCode: {
    tipo: "FORMAL / ELEGANTE",
    nota: "Familia: Vestimenta en negro. Exclusivo para la quinceañera: Azul y sus tonalidades."
  },
  regalos: {
    tiendas: [],
    banco: {
      banco: "BBVA",
      clabe: "4152314068503351",
      titular: "Lumi Flores Lara"
    }
  },
  compartirFotos: {
    titulo: "COMPARTE TUS FOTOS",
    descripcion: "¡Queremos ver la fiesta desde tus ojos! Escanea el código QR o toca el botón para subir tus fotos a nuestro álbum digital.",
    driveUrl: "https://drive.google.com/drive/folders/1b2K_iskIXreoGD5l4QyZ_lrhwJOFnZtr?usp=sharing"
  },
  modulos: {
    cuentaRegresiva: true,
    galeria: true,
    musica: true,
    video: false,
    mesaRegalos: true,
    rsvp: true,
    itinerario: true,
    compartirFotos: true,
    descargarListaCsv: true,
    accesoOrganizador: true
  },
  contactoDesarrollador: {
    telefono: "6441565045",
    instagramUrl: "https://www.instagram.com/ateliers_julian/",
    instagramUser: "@ateliers_julian",
    mensajeWhatsApp: "¡Hola! Me interesa cotizar una invitación digital."
  },
};

export default clienteMock;