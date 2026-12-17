// src/types/invitacion.ts

export interface TemaConfig {
  bg: string;
  primary: string;
  primaryHover: string;
  accent: string;
  text: string;
  fondoUrl?: string;
  fondoTemplateUrl?: string;
  divisorFloresUrl?: string;
  footerTemplateUrl?: string;
  colorTextoPrincipal: string;
  colorFrase: string;
  fuenteElegante: string;
  tamanoNombre: string;
  tamanoTitulo: string;
  iconos?: IconosConfig;
}

export interface EventoInfo {
  lugar: string;
  direccion: string;
  hora: string;
  googleMapsUrl?: string;
}

export interface SobreConfig {
  mensajeSuperior?: string;
  titulo?: string;
  nombre?: string;
  inicialSello?: string;
  textoBoton?: string;
}

export interface PadresYPadrinosConfig {
  frasePadres?: string;
  mama?: string;
  papa?: string;
  padrinos?: {
    titulo?: string;
    nombres: string[];
  }[];
}

export interface CompartirFotosConfig {
  titulo?: string;
  subtitulo?: string;
  descripcion?: string;
  instruccion?: string;
  textoBoton?: string;
  driveUrl?: string;
  qrUrl?: string;
}

export interface MusicaConfig {
  titulo?: string;
  url?: string;
  artista?: string;
}

export interface ModulosConfig {
  cuentaRegresiva: boolean;
  galeria: boolean;
  musica?: boolean;
  video?: boolean;
  mesaRegalos: boolean;
  rsvp: boolean;
  itinerario?: boolean;
  compartirFotos?: boolean;
  descargarListaCsv?: boolean;
  accesoOrganizador?: boolean;
}

export interface ContactoDesarrolladorConfig {
  telefono: string;
  instagramUrl: string;
  instagramUser?: string;
  mensajeWhatsApp?: string;
}

export interface InvitacionConfig {
  slug: string;
  adminPassword?: string;
  paquete: string;
  tema: TemaConfig;
  general: {
    nombre: string;
    evento: string;
    frase: string;
    fechaIso: string;
    fechaTexto: string;
    fechaLimite?: string;
  };
  media: {
    fotoHero: string;
    tiaraUrl?: string;
    galeria: string[];
    cancionUrl: string;
    videoUrl?: string;
  };
  musica?: MusicaConfig;
  ceremonia?: EventoInfo;
  ceremoniaCivil?: EventoInfo;
  recepcion: EventoInfo;
  dressCode: {
    tipo: string;
    nota: string;
  };
  regalos: {
    tiendas: { nombre: string; url: string }[];
    banco: { banco: string; clabe: string; titular: string };
  };
  modulos: ModulosConfig;
  sobre?: SobreConfig;
  padres?: PadresYPadrinosConfig;
  compartirFotos?: CompartirFotosConfig;
  contactoDesarrollador?: ContactoDesarrolladorConfig;

}

export interface IconosConfig {
  iglesia?: string;
  anillos?: string;
  copas?: string;
  vestimenta?: string;
  regalos?: string;
  fotos?: string;
  rsvp?: string;
}