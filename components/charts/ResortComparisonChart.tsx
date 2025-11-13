
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BookingRecord } from '../../types';

interface ChartProps {
    data: BookingRecord[];
}

const COLORS = ['#4169E1', '#8884d8', '#82ca9d', '#ffc658', '#FF8042', '#00C49F'];

const ResortComparisonChart: React.FC<ChartProps> = ({ data }) => {
    const chartData = useMemo(() => {
        const resortData: { [key: string]: number } = {};
        
        data.forEach(booking => {
            if (!resortData[booking.resortName]) {
                resortData[booking.resortName] = 0;
            }
            resortData[booking.resortName]++;
        });

        return Object.entries(resortData)
            .map(([name, value]) => ({ name, value }))
            .sort((a,b) => b.value - a.value);

    }, [data]);

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value} bookings`}/>
                    <Legend wrapperStyle={{fontSize: "12px", overflow: "auto"}} layout="vertical" align="right" verticalAlign="middle" />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ResortComparisonChart;
