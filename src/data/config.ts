import type { InvitacionConfig } from '../types/invitacion';

export const clienteMock: InvitacionConfig = {
  slug: 'AJ-wedding',
  adminPassword: 'aj2027',
  paquete: 'premium',
tema: {
    bg: '#f7f4eb',
    primary: '#3b3732',
    primaryHover: '#a69374',
    accent: '#c4a97d',
    text: '#3b3732',
    fondoUrl: '/Fondo.png',
    fondoTemplateUrl: '/FondoTemplate.png',
    divisorFloresUrl: '/flores-divisor.png',
    colorTextoPrincipal: '#3b3732',
    colorFrase: '#c4a97d',
    fuenteElegante: 'Cormorant Garamond',
    tamanoNombre: 'text-5xl',
    tamanoTitulo: 'text-2xl',
    iconos: {
      iglesia: '/iconos/IglesiaIcon.png',
      anillos: '/iconos/AnillosIcon.png',
      copas: '/iconos/CopasIcon.png',
      vestimenta: '/iconos/VestimentaInvitadosIcon.png',
    },
  },
  general: {
    nombre: 'Andrea & Julio',
    evento: 'Nuestra Boda',
    frase: 'La clave es disfrutar cada momento',
    fechaIso: '2027-04-24T17:00:00',
    fechaTexto: '24 de Abril de 2027',
    fechaLimite: '2027-04-10',
  },
  musica: {
    titulo: 'Dios bendiga nuestro amor',
    url: '/musica.mp3',
  },
  media: {
    fotoHero: '/AJ-wedding.png',
    galeria: Array.from(
      { length: 16 },
      (_, i) => `/sesionFotos/foto-${i + 1}.jpeg`
    ),
    cancionUrl: '/musica.mp3',
  },
  ceremonia: {
    lugar: 'Parroquia Nuestra Señora de Guadalupe',
    direccion: 'MARIA TERESA DE, Madre Teresa de Calcuta 2721, Los Misioneros, 85134 Cdad. Obregón, Son.',
    hora: '9:00 PM',
    googleMapsUrl:
      'https://www.google.com/maps/place/Jardin+Duland./@27.5007148,-109.9800002,17z/data=!3m1!4b1!4m6!3m5!1s0x86c83f04fb64954f:0x62b2a9dace2d9151!8m2!3d27.5007101!4d-109.9774199!16s%2Fg%2F11rc80kynh?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D',
  },
  ceremoniaCivil: {
    lugar: 'Jardin Duland',
    direccion: 'MARIA TERESA DE, Madre Teresa de Calcuta 2721, Los Misioneros, 85134 Cdad. Obregón, Son.',
    hora: '8:00 PM',
    googleMapsUrl:
      'https://www.google.com/maps/place/Jardin+Duland./@27.5007148,-109.9800002,17z/data=!3m1!4b1!4m6!3m5!1s0x86c83f04fb64954f:0x62b2a9dace2d9151!8m2!3d27.5007101!4d-109.9774199!16s%2Fg%2F11rc80kynh?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D',
  },
  recepcion: {
    lugar: 'Quinta Flor',
    direccion: 'C. Francisco I. Madero 150, Benito Juárez, 85060 Cdad. Obregón, Son.',
    hora: '21:00 hrs',
    googleMapsUrl:
      'https://maps.google.com/?q=Quinta+Flor+Ciudad+Obregon',
  },
  dressCode: {
    tipo: 'FORMAL / ELEGANTE',
    nota: 'Agradecemos su presencia en esta ocasión tan especial. Les pedimos evitar el color blanco, reservado exclusivamente para la novia.',
  },
  regalos: {
    tiendas: [],
    banco: {
      banco: 'BBVA',
      clabe: '4152314068503351',
      titular: 'Lourdes Andrea Osuna / Julio César Zavala',
    },
  },
  compartirFotos: {
    titulo: 'COMPARTE TUS FOTOS',
    descripcion:
      '¡Queremos ver la fiesta desde tus ojos! Escanea el código QR o toca el botón para subir tus fotos a nuestro álbum digital.',
    driveUrl:
      'https://drive.google.com/drive/folders/1b2K_iskIXreoGD5l4QyZ_lrhwJOFnZtr?usp=sharing',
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
    accesoOrganizador: true,
  },
  contactoDesarrollador: {
    telefono: '6441565045',
    instagramUrl: 'https://www.instagram.com/ateliers_julian/',
    instagramUser: '@ateliers_julian',
    mensajeWhatsApp: '¡Hola! Me interesa cotizar una invitación digital.',
  },
};

export default clienteMock;