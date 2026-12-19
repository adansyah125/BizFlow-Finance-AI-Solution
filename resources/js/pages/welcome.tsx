import { Head } from '@inertiajs/react';
import { useCallback, useState } from 'react';
import AudienceTracks from '@/components/landing/AudienceTracks';
import AuthModal from '@/components/landing/AuthModal';
import FaqSection from '@/components/landing/FaqSection';
// import FinalCTA from '@/components/landing/FinalCTA';
import Footer from '@/components/landing/Footer';
import HeroSection from '@/components/landing/HeroSection';
// import JourneyRoadmap from '@/components/landing/JourneyRoadmap';
import Navbar from '@/components/landing/Navbar';
import PillarsSection from '@/components/landing/PillarManagement';
import PricingSection from '@/components/landing/PricingSection';
import type {
    AuthMode,
    Navigate,
    OpenAuth,
    PackagePlan,
    PreviewTab,
} from '@/components/landing/types';

type AuthState = {
    mode: AuthMode;
    plan?: PackagePlan;
};

export default function Welcome() {
    const [authState, setAuthState] = useState<AuthState | null>(null);
    const [activeTab, setActiveTab] = useState<PreviewTab>('management');

    const navigate = useCallback<Navigate>((id) => {
        document
            .getElementById(id)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, []);

    const openAuth = useCallback<OpenAuth>((mode, plan) => {
        setAuthState({ mode, plan });
    }, []);

    const closeAuth = useCallback(() => {
        setAuthState(null);
    }, []);

    const changeMode = useCallback((mode: AuthMode) => {
        setAuthState((current) => ({ ...current, mode }));
    }, []);

    const selectPlan = useCallback(
        (plan: PackagePlan) => {
            openAuth('checkout', plan);
        },
        [openAuth],
    );

    const askAI = useCallback(() => {
        setActiveTab('agent');
        navigate('pratinjau');
    }, [navigate]);

    return (
        <div className="min-h-screen bg-[#0F0F14] font-sans text-[#F4F4F5] antialiased">
            <Head title="BizFlow — Bangun & Kelola Bisnis Lebih Terarah" />

            <Navbar
                onOpenAuth={openAuth}
                onAskAI={askAI}
                onNavigate={navigate}
            />

            <main className="[&>section]:scroll-mt-24">
                <HeroSection
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    onOpenAuth={openAuth}
                    onAskAI={askAI}
                    onNavigate={navigate}
                />
                <AudienceTracks onOpenAuth={openAuth} />
                <PillarsSection onAskAI={askAI} />
                {/* <JourneyRoadmap onOpenAuth={openAuth} /> */}
                <PricingSection onSelectPlan={selectPlan} />
                <FaqSection onAskAI={askAI} />
                {/* <FinalCTA onOpenAuth={openAuth} /> */}
            </main>

            <Footer onNavigate={navigate} />

            <AuthModal
                open={authState !== null}
                mode={authState?.mode ?? 'login'}
                plan={authState?.plan}
                onClose={closeAuth}
                onModeChange={changeMode}
            />
        </div>
    );
}
