import React, { useState, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { supabase } from '../supabase';

// Generate time slots from 09:00 to 00:00
const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
    "21:00", "21:30", "22:00", "22:30", "23:00", "23:30",
    "00:00"
];
const NewAppointment: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);

    const [appointments, setAppointments] = useState<any[]>([]);
    // Form States
    const [selectedTime, setSelectedTime] = useState<string>("");
    const [serviceName, setServiceName] = useState<string>('');
    const [price, setPrice] = useState<string>('');
    const [clientName, setClientName] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [notes, setNotes] = useState<string>('');

    // Fetch existing appointment if editing
    React.useEffect(() => {
        if (!id) return;

        const fetchAppointment = async () => {
            const { data, error } = await supabase
                .from('reservations')
                .select('*')
                .eq('id', id)
                .single();

            if (data) {
                setClientName(data.client_name || '');
                setServiceName(data.service_name || '');
                setPrice(data.price?.toString() || '');
                setPhone(data.client_phone || '');
                setNotes(data.notes || '');
                setSelectedTime(data.time);
            }
        };
        fetchAppointment();
    }, [id]);

    // Fetch today's appointments to calculate available slots
    React.useEffect(() => {
        const fetchAppointments = async () => {
            const dateStr = new Date().toISOString().split('T')[0];
            const { data } = await supabase
                .from('reservations')
                .select('*')
                .eq('date', dateStr);
            if (data) setAppointments(data);
        };
        fetchAppointments();
    }, []);

    const availableSlots = useMemo(() => {
        const occupiedTimes = appointments
            .filter(app => {
                // If editing, don't count the current appointment as "occupied" so it appears in the list
                if (isEditing && app.id === id) return false;
                return app.type !== 'available';
            })
            .map(app => app.time.substring(0, 5));

        return timeSlots.filter(time => !occupiedTimes.includes(time));
    }, [appointments, isEditing, id]);

    // Update selectedTime when slots load if empty and not editing
    React.useEffect(() => {
        if (!selectedTime && availableSlots.length > 0 && !isEditing) {
            setSelectedTime(availableSlots[0]);
        }
    }, [availableSlots, selectedTime, isEditing]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const dateStr = new Date().toISOString().split('T')[0];

        const appointmentData = {
            date: dateStr,
            time: selectedTime,
            service_name: serviceName,
            price: parseFloat(price),
            client_name: clientName,
            client_phone: phone,
            notes: notes,
            type: 'occupied',
            status: 'confirmed'
        };

        let result;

        if (isEditing && id) {
            result = await supabase
                .from('reservations')
                .update(appointmentData)
                .eq('id', id);
        } else {
            result = await supabase
                .from('reservations')
                .insert(appointmentData);
        }

        const { error } = result;

        if (error) {
            alert('Error al guardar: ' + error.message);
        } else {
            // alert(isEditing ? 'Cita actualizada' : `Cita creada para las ${selectedTime}`);
            navigate('/dashboard');
        }
    };

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark">
            <Sidebar />

            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Mobile Top Bar */}
                <div className="md:hidden flex items-center justify-between p-4 bg-background-dark border-b border-white/10">
                    <span className="text-white font-bold">ChocoBarber</span>
                    <button className="text-white">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 scroll-smooth">
                    <div className="mx-auto max-w-4xl">
                        <Link to="/dashboard" className="flex items-center gap-2 mb-6 text-white/50 text-sm w-fit group">
                            <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                            <span className="hover:text-white cursor-pointer transition-colors">Volver a Agenda</span>
                        </Link>

                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-white/10 pb-6">
                            <div>
                                <h2 className="text-white tracking-tight text-3xl md:text-4xl font-bold leading-tight mb-2">Nueva Cita</h2>
                                <p className="text-slate-400">Completa la información para reservar el espacio.</p>
                            </div>
                            <div className="flex h-10 shrink-0 items-center gap-x-2 rounded-full bg-primary/20 border border-primary/30 pl-3 pr-5">
                                <span className="material-symbols-outlined text-primary text-[20px]">event_available</span>
                                <p className="text-primary text-sm font-bold">
                                    {selectedTime ? `Slot: Hoy, ${selectedTime}` : 'Sin horarios disponibles'}
                                </p>
                            </div>
                        </div>

                        <form className="bg-surface-dark/50 rounded-2xl border border-white/5 p-6 md:p-8 shadow-xl" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                <div className="flex flex-col gap-2">
                                    <label className="text-white text-sm font-medium flex justify-between">
                                        Nombre del cliente
                                        <span className="text-primary text-xs">* Obligatorio</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            className="w-full rounded-lg bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder:text-white/20 h-12 pl-11 pr-4 transition-all outline-none"
                                            placeholder="Ej: Juan Pérez"
                                            required
                                            type="text"
                                            value={clientName}
                                            onChange={(e) => setClientName(e.target.value)}
                                        />
                                        <span className="material-symbols-outlined absolute left-3 top-3 text-white/30 pointer-events-none">person</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-white text-sm font-medium">Teléfono <span className="text-white/30 text-xs font-normal">(Opcional)</span></label>
                                    <div className="relative">
                                        <input
                                            className="w-full rounded-lg bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder:text-white/20 h-12 pl-11 pr-4 transition-all outline-none"
                                            placeholder="+34 600 000 000"
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                        />
                                        <span className="material-symbols-outlined absolute left-3 top-3 text-white/30 pointer-events-none">call</span>
                                    </div>
                                </div>

                                <div className="md:col-span-2 flex flex-col gap-3">
                                    <label className="text-white text-sm font-medium">Horario Disponible <span className="text-primary text-xs">*</span></label>
                                    <div className="relative">
                                        <select
                                            value={selectedTime}
                                            onChange={(e) => setSelectedTime(e.target.value)}
                                            className="w-full rounded-lg bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary text-white h-12 pl-11 pr-10 appearance-none outline-none cursor-pointer transition-all"
                                            required
                                        >
                                            <option value="" disabled>Selecciona una hora</option>
                                            {availableSlots.map((time) => (
                                                <option key={time} value={time}>
                                                    {time}
                                                </option>
                                            ))}
                                            {availableSlots.length === 0 && (
                                                <option value="" disabled>No hay horarios disponibles hoy</option>
                                            )}
                                        </select>
                                        <span className="material-symbols-outlined absolute left-3 top-3 text-white/30 pointer-events-none">schedule</span>
                                        <span className="material-symbols-outlined absolute right-3 top-3 text-white/30 pointer-events-none">expand_more</span>
                                    </div>
                                </div>

                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <label className="text-white text-sm font-medium">Servicio <span className="text-primary text-xs">*</span></label>
                                    <div className="relative">
                                        <input
                                            className="w-full rounded-lg bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder:text-white/20 h-12 pl-11 pr-4 transition-all outline-none"
                                            placeholder="Ej: Corte Degradado"
                                            value={serviceName}
                                            onChange={(e) => setServiceName(e.target.value)}
                                            required
                                            type="text"
                                        />
                                        <span className="material-symbols-outlined absolute left-3 top-3 text-white/30 pointer-events-none">content_cut</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-white text-sm font-medium">Precio Total (€)</label>
                                    <div className="relative">
                                        <input
                                            className="w-full rounded-lg bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary text-white font-bold placeholder:text-white/20 h-12 pl-11 pr-4 transition-all outline-none"
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            required
                                        />
                                        <span className="material-symbols-outlined absolute left-3 top-3 text-white/30 pointer-events-none">euro</span>
                                    </div>
                                </div>

                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <label className="text-white text-sm font-medium">Observaciones <span className="text-white/30 text-xs font-normal">(Opcional)</span></label>
                                    <textarea
                                        className="w-full rounded-lg bg-background-dark border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder:text-white/20 p-4 min-h-[120px] resize-none transition-all outline-none"
                                        placeholder="Preferencias del cliente, estilo de corte, alergias..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                    ></textarea>
                                </div>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-4 mt-8 pt-6 border-t border-white/10">
                                <Link to="/dashboard" className="w-full sm:w-auto text-center px-6 py-3 rounded-lg border border-white/20 text-white font-medium hover:bg-white/5 transition-colors focus:ring-2 focus:ring-white/20">
                                    Cancelar
                                </Link>
                                <button className="w-full sm:w-auto px-8 py-3 rounded-lg bg-primary text-background-dark font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2" type="submit">
                                    <span className="material-symbols-outlined text-[20px]">{isEditing ? 'save' : 'check'}</span>
                                    {isEditing ? 'Guardar Cambios' : 'Crear Cita'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default NewAppointment;