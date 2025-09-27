
import React, { useState } from 'react';
import { SPECIALTIES, REGIMENES, GENDERS } from '../constants';

const AppointmentForm: React.FC = () => {
    const [formState, setFormState] = useState({
        specialty: '',
        date: '',
        time: '',
        regimen: '',
        entityCode: '',
        entityName: '',
        dob: '',
        gender: '',
        city: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Here you would typically send the data to a server
        console.log("Appointment Data:", formState);
    };
    
    if (isSubmitted) {
        return (
             <div className="text-center p-8 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="text-2xl font-bold text-green-700">¡Cita Agendada!</h3>
                <p className="text-gray-600 mt-2">Hemos recibido tu solicitud. Recibirás una confirmación por correo electrónico en breve.</p>
                <button onClick={() => setIsSubmitted(false)} className="mt-6 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-800 transition">Agendar otra cita</button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="specialty" className="block text-sm font-medium text-gray-700">Especialidad</label>
                    <select id="specialty" name="specialty" onChange={handleChange} value={formState.specialty} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md">
                        <option value="">Seleccione una especialidad...</option>
                        {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="regimen" className="block text-sm font-medium text-gray-700">Régimen</label>
                    <select id="regimen" name="regimen" onChange={handleChange} value={formState.regimen} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md">
                        <option value="">Seleccione su régimen...</option>
                        {REGIMENES.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Fecha de la Cita</label>
                    <input type="date" id="date" name="date" onChange={handleChange} value={formState.date} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                <div>
                    <label htmlFor="time" className="block text-sm font-medium text-gray-700">Hora de la Cita</label>
                    <input type="time" id="time" name="time" onChange={handleChange} value={formState.time} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="entityCode" className="block text-sm font-medium text-gray-700">Código de la Entidad</label>
                    <input type="text" id="entityCode" name="entityCode" onChange={handleChange} value={formState.entityCode} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                 <div>
                    <label htmlFor="entityName" className="block text-sm font-medium text-gray-700">Nombre de la Entidad</label>
                    <input type="text" id="entityName" name="entityName" onChange={handleChange} value={formState.entityName} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label htmlFor="dob" className="block text-sm font-medium text-gray-700">Fecha de Nacimiento</label>
                    <input type="date" id="dob" name="dob" onChange={handleChange} value={formState.dob} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                <div>
                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Género</label>
                    <select id="gender" name="gender" onChange={handleChange} value={formState.gender} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md">
                         <option value="">Seleccione...</option>
                        {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">Ciudad de Residencia</label>
                    <input type="text" id="city" name="city" onChange={handleChange} value={formState.city} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
            </div>
            <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-primary hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-transform transform hover:scale-105">
                    Agendar Cita
                </button>
            </div>
        </form>
    );
};


const SymptomForm: React.FC = () => {
    const [symptoms, setSymptoms] = useState('');
    const [zone, setZone] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        console.log({symptoms, zone});
    }

    if(isSubmitted) {
        return (
            <div className="text-center p-8 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-700">¡Gracias por tu reporte!</h3>
                <p className="text-gray-600 mt-2">Tu información ayuda a los gestores de salud a entender mejor las necesidades de la comunidad.</p>
                <button onClick={() => {setIsSubmitted(false); setSymptoms(''); setZone('')}} className="mt-6 bg-secondary text-primary font-bold py-2 px-4 rounded-lg hover:bg-teal-300 transition">Enviar otro reporte</button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700">Síntomas Frecuentes</label>
                <textarea 
                    id="symptoms" 
                    name="symptoms" 
                    rows={4}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"
                    placeholder="Ej: Fiebre, tos, dolor de garganta..."
                ></textarea>
            </div>
             <div>
                <label htmlFor="zone" className="block text-sm font-medium text-gray-700">Zona / Barrio</label>
                <input 
                    type="text" 
                    id="zone" 
                    name="zone"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)} 
                    required 
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"
                    placeholder="Ej: Chapinero"
                />
            </div>
            <div>
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-md font-medium text-primary-900 bg-secondary hover:bg-teal-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition">
                    Reportar Síntomas
                </button>
            </div>
        </form>
    );
};

const UserView: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-3">
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                        <h2 className="text-3xl font-bold text-primary mb-6">Agendar Cita Médica</h2>
                        <AppointmentForm />
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                         <h2 className="text-3xl font-bold text-primary mb-6">Reporte Comunitario</h2>
                         <p className="text-gray-600 mb-6">Ayúdanos a identificar tendencias de salud en tu zona. Esta información es anónima.</p>
                        <SymptomForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserView;
