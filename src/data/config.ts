import type { InvitacionConfig } from '../types/invitacion';

export const clienteMock: InvitacionConfig = {
  slug: "lia-xv",
  adminPassword: "gisel2026",
  paquete: "premium",
  tema: {
    bg: "#f8f9fa",
    primary: "#31496a",
    primaryHover: "#243750",
    accent: "#d9a362",
    text: "#1e293b",
    mainTemplateUrl: "/mainTemplateXV.png",
    fondoUrl: "/CVFondo.png",
    footerTemplateUrl: "/footerTemplateXV.png",
    colorTextoPrincipal: "#31496a",
    colorFrase: "#d9a362",
    fuenteElegante: "Cormorant Garamond",
    tamanoNombre: "text-5xl",
    tamanoTitulo: "text-2xl"
  },
  general: {
    nombre: "Gisel",
    evento: "MIS XV AÑOS",
    frase: "Hay momentos en la vida que son inolvidables...",
    fechaIso: "2026-11-27T16:00:00",
    fechaTexto: "27 de Noviembre de 2026",
    fechaLimite: "2026-11-26T23:59:59-07:00",
  },
  padres: {
    frasePadres: "Con la bendición de Dios y el amor de mis padres:",
    mama: "Lumi Flores Lara ",
    papa: "Luis Zamora Haros",
    padrinos: [
      {
        titulo: "Mis Padrinos",
        nombres: ["Padrino Uno", "Padrina Dos"]
      }
    ]
  },
  media: {
    fotoHero: "/mainTemplateXV.png",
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

// EXPORTACIÓN POR DEFECTO PARA EVITAR EL ERROR DE IMPORTACIÓN
export default clienteMock;