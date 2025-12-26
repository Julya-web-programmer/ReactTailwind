import React from 'react';

export function DemoModal({ open, onClose }) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-md transform overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-6 text-left shadow-xl transition-all
          animate-in fade-in-0 zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute right-3 top-3 rounded-full p-1 text-slate-500 transition hover:bg-slate-800 hover:text-slate-200"
                >
                    ×
                </button>

                <h2 className="mb-2 text-lg font-semibold">
                    Пример модального окна
                </h2>
                <p className="mb-4 text-sm text-slate-400">
                    Это кастомный компонент модалки с анимацией на TailwindCSS.
                </p>

                <button
                    onClick={onClose}
                    className="inline-flex h-9 items-center justify-center rounded-md bg-emerald-500 px-4 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
                >
                    Понятно
                </button>
            </div>
        </div>
    );
}