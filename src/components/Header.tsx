import { Plus } from 'lucide-react';

interface HeaderProps {
  onAddProject: () => void;
}

export function Header({ onAddProject }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Cross-Functional Project Tracker</h1>
            <p className="text-gray-600 mt-1">
              Unified dashboard for all team projects and OKRs
            </p>
          </div>
          <button
            onClick={onAddProject}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Project
          </button>
        </div>
      </div>
    </header>
  );
}
