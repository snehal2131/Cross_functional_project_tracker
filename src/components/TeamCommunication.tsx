import { Mail, Send, Users, Search, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { mockProjects } from '../data/mockData';

interface EmailLog {
  id: string;
  to: string;
  subject: string;
  sentAt: string;
  status: 'sent' | 'pending' | 'failed';
}

export function TeamCommunication() {
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [emailLogs, setEmailLogs] = useState<EmailLog[]>([
    { id: '1', to: 'Mobile App Launch Team', subject: 'Project Update - Beta Testing', sentAt: '2 hours ago', status: 'sent' },
    { id: '2', to: 'Sarah, Mike, Alex', subject: 'Meeting Reminder', sentAt: '5 hours ago', status: 'sent' },
  ]);

  // Get all unique team members
  const allTeamMembers = Array.from(
    new Set(mockProjects.flatMap(p => p.team))
  ).sort();

  const filteredMembers = searchTerm
    ? allTeamMembers.filter(member => 
        member.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allTeamMembers;

  const projectTeamMembers = selectedProject
    ? mockProjects.find(p => p.id === selectedProject)?.team || []
    : [];

  const handleSendEmail = () => {
    if (!selectedProject || !subject || !message) {
      alert('Please fill in all fields');
      return;
    }

    const project = mockProjects.find(p => p.id === selectedProject);
    const newLog: EmailLog = {
      id: Date.now().toString(),
      to: project?.name + ' Team',
      subject,
      sentAt: 'Just now',
      status: 'sent',
    };

    setEmailLogs([newLog, ...emailLogs]);
    setSubject('');
    setMessage('');
    setSelectedProject('');
    
    alert(`Email sent to ${projectTeamMembers.length} team members!`);
  };

  const handleQuickEmail = (type: string) => {
    alert(`Opening ${type} email template...`);
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900">Team Communication</h1>
        <p className="text-gray-600 mt-1">Send updates to individual team members or project teams</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compose Email */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-5 h-5 text-blue-600" />
            <h2 className="text-gray-900">Compose Message</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Select Project Team</label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a project...</option>
                {mockProjects.map(project => (
                  <option key={project.id} value={project.id}>
                    {project.name} ({project.team.length} members)
                  </option>
                ))}
              </select>
            </div>

            {selectedProject && (
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-blue-900 mb-2">Team Members ({projectTeamMembers.length})</div>
                <div className="flex flex-wrap gap-2">
                  {projectTeamMembers.map((member, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-blue-300"
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        {member.charAt(0)}
                      </div>
                      <span className="text-blue-700">{member}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-gray-700 mb-2">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Message subject"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
                placeholder="Write your message here..."
              />
            </div>

            <button 
              onClick={handleSendEmail}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </div>
        </div>

        {/* Team Directory */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-blue-600" />
            <h2 className="text-gray-900">Team Directory</h2>
          </div>

          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Search team members..."
              />
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredMembers.map((member, idx) => {
              // Find which projects this member is on
              const memberProjects = mockProjects.filter(p => p.team.includes(member));
              
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center">
                      {member.charAt(0)}
                    </div>
                    <div>
                      <div className="text-gray-900">{member}</div>
                      <div className="text-gray-600">
                        {memberProjects.length} project{memberProjects.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => alert(`Opening email to ${member}...`)}
                    className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => handleQuickEmail('All Departments')}
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <Users className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <div className="text-gray-900">Email All Departments</div>
              <div className="text-gray-600">Send to all team members</div>
            </div>
          </button>

          <button 
            onClick={() => handleQuickEmail('Department Update')}
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <Mail className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <div className="text-gray-900">Department Update</div>
              <div className="text-gray-600">Email by department</div>
            </div>
          </button>

          <button 
            onClick={() => handleQuickEmail('Weekly Digest')}
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <Send className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <div className="text-gray-900">Weekly Digest</div>
              <div className="text-gray-600">Send weekly summary</div>
            </div>
          </button>
        </div>
      </div>

      {/* Email Logs */}
      <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-blue-600" />
          <h2 className="text-gray-900">Recent Messages</h2>
        </div>
        
        <div className="space-y-2">
          {emailLogs.map(log => {
            const StatusIcon = 
              log.status === 'sent' ? CheckCircle2 :
              log.status === 'pending' ? Clock : AlertCircle;
            const statusColor = 
              log.status === 'sent' ? 'text-green-600' :
              log.status === 'pending' ? 'text-orange-600' : 'text-red-600';

            return (
              <div key={log.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <StatusIcon className={`w-5 h-5 ${statusColor}`} />
                  <div>
                    <div className="text-gray-900">{log.subject}</div>
                    <div className="text-gray-600">To: {log.to}</div>
                  </div>
                </div>
                <div className="text-gray-500">{log.sentAt}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}