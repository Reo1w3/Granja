import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Cattle, CattleFormData } from '../types';

interface CattleContextType {
    cattle: Cattle[];
    addCattle: (data: CattleFormData) => void;
    updateCattle: (id: string, data: Partial<CattleFormData>) => void;
    removeCattle: (id: string) => void;
}

const CattleContext = createContext<CattleContextType | undefined>(undefined);

export const useCattle = () => {
    const context = useContext(CattleContext);
    if (!context) {
        throw new Error('useCattle must be used within a CattleProvider');
    }
    return context;
};

export const CattleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Load from local storage initially
    const [cattle, setCattle] = useState<Cattle[]>(() => {
        const saved = localStorage.getItem('cattle_data');
        return saved ? JSON.parse(saved) : [];
    });

    // Save to local storage whenever cattle changes
    useEffect(() => {
        localStorage.setItem('cattle_data', JSON.stringify(cattle));
    }, [cattle]);

    const addCattle = (newCattle: CattleFormData) => {
        setCattle(prev => [...prev, {
            ...newCattle,
            id: crypto.randomUUID(),
            dateAdded: new Date().toISOString(),
            status: newCattle.status || 'active',
            weight: newCattle.weight || 0
        } as Cattle]);
    };

    const updateCattle = (id: string, updatedData: Partial<CattleFormData>) => {
        setCattle(prev => prev.map(item => item.id === id ? { ...item, ...updatedData } : item));
    };

    const removeCattle = (id: string) => {
        setCattle(prev => prev.filter(item => item.id !== id));
    };

    return (
        <CattleContext.Provider value={{ cattle, addCattle, updateCattle, removeCattle }}>
            {children}
        </CattleContext.Provider>
    );
};
