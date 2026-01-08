import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewAppointment from './pages/NewAppointment';
import CalendarView from './pages/CalendarView';

const App: React.FC = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/new" element={<NewAppointment />} />
                <Route path="/edit/:id" element={<NewAppointment />} />
                <Route path="/calendar" element={<CalendarView />} />
            </Routes>
        </HashRouter>
    );
};

export default App;