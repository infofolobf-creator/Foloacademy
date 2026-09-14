import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppFloatingButton from '../components/WhatsAppFloatingButton';

export const metadata = {
  title: "FOLO Academy | L'Excellence en Leadership, Management & Digital",
  description:
    "Formations exécutives et professionnelles de haut niveau au Burkina Faso et en Afrique de l'Ouest. Leadership, Management, Intelligence Artificielle et Soft Skills.",
  openGraph: {
    title: "FOLO Academy | L'Excellence en Leadership, Management & Digital",
    description:
      "Formations d'élite pour cadres et dirigeants. Accompagnement présentiel et distanciel.",
    type: 'website',
  },
};

export interface RootLayoutProps {
  children: React.ReactNode;
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export default function RootLayout({
  children,
  currentPath = '/',
  onNavigate,
}: RootLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#050B1F] text-[#F5F1E8] selection:bg-[#C9A961]/30 selection:text-[#F5F1E8] relative overflow-x-hidden">
      {/* Header with navigation */}
      <Header currentPath={currentPath} onNavigate={onNavigate} />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />

      {/* Persistent floating WhatsApp button for mobile & desktop with page context */}
      <WhatsAppFloatingButton currentPath={currentPath} />
    </div>
  );
}

