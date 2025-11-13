import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { BookingRecord, ExpenseRecord } from './types';
import { getBookingsListener, addBooking, updateBooking, deleteBooking } from './services/bookingService';
import { getExpensesListener, addExpense, updateExpense, deleteExpense } from './services/expenseService';

import Header from './components/Header';
import DashboardCard from './components/DashboardCard';
import BookingTable from './components/BookingTable';
import BookingModal from './components/BookingModal';
import ExpenseTable from './components/ExpenseTable';
import ExpenseModal from './components/ExpenseModal';
import IncomeTrendChart from './components/charts/IncomeTrendChart';
import ResortComparisonChart from './components/charts/ResortComparisonChart';
import { PlusIcon, ChartPieIcon, CurrencyDollarIcon, CalendarIcon, UsersIcon, ShieldCheckIcon, ReceiptIcon } from './components/icons/Icons';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
    const [bookings, setBookings] = useState<BookingRecord[]>([]);
    const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
    const [editingBooking, setEditingBooking] = useState<BookingRecord | null>(null);

    const [isExpenseModalOpen, setIsExpenseModalOpen] = useState<boolean>(false);
    const [editingExpense, setEditingExpense] = useState<ExpenseRecord | null>(null);

    const [searchTerm, setSearchTerm] = useState<string>('');

    useEffect(() => {
        setLoading(true);
        const unsubscribeBookings = getBookingsListener(
            (data) => {
                setBookings(data);
                setError(null);
            },
            (err) => {
                setError(err.message);
                setLoading(false);
            }
        );
        
        const unsubscribeExpenses = getExpensesListener(
            (data) => {
                setExpenses(data);
                setError(null);
            },
            (err) => {
                setError(err.message);
                setLoading(false);
            }
        );
        
        Promise.all([bookings, expenses]).then(() => {
            setLoading(false);
        });

        // Cleanup subscriptions on component unmount
        return () => {
            unsubscribeBookings();
            unsubscribeExpenses();
        };
    }, []);

    const dashboardMetrics = useMemo(() => {
        const totalBookings = bookings.length;
        const totalIncome = bookings.reduce((sum, b) => sum + b.bookingAmt, 0);
        const totalAdvance = bookings.reduce((sum, b) => sum + b.advanced, 0);
        const monthlyIncome = bookings
            .filter(b => b.bookingDate.getMonth() === new Date().getMonth() && b.bookingDate.getFullYear() === new Date().getFullYear())
            .reduce((sum, b) => sum + b.bookingAmt, 0);
        
        const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
        const finalProfit = totalIncome - totalExpenses;

        return { totalBookings, totalIncome, totalAdvance, monthlyIncome, totalExpenses, finalProfit };
    }, [bookings, expenses]);
    
    const filteredBookings = useMemo(() => {
        if (!searchTerm) return bookings;
        return bookings.filter(b => 
            b.clientsName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.resortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.mobileNumber.includes(searchTerm)
        );
    }, [bookings, searchTerm]);

    // Booking Modal Handlers
    const handleOpenBookingModal = (booking: BookingRecord | null) => {
        setEditingBooking(booking);
        setIsBookingModalOpen(true);
    };

    const handleCloseBookingModal = () => {
        setIsBookingModalOpen(false);
        setEditingBooking(null);
    };
    
    const handleSaveBooking = async (bookingData: Omit<BookingRecord, 'id'>, id?: string) => {
        try {
            if (id) {
                await updateBooking(id, bookingData);
            } else {
                await addBooking(bookingData);
            }
            handleCloseBookingModal();
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        }
    };

    const handleDeleteBooking = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this booking? This action cannot be undone.')) {
            try {
                await deleteBooking(id);
            } catch (err: any) {
                alert(`Error: ${err.message}`);
            }
        }
    };

    // Expense Modal Handlers
    const handleOpenExpenseModal = (expense: ExpenseRecord | null) => {
        setEditingExpense(expense);
        setIsExpenseModalOpen(true);
    };

    const handleCloseExpenseModal = () => {
        setIsExpenseModalOpen(false);
        setEditingExpense(null);
    };

    const handleSaveExpense = async (expenseData: Omit<ExpenseRecord, 'id'>, id?: string) => {
        try {
            if (id) {
                await updateExpense(id, expenseData);
            } else {
                await addExpense(expenseData);
            }
            handleCloseExpenseModal();
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        }
    };

    const handleDeleteExpense = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            try {
                await deleteExpense(id);
            } catch (err: any) {
                alert(`Error: ${err.message}`);
            }
        }
    };
    
    return (
        <div className="h-screen bg-gray-100 font-sans flex flex-col overflow-hidden">
            <Header onSearch={setSearchTerm} />
            <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6 mb-6">
                        <DashboardCard title="Total Bookings" value={dashboardMetrics.totalBookings.toString()} icon={<UsersIcon />} />
                        <DashboardCard title="Monthly Income" value={`₹${dashboardMetrics.monthlyIncome.toLocaleString('en-IN')}`} icon={<CalendarIcon />} />
                        <DashboardCard title="Yearly Income" value={`₹${dashboardMetrics.totalIncome.toLocaleString('en-IN')}`} icon={<CurrencyDollarIcon />} />
                        <DashboardCard title="Total Advance" value={`₹${dashboardMetrics.totalAdvance.toLocaleString('en-IN')}`} icon={<ShieldCheckIcon />} />
                        <DashboardCard title="Total Expenses" value={`₹${dashboardMetrics.totalExpenses.toLocaleString('en-IN')}`} icon={<ReceiptIcon />} color="text-red-500" />
                        <DashboardCard title="Final Profit" value={`₹${dashboardMetrics.finalProfit.toLocaleString('en-IN')}`} icon={<ChartPieIcon />} color="text-green-500" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
                        <div className="lg:col-span-3 bg-white p-4 sm:p-6 rounded-xl shadow-md">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Income Trend</h3>
                            <IncomeTrendChart data={bookings} />
                        </div>
                        <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-xl shadow-md">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Resort Popularity</h3>
                            <ResortComparisonChart data={bookings} />
                        </div>
                    </div>

                    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md mb-6">
                         <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2 sm:mb-0">All Bookings</h3>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => handleOpenBookingModal(null)} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-royal-blue-600 rounded-lg hover:bg-royal-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500 transition-colors">
                                    <PlusIcon />
                                    <span className="ml-2">Book Resort</span>
                                </button>
                            </div>
                        </div>
                        {loading ? <p>Loading data from Firestore...</p> : error ? <p className="text-red-500">{error}</p> :
                            <BookingTable 
                                bookings={filteredBookings} 
                                onEdit={(booking) => handleOpenBookingModal(booking)}
                                onDelete={handleDeleteBooking}
                            />
                        }
                    </div>

                    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
                         <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2 sm:mb-0">All Expenses</h3>
                            <button onClick={() => handleOpenExpenseModal(null)} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-royal-blue-600 rounded-lg hover:bg-royal-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500 transition-colors">
                                <PlusIcon />
                                <span className="ml-2">Add Expense</span>
                            </button>
                        </div>
                        {loading ? <p>Loading data...</p> : error ? <p className="text-red-500">{error}</p> :
                            <ExpenseTable 
                                expenses={expenses} 
                                onEdit={handleOpenExpenseModal}
                                onDelete={handleDeleteExpense}
                            />
                        }
                    </div>
                </div>
            </main>
            <AnimatePresence>
                {isBookingModalOpen && (
                    <BookingModal
                        booking={editingBooking}
                        onClose={handleCloseBookingModal}
                        onSave={handleSaveBooking}
                    />
                )}
                 {isExpenseModalOpen && (
                    <ExpenseModal
                        expense={editingExpense}
                        onClose={handleCloseExpenseModal}
                        onSave={handleSaveExpense}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default App;
