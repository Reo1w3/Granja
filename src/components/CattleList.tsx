import React, { useState } from 'react';
import { useCattle } from '../context/CattleContext';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import type { Cattle, DashboardFilter } from '../types';

interface CattleListProps {
    onEdit: (item: Cattle) => void;
    filter: DashboardFilter;
}

const CattleList: React.FC<CattleListProps> = ({ onEdit, filter }) => {
    const { cattle, removeCattle } = useCattle();
    const [searchTerm, setSearchTerm] = useState('');

    const getAgeInMonths = (birthDate: string) => {
        if (!birthDate) return 0;
        const [year, month] = birthDate.split('-').map(Number);
        const birth = new Date(year, month - 1);
        const now = new Date();
        return (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
    };

    const filteredCattle = cattle.filter(item => {
        const matchesSearch = item.colateral.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.breed.toLowerCase().includes(searchTerm.toLowerCase());

        if (!matchesSearch) return false;

        const age = getAgeInMonths(item.birthDate);
        const isActive = item.status === 'active' || !item.status;

        if (filter === 'weaning') return isActive && age >= 7 && age <= 8;
        if (filter === 'breeding') return isActive && age >= 14 && age <= 16;
        if (filter === 'culling') return isActive && age >= 120; // 10 years

        return true;
    });

    const calculateAge = (birthDate: string) => {
        if (!birthDate) return 'Desconocida';
        const [year, month] = birthDate.split('-').map(Number);
        const birth = new Date(year, month - 1);
        const now = new Date();
        const diffMonth = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());

        if (diffMonth < 1) return '< 1 mes';
        if (diffMonth < 12) return `${diffMonth} meses`;
        return `${Math.floor(diffMonth / 12)} años ${diffMonth % 12} meses`;
    };

    const statusColors = {
        active: 'var(--color-secondary)',
        sold: '#fee2e2', // Light red/pink
        dead: '#f3f4f6'  // Grey
    };

    const statusText = {
        active: 'Activo',
        sold: 'Vendido',
        dead: 'Muerto'
    };

    const handleExport = () => {
        const headers = ['Colateral', 'Raza', 'Nacimiento', 'Estado', 'Peso (kg)', 'Notas', 'Fecha Agregado'];
        const csvContent = [
            headers.join(','),
            ...filteredCattle.map(item => [
                item.colateral,
                item.breed,
                item.birthDate,
                statusText[item.status || 'active'],
                item.weight || 0,
                `"${(item.notes || '').replace(/"/g, '""')}"`,
                new Date(item.dateAdded).toLocaleDateString()
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `ganado_export_${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
    };

    if (cattle.length === 0) {
        return (
            <Card style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: 'var(--color-text-light)' }}>No hay ganado registrado aún.</p>
            </Card>
        );
    }

    const title = filter === 'all' ? 'Inventario Completo' :
        filter === 'weaning' ? 'Próximos a Desmadre' :
            filter === 'breeding' ? 'Listos para Toro' :
                'Alerta de Descarte';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>{title}</h2>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ flex: 1 }}>
                    <Input
                        placeholder="Buscar por colateral o raza..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ marginBottom: 0 }}
                    />
                </div>
                <Button variant="secondary" onClick={handleExport}>
                    Exportar CSV
                </Button>
            </div>

            {filteredCattle.length === 0 && (
                <p style={{ textAlign: 'center', color: 'var(--color-text-light)', padding: '2rem' }}>
                    No se encontraron resultados.
                </p>
            )}

            {filteredCattle.map((item) => (
                <Card key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                            <span style={{
                                background: statusColors[item.status || 'active'],
                                color: 'var(--color-primary-dark)',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '4px',
                                fontWeight: 'bold',
                                fontSize: '0.875rem'
                            }}>
                                {item.colateral}
                            </span>
                            <span style={{ fontWeight: 600 }}>{item.breed}</span>
                            {item.status && item.status !== 'active' && (
                                <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: '#9ca3af', color: 'white', borderRadius: '4px', textTransform: 'uppercase' }}>
                                    {statusText[item.status]}
                                </span>
                            )}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                            Edad: {calculateAge(item.birthDate)} • Peso: {item.weight ? `${item.weight} kg` : 'Sin pesar'}
                        </div>
                        {item.notes && (
                            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text)' }}>
                                {item.notes}
                            </p>
                        )}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Button variant="secondary" onClick={() => onEdit(item)} style={{ padding: '0.5rem', fontSize: '0.75rem' }}>
                            Editar
                        </Button>
                        <Button variant="danger" onClick={() => removeCattle(item.id)} style={{ padding: '0.5rem', fontSize: '0.75rem' }}>
                            Eliminar
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default CattleList;
