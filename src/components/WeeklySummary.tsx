import { FileText, Download, Calendar, TrendingUp, AlertTriangle, CheckCircle2, Mail, Clock, Zap } from 'lucide-react';
import { useState } from 'react';
import { mockProjects } from '../data/mockData';
import { mockRisks } from '../data/riskData';

export function WeeklySummary() {
  const [showEmailScheduler, setShowEmailScheduler] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [emailRecipients, setEmailRecipients] = useState<string[]>([]);

  const weekStartDate = 'Dec 1, 2025';
  const weekEndDate = 'Dec 7, 2025';

  const onTrackProjects = mockProjects.filter(p => p.status === 'On Track').length;
  const atRiskProjects = mockProjects.filter(p => p.status === 'At Risk').length;
  const blockedProjects = mockProjects.filter(p => p.status === 'Blocked').length;
  const criticalIssues = mockRisks.filter(r => r.severity === 'Critical').length;

  const completedThisWeek = [
    'Customer Dashboard V2 beta testing completed',
    'Q4 Marketing campaign content finalized',
    'Cost optimization saved $12k this month',
  ];

  const upcomingMilestones = [
    { project: 'Customer Dashboard V2', milestone: 'Production release', date: 'Dec 10' },
    { project: 'Q4 Marketing Campaign', milestone: 'Campaign launch', date: 'Dec 15' },
    { project: 'Mobile App Launch', milestone: 'App store submission', date: 'Dec 18' },
  ];

  const handleExport = () => {
    console.log('Exporting weekly summary as PDF...');
    alert('Summary exported successfully!');
  };

  const handleAutoGenerate = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false);
      alert('Weekly summary auto-generated with AI insights!');
    }, 2000);
  };

  const handleScheduleEmail = () => {
    if (emailRecipients.length === 0) {
      alert('Please select at least one recipient group');
      return;
    }
    console.log('Scheduling weekly summary email to:', emailRecipients);
    alert(`Email scheduled to ${emailRecipients.join(', ')} every Monday at 9:00 AM`);
    setShowEmailScheduler(false);
  };

  const toggleRecipient = (recipient: string) => {
    setEmailRecipients(prev =>
      prev.includes(recipient)
        ? prev.filter(r => r !== recipient)
        : [...prev, recipient]
    );
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Weekly Summary</h1>
            <p className="text-gray-600 mt-1">{weekStartDate} - {weekEndDate}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleAutoGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              <Zap className="w-5 h-5" />
              {isGenerating ? 'Generating...' : 'Auto-Generate'}
            </button>
            <button
              onClick={() => setShowEmailScheduler(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Schedule Email
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              Export PDF
            </button>
          </div>
        </div>
      </div>

      {/* Email Scheduler Modal */}
      {showEmailScheduler && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-gray-900 mb-4">Schedule Weekly Summary Email</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Send To</label>
                <div className="space-y-2">
                  {['Leadership Team', 'Department Heads', 'All Stakeholders', 'Investors', 'Board Members'].map(group => (
                    <label key={group} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-300 cursor-pointer hover:bg-gray-100">
                      <input
                        type="checkbox"
                        checked={emailRecipients.includes(group)}
                        onChange={() => toggleRecipient(group)}
                        className="rounded"
                      />
                      <span className="text-gray-700">{group}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Schedule</label>
                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-900">Every Monday at 9:00 AM</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEmailScheduler(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleScheduleEmail}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
            <h3 className="text-gray-900">On Track</h3>
          </div>
          <div className="text-green-600">{onTrackProjects} projects</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
            <h3 className="text-gray-900">At Risk</h3>
          </div>
          <div className="text-orange-600">{atRiskProjects} projects</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h3 className="text-gray-900">Blocked</h3>
          </div>
          <div className="text-red-600">{blockedProjects} projects</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h3 className="text-gray-900">Critical Issues</h3>
          </div>
          <div className="text-red-600">{criticalIssues} issues</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highlights */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h2 className="text-gray-900">This Week&apos;s Highlights</h2>
          </div>
          <ul className="space-y-3">
            {completedThisWeek.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Upcoming Milestones */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h2 className="text-gray-900">Upcoming Milestones</h2>
          </div>
          <div className="space-y-3">
            {upcomingMilestones.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="text-gray-900">{item.milestone}</div>
                  <div className="text-gray-600">{item.project}</div>
                </div>
                <div className="text-blue-600">{item.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Progress */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-blue-600" />
            <h2 className="text-gray-900">Department Progress</h2>
          </div>
          
          <div className="space-y-4">
            {['Product', 'Marketing', 'HR', 'Ops'].map(dept => {
              const deptProjects = mockProjects.filter(p => p.department === dept);
              const avgProgress = Math.round(
                deptProjects.reduce((sum, p) => sum + p.progress, 0) / deptProjects.length
              );

              const deptColor = 
                dept === 'Product' ? 'blue' :
                dept === 'Ops' ? 'green' :
                dept === 'HR' ? 'purple' : 'orange';

              return (
                <div key={dept}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: `var(--color-${deptColor}-600, #2563eb)` }}
                      >
                        {dept}
                      </span>
                      <span className="text-gray-600">{deptProjects.length} projects</span>
                    </div>
                    <span className="text-gray-900">{avgProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${avgProgress}%`,
                        backgroundColor: `var(--color-${deptColor}-600, #2563eb)`
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}