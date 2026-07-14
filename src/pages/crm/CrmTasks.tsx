import React, { useState } from 'react';
import { Calendar as CalendarIcon, CheckSquare, Mail, Plus, Clock } from 'lucide-react';

export default function CrmTasks() {
  const [activeTab, setActiveTab] = useState<'tasks' | 'meetings' | 'emails'>('tasks');

  const tasks = [
    { id: 1, title: 'Follow up on proposal', contact: 'Tony Stark', type: 'Call', dueDate: 'Today', status: 'Pending' },
    { id: 2, title: 'Send NDA document', contact: 'Bruce Wayne', type: 'Email', dueDate: 'Tomorrow', status: 'Pending' },
    { id: 3, title: 'Prepare presentation', contact: 'Pepper Potts', type: 'Task', dueDate: 'Jul 18', status: 'Completed' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activities & Tasks</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your daily CRM agenda.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            New Activity
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              { id: 'tasks', name: 'Tasks', icon: CheckSquare },
              { id: 'meetings', name: 'Meetings', icon: CalendarIcon },
              { id: 'emails', name: 'Emails', icon: Mail },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  flex items-center py-4 px-1 border-b-2 font-medium text-sm
                  ${activeTab === tab.id 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                `}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
        <ul className="divide-y divide-gray-200">
          {tasks.map((task) => (
            <li key={task.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  defaultChecked={task.status === 'Completed'}
                />
                <div className="flex flex-col">
                  <span className={`text-sm font-medium ${task.status === 'Completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                    {task.title}
                  </span>
                  <span className="text-xs text-gray-500 mt-0.5">
                    For: <span className="font-medium text-gray-700">{task.contact}</span>
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="h-4 w-4 mr-1 text-gray-400" />
                  {task.dueDate}
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  task.type === 'Call' ? 'bg-indigo-100 text-indigo-800' :
                  task.type === 'Email' ? 'bg-pink-100 text-pink-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {task.type}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
