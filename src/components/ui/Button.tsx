import React from 'react';

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    type?: 'button' | 'submit' | 'reset';
    style?: React.CSSProperties;
}

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
    style = {}
}) => {
    const baseStyle: React.CSSProperties = {
        padding: '0.75rem 1.5rem',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        fontWeight: 600,
        transition: 'all 0.2s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        fontSize: '0.875rem'
    };

    const variants: Record<string, React.CSSProperties> = {
        primary: {
            background: 'var(--color-primary)',
            color: 'white',
        },
        secondary: {
            background: 'var(--color-secondary)',
            color: 'var(--color-primary-dark)',
        },
        danger: {
            background: 'var(--color-danger)',
            color: 'white',
        }
    };

    return (
        <button
            type={type}
            onClick={onClick}
            style={{ ...baseStyle, ...variants[variant], ...style }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
            onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
        >
            {children}
        </button>
    );
};

export default Button;
