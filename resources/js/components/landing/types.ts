export type AuthMode = 'login' | 'register' | 'checkout';

export type RegionCode = 'ID' | 'SG' | 'EN';

export type PreviewTab = 'management' | 'agent' | 'content';

export type PackagePlan = {
    id: string;
    name: string;
    price: number;
    originalPrice: number;
    description: string;
    features: string[];
    featured?: boolean;
    dark?: boolean;
};

export type OpenAuth = (mode: AuthMode, plan?: PackagePlan) => void;

export type Navigate = (id: string) => void;
