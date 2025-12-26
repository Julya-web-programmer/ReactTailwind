import React, { useState } from 'react';

// Табы "Месячный / Годовой / Собрать свой тариф"
const tabs = [
    { id: 'monthly', label: 'Месячный' },
    { id: 'yearly', label: 'Годовой' },
    { id: 'custom', label: 'Собрать свой тариф' },
];

// Хранилище
const storageOptions = [
    { id: '50mb', label: '50 Mb', summary: '50 Mb', price: 0 },
    { id: '1gb', label: '1 Gb', summary: '1 Gb', price: 190 },
    { id: '5gb', label: '5 Gb', summary: '5 Gb', price: 390 },
    { id: '25gb', label: '25 Gb', summary: '25 Gb', price: 790 },
];

// Макс. размер файла
const maxFileSizeOptions = [
    { id: '10mb', label: '10 Mb', summary: '10 Mb', price: 0 },
    { id: '50mb', label: '50 Mb', summary: '50 Mb', price: 120 },
    { id: '100mb', label: '100 Mb', summary: '100 Mb', price: 220 },
    { id: 'unlimited', label: '∞', summary: '∞', price: 350 },
];

// Количество документов
const docsCountOptions = [
    { id: '500', label: 'до 500', summary: 'до 500', price: 0 },
    { id: '2000', label: 'до 2 000', summary: 'до 2 000', price: 180 },
    { id: '5000', label: 'до 5 000', summary: 'до 5 000', price: 260 },
    { id: 'unlimited', label: '∞', summary: '∞', price: 400 },
];

// Модуль роли
const roleOptions = [
    { id: 'basic', label: 'Базовый', summary: 'Базовый', price: 0 },
    { id: 'standard', label: 'Стандартный', summary: 'Стандартный', price: 250 },
    { id: 'premium', label: 'Премиум', summary: 'Премиум', price: 450 },
];

// Параметры
const featureOptions = [
    { id: 'file-sharing', label: 'Обмен файлами', price: 120 },
    { id: 'encryption', label: 'Шифрование ваших данных', price: 180 },
    { id: 'versions', label: 'История версий', price: 110 },
    { id: 'collaboration', label: 'Совместная работа', price: 150 },
    { id: 'import', label: 'Импорт заметок из приложений', price: 90 },
    { id: 'backup', label: 'Рез. копирование базы данных', price: 140 },
    { id: 'priority-support', label: 'Приоритетная поддержка', price: 200 },
    { id: 'custom-modules', label: 'Кастомные модули', price: 230 },
    { id: 'infra', label: 'Персональная инфраструктура', price: 260 },
];

// SLA
const slaOptions = [
    { id: 'basic', label: 'Базовое', summary: 'Базовое SLA', price: 0 },
    { id: 'premium', label: 'Премиум', summary: 'Премиум SLA', price: 200 },
];

// API
const apiOptions = [
    { id: 'basic', label: 'Базовое', summary: 'Базовое API', price: 0 },
    { id: 'standard', label: 'Стандартное', summary: 'Стандартное API', price: 160 },
    { id: 'premium', label: 'Премиум', summary: 'Премиум API', price: 260 },
];

// Аналитика и логи
const analyticsOptions = [
    { id: 'standard', label: 'Стандартная', summary: 'Стандартная аналитика', price: 0 },
    { id: 'advanced', label: 'Расширенная', summary: 'Расширенная аналитика', price: 140 },
    { id: 'full', label: 'Полная', summary: 'Полная аналитика и логи', price: 260 },
];

// Пилюля-кнопка c единственным выбором и чек боксом
function Pill({ active, children, onClick, className = '', showBullet = false }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={
                `inline-flex items-center rounded-full 
         border border-white bg-white 
         px-3.5 py-1.5 text-xs md:text-sm font-medium 
         text-black whitespace-nowrap transition
         hover:bg-neutral-100 ` + className
            }
        >
            {showBullet && (
                <span className="mr-2 flex h-4 w-4 items-center justify-center rounded-full border border-black">
                    {active && <span className="h-2 w-2 rounded-full bg-black" />}
                </span>
            )}
            <span>{children}</span>
        </button>
    );
}

