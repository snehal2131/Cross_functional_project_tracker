import { AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react';
import { mockRisks } from '../data/riskData';

export function RiskDashboard() {
  const criticalRisks = mockRisks.filter(r => r.severity === 'Critical');
  const highRisks = mockRisks.filter(r => r.severity === 'High');
  const mediumRisks = mockRisks.filter(r => r.severity === 'Medium');

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return { color: 'red', icon: AlertTriangle, bg: 'bg-red-50', border: 'border-red-200' };
      case 'High':
        return { color: 'orange', icon: AlertCircle, bg: 'bg-orange-50', border: 'border-orange-200' };
      case 'Medium':
        return { color: 'yellow', icon: Info, bg: 'bg-yellow-50', border: 'border-yellow-200' };
      default:
        return { color: 'gray', icon: Info, bg: 'bg-gray-50', border: 'border-gray-200' };
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900">Risk & Issue Dashboard</h1>
        <p className="text-gray-600 mt-1">Track blockers and risks across all projects</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg border-2 border-red-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h3 className="text-gray-900">Critical</h3>
          </div>
          <div className="text-red-600">{criticalRisks.length} issues</div>
          <p className="text-gray-600 mt-1">Immediate attention required</p>
        </div>

        <div className="bg-white rounded-lg border-2 border-orange-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="w-6 h-6 text-orange-600" />
            <h3 className="text-gray-900">High Priority</h3>
          </div>
          <div className="text-orange-600">{highRisks.length} issues</div>
          <p className="text-gray-600 mt-1">Address within this week</p>
        </div>

        <div className="bg-white rounded-lg border-2 border-yellow-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Info className="w-6 h-6 text-yellow-600" />
            <h3 className="text-gray-900">Medium Priority</h3>
          </div>
          <div className="text-yellow-600">{mediumRisks.length} issues</div>
          <p className="text-gray-600 mt-1">Monitor and plan mitigation</p>
        </div>
      </div>

      {/* Risk List */}
      <div className="space-y-4">
        {mockRisks.map(risk => {
          const config = getSeverityConfig(risk.severity);
          const Icon = config.icon;
          const deptColor = 
            risk.department === 'Product' ? 'blue' :
            risk.department === 'Ops' ? 'green' :
            risk.department === 'HR' ? 'purple' : 'orange';

          return (
            <div
              key={risk.id}
              className={`bg-white rounded-lg border-2 ${config.border} p-6`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${config.bg}`}>
                  <Icon className={`w-6 h-6 text-${config.color}-600`} style={{ color: `var(--color-${config.color}-600, #dc2626)` }} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: `var(--color-${deptColor}-600, #2563eb)` }}
                    >
                      {risk.department}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-${config.color}-700 bg-${config.color}-100`}
                      style={{
                        backgroundColor: `var(--color-${config.color}-100, #fee2e2)`,
                        color: `var(--color-${config.color}-700, #b91c1c)`
                      }}
                    >
                      {risk.severity}
                    </span>
                  </div>

                  <h3 className="text-gray-900 mb-2">{risk.title}</h3>
                  <p className="text-gray-600 mb-3">{risk.description}</p>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Identified: {risk.identifiedDate}</span>
                    </div>
                    <div className="text-gray-600">
                      Project: {risk.project}
                    </div>
                  </div>

                  {risk.mitigation && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="text-blue-900 mb-1">Mitigation Plan</div>
                      <p className="text-blue-700">{risk.mitigation}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
