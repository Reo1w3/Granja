export interface Cattle {
    id: string;
    colateral: string;
    birthDate: string; // YYYY-MM
    status: 'active' | 'sold' | 'dead';
    breed: string;
    weight: number;
    notes: string;
    dateAdded: string;
}

export type CattleFormData = Omit<Cattle, 'id' | 'dateAdded' | 'status'> & {
    weight?: number;
    status?: 'active' | 'sold' | 'dead';
};

export type DashboardFilter = 'all' | 'weaning' | 'breeding' | 'culling';
