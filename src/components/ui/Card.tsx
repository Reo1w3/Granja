import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className = '', style = {} }) => {
    return (
        <div className={className} style={{
            background: 'var(--color-white)',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid rgba(0,0,0,0.05)',
            ...style
        }}>
            {children}
        </div>
    );
};

export default Card;
