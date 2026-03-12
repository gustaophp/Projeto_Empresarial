import React from 'react';
import { useStore } from '../store/useStore';
import { Moon, Sun } from 'lucide-react';

export default function Header() {
    const { darkMode, toggleDarkMode } = useStore();

    return (
        <header className="bg-white dark:bg-gray-800 shadow-md transition-colors duration-300">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">

                <div className="flex items-center space-x-3">
                    <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-logistics-green to-teal-400">
                        LogiTrack
                    </div>
                    <span className="hidden sm:block text-sm text-gray-500 dark:text-gray-400">
                        Controle de Sobras e Despachos
                    </span>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="flex space-x-4">
                        <div className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full bg-logistics-green animate-pulse"></span>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Estoque</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full bg-logistics-yellow"></span>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Despachado</span>
                        </div>
                    </div>

                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Toggle Dark Mode"
                    >
                        {darkMode ? (
                            <Sun className="w-6 h-6 text-yellow-500" />
                        ) : (
                            <Moon className="w-6 h-6 text-indigo-600" />
                        )}
                    </button>
                </div>

            </div>
        </header>
    );
}
