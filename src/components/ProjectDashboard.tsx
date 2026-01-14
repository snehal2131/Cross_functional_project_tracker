import { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { DepartmentFilter } from './DepartmentFilter';
import { OKRPanel } from './OKRPanel';
import { mockProjects, mockOKRs } from '../data/mockData';

export type Department = 'All' | 'Product' | 'Ops' | 'HR' | 'Marketing';

export function ProjectDashboard() {
  const [selectedDepartment, setSelectedDepartment] = useState<Department>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects = selectedDepartment === 'All'
    ? mockProjects
    : mockProjects.filter(project => project.department === selectedDepartment);

  const selectedProject = selectedProjectId 
    ? mockProjects.find(p => p.id === selectedProjectId)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <DepartmentFilter
            selected={selectedDepartment}
            onSelect={setSelectedDepartment}
          />
          
          <div className="mt-6 space-y-4">
            {filteredProjects.length > 0 ? (
              filteredProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isSelected={selectedProjectId === project.id}
                  onClick={() => setSelectedProjectId(
                    selectedProjectId === project.id ? null : project.id
                  )}
                />
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <p className="text-gray-500">No projects found for {selectedDepartment}</p>
              </div>
            )}
          </div>
        </div>

        {/* OKR Sidebar */}
        <div className="lg:col-span-1">
          <OKRPanel 
            okrs={mockOKRs} 
            department={selectedDepartment}
            selectedProject={selectedProject}
          />
        </div>
      </div>
    </div>
  );
}