// Пилюля-кнопка 2 с множественным выбором без чекбоксов
function Pill2({ active, children, onClick, className = '' }) {
    const baseClasses =
        'inline-flex items-center rounded-full px-3.5 py-1.5 text-xs md:text-sm ' +
        'font-medium whitespace-nowrap border transition';

    const stateClasses = active
        ? 'bg-white text-black border-white hover:bg-neutral-100'
        : 'bg-black text-white border-white hover:bg-neutral-800';

    return (
        <button
            type="button"
            onClick={onClick}
            className={`${baseClasses} ${stateClasses} ${className}`}
        >
            {children}
        </button>
    );
}


export function TariffBuilder({ onOpenModal }) {
    const [activeTab, setActiveTab] = useState('custom');

    const [storageId, setStorageId] = useState('50mb');
    const [fileSizeId, setFileSizeId] = useState('10mb');
    const [docsId, setDocsId] = useState('500');
    const [roleId, setRoleId] = useState('basic');

    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [slaId, setSlaId] = useState('basic');
    const [apiId, setApiId] = useState('basic');
    const [analyticsId, setAnalyticsId] = useState('standard');

    const selectedStorage = storageOptions.find(o => o.id === storageId) || storageOptions[0];
    const selectedFileSize = maxFileSizeOptions.find(o => o.id === fileSizeId) || maxFileSizeOptions[0];
    const selectedDocs = docsCountOptions.find(o => o.id === docsId) || docsCountOptions[0];
    const selectedRole = roleOptions.find(o => o.id === roleId) || roleOptions[0];
    const selectedSla = slaOptions.find(o => o.id === slaId) || slaOptions[0];
    const selectedApi = apiOptions.find(o => o.id === apiId) || apiOptions[0];
    const selectedAnalytics = analyticsOptions.find(o => o.id === analyticsId) || analyticsOptions[0];

    const featuresPrice = featureOptions
        .filter(f => selectedFeatures.includes(f.id))
        .reduce((sum, f) => sum + f.price, 0);

    const totalPrice =
        selectedStorage.price +
        selectedFileSize.price +
        selectedDocs.price +
        selectedRole.price +
        selectedSla.price +
        selectedApi.price +
        selectedAnalytics.price +
        featuresPrice;

    const toggleFeature = (id) => {
        setSelectedFeatures((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    return (
        <section className="min-h-screen bg-neutral-950 text-white py-10 md:py-16 px-4">
            <div className="mx-auto max-w-6xl space-y-10">
                {/* Заголовок */}
                <header className="text-center space-y-3">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
                        Одно место для всех
                        <br />
                        ваших заметок
                        <br />
                        и документаций и проектов
                    </h1>
                </header>

                {/* Табы */}
                <div className="flex justify-center">
                    <div className="inline-flex items-center rounded-full border border-neutral-700 bg-black/70 p-1 text-sm">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={
                                    'px-4 py-1.5 rounded-full transition ' +
                                    (activeTab === tab.id
                                        ? 'bg-white text-black font-semibold'
                                        : 'text-neutral-200 hover:bg-neutral-800')
                                }
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Карточка конструктора */}
                <div className="rounded-3xl border border-neutral-800 bg-black/70 p-4 md:p-6 lg:p-8">
                    <div className="grid gap-6 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
                        {/* Левая колонка — итоговый тариф */}
                        <aside className="flex flex-col rounded-2xl border border-neutral-800 bg-black/80 p-5 md:p-6 lg:p-7">
                            <div className="space-y-2">
                                <h2 className="text-xl font-semibold text-center">Собрать свой <br /> тариф</h2>
                                <p className="text-sm text-neutral-400 text-center">
                                    Подберите параметры и функции, чтобы получить тариф, идеально
                                    подходящий вашему проекту.
                                </p>
                            </div>

                            <div className="mt-6 flex items-baseline gap-2">
                                <span className="text-3xl font-semibold">{totalPrice} ₽</span>
                                <span className="text-sm text-neutral-400">/ месяц</span>
                            </div>

                            <ul className="mt-4 space-y-2 text-xs text-neutral-100">
                                <li className="flex gap-2">
                                    <span className="mt-0.5 text-base leading-none">✓</span>
                                    <span>Хранилище: {selectedStorage.summary}</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="mt-0.5 text-base leading-none">✓</span>
                                    <span>Макс. размер файла: {selectedFileSize.summary}</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="mt-0.5 text-base leading-none">✓</span>
                                    <span>Количество документов: {selectedDocs.summary}</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="mt-0.5 text-base leading-none">✓</span>
                                    <span>Модуль роли на выбор: {selectedRole.summary}</span>
                                </li>
                            </ul>

                            <div className="mt-auto pt-6">
                                <button
                                    type="button"
                                    onClick={onOpenModal}
                                    className="w-full rounded-full bg-white py-2.5 text-sm font-semibold text-black shadow-sm transition hover:bg-neutral-200"
                                >
                                    Написать нам
                                </button>
                            </div>
                        </aside>

                        {/* Правая колонка — настройки */}
                        <div className="space-y-6 text-sm">
                            {/* Хранилище / размер файла / документы */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold">
                                    Выберите нужные параметры и функции, чтобы настроить план под себя
                                </h3>

                                <div className="grid gap-4 md:grid-cols-3">
                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                                            Хранилище
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {storageOptions.map(opt => (
                                                <Pill
                                                    key={opt.id}
                                                    active={storageId === opt.id}
                                                    onClick={() => setStorageId(opt.id)}
                                                    showBullet
                                                >
                                                    {opt.label}
                                                </Pill>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                                            Макс. размер файла
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {maxFileSizeOptions.map(opt => (
                                                <Pill
                                                    key={opt.id}
                                                    active={fileSizeId === opt.id}
                                                    onClick={() => setFileSizeId(opt.id)}
                                                    showBullet
                                                >
                                                    {opt.label}
                                                </Pill>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                                            Количество документов
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {docsCountOptions.map(opt => (
                                                <Pill
                                                    key={opt.id}
                                                    active={docsId === opt.id}
                                                    onClick={() => setDocsId(opt.id)}
                                                    showBullet
                                                >
                                                    {opt.label}
                                                </Pill>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Модуль роли */}
                            <div className="space-y-2">
                                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                                    Модуль роли на выбор
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {roleOptions.map(opt => (
                                        <Pill
                                            key={opt.id}
                                            active={roleId === opt.id}
                                            onClick={() => setRoleId(opt.id)}
                                            showBullet
                                        >
                                            {opt.label}
                                        </Pill>
                                    ))}
                                </div>
                            </div>

                            {/* Параметры */}
                            <div className="space-y-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                                    Выделите параметры, которые вам нужны
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {featureOptions.map(opt => (
                                        <Pill2
                                            key={opt.id}
                                            active={selectedFeatures.includes(opt.id)}
                                            onClick={() => toggleFeature(opt.id)}
                                        >
                                            {opt.label}
                                        </Pill2>
                                    ))}
                                </div>
                            </div>

                            {/* Доп. возможности */}
                            <div className="space-y-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                                    Дополнительные возможности
                                </p>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold text-neutral-300">SLA</p>
                                        <div className="flex flex-wrap gap-2">
                                            {slaOptions.map(opt => (
                                                <Pill
                                                    key={opt.id}
                                                    active={slaId === opt.id}
                                                    onClick={() => setSlaId(opt.id)}
                                                    showBullet
                                                >
                                                    {opt.label}
                                                </Pill>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold text-neutral-300">
                                            Расширенное API
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {apiOptions.map(opt => (
                                                <Pill
                                                    key={opt.id}
                                                    active={apiId === opt.id}
                                                    onClick={() => setApiId(opt.id)}
                                                    showBullet
                                                >
                                                    {opt.label}
                                                </Pill>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-xs font-semibold text-neutral-300">
                                        Расширенная аналитика и логи
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {analyticsOptions.map(opt => (
                                            <Pill
                                                key={opt.id}
                                                active={analyticsId === opt.id}
                                                onClick={() => setAnalyticsId(opt.id)}
                                                showBullet
                                            >
                                                {opt.label}
                                            </Pill>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}