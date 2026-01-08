export interface Appointment {
    id: string;
    time: string; // Format "HH:mm" (24h)
    type: 'occupied' | 'available' | 'break';
    clientName?: string;
    serviceName?: string;
    status?: 'confirmed' | 'pending' | 'in-progress';
    price?: number;
    isPaid?: boolean;
    avatarUrl?: string;
    initials?: string;
    clientPhone?: string;
    notes?: string;
    date?: string;
}

export interface StatCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
}

export interface ServiceOption {
    id: string;
    name: string;
    duration: string;
    price: number;
}