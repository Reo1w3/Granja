import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
        }}>
            <header style={{
                background: 'var(--color-white)',
                padding: '1rem 2rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🐄</span>
                    <h1 style={{ fontSize: '1.25rem', margin: 0 }}>Cattle Counter</h1>
                </div>
            </header>

            <main style={{
                flex: 1,
                padding: '2rem',
                maxWidth: '1200px',
                margin: '0 auto',
                width: '100%'
            }}>
                {children}
            </main>

            <footer style={{
                textAlign: 'center',
                padding: '1rem',
                color: 'var(--color-text-light)',
                fontSize: '0.875rem'
            }}>
                &copy; {new Date().getFullYear()} Granja App
            </footer>
        </div>
    );
};

export default Layout;
