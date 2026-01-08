import React, { useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Appointment } from '../types';
import { supabase } from '../supabase';

// Full schedule time slots from 09:00 to 00:00
const fullTimeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
    "21:00", "21:30", "22:00", "22:30", "23:00", "23:30",
    "00:00"
];

const formatTimeDisplay = (time24: string) => {
    const [hours, minutes] = time24.split(':');
    const h = parseInt(hours, 10);
    const meridiem = h >= 12 && h < 24 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    // Pad hours with leading zero if needed to match design
    const h12Str = h12 < 10 ? `0${h12}` : `${h12}`;
    return { time: `${h12Str}:${minutes}`, meridiem };
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    switch (status) {
        case 'confirmed':
            return <span className="text-green-500 text-xs bg-green-500/10 px-2 py-0.5 rounded font-medium">Confirmada</span>;
        case 'in-progress':
            return <span className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded font-medium">En Progreso</span>;
        case 'pending':
        default:
            return <span className="text-gray-400 text-xs bg-white/5 px-2 py-0.5 rounded font-medium">Pendiente</span>;
    }
};

const AppointmentCard: React.FC<{ appointment: Appointment }> = ({ appointment }) => {
    if (appointment.type === 'break') {
        return (
            <div className="w-full h-full min-h-[40px] bg-white/5 rounded-lg flex items-center px-4 gap-2 text-gray-500">
                <span className="material-symbols-outlined text-[18px]">coffee</span>
                <span className="text-sm font-medium">Almuerzo / Descanso</span>
            </div>
        );
    }

    if (appointment.type === 'available') {
        return (
            <Link to="/new" className="w-full h-full min-h-[60px] border border-dashed border-white/10 rounded-xl flex items-center justify-center gap-2 text-gray-500 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all group/btn">
                <span className="material-symbols-outlined group-hover/btn:scale-110 transition-transform">add_circle</span>
                <span className="text-sm font-medium">Disponible para reserva</span>
            </Link>
        );
    }

    const isPending = appointment.status === 'pending';
    const cardBg = isPending ? 'bg-[#1e1a11] border-gray-600 opacity-75 hover:opacity-100' : 'bg-[#2C2618] border-primary';
    const textColor = isPending ? 'text-gray-200' : 'text-white';
    const priceColor = isPending ? 'text-gray-300' : 'text-primary';

    return (
        <div className={`${cardBg} border-l-4 rounded-r-xl p-4 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:translate-x-1 duration-200 relative hover:z-10`}>
            <div className="flex items-start gap-4">
                {appointment.avatarUrl ? (
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 shrink-0 border-2 border-white/10" style={{ backgroundImage: `url("${appointment.avatarUrl}")` }}></div>
                ) : (
                    <div className="bg-primary/20 rounded-full h-12 w-12 shrink-0 flex items-center justify-center text-primary font-bold text-lg border-2 border-transparent">
                        {appointment.initials}
                    </div>
                )}
                <div className="flex flex-col">
                    <h3 className={`${textColor} text-lg font-bold leading-tight`}>{appointment.clientName}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-gray-400 text-sm">{appointment.serviceName}</span>
                        <span className="size-1 rounded-full bg-gray-600"></span>
                        <StatusBadge status={appointment.status || ''} />
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
                <div className="text-right">
                    <p className={`${priceColor} text-xl font-bold tracking-tight`}>${appointment.price?.toFixed(2)}</p>
                    {appointment.isPaid ? (
                        <p className="text-green-500 text-xs font-medium">Pagado</p>
                    ) : (
                        !isPending && <p className="text-gray-500 text-xs">Pago Pendiente</p>
                    )}
                </div>
                <div className="relative group/menu">
                    <button className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <span className="material-symbols-outlined">more_vert</span>
                    </button>

                    {/* Menu Wrapper with padding-top to bridge the gap properly */}
                    <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 z-50">
                        <div className="w-48 bg-[#1e1a11] border border-white/10 rounded-xl shadow-xl overflow-hidden">
                            <Link to={`/edit/${appointment.id}`} className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">
                                <span className="material-symbols-outlined text-[18px]">edit</span>
                                Editar
                            </Link>
                            <button
                                onClick={async () => {
                                    if (window.confirm('¿Estás seguro de que deseas eliminar esta cita?')) {
                                        const { error } = await supabase.from('reservations').delete().eq('id', appointment.id);
                                        if (error) {
                                            alert('Error al eliminar');
                                        } else {
                                            window.location.reload();
                                        }
                                    }
                                }}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                            >
                                <span className="material-symbols-outlined text-[18px]">delete</span>
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Dashboard: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Get date from navigation state or default to Today
    const currentDate = location.state?.date ? new Date(location.state.date) : new Date();

    // State for auto-updating the time indicator
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const timer = setInterval(() => {
            setTick(tick => tick + 1);
        }, 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);

    // Format Date for Header (e.g., Jueves, 24 Octubre 2023)
    const formattedDate = currentDate.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Capitalize first letter
    const displayDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

    const navigateDay = (offset: number) => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + offset);
        // Replace current entry in history to avoid back-button spam
        navigate('/dashboard', { state: { date: newDate }, replace: true });
    };

    const [appointments, setAppointments] = React.useState<Appointment[]>([]);

    React.useEffect(() => {
        const fetchAppointments = async () => {
            const dateStr = currentDate.toISOString().split('T')[0];
            const { data, error } = await supabase
                .from('reservations')
                .select('*')
                .eq('date', dateStr);

            if (error) {
                console.error('Error fetching appointments:', error);
            }

            if (data) {
                const mapped: Appointment[] = data.map((d: any) => ({
                    id: d.id,
                    time: d.time ? d.time.substring(0, 5) : '',
                    type: d.type,
                    clientName: d.client_name,
                    serviceName: d.service_name,
                    status: d.status,
                    price: d.price,
                    isPaid: d.is_paid,
                    avatarUrl: d.avatar_url,
                    initials: d.client_name ? d.client_name.substring(0, 2).toUpperCase() : ''
                }));
                setAppointments(mapped);
            }
        };
        fetchAppointments();
    }, [currentDate]);

    // Generate timeline by merging existing appointments with empty slots
    const timeline = useMemo(() => {
        return fullTimeSlots.map(time => {
            // Find if we have an appointment for this time
            const existingAppt = appointments.find(a => a.time === time);

            if (existingAppt) {
                return existingAppt;
            }

            // Return a placeholder available slot
            return {
                id: `slot-${time}`,
                time: time,
                type: 'available'
            } as Appointment;
        });
    }, [appointments]);

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark">
            <Sidebar />

            <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
                {/* Sticky Header */}
                <header className="flex-none px-6 py-6 md:px-10 border-b border-white/5 bg-background-dark/95 backdrop-blur-sm z-10">
                    <div className="max-w-6xl mx-auto w-full">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-3 text-gray-400 text-sm mb-1">
                                    <span>Dashboard</span>
                                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                                    <span className="text-primary">Agenda Diaria</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button onClick={() => navigateDay(-1)} className="p-1 rounded-full hover:bg-white/10 text-white transition-colors">
                                        <span className="material-symbols-outlined">chevron_left</span>
                                    </button>
                                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{displayDate}</h2>
                                    <button onClick={() => navigateDay(1)} className="p-1 rounded-full hover:bg-white/10 text-white transition-colors">
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link to="/new" className="flex items-center gap-2 bg-primary hover:bg-[#d9a50f] text-background-dark px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-lg shadow-primary/20">
                                    <span className="material-symbols-outlined text-[20px]">add</span>
                                    <span>Nueva Cita</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Scrollable Timeline */}
                <div className="flex-1 overflow-y-auto px-6 py-6 md:px-10 scroll-smooth">
                    <div className="max-w-6xl mx-auto w-full pb-20">
                        <div className="flex flex-col gap-0 relative">
                            {/* Visual Time Indicator */}
                            {/* Visual Time Indicator */}
                            {(() => {
                                const now = new Date();
                                const isToday = now.getDate() === currentDate.getDate() &&
                                    now.getMonth() === currentDate.getMonth() &&
                                    now.getFullYear() === currentDate.getFullYear();

                                if (!isToday) return null;

                                const currentHours = now.getHours();
                                const currentMinutes = now.getMinutes();

                                // Calculate minutes since 09:00 (start time)
                                const startHour = 9;
                                const totalMinutesSinceStart = (currentHours * 60 + currentMinutes) - (startHour * 60);

                                // If before 09:00, don't show
                                if (totalMinutesSinceStart < 0) return null;

                                // Each 30 mins = 80px approx height
                                // Pixels per minute = 80 / 30 = 2.666...
                                const pixelsPerMinute = 80 / 30;
                                const topPosition = (totalMinutesSinceStart * pixelsPerMinute) + 12; // +12px offset for visual alignment with text

                                // Limit ensuring it doesn't go on forever if it's past schedule
                                const maxMinutes = 15 * 60; // 15 hours scheduled (09:00 to 00:00)
                                if (totalMinutesSinceStart > maxMinutes) return null;

                                return (
                                    <div
                                        className="absolute left-[60px] right-0 h-[2px] bg-red-500 z-10 flex items-center pointer-events-none opacity-80 transition-all duration-1000 ease-linear"
                                        style={{ top: `${topPosition}px` }}
                                    >
                                        <div className="size-3 bg-red-500 rounded-full -ml-1.5 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                                    </div>
                                );
                            })()}

                            {timeline.map((appt) => {
                                const { time, meridiem } = formatTimeDisplay(appt.time);
                                return (
                                    <div key={appt.id} className="group flex gap-4 min-h-[80px]">
                                        <div className="w-16 pt-2 text-right shrink-0">
                                            <span className={`${appt.type === 'occupied' ? 'text-white' : 'text-gray-500'} font-medium text-sm block`}>{time}</span>
                                            {appt.type === 'occupied' && <span className="text-gray-600 text-xs">{meridiem}</span>}
                                            {appt.type === 'break' && <span className="text-gray-600 text-xs">{meridiem}</span>}
                                        </div>
                                        <div className="flex-1 relative pb-6 border-l border-white/10 pl-6 group-last:border-l-0">
                                            <AppointmentCard appointment={appt} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;