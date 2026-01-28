import React, { useState } from 'react';
import { useCattle } from '../context/CattleContext';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import type { Cattle, CattleFormData } from '../types';

interface CattleFormProps {
    initialData?: Cattle | null;
    onComplete?: () => void;
}

const CattleForm: React.FC<CattleFormProps> = ({ initialData = null, onComplete }) => {
    const { addCattle, updateCattle } = useCattle();
    const [formData, setFormData] = useState<CattleFormData>({
        colateral: initialData?.colateral || '',
        breed: initialData?.breed || '',
        birthDate: initialData?.birthDate || '',
        weight: initialData?.weight || 0,
        notes: initialData?.notes || '',
        status: initialData?.status || 'active'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const dataToSave = {
            ...formData,
            weight: formData.weight ? Number(formData.weight) : 0
        };

        if (initialData) {
            updateCattle(initialData.id, dataToSave);
        } else {
            addCattle(dataToSave);
        }

        if (onComplete) {
            onComplete();
        } else {
            setFormData({ colateral: '', breed: '', birthDate: '', weight: 0, notes: '', status: 'active' });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    return (
        <Card className="cattle-form">
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                {initialData ? 'Editar Ganado' : 'Agregar Ganado'}
            </h2>
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <Input
                        id="colateral"
                        label="Colateral (ID)"
                        value={formData.colateral}
                        onChange={handleChange}
                        placeholder="Ej. A-101"
                        required
                    />
                    <Input
                        id="breed"
                        label="Raza"
                        value={formData.breed}
                        onChange={handleChange}
                        placeholder="Ej. Angus"
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <Input
                        id="birthDate"
                        label="Fecha de Nacimiento"
                        type="month"
                        value={formData.birthDate}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        id="weight"
                        label="Peso (kg) - Opcional"
                        type="number"
                        value={formData.weight || ''}
                        onChange={handleChange}
                        placeholder="0.0"
                    />
                </div>

                {initialData && (
                    <div style={{ marginBottom: '1rem' }}>
                        <label htmlFor="status" style={{ fontWeight: 500, fontSize: '0.875rem', color: 'var(--color-text)' }}>Estado</label>
                        <select
                            id="status"
                            value={formData.status}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid #e5e7eb',
                                marginTop: '0.5rem',
                                outline: 'none'
                            }}
                        >
                            <option value="active">Activo</option>
                            <option value="sold">Vendido</option>
                            <option value="dead">Muerto</option>
                        </select>
                    </div>
                )}

                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="notes" style={{ fontWeight: 500, fontSize: '0.875rem', color: 'var(--color-text)' }}>Notas</label>
                    <textarea
                        id="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        style={{
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid #e5e7eb',
                            fontSize: '1rem',
                            outline: 'none',
                            width: '100%',
                            marginTop: '0.5rem',
                            minHeight: '80px',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    {onComplete && (
                        <Button variant="secondary" onClick={onComplete}>Cancelar</Button>
                    )}
                    <Button type="submit">{initialData ? 'Actualizar' : 'Guardar'}</Button>
                </div>
            </form>
        </Card>
    );
};

export default CattleForm;
