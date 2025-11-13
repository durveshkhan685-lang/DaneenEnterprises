import React, { useState, useEffect } from 'react';
import { ExpenseRecord } from '../types';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface ExpenseModalProps {
    expense: ExpenseRecord | null;
    onClose: () => void;
    onSave: (expenseData: Omit<ExpenseRecord, 'id'>, id?: string) => void;
}

// Reusable classes for a consistent input style
const inputClasses = "block w-full px-3 py-2 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500";

const ExpenseModal: React.FC<ExpenseModalProps> = ({ expense, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        expenseName: '',
        category: '',
        expenseDate: format(new Date(), 'yyyy-MM-dd'),
        amount: 0,
    });

    useEffect(() => {
        if (expense) {
            setFormData({
                ...expense,
                expenseDate: format(expense.expenseDate, 'yyyy-MM-dd'),
            });
        }
    }, [expense]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const [year, month, day] = formData.expenseDate.split('-').map(Number);
        const localExpenseDate = new Date(year, month - 1, day);

        const finalExpenseData = {
            ...formData,
            expenseDate: localExpenseDate,
            amount: Number(formData.amount),
        };
        onSave(finalExpenseData, expense?.id);
    };

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    };

    const modalVariants = {
        hidden: { y: "-50px", opacity: 0 },
        visible: { y: "0", opacity: 1, transition: { type: "spring", stiffness: 300, damping: 30 } },
        exit: { y: "50px", opacity: 0 },
    };

    return (
        <motion.div
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={backdropVariants}
            onClick={onClose}
        >
            <motion.div
                className="bg-white rounded-lg shadow-xl w-full max-w-lg"
                variants={modalVariants}
                exit="exit"
                onClick={(e) => e.stopPropagation()}
            >
                 <div className="flex items-start justify-between p-5 border-b rounded-t">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-800">{expense ? 'Edit Expense' : 'Add New Expense'}</h3>
                        <p className="text-sm text-gray-500 mt-1">Fill in the details for the expense.</p>
                    </div>
                    <button type="button" onClick={onClose} className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4">
                        <div>
                            <label htmlFor="expenseName" className="block text-sm font-medium text-gray-700 mb-1">Expense Name</label>
                            <input type="text" name="expenseName" value={formData.expenseName} onChange={handleChange} placeholder="e.g., Staff Salary" className={inputClasses} required />
                        </div>
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g., Operations" className={inputClasses} required />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div>
                                <label htmlFor="expenseDate" className="block text-sm font-medium text-gray-700 mb-1">Expense Date</label>
                                <input type="date" name="expenseDate" value={formData.expenseDate} onChange={handleChange} className={inputClasses} required />
                            </div>
                            <div>
                                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
                                <input type="number" name="amount" value={formData.amount} onChange={handleChange} min="0" placeholder="0" className={inputClasses} required />
                            </div>
                        </div>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-2 border-t">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-royal-blue-600 border border-transparent rounded-md shadow-sm hover:bg-royal-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500">
                            {expense ? 'Save Changes' : 'Add Expense'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
};

export default ExpenseModal;
