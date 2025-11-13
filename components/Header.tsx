import React from 'react';
import { AnalyticsIcon } from './icons/Icons';

interface HeaderProps {
    onSearch: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch }) => {
    return (
        <header className="flex items-center justify-between h-16 bg-white border-b border-gray-200 px-4 md:px-6 z-10 shadow-sm">
            <div className="flex items-center">
                <AnalyticsIcon className="h-8 w-8 mr-3 text-royal-blue-600" />
                <h1 className="text-xl font-bold text-gray-800">Danin Enterprises</h1>
            </div>
            <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </span>
                <input
                    type="text"
                    onChange={(e) => onSearch(e.target.value)}
                    placeholder="Search by name, resort or mobile..."
                    className="w-full md:w-80 pl-10 pr-4 py-2 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue-500"
                />
            </div>
        </header>
    );
};

export default Header;