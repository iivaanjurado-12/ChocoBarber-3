import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            await supabase.auth.signOut().catch(() => { }); // Ignore signOut errors

            const { data, error } = await supabase.auth.signInWithPassword({
                email: username,
                password: password,
            });

            if (error) {
                console.error('Login error details:', error);
                throw error;
            }

            if (data.user) {
                navigate('/dashboard');
            }
        } catch (err: any) {
            setError(err.message || 'Error al iniciar sesión');
        }
    };

    return (
        <div className="flex min-h-screen w-full bg-background-dark relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-40 mix-blend-overlay"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop")' }}
            ></div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-background-dark/80 via-background-dark/90 to-background-dark"></div>

            <div className="relative z-20 flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-md space-y-8">
                    {/* Logo Section */}
                    <div className="flex flex-col items-center">
                        <div
                            className="bg-center bg-no-repeat bg-cover rounded-full size-24 border-4 border-primary shadow-[0_0_30px_rgba(236,182,19,0.3)] mb-6"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjzalJ5Odcb_WXTPbOQOFFPf-eIrm_jAz18L6OGg25xVwvcFOTjkdrUNtETOW5I68iEWhijzDBT-t-XE2vGSJUEDjs6iXq65jF8CmY0jiv4mZxooxN4r2gOewMbVH2LdK58iwWPtbANSM2W3doy3V2YXci7HLrdveu5rWALh6-vUGmNYuWjqnKefacf1nQVun7j4IHfHIB0_q3zwguGIrceSIzbLw4S71SALJBKO9tiGvISbbCBw0naBDg_Q_yFQx5uSiplcWARGiI")' }}
                        ></div>
                        <h2 className="text-4xl font-bold text-white tracking-tight text-center">
                            ChocoBarber
                        </h2>
                        <p className="mt-2 text-primary font-medium tracking-wide uppercase text-xs">Premium Management System</p>
                    </div>

                    {/* Login Card */}
                    <div className="bg-[#2c2616]/80 backdrop-blur-md py-8 px-8 shadow-2xl rounded-2xl border border-white/5">
                        <form className="space-y-6" onSubmit={handleLogin}>
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                                    Usuario
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="material-symbols-outlined text-gray-500 text-[20px]">person</span>
                                    </div>
                                    <input
                                        id="username"
                                        name="username"
                                        type="text"
                                        required
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="appearance-none block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-background-dark/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all sm:text-sm"
                                        placeholder="admin@chocobarber.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                                    Contraseña
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="material-symbols-outlined text-gray-500 text-[20px]">lock</span>
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="appearance-none block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-background-dark/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all sm:text-sm"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-background-dark bg-primary hover:bg-[#d9a50f] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-primary transition-all shadow-lg shadow-primary/20 transform hover:scale-[1.02]"
                                >
                                    <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                                        <span className="material-symbols-outlined text-background-dark/60 group-hover:text-background-dark">login</span>
                                    </span>
                                    Entrar al Panel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 w-full text-center">
                <p className="text-gray-600 text-xs">© 2024 ChocoBarber System. Todos los derechos reservados.</p>
            </div>
        </div>
    );
};

export default Login;