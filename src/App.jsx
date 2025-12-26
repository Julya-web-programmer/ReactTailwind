import React, { useState } from 'react';
import { TariffBuilder } from './components/Price.jsx';
import { DemoModal } from './components/DemoModal.jsx';

export default function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
            <header className="border-b border-slate-800">
                <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                    <span className="text-lg font-semibold">Test Project Bolshakova</span>
                </div>
            </header>

            <main className="flex-1">
                <div className="mx-auto max-w-5xl px-4 py-8">
                    {/* передача коллбэка в компонент с кнопкой */}
                    <TariffBuilder onOpenModal={() => setIsModalOpen(true)} />
                </div>
            </main>

            {/* модальное окно */}
            <DemoModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            <footer className="border-t border-slate-800 py-4 text-center text-sm text-slate-400">
            </footer>
        </div>
    );
}