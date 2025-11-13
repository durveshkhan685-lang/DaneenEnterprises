import React, { useState, useEffect } from 'react';
import { BookingRecord } from '../types';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface BookingModalProps {
    booking: BookingRecord | null;
    onClose: () => void;
    onSave: (bookingData: Omit<BookingRecord, 'id'>, id?: string) => void;
}

// Reusable classes for a consistent input style
const inputClasses = "block w-full px-3 py-2 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500";

const BookingModal: React.FC<BookingModalProps> = ({ booking, onClose, onSave }) => {
    const [formData, setFormData] = useState<Omit<BookingRecord, 'id' | 'bookingDate'> & { id?: string; bookingDate: string }>({
        clientsName: '',
        resortName: '',
        bookingDate: format(new Date(), 'yyyy-MM-dd'),
        bookingDays: 1,
        bookingAmt: 0,
        advanced: 0,
        mobileNumber: '',
    });

    useEffect(() => {
        if (booking) {
            setFormData({
                ...booking,
                bookingDate: format(booking.bookingDate, 'yyyy-MM-dd'),
            });
        }
    }, [booking]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const [year, month, day] = formData.bookingDate.split('-').map(Number);
        const localBookingDate = new Date(year, month - 1, day);

        const { id, ...bookingData } = formData;

        const finalBookingData = {
            ...bookingData,
            bookingDate: localBookingDate,
            bookingDays: Number(formData.bookingDays),
            bookingAmt: Number(formData.bookingAmt),
            advanced: Number(formData.advanced),
        };
        onSave(finalBookingData, booking?.id);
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
                        <h3 className="text-xl font-semibold text-gray-800">{booking ? 'Edit Booking' : 'Add New Booking'}</h3>
                        <p className="text-sm text-gray-500 mt-1">Fill in the details to create a new booking.</p>
                    </div>
                    <button type="button" onClick={onClose} className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4">
                        <div>
                            <label htmlFor="clientsName" className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
                            <input type="text" name="clientsName" value={formData.clientsName} onChange={handleChange} placeholder="Enter client name" className={inputClasses} required />
                        </div>
                        <div>
                            <label htmlFor="resortName" className="block text-sm font-medium text-gray-700 mb-1">Resort Name</label>
                            <input type="text" name="resortName" value={formData.resortName} onChange={handleChange} placeholder="Enter resort name" className={inputClasses} required />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div>
                                <label htmlFor="bookingDate" className="block text-sm font-medium text-gray-700 mb-1">Booking Date</label>
                                <input type="date" name="bookingDate" value={formData.bookingDate} onChange={handleChange} className={inputClasses} required />
                            </div>
                            <div>
                                <label htmlFor="bookingDays" className="block text-sm font-medium text-gray-700 mb-1">Booking Days</label>
                                <input type="number" name="bookingDays" value={formData.bookingDays} onChange={handleChange} min="1" placeholder="1" className={inputClasses} required />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="bookingAmt" className="block text-sm font-medium text-gray-700 mb-1">Booking Amount (₹)</label>
                                <input type="number" name="bookingAmt" value={formData.bookingAmt} onChange={handleChange} min="0" placeholder="0" className={inputClasses} required />
                            </div>
                            <div>
                                <label htmlFor="advanced" className="block text-sm font-medium text-gray-700 mb-1">Advanced (₹)</label>
                                <input type="number" name="advanced" value={formData.advanced} onChange={handleChange} min="0" placeholder="0" className={inputClasses} />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                            <input type="text" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="Enter 10-digit mobile number" className={inputClasses} required />
                        </div>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-2 border-t">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-royal-blue-600 border border-transparent rounded-md shadow-sm hover:bg-royal-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-blue-500">
                            {booking ? 'Save Changes' : 'Add Booking'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
};

export default BookingModal;