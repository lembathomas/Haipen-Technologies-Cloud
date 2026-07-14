import React from 'react';
import { Save } from 'lucide-react';

export default function TenantSettings() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tenant Settings</h1>
        <p className="mt-1 text-sm text-gray-500">Manage your organization's configuration and branding.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <form className="divide-y divide-gray-200">
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-lg font-medium leading-6 text-gray-900">Branding</h3>
              <p className="mt-1 text-sm text-gray-500">Customize how your tenant workspace looks.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-4">
                <label htmlFor="company-name" className="block text-sm font-medium text-gray-700">
                  Organization Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="company-name"
                    id="company-name"
                    defaultValue="Acme Corp"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md border p-2"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="domain" className="block text-sm font-medium text-gray-700">
                  Custom Domain
                </label>
                <div className="mt-1 flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="domain"
                    id="domain"
                    defaultValue="acme"
                    className="focus:ring-blue-500 focus:border-blue-500 flex-1 block w-full rounded-none rounded-l-md sm:text-sm border-gray-300 border p-2"
                  />
                  <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                    .haipen.cloud
                  </span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="color" className="block text-sm font-medium text-gray-700">
                  Primary Brand Color
                </label>
                <div className="mt-1 flex items-center gap-3">
                  <input
                    type="color"
                    name="color"
                    id="color"
                    defaultValue="#2563eb"
                    className="h-9 w-9 rounded border border-gray-300 cursor-pointer"
                  />
                  <span className="text-sm text-gray-500 uppercase">#2563EB</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-gray-50 flex justify-end">
            <button
              type="button"
              className="bg-blue-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
