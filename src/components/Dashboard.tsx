import React from 'react';
import { useCattle } from '../context/CattleContext';
import Card from './ui/Card';
import type { DashboardFilter } from '../types';

interface DashboardProps {
    onCardClick: (filter: DashboardFilter) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onCardClick }) => {
    const { cattle } = useCattle();

    const total = cattle.filter(c => c.status === 'active' || !c.status).length;

    // Helper to get age in months
    const getAgeInMonths = (birthDate: string) => {
        if (!birthDate) return 0;
        const [year, month] = birthDate.split('-').map(Number);
        const birth = new Date(year, month - 1);
        const now = new Date();
        return (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
    };

    // Notifications logic
    const notifications = {
        weaning: cattle.filter(c => {
            const age = getAgeInMonths(c.birthDate);
            return (c.status === 'active' || !c.status) && age >= 7 && age <= 8;
        }).length,
        breeding: cattle.filter(c => {
            const age = getAgeInMonths(c.birthDate);
            return (c.status === 'active' || !c.status) && age >= 14 && age <= 16;
        }).length,
        culling: cattle.filter(c => {
            const age = getAgeInMonths(c.birthDate);
            return (c.status === 'active' || !c.status) && age >= 120; // 10 years
        }).length
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div onClick={() => onCardClick('all')} style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                    <Card>
                        <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ganado Activo</h3>
                        <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>{total}</p>
                    </Card>
                </div>

                <div onClick={() => onCardClick('weaning')} style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                    <Card style={{ background: 'var(--color-white)', borderLeft: '4px solid var(--color-accent)' }}>
                        <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Próximos a Desmadre</h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text)' }}>{notifications.weaning}</p>
                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>animales (7-8 meses)</span>
                        </div>
                    </Card>
                </div>

                <div onClick={() => onCardClick('breeding')} style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                    <Card style={{ background: 'var(--color-white)', borderLeft: '4px solid #eab308' }}>
                        <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Listos para Toro</h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text)' }}>{notifications.breeding}</p>
                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>animales (14-16 meses)</span>
                        </div>
                    </Card>
                </div>

                <div onClick={() => onCardClick('culling')} style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                    <Card style={{ background: 'var(--color-white)', borderLeft: '4px solid var(--color-danger)' }}>
                        <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Alerta de Descarte</h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text)' }}>{notifications.culling}</p>
                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>animales (&gt; 10 años)</span>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
