
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format, getMonth, getYear } from 'date-fns';
import { BookingRecord } from '../../types';

interface ChartProps {
    data: BookingRecord[];
}

const IncomeTrendChart: React.FC<ChartProps> = ({ data }) => {
    const chartData = useMemo(() => {
        const monthlyData: { [key: string]: number } = {};
        
        data.forEach(booking => {
            const year = getYear(booking.bookingDate);
            const month = getMonth(booking.bookingDate);
            const key = `${year}-${String(month).padStart(2, '0')}`;
            if (!monthlyData[key]) {
                monthlyData[key] = 0;
            }
            monthlyData[key] += booking.bookingAmt;
        });

        return Object.entries(monthlyData)
            .map(([key, income]) => ({
                name: format(new Date(key), 'MMM yy'),
                income: income,
            }))
            .sort((a, b) => new Date(a.name).getTime() - new Date(b.name).getTime());

    }, [data]);

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${(value as number / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(value) => `₹${(value as number).toLocaleString('en-IN')}`} />
                    <Legend wrapperStyle={{fontSize: "14px"}}/>
                    <Bar dataKey="income" fill="#4169E1" name="Monthly Income" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default IncomeTrendChart;