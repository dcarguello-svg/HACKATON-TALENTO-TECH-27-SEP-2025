
export enum Specialty {
  MEDICINA_GENERAL = "Medicina General",
  ODONTOLOGIA = "Odontología",
  IMAGENOLOGIA = "Imagenología",
  PYP = "Promoción y Prevención (PyP)",
  MEDICINA_INTERNA = "Medicina Interna",
  IMAGEN_ECO = "Imagen - Ecografía",
  IMAGEN_TOPOGRAFICA = "Imagen - Topografía",
  NUTRICIONISTA = "Nutricionista",
  OPTOMETRIA = "Optometría",
  HIGIENE_ORAL = "Higiene Oral",
  PEDIATRIA = "Pediatría",
  OFTALMOLOGIA = "Oftalmología",
  ORTOPEDIA = "Ortopedia",
  MEDICINA_GENERAL_OBSTETRICA = "Medicina General Obstétrica",
  CITOLOGIA = "Citología",
  PSICOLOGIA = "Psicología",
  CIRUGIA_GENERAL = "Cirugía General",
  IMAGENES_ELECTRO = "Imágenes - Electrodiagnóstico",
  GINECOLOGIA = "Ginecología",
  UROLOGIA = "Urología",
  ANESTESIOLOGIA = "Anestesiología",
  FISIOTERAPIA = "Fisioterapia",
  MEDICINA_GENERAL_PRIORITARIA = "Medicina General Prioritaria",
  GINECO_OBSTETRICIA = "Gineco-Obstetricia",
  IMAGEN_RX = "Imagen - Rayos X",
  POSTQUIRURGICO_CIRUGIA = "Postquirúrgico Cirugía",
  POSTQUIRURGICO_ORTOPEDIA = "Postquirúrgico Ortopedia",
  POSTQUIRURGICO_GINECOLOGIA = "Postquirúrgico Ginecología",
  MONITOREO = "Monitoreo",
  IMAGEN_TA_MAPA = "Imagen - TA Mapa",
  TRABAJO_SOCIAL = "Trabajo Social",
}

export enum Regimen {
  CONTRIBUTIVO = "Contributivo",
  SUBSIDIADO = "Subsidiado",
}

export enum Gender {
  MASCULINO = "Masculino",
  FEMENINO = "Femenino",
  OTRO = "Otro",
}

export interface Appointment {
  id: string;
  specialty: Specialty;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  regimen: Regimen;
  entityCode: string;
  entityName: string;
  dob: string;
  gender: Gender;
  city: string;
}

export interface SymptomReport {
  id: string;
  symptoms: string;
  zone: string;
  date: string; // YYYY-MM-DD
}

export interface User {
  username: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
}
