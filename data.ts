import { Appointment } from './types';

export const appointments: Appointment[] = [
    {
        id: '1',
        time: '09:00',
        type: 'occupied',
        clientName: 'Juan Pérez',
        serviceName: 'Corte Clásico + Barba',
        status: 'confirmed',
        price: 25.00,
        isPaid: false,
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKTKdiwAvvNx-CX3Yu2bYR1WEiTh2izQ2w09hsS5mLLZa5hKCwAxZBYmJk9kdVi34PaWw9DBuAYob3rEh_dvpNtkVCdjuDIyr9CI37gJspyOir9x_BIoeFR_AZqTJg9UOA7_R4mFi-WtzHQa3SmIFyDD9GRutJhXkBWQ4xBtZzD4DSnBABRrvbz23XyIiQyRnYmHFjqDtsr8dXEl2rUew-EKX_kDNcJRc1-HFkwg9gYA19lWi6k-YzYGSAIgUv83dk3WKszNeiJWzy'
    },
    { id: '2', time: '09:30', type: 'available' },
    {
        id: '3',
        time: '10:00',
        type: 'occupied',
        clientName: 'Carlos M.',
        serviceName: 'Corte de Cabello',
        status: 'in-progress',
        price: 18.00,
        isPaid: true,
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgTE6JyDJkuxsa71SjULLWht-0QX8yhirHOwrGgTZSO4TocCUtlQ5sOe8dIVbxADoGmvl6_LIG-HIOuYN7CiiQFP4c52vU15gaZGIpmJGVf4huVc6VmT2ZyX-hLMFwyaN_8sRWjv3J9XZtKpXoIO9aLaUQM_p3JLZIdE-05rTYCGDzNqSpVUTdppvs9mjBVzY6jNzhzvhrGYEEBzVlRcjxJiHRFph_PbbppwluO1nLv7_BxEuDu13UlmuONbeAH0-iOt7snXjIjP2X'
    },
    {
        id: '4',
        time: '10:30',
        type: 'occupied',
        clientName: 'Mario Rodriguez',
        serviceName: 'Perfilado de Barba',
        status: 'pending',
        price: 12.00,
        initials: 'MR'
    },
    { id: '5', time: '11:00', type: 'available' },
    { id: '6', time: '11:30', type: 'available' },
    { id: '7', time: '12:00', type: 'break' },
];