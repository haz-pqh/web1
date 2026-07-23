import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgramFinder } from './components/ProgramFinder';
import { VirtualCampus } from './components/VirtualCampus';
import { AdvisorChat } from './components/AdvisorChat';
import { TuitionCalculator } from './components/TuitionCalculator';
import { ResearchShowcase } from './components/ResearchShowcase';
import { StudentLife } from './components/StudentLife';
import { EventsNews } from './components/EventsNews';
import { ApplicationModal } from './components/ApplicationModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState<boolean>(false);
  const [applyProgramTitle, setApplyProgramTitle] = useState<string | undefined>(undefined);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [programSearchQuery, setProgramSearchQuery] = useState<string>('');

  const handleOpenApplyModal = (programTitle?: string) => {
    setApplyProgramTitle(programTitle);
    setIsApplyModalOpen(true);
  };

  const handleSearchProgram = (query: string) => {
    setProgramSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenApplyModal={() => handleOpenApplyModal()}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        isChatOpen={isChatOpen}
      />

      {/* Main View Container */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero
              onNavigate={setActiveTab}
              onOpenApplyModal={() => handleOpenApplyModal()}
              onToggleChat={() => setIsChatOpen(true)}
              onSearchProgram={handleSearchProgram}
            />

            <ProgramFinder
              onOpenApplyModal={handleOpenApplyModal}
              initialSearchQuery={programSearchQuery}
            />

            <VirtualCampus />

            <TuitionCalculator />

            <ResearchShowcase />

            <StudentLife />

            <EventsNews />
          </>
        )}

        {activeTab === 'academics' && (
          <ProgramFinder
            onOpenApplyModal={handleOpenApplyModal}
            initialSearchQuery={programSearchQuery}
          />
        )}

        {activeTab === 'campus' && <VirtualCampus />}

        {activeTab === 'calculator' && <TuitionCalculator />}

        {activeTab === 'research' && <ResearchShowcase />}

        {activeTab === 'events' && <EventsNews />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={setActiveTab}
        onOpenApplyModal={() => handleOpenApplyModal()}
      />

      {/* AI Counselor Chat Drawer */}
      <AdvisorChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Application Form Modal */}
      <ApplicationModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        preselectedProgramTitle={applyProgramTitle}
      />
    </div>
  );
}
