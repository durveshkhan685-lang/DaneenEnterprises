
import React from 'react';

interface DashboardCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    color?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, color = "text-royal-blue-500" }) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-md flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
            <div className={`p-3 rounded-full bg-royal-blue-100 ${color}`}>
                {icon}
            </div>
        </div>
    );
};

export default DashboardCard;
