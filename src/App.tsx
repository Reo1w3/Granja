import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CattleForm from './components/CattleForm';
import CattleList from './components/CattleList';
import Button from './components/ui/Button';
import { CattleProvider } from './context/CattleContext';
import type { Cattle, DashboardFilter } from './types';

type View = 'dashboard' | 'entry' | 'list';

function App() {
  const [view, setView] = useState<View>('dashboard');
  const [editingItem, setEditingItem] = useState<Cattle | null>(null);
  const [dashboardFilter, setDashboardFilter] = useState<DashboardFilter>('all');

  const handleDashboardClick = (filter: DashboardFilter) => {
    setDashboardFilter(filter);
    setView('list');
  };

  const handleEdit = (item: Cattle) => {
    setEditingItem(item);
    setView('entry');
  };

  const handleFormComplete = () => {
    setEditingItem(null);
    setView('list');
  };

  return (
    <CattleProvider>
      <Layout>
        <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
          <Button
            variant={view === 'dashboard' ? 'primary' : 'secondary'}
            onClick={() => { setView('dashboard'); setEditingItem(null); }}
          >
            Tablero
          </Button>
          <Button
            variant={view === 'entry' ? 'primary' : 'secondary'}
            onClick={() => { setView('entry'); setEditingItem(null); }}
          >
            Agregar Ganado
          </Button>
          <Button
            variant={view === 'list' ? 'primary' : 'secondary'}
            onClick={() => { setView('list'); setEditingItem(null); setDashboardFilter('all'); }}
          >
            Inventario
          </Button>
        </div>

        {view === 'dashboard' && <Dashboard onCardClick={handleDashboardClick} />}

        {view === 'entry' && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <CattleForm
              initialData={editingItem}
              onComplete={handleFormComplete}
            />
          </div>
        )}

        {view === 'list' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem' }}>Inventario Completo</h2>
            </div>
            <CattleList onEdit={handleEdit} filter={dashboardFilter} />
          </div>
        )}
      </Layout>
    </CattleProvider>
  );
}

export default App;
