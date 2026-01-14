import { Target, TrendingUp } from 'lucide-react';
import { OKR, Project } from '../types';
import { Department } from './ProjectDashboard';

interface OKRPanelProps {
  okrs: OKR[];
  department: Department;
  selectedProject: Project | null;
}

export function OKRPanel({ okrs, department, selectedProject }: OKRPanelProps) {
  const filteredOKRs = department === 'All'
    ? okrs
    : okrs.filter(okr => okr.department === department);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-8">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-5 h-5 text-blue-600" />
        <h2 className="text-gray-900">OKRs</h2>
      </div>

      {selectedProject && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-900 mb-1">Selected Project</p>
          <p className="text-blue-700">{selectedProject.name}</p>
          <div className="mt-2 flex items-center gap-2 text-blue-600">
            <TrendingUp className="w-4 h-4" />
            <span>{selectedProject.progress}% Complete</span>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredOKRs.length > 0 ? (
          filteredOKRs.map(okr => (
            <div key={okr.id} className="border-b border-gray-200 pb-4 last:border-b-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-gray-900">{okr.objective}</h3>
              </div>
              <p className="text-gray-600 mb-3">{okr.department}</p>
              
              <div className="space-y-3">
                {okr.keyResults.map((kr, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-700">KR{idx + 1}: {kr.name}</span>
                      <span className="text-gray-900">{kr.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          kr.progress >= 70
                            ? 'bg-green-500'
                            : kr.progress >= 40
                            ? 'bg-orange-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${kr.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">
            No OKRs for {department}
          </p>
        )}
      </div>
    </div>
  );
}
