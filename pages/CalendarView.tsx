import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const CalendarView: React.FC = () => {
    const navigate = useNavigate();
    const [currentDate, setCurrentDate] = useState(new Date());

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        // getDay() returns 0 for Sunday. We want 0 for Monday to match grid.
        let day = new Date(year, month, 1).getDay();
        return day === 0 ? 6 : day - 1;
    };

    const changeMonth = (offset: number) => {
        const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1);
        setCurrentDate(newDate);
    };

    const handleDayClick = (day: number) => {
        const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        navigate('/dashboard', { state: { date: selectedDate } });
    };

    const daysInMonth = getDaysInMonth(currentDate);
    const firstDayIndex = getFirstDayOfMonth(currentDate);
    const monthName = currentDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
    
    // Capitalize first letter of month
    const formattedMonthTitle = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

    // Generate calendar grid
    const renderCalendarDays = () => {
        const days = [];
        
        // Empty slots for days before the 1st
        for (let i = 0; i < firstDayIndex; i++) {
            days.push(<div key={`empty-${i}`} className="h-24 bg-transparent"></div>);
        }

        const today = new Date();
        const isCurrentMonth = today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const isToday = isCurrentMonth && day === today.getDate();
            
            days.push(
                <div 
                    key={day} 
                    onClick={() => handleDayClick(day)}
                    className={`
                        h-24 border border-white/5 rounded-xl p-3 relative cursor-pointer group hover:border-primary/50 transition-all hover:bg-white/5
                        ${isToday ? 'bg-primary/5 border-primary/30' : 'bg-[#252013]'}
                    `}
                >
                    <span className={`
                        text-sm font-bold flex items-center justify-center size-8 rounded-full
                        ${isToday ? 'bg-primary text-background-dark' : 'text-gray-400 group-hover:text-white'}
                    `}>
                        {day}
                    </span>
                    
                    {/* Fake indicators for appointments (random visual) */}
                    {(day % 3 === 0 || day === 24) && (
                        <div className="absolute bottom-3 left-3 flex gap-1">
                            <div className="size-1.5 rounded-full bg-primary"></div>
                            {day % 2 === 0 && <div className="size-1.5 rounded-full bg-green-500"></div>}
                        </div>
                    )}
                </div>
            );
        }

        return days;
    };

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark">
            <Sidebar />
            
            <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
                 {/* Mobile Header */}
                 <div className="md:hidden flex items-center justify-between p-4 bg-background-dark border-b border-white/10">
                    <span className="text-white font-bold">ChocoBarber</span>
                    <button className="text-white">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-10">
                    <div className="max-w-6xl mx-auto w-full h-full flex flex-col">
                        
                        {/* Header */}
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-3xl font-bold text-white tracking-tight">{formattedMonthTitle}</h2>
                                <p className="text-gray-400">Selecciona un día para ver la agenda</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => changeMonth(-1)} className="p-2 rounded-lg border border-white/10 text-white hover:bg-white/5 hover:border-white/30 transition-all">
                                    <span className="material-symbols-outlined">chevron_left</span>
                                </button>
                                <button onClick={() => setCurrentDate(new Date())} className="px-4 py-2 rounded-lg border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition-all">
                                    Hoy
                                </button>
                                <button onClick={() => changeMonth(1)} className="p-2 rounded-lg border border-white/10 text-white hover:bg-white/5 hover:border-white/30 transition-all">
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </button>
                            </div>
                        </div>

                        {/* Weekday Headers */}
                        <div className="grid grid-cols-7 gap-4 mb-4">
                            {weekDays.map(day => (
                                <div key={day} className="text-center text-gray-500 text-sm font-medium py-2 uppercase tracking-wider">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-4 auto-rows-fr">
                            {renderCalendarDays()}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CalendarView;