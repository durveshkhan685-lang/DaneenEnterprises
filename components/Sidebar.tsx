import React from 'react';
import { AnalyticsIcon } from './icons/Icons';

interface SidebarProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity md:hidden ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setOpen(false)}></div>
            <aside className={`absolute md:relative inset-y-0 left-0 bg-royal-blue-800 text-white w-64 transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out z-30 flex flex-col`}>
                <div className="flex items-center justify-center h-20 border-b border-royal-blue-700">
                    <AnalyticsIcon className="h-8 w-8 mr-2 text-royal-blue-300" />
                    <h1 className="text-2xl font-bold">Danin Ent.</h1>
                </div>
                <nav className="flex-1 px-4 py-6">
                    <ul>
                        <li>
                            <a href="#" className="flex items-center px-4 py-3 bg-royal-blue-700 rounded-lg text-white font-semibold">
                                <svg className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                                Dashboard
                            </a>
                        </li>
                        <li className="mt-4">
                             <div className="px-4 py-2 text-xs text-royal-blue-300 uppercase font-semibold">Application Status</div>
                            <p className="px-4 text-sm text-royal-blue-200">
                                This dashboard is now connected to a live Firebase database. All actions (Add, Edit, Delete) are real-time and will be saved permanently.
                            </p>
                        </li>
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;