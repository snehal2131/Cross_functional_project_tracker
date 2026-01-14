import { Target, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { mockOKRs } from '../data/mockData';
import { useState } from 'react';

type Department = 'All' | 'Product' | 'Ops' | 'HR' | 'Marketing';

export function OKRTracker() {
  const [selectedDept, setSelectedDept] = useState<Department>('All');

  const filteredOKRs = selectedDept === 'All'
    ? mockOKRs
    : mockOKRs.filter(okr => okr.department === selectedDept);

  const departments: Department[] = ['All', 'Product', 'Ops', 'HR', 'Marketing'];

  const getTrend = (progress: number): 'up' | 'down' | 'stable' => {
    if (progress >= 70) return 'up';
    if (progress < 40) return 'down';
    return 'stable';
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900">OKR Tracker</h1>
        <p className="text-gray-600 mt-1">Objectives and Key Results across all departments</p>
      </div>

      <div className="flex gap-2 mb-6">
        {departments.map(dept => (
          <button
            key={dept}
            onClick={() => setSelectedDept(dept)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedDept === dept
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredOKRs.map(okr => {
          const deptColor = 
            okr.department === 'Product' ? 'blue' :
            okr.department === 'Ops' ? 'green' :
            okr.department === 'HR' ? 'purple' : 'orange';

          const avgProgress = Math.round(
            okr.keyResults.reduce((sum, kr) => sum + kr.progress, 0) / okr.keyResults.length
          );

          return (
            <div key={okr.id} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    <span
                      className="px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: `var(--color-${deptColor}-600, #2563eb)` }}
                    >
                      {okr.department}
                    </span>
                  </div>
                  <h2 className="text-gray-900">{okr.objective}</h2>
                </div>
                <div className="text-right">
                  <div className="text-gray-900">{avgProgress}%</div>
                  <div className="text-gray-600">Overall</div>
                </div>
              </div>

              <div className="space-y-4">
                {okr.keyResults.map((kr, idx) => {
                  const trend = getTrend(kr.progress);
                  const TrendIcon = 
                    trend === 'up' ? TrendingUp :
                    trend === 'down' ? TrendingDown : Minus;
                  const trendColor = 
                    trend === 'up' ? 'text-green-600' :
                    trend === 'down' ? 'text-red-600' : 'text-gray-600';

                  return (
                    <div key={idx} className="border-t border-gray-100 pt-4 first:border-t-0 first:pt-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 flex-1">
                          <span className="text-gray-500">KR{idx + 1}</span>
                          <span className="text-gray-900">{kr.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendIcon className={`w-4 h-4 ${trendColor}`} />
                          <span className="text-gray-900">{kr.progress}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            kr.progress >= 70 ? 'bg-green-500' :
                            kr.progress >= 40 ? 'bg-orange-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${kr.progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
