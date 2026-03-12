import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('registro');
    const playSuccessSound = useStore((state) => state.playSuccessSound);

    const [medida, setMedida] = useState('');
    const [feedback, setFeedback] = useState(null);

    const [despacho, setDespacho] = useState({
        chapa_id: '',
        retorno: '',
        anotacoes: ''
    });

    const handleRegister = (e) => {
        e.preventDefault();
        // Simulação do backend
        const status = parseInt(medida) >= 200 ? 'ESTOQUE' : 'DESCARTE';
        playSuccessSound();
        setFeedback(`Medida registrada: ${medida}mm. Status: ${status}`);
        setTimeout(() => setFeedback(null), 3000);
        setMedida('');
    };

    const handleDespacho = (e) => {
        e.preventDefault();
        playSuccessSound();
        setFeedback(`Despacho registrado para a Chapa ${despacho.chapa_id}.`);
        setTimeout(() => setFeedback(null), 3000);
        setDespacho({ chapa_id: '', retorno: '', anotacoes: '' });
    };

    const tabs = [
        { id: 'registro', label: 'Registrar Sobra' },
        { id: 'despacho', label: 'Novo Despacho' },
        { id: 'tabela', label: 'Movimentações' }
    ];

    return (
        <div className="max-w-6xl mx-auto">
            {/* Navegação de Abas */}
            <div className="flex space-x-2 mb-6 border-b border-gray-200 dark:border-gray-700 pb-2 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-t-lg font-medium transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? 'bg-indigo-600 text-white shadow-lg'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {feedback && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-4 p-4 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-lg border border-green-200 dark:border-green-800"
                >
                    {feedback}
                </motion.div>
            )}

            {/* Conteúdo Dinâmico com Framer Motion */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
                >
                    {activeTab === 'registro' && (
                        <form onSubmit={handleRegister} className="max-w-md">
                            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Registrar Nova Sobra</h2>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Medida da Chapa (mm)
                                </label>
                                <input
                                    type="number"
                                    value={medida}
                                    onChange={(e) => setMedida(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                                    placeholder="Ex: 250"
                                    required
                                />
                            </div>
                            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                                Gravar Medida
                            </button>
                        </form>
                    )}

                    {activeTab === 'despacho' && (
                        <form onSubmit={handleDespacho} className="max-w-3xl">
                            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Registrar Novo Despacho</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ID da Chapa</label>
                                    <input
                                        type="number"
                                        value={despacho.chapa_id}
                                        onChange={(e) => setDespacho({ ...despacho, chapa_id: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                                        placeholder="ID"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Retorno Previsto</label>
                                    <input
                                        type="date"
                                        value={despacho.retorno}
                                        onChange={(e) => setDespacho({ ...despacho, retorno: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Anotações (60 Linhas Suportadas)
                                </label>
                                <textarea
                                    style={{ minHeight: '20rem' }}
                                    value={despacho.anotacoes}
                                    onChange={(e) => setDespacho({ ...despacho, anotacoes: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                                    placeholder="Insira anotações detalhadas aqui..."
                                ></textarea>
                            </div>
                            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-8 rounded-lg transition-colors">
                                Confirmar Despacho
                            </button>
                        </form>
                    )}

                    {activeTab === 'tabela' && (
                        <div>
                            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Histórico de Movimentações</h2>
                            <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-900">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID Despacho</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID Chapa</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Data Saída</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Retorno Previsto</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {/* Linha Mock para Preview Visual */}
                                        <tr className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">#1024</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">#55</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">12/03/2026</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">15/03/2026</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Detalhes</button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
