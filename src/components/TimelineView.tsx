import { mockProjects } from '../data/mockData';
import { Calendar } from 'lucide-react';

export function TimelineView() {
  // Sort projects by due date
  const sortedProjects = [...mockProjects].sort((a, b) => {
    const dateA = new Date(a.dueDate);
    const dateB = new Date(b.dueDate);
    return dateA.getTime() - dateB.getTime();
  });

  // Group by month
  const projectsByMonth: Record<string, typeof mockProjects> = {};
  sortedProjects.forEach(project => {
    const date = new Date(project.dueDate);
    const monthKey = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    if (!projectsByMonth[monthKey]) {
      projectsByMonth[monthKey] = [];
    }
    projectsByMonth[monthKey].push(project);
  });

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900">Timeline View</h1>
        <p className="text-gray-600 mt-1">Project schedule across all teams</p>
      </div>

      <div className="max-w-4xl">
        {Object.entries(projectsByMonth).map(([month, projects]) => (
          <div key={month} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h2 className="text-gray-900">{month}</h2>
            </div>

            <div className="space-y-3 pl-8 border-l-2 border-blue-200">
              {projects.map(project => {
                const deptColor = 
                  project.department === 'Product' ? 'blue' :
                  project.department === 'Ops' ? 'green' :
                  project.department === 'HR' ? 'purple' : 'orange';

                return (
                  <div
                    key={project.id}
                    className="relative bg-white p-4 rounded-lg border border-gray-200 ml-6"
                  >
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-9 w-4 h-4 rounded-full border-4 border-white"
                      style={{ backgroundColor: `var(--color-${deptColor}-600, #2563eb)` }}
                    />
                    
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="px-3 py-1 rounded-full text-white"
                            style={{ backgroundColor: `var(--color-${deptColor}-600, #2563eb)` }}
                          >
                            {project.department}
                          </span>
                          <span className="text-gray-600">Due {project.dueDate}</span>
                        </div>
                        <h3 className="text-gray-900 mb-1">{project.name}</h3>
                        <p className="text-gray-600">{project.description}</p>
                        
                        <div className="mt-3 flex items-center gap-3">
                          <span className="text-gray-700">{project.progress}% complete</span>
                          <div className="flex-1 max-w-xs bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{ 
                                width: `${project.progress}%`,
                                backgroundColor: `var(--color-${deptColor}-600, #2563eb)`
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-1 ml-4">
                        {project.team.slice(0, 3).map((member, idx) => (
                          <div
                            key={idx}
                            className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700"
                          >
                            {member.charAt(0)}
                          </div>
                        ))}
                        {project.team.length > 3 && (
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                            +{project.team.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
