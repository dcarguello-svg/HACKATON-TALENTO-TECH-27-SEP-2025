
import { Specialty, Regimen, Gender, Appointment, SymptomReport } from './types';

export const SPECIALTIES: Specialty[] = Object.values(Specialty);
export const REGIMENES: Regimen[] = Object.values(Regimen);
export const GENDERS: Gender[] = Object.values(Gender);

// --- Mock Data Generation ---

const getRandomElement = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const generateRandomDate = (start: Date, end: Date): Date => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

export const generateMockAppointments = (count: number): Appointment[] => {
  const appointments: Appointment[] = [];
  const now = new Date();
  const oneYearAgo = new Date(new Date().setFullYear(now.getFullYear() - 1));

  for (let i = 0; i < count; i++) {
    const randomDate = generateRandomDate(oneYearAgo, now);
    appointments.push({
      id: `apt_${i + 1}`,
      specialty: getRandomElement(SPECIALTIES),
      date: randomDate.toISOString().split('T')[0],
      time: `${String(Math.floor(Math.random() * 10) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 4) * 15).padStart(2, '0')}`,
      regimen: getRandomElement(REGIMENES),
      entityCode: `E${String(Math.floor(Math.random() * 5) + 1).padStart(3, '0')}`,
      entityName: `Entidad Promotora ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`,
      dob: `${1960 + Math.floor(Math.random() * 40)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      gender: getRandomElement(GENDERS),
      city: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla'][Math.floor(Math.random() * 4)],
    });
  }
  return appointments;
};

export const generateMockSymptomReports = (count: number): SymptomReport[] => {
    const reports: SymptomReport[] = [];
    const now = new Date();
    const oneYearAgo = new Date(new Date().setFullYear(now.getFullYear() - 1));
    const symptomsList = [
      "Fiebre, tos, dolor de garganta",
      "Dolor de cabeza, mareos",
      "Problemas estomacales, náuseas",
      "Dolores musculares",
      "Alergias, estornudos",
      "Tos seca, dificultad para respirar"
    ];

    for (let i = 0; i < count; i++) {
        const randomDate = generateRandomDate(oneYearAgo, now);
        let symptoms = getRandomElement(symptomsList);
        // Simulate seasonal symptoms
        const month = randomDate.getMonth();
        if (month >= 4 && month <= 7) { // Rainy season simulation
             if(Math.random() > 0.5) symptoms = "Tos seca, dificultad para respirar";
        }
        reports.push({
            id: `sym_${i + 1}`,
            symptoms,
            zone: ['Norte', 'Sur', 'Este', 'Oeste'][Math.floor(Math.random() * 4)],
            date: randomDate.toISOString().split('T')[0],
        });
    }
    return reports;
};

export const mockAppointments = generateMockAppointments(250);
export const mockSymptomReports = generateMockSymptomReports(100);
