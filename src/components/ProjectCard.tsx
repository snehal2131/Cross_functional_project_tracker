import { Calendar, Users, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  isSelected: boolean;
  onClick: () => void;
}

export function ProjectCard({ project, isSelected, onClick }: ProjectCardProps) {
  const statusConfig = {
    'On Track': { color: 'green', icon: CheckCircle2 },
    'At Risk': { color: 'orange', icon: Clock },
    'Blocked': { color: 'red', icon: Circle },
  };

  const config = statusConfig[project.status];
  const StatusIcon = config.icon;

  const getDepartmentColor = (dept: string) => {
    const colors: Record<string, string> = {
      Product: 'blue',
      Ops: 'green',
      HR: 'purple',
      Marketing: 'orange',
    };
    return colors[dept] || 'gray';
  };

  const deptColor = getDepartmentColor(project.department);

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg border-2 p-6 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-blue-500 shadow-md' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="px-3 py-1 rounded-full text-white"
              style={{ backgroundColor: `var(--color-${deptColor}-600, #2563eb)` }}
            >
              {project.department}
            </span>
            <span
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-${config.color}-700 bg-${config.color}-100`}
              style={{
                backgroundColor: `var(--color-${config.color}-100, #dbeafe)`,
                color: `var(--color-${config.color}-700, #1d4ed8)`,
              }}
            >
              <StatusIcon className="w-4 h-4" />
              {project.status}
            </span>
          </div>
          <h3 className="text-gray-900">{project.name}</h3>
          <p className="text-gray-600 mt-1">{project.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-6 text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Due {project.dueDate}
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          {project.team.length} members
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-600">Progress</span>
          <span className="text-gray-900">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all"
            style={{
              width: `${project.progress}%`,
              backgroundColor: `var(--color-${deptColor}-600, #2563eb)`,
            }}
          />
        </div>
      </div>

      {isSelected && project.tasks && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="text-gray-900 mb-2">Key Tasks</h4>
          <ul className="space-y-2">
            {project.tasks.map((task, idx) => (
              <li key={idx} className="flex items-center gap-2 text-gray-700">
                {task.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                ) : (
                  <Circle className="w-4 h-4 text-gray-400" />
                )}
                <span className={task.completed ? 'line-through text-gray-500' : ''}>
                  {task.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
