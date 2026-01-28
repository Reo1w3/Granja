import React from 'react';

interface InputProps {
    label?: string;
    id?: string;
    type?: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    placeholder?: string;
    required?: boolean;
    style?: React.CSSProperties;
}

const Input: React.FC<InputProps> = ({
    label,
    id,
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    style
}) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', ...style }}>
            {label && (
                <label htmlFor={id} style={{ fontWeight: 500, fontSize: '0.875rem', color: 'var(--color-text)' }}>
                    {label} {required && <span style={{ color: 'var(--color-danger)' }}>*</span>}
                </label>
            )}
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                style={{
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid #e5e7eb',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                    width: '100%'
                }}
                onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
                onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
            />
        </div>
    );
};

export default Input;
