import { useState } from 'react';
import { ProjectDashboard } from './components/ProjectDashboard';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { AddProjectModal } from './components/AddProjectModal';
import { KanbanBoard } from './components/KanbanBoard';
import { TimelineView } from './components/TimelineView';
import { OKRTracker } from './components/OKRTracker';
import { RiskDashboard } from './components/RiskDashboard';
import { WeeklySummary } from './components/WeeklySummary';
import { StakeholderUpdates } from './components/StakeholderUpdates';
import { TeamCommunication } from './components/TeamCommunication';

export type ViewType = 'dashboard' | 'kanban' | 'timeline' | 'okr' | 'risks' | 'summary' | 'updates' | 'communication';

export default function App() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <ProjectDashboard />;
      case 'kanban':
        return <KanbanBoard />;
      case 'timeline':
        return <TimelineView />;
      case 'okr':
        return <OKRTracker />;
      case 'risks':
        return <RiskDashboard />;
      case 'summary':
        return <WeeklySummary />;
      case 'updates':
        return <StakeholderUpdates />;
      case 'communication':
        return <TeamCommunication />;
      default:
        return <ProjectDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAddProject={() => setIsAddModalOpen(true)} />
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1">
          {renderView()}
        </main>
      </div>
      <AddProjectModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
}
