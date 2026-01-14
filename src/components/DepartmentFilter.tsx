import { Building2, Package, Users, Megaphone, LayoutGrid } from 'lucide-react';
import { Department } from './ProjectDashboard';

interface DepartmentFilterProps {
  selected: Department;
  onSelect: (dept: Department) => void;
}

const departments: { name: Department; icon: any; color: string }[] = [
  { name: 'All', icon: LayoutGrid, color: 'gray' },
  { name: 'Product', icon: Package, color: 'blue' },
  { name: 'Ops', icon: Building2, color: 'green' },
  { name: 'HR', icon: Users, color: 'purple' },
  { name: 'Marketing', icon: Megaphone, color: 'orange' },
];

export function DepartmentFilter({ selected, onSelect }: DepartmentFilterProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h2 className="text-gray-900 mb-3">Departments</h2>
      <div className="flex flex-wrap gap-2">
        {departments.map(dept => {
          const Icon = dept.icon;
          const isSelected = selected === dept.name;
          
          return (
            <button
              key={dept.name}
              onClick={() => onSelect(dept.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isSelected
                  ? `bg-${dept.color}-100 text-${dept.color}-700 border-2 border-${dept.color}-300`
                  : 'bg-gray-50 text-gray-700 border-2 border-transparent hover:bg-gray-100'
              }`}
              style={{
                backgroundColor: isSelected ? `var(--color-${dept.color}-100, #e0f2fe)` : undefined,
                color: isSelected ? `var(--color-${dept.color}-700, #0369a1)` : undefined,
                borderColor: isSelected ? `var(--color-${dept.color}-300, #7dd3fc)` : undefined,
              }}
            >
              <Icon className="w-4 h-4" />
              {dept.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
