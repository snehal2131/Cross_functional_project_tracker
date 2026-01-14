import { Users, Send, Eye, Clock } from 'lucide-react';
import { useState } from 'react';

interface Update {
  id: string;
  title: string;
  date: string;
  recipients: string[];
  status: 'Draft' | 'Sent';
  views?: number;
}

const mockUpdates: Update[] = [
  {
    id: '1',
    title: 'Q4 Progress Report - Week of Dec 1',
    date: 'Dec 7, 2025',
    recipients: ['Investors', 'Board Members'],
    status: 'Sent',
    views: 12,
  },
  {
    id: '2',
    title: 'Product Roadmap Update',
    date: 'Nov 30, 2025',
    recipients: ['Leadership Team', 'Department Heads'],
    status: 'Sent',
    views: 24,
  },
  {
    id: '3',
    title: 'Monthly Business Review - November',
    date: 'Nov 28, 2025',
    recipients: ['All Stakeholders'],
    status: 'Sent',
    views: 38,
  },
];

export function StakeholderUpdates() {
  const [updates] = useState<Update[]>(mockUpdates);
  const [isComposing, setIsComposing] = useState(false);

  return (
    <div className="p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Stakeholder Updates</h1>
            <p className="text-gray-600 mt-1">Share progress with investors and leadership</p>
          </div>
          <button
            onClick={() => setIsComposing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Send className="w-5 h-5" />
            Compose Update
          </button>
        </div>
      </div>

      {isComposing && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="text-gray-900 mb-4">New Stakeholder Update</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Update Title</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Q4 Progress Report - Week of Dec 8"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Recipients</label>
              <div className="flex flex-wrap gap-2">
                {['Investors', 'Board Members', 'Leadership Team', 'Department Heads', 'All Stakeholders'].map(group => (
                  <label key={group} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-300 cursor-pointer hover:bg-gray-100">
                    <input type="checkbox" className="rounded" />
                    <span className="text-gray-700">{group}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={8}
                placeholder="Write your update here..."
              />
            </div>

            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Send Update
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                Save Draft
              </button>
              <button
                onClick={() => setIsComposing(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update History */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200 p-6">
          <h2 className="text-gray-900">Update History</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {updates.map(update => (
            <div key={update.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-2">{update.title}</h3>
                  
                  <div className="flex items-center gap-4 text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {update.date}
                    </div>
                    {update.views !== undefined && (
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        {update.views} views
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <div className="flex flex-wrap gap-1">
                      {update.recipients.map((recipient, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-100 text-blue-700 rounded"
                        >
                          {recipient}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-4">
                  <span className={`px-3 py-1 rounded-full ${
                    update.status === 'Sent'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {update.status}
                  </span>
                  <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
