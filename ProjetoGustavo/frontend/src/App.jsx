import React from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import { useStore } from './store/useStore'

function App() {
    const { darkMode } = useStore();

    return (
        <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <Header />
            <main className="container mx-auto p-4 pt-8">
                <Dashboard />
            </main>
        </div>
    )
}

export default App;
