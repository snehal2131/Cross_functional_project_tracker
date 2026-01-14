import { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { mockProjects } from '../data/mockData';
import { Project } from '../types';
import { GripVertical, Users, Calendar } from 'lucide-react';

type KanbanColumn = 'todo' | 'in-progress' | 'review' | 'done';

const columnConfig: { id: KanbanColumn; title: string; color: string }[] = [
  { id: 'todo', title: 'To Do', color: 'gray' },
  { id: 'in-progress', title: 'In Progress', color: 'blue' },
  { id: 'review', title: 'Review', color: 'orange' },
  { id: 'done', title: 'Done', color: 'green' },
];

function getColumnForProject(project: Project): KanbanColumn {
  if (project.progress === 100) return 'done';
  if (project.progress >= 70) return 'review';
  if (project.progress >= 30) return 'in-progress';
  return 'todo';
}

interface ProjectCardProps {
  project: Project;
  currentColumn: KanbanColumn;
  onMove: (projectId: string, toColumn: KanbanColumn) => void;
}

function ProjectCard({ project, currentColumn, onMove }: ProjectCardProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'project',
    item: { id: project.id, currentColumn },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const deptColor = 
    project.department === 'Product' ? 'blue' :
    project.department === 'Ops' ? 'green' :
    project.department === 'HR' ? 'purple' : 'orange';

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-move ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start gap-2">
        <GripVertical className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
        <div className="flex-1">
          <span
            className="inline-block px-2 py-1 rounded text-white mb-2"
            style={{ 
              backgroundColor: `var(--color-${deptColor}-600, #2563eb)`,
              fontSize: '0.75rem'
            }}
          >
            {project.department}
          </span>
          <h4 className="text-gray-900 mb-2">{project.name}</h4>
          <p className="text-gray-600 mb-3">{project.description}</p>
          
          <div className="flex items-center gap-4 text-gray-500">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{project.team.length}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{project.dueDate}</span>
            </div>
          </div>

          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full bg-blue-600"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ColumnProps {
  column: { id: KanbanColumn; title: string; color: string };
  projects: Project[];
  onDrop: (projectId: string, toColumn: KanbanColumn) => void;
}

function Column({ column, projects, onDrop }: ColumnProps) {
  const [{ isOver }, drop] = useDrop({
    accept: 'project',
    drop: (item: { id: string; currentColumn: KanbanColumn }) => {
      if (item.currentColumn !== column.id) {
        onDrop(item.id, column.id);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`bg-gray-100 rounded-lg p-4 transition-colors ${
        isOver ? 'bg-blue-50 ring-2 ring-blue-400' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900">{column.title}</h3>
        <span 
          className="px-2 py-1 rounded-full text-white"
          style={{ backgroundColor: `var(--color-${column.color}-600, #2563eb)` }}
        >
          {projects.length}
        </span>
      </div>

      <div className="space-y-3 min-h-[200px]">
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            currentColumn={column.id}
            onMove={onDrop}
          />
        ))}
      </div>
    </div>
  );
}

export function KanbanBoard() {
  const [projectColumns, setProjectColumns] = useState<Map<string, KanbanColumn>>(() => {
    const map = new Map<string, KanbanColumn>();
    mockProjects.forEach(project => {
      map.set(project.id, getColumnForProject(project));
    });
    return map;
  });

  const handleDrop = (projectId: string, toColumn: KanbanColumn) => {
    setProjectColumns(prev => {
      const newMap = new Map(prev);
      newMap.set(projectId, toColumn);
      return newMap;
    });
  };

  const getProjectsForColumn = (columnId: KanbanColumn) => {
    return mockProjects.filter(p => projectColumns.get(p.id) === columnId);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-8">
        <div className="mb-6">
          <h1 className="text-gray-900">Kanban Board</h1>
          <p className="text-gray-600 mt-1">Drag and drop projects between columns</p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {columnConfig.map(column => (
            <Column
              key={column.id}
              column={column}
              projects={getProjectsForColumn(column.id)}
              onDrop={handleDrop}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
}