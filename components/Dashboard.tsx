
import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockAppointments, mockSymptomReports } from '../constants';
import { analyzeHealthData } from '../services/geminiService';
import { Appointment } from '../types';


// Stat Card Component defined inside Dashboard
const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg flex items-center space-x-4">
        <div className="bg-primary-100 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-primary-900">{value}</p>
        </div>
    </div>
);

// Insight Card Component defined inside Dashboard
const InsightCard: React.FC<{ title: string; text: string; icon: React.ReactNode; color: string }> = ({ title, text, icon, color }) => (
    <div className={`bg-white p-6 rounded-xl shadow-lg border-l-4 ${color}`}>
        <div className="flex items-start space-x-4">
            <div className="text-primary-700">{icon}</div>
            <div>
                <h3 className="font-bold text-lg text-primary-900">{title}</h3>
                <p className="text-gray-600 mt-1">{text}</p>
            </div>
        </div>
    </div>
);

const Dashboard: React.FC = () => {
    
    // --- Data Processing for Charts ---
    const appointmentByMonth = useMemo(() => {
        const monthCounts: { [key: string]: number } = {};
        mockAppointments.forEach(apt => {
            const month = new Date(apt.date).toLocaleString('default', { month: 'short', year: 'numeric' });
            if (!monthCounts[month]) {
                monthCounts[month] = 0;
            }
            monthCounts[month]++;
        });
        
        const sortedMonths = Object.keys(monthCounts).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
        
        return sortedMonths.map(month => ({
            name: month,
            citas: monthCounts[month]
        }));

    }, []);
    
    const appointmentsBySpecialty = useMemo(() => {
        const specialtyCounts: { [key: string]: number } = {};
        mockAppointments.forEach(apt => {
            if (!specialtyCounts[apt.specialty]) {
                specialtyCounts[apt.specialty] = 0;
            }
            specialtyCounts[apt.specialty]++;
        });
        
        return Object.entries(specialtyCounts)
            .map(([name, citas]) => ({ name, citas }))
            .sort((a, b) => b.citas - a.citas)
            .slice(0, 7); // Top 7
            
    }, []);

    // --- AI Analyzer State ---
    const [aiQuestion, setAiQuestion] = useState('');
    const [aiResponse, setAiResponse] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAiAnalysis = async () => {
        if (!aiQuestion.trim()) return;
        setIsAnalyzing(true);
        setAiResponse('');
        try {
            const dataToAnalyze = {
                appointments: mockAppointments.slice(0, 50), // Send a sample for performance
                symptomReports: mockSymptomReports.slice(0, 50),
            };
            const response = await analyzeHealthData(dataToAnalyze, aiQuestion);
            setAiResponse(response);
        } catch (error) {
            setAiResponse('Ocurrió un error al contactar el servicio de IA.');
        } finally {
            setIsAnalyzing(false);
        }
    };


    return (
        <div className="bg-slate-100 p-4 sm:p-6 lg:p-8 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-primary-900 mb-6">Dashboard de Gestión de Salud</h1>

                {/* --- Stat Cards Grid --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Citas Totales (Año)" value={mockAppointments.length} icon={<ChartIcon />} />
                    <StatCard title="Reportes de Síntomas" value={mockSymptomReports.length} icon={<ClipboardIcon />} />
                    <StatCard title="Especialidades Activas" value={new Set(mockAppointments.map(a => a.specialty)).size} icon={<CubeIcon />} />
                    <StatCard title="Disponibilidad Estimada" value="95%" icon={<SparklesIcon />} />
                </div>

                 {/* --- Charts Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h3 className="font-bold text-lg text-primary-900 mb-4">Picos de Demanda de Citas (Último Año)</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={appointmentByMonth}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" fontSize={12} />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="citas" stroke="#00897b" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                     <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h3 className="font-bold text-lg text-primary-900 mb-4">Distribución por Especialidad (Top 7)</h3>
                        <ResponsiveContainer width="100%" height={300}>
                           <BarChart data={appointmentsBySpecialty} layout="vertical" margin={{ left: 100 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis type="category" dataKey="name" width={150} fontSize={12} interval={0} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="citas" fill="#26a69a" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* --- Insights & AI --- */}
                 <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
                    <div className="lg:col-span-2 space-y-6">
                        <InsightCard 
                            title="Patrón Identificado"
                            text="Se observa un aumento del 30% en reportes de síntomas respiratorios durante la temporada de lluvias (Abr-Jul), sugiriendo la necesidad de campañas de prevención."
                            icon={<TrendingUpIcon />}
                            color="border-amber-400"
                        />
                        <InsightCard 
                            title="Previsión de Vacunación"
                            text="Se proyecta una demanda de 850 pacientes para la campaña de vacunación del próximo mes, basado en datos históricos y crecimiento poblacional."
                            icon={<CalendarIcon />}
                            color="border-sky-400"
                        />
                    </div>
                    <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-lg">
                        <h3 className="font-bold text-lg text-primary-900 mb-4 flex items-center">
                            <BrainIcon /> <span className="ml-2">Analista de Datos con IA (Gemini)</span>
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">Haz una pregunta en lenguaje natural sobre los datos de salud. Ejemplo: "¿Cuál es la especialidad más solicitada por el género femenino?"</p>
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={aiQuestion}
                                onChange={(e) => setAiQuestion(e.target.value)}
                                placeholder="Escribe tu pregunta aquí..."
                                className="flex-grow border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"
                            />
                            <button 
                                onClick={handleAiAnalysis}
                                disabled={isAnalyzing}
                                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-800 disabled:bg-gray-400"
                            >
                                {isAnalyzing ? 'Analizando...' : 'Preguntar'}
                            </button>
                        </div>
                         {aiResponse && (
                            <div className="mt-4 p-4 bg-primary-50 border border-primary-200 rounded-md">
                                <p className="text-primary-800">{aiResponse}</p>
                            </div>
                        )}
                    </div>
                 </div>
            </div>
        </div>
    );
};

// --- Icon Components ---
const ChartIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>);
const ClipboardIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>);
const CubeIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7l8 4" /></svg>);
const SparklesIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 17l-4 4-1.414-1.414a1 1 0 010-1.414L10 5l2.293-2.293a1 1 0 011.414 0z" /></svg>);
const TrendingUpIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>);
const CalendarIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>);
const BrainIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>);


export default Dashboard;
