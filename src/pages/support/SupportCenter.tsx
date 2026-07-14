import React from 'react';
import { LifeBuoy, MessageSquare, Book, Bug, HelpCircle, PhoneCall } from 'lucide-react';

export default function SupportCenter() {
  const options = [
    { name: 'Live Chat', description: 'Chat with our support agents in real-time.', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Ticketing System', description: 'Submit and track support tickets.', icon: LifeBuoy, color: 'text-green-500', bg: 'bg-green-50' },
    { name: 'Knowledge Base', description: 'Browse articles and documentation.', icon: Book, color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'Report a Bug', description: 'Found an issue? Let us know.', icon: Bug, color: 'text-red-500', bg: 'bg-red-50' },
    { name: 'FAQ', description: 'Frequently asked questions.', icon: HelpCircle, color: 'text-orange-500', bg: 'bg-orange-50' },
    { name: 'Remote Assistance', description: 'Request a screen-sharing session.', icon: PhoneCall, color: 'text-teal-500', bg: 'bg-teal-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12 mt-8">
        <h1 className="text-3xl font-extrabold text-gray-900">How can we help you today?</h1>
        <p className="mt-4 text-lg text-gray-500">Search our knowledge base or reach out to our support team.</p>
        
        <div className="max-w-2xl mx-auto mt-8 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input 
            type="text" 
            className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-lg shadow-sm"
            placeholder="Search for articles, guides, or help topics..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {options.map((option) => (
          <div key={option.name} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className={`inline-flex p-3 rounded-lg ${option.bg} mb-4 group-hover:scale-110 transition-transform`}>
              <option.icon className={`h-6 w-6 ${option.color}`} />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">{option.name}</h3>
            <p className="text-sm text-gray-500">{option.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Support Tickets</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {[
            { id: '#1024', subject: 'Cannot access billing portal', status: 'Open', updated: '2 hours ago' },
            { id: '#1023', subject: 'User role permission issue', status: 'In Progress', updated: '1 day ago' },
            { id: '#1020', subject: 'API rate limit increase request', status: 'Resolved', updated: '3 days ago' },
          ].map((ticket) => (
            <div key={ticket.id} className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-gray-900">{ticket.subject} <span className="text-xs text-gray-400 ml-2">{ticket.id}</span></p>
                <p className="text-xs text-gray-500 mt-1">Last updated {ticket.updated}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                ticket.status === 'Open' ? 'bg-yellow-100 text-yellow-800' :
                ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                'bg-green-100 text-green-800'
              }`}>
                {ticket.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
