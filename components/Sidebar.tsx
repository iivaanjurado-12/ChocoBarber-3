import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    const isActive = (path: string) => currentPath === path;
    const isAgendaActive = currentPath === '/dashboard';

    return (
        <aside className="hidden md:flex flex-col w-72 bg-[#1a160c] border-r border-white/5 h-full shrink-0">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                    <div 
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-primary" 
                        style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjzalJ5Odcb_WXTPbOQOFFPf-eIrm_jAz18L6OGg25xVwvcFOTjkdrUNtETOW5I68iEWhijzDBT-t-XE2vGSJUEDjs6iXq65jF8CmY0jiv4mZxooxN4r2gOewMbVH2LdK58iwWPtbANSM2W3doy3V2YXci7HLrdveu5rWALh6-vUGmNYuWjqnKefacf1nQVun7j4IHfHIB0_q3zwguGIrceSIzbLw4S71SALJBKO9tiGvISbbCBw0naBDg_Q_yFQx5uSiplcWARGiI")'}}
                    ></div>
                    <div className="flex flex-col">
                        <h1 className="text-white text-lg font-bold leading-none tracking-tight">ChocoBarber</h1>
                        <p className="text-primary text-xs font-medium mt-1">Admin Panel</p>
                    </div>
                </div>
                <nav className="flex flex-col gap-2">
                    <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isAgendaActive ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white group'}`}>
                        <span className={`material-symbols-outlined ${!isAgendaActive ? 'group-hover:text-primary' : ''}`}>view_agenda</span>
                        <span className={`text-sm ${isAgendaActive ? 'font-bold' : 'font-medium'}`}>Agenda Diaria</span>
                    </Link>

                    <Link to="/calendar" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive('/calendar') ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white group'}`}>
                        <span className={`material-symbols-outlined ${isActive('/calendar') ? '' : 'group-hover:text-primary'}`}>calendar_month</span>
                        <span className={`text-sm ${isActive('/calendar') ? 'font-bold' : 'font-medium'}`}>Calendario Mensual</span>
                    </Link>

                    <Link to="/new" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive('/new') ? 'bg-primary/10 border-l-4 border-primary text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white group'}`}>
                        <span className={`material-symbols-outlined ${isActive('/new') ? 'text-primary fill' : 'group-hover:text-primary'}`}>schedule</span>
                        <span className={`text-sm ${isActive('/new') ? 'font-bold' : 'font-medium'}`}>Citas / Nueva</span>
                    </Link>
                </nav>
            </div>
            <div className="mt-auto p-6 border-t border-white/5">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA71Om03_2Qpacac248q3bCbisOIEyYi4IUQEr-hpdT520nef8lJBC6TA5rtL89mRmjNS0UXdKwI7mb49NqWWXdYWsktuXknUXz2NnyhqeMiRqdWpkueMx0GjglYSpBAdnm3-51ExAN6FeSDu_H0egN2kRM7KVRg9Rm1IX7b2N6iXAB6F6vSFXN8nxOG6n7K9C38H6xJP4djS2Lqb8GLGuAUkguBngtJipv5bNbMBv6TG6ygBlB1e_Z69GI7rYHATkC66y_wN8nyYhP")'}}></div>
                    <div className="flex flex-col flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">Admin Usuario</p>
                        <p className="text-gray-500 text-xs truncate">admin@chocobarber.com</p>
                    </div>
                    <Link to="/" className="material-symbols-outlined text-gray-500 text-[20px] cursor-pointer hover:text-white">logout</Link>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;