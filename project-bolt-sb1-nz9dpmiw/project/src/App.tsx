import React, { useState } from 'react';
import { Waves, BarChart3, Database, BookOpen, Sun, Moon, User, Share2, Download, Zap, Mic, ChevronDown, Search } from 'lucide-react';

interface UserRole {
  id: string;
  name: string;
  color: string;
}

const userRoles: UserRole[] = [
  { id: 'scientist', name: 'Scientist', color: 'bg-blue-600' },
  { id: 'policymaker', name: 'Policymaker', color: 'bg-green-600' },
  { id: 'student', name: 'Student', color: 'bg-purple-600' },
  { id: 'citizen', name: 'Citizen', color: 'bg-orange-600' },
];

const dashboardTabs = [
  { id: 'classic', name: 'Classic', icon: BarChart3 },
  { id: 'custom', name: 'Custom', icon: null },
  { id: 'ai-insights', name: 'AI Insights', icon: null },
  { id: 'export', name: 'Export', icon: Download },
];

function App() {
  const [selectedRole, setSelectedRole] = useState<string>('citizen');
  const [activeTab, setActiveTab] = useState<string>('classic');
  const [query, setQuery] = useState<string>('');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);

  const selectedRoleData = userRoles.find(role => role.id === selectedRole);

  const suggestions = [
    "Show me sea temperature trends in the Arabian Sea",
    "Compare salinity between regions",
    "Which floats recorded temperature anomalies?",
    "Ocean temperature changes over time"
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Waves className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">FloatChat</h1>
            </div>
          </div>
          <p className="text-sm text-gray-600">Professional ARGO Data Analytics</p>
        </div>

        {/* FloatChat Pro Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">FloatChat Pro</h2>
            <div className={`px-3 py-1 rounded-full text-xs font-medium text-white ${selectedRoleData?.color}`}>
              {selectedRoleData?.name}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-4">
            {userRoles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                  selectedRole === role.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {role.name}
              </button>
            ))}
          </div>
        </div>

        {/* Advanced Tools */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900">Advanced Tools</h3>
            <div className="w-4 h-4 text-gray-400">
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
          </div>
          
          <div className="space-y-2">
            <button className="w-full flex items-center space-x-3 p-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Export Data</span>
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="w-4 h-4 text-gray-600" />
            <h3 className="text-sm font-semibold text-gray-900">Quick Actions</h3>
          </div>
        </div>

        {/* Smart Query Builder */}
        <div className="flex-1 px-6 py-4">
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                <Search className="w-3 h-3 text-gray-600" />
              </div>
              <h3 className="text-sm font-semibold text-gray-900">Smart Query Builder</h3>
              <div className={`px-2 py-1 rounded text-xs font-medium text-white ${selectedRoleData?.color}`}>
                {selectedRoleData?.name}
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-4">
              Build complex ocean data queries with AI assistance and voice input
            </p>
          </div>

          {/* Search Input */}
          <div className="relative mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about ocean data..."
              className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors">
              <Mic className="w-4 h-4" />
            </button>
            <button className="absolute right-10 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors">
              Search
            </button>
          </div>

          {/* Suggestions Dropdown */}
          <div className="relative mb-4">
            <button
              onClick={() => setShowSuggestions(!showSuggestions)}
              className="w-full flex items-center justify-between px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span>Suggested for citizens</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showSuggestions ? 'rotate-180' : ''}`} />
            </button>
            
            {showSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(suggestion);
                      setShowSuggestions(false);
                    }}
                    className="w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <button className="px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              Clear
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="w-4 h-4 text-green-600">+</span>
              <span>Example Query</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                <Database className="w-4 h-4" />
                <span>Data Sources</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                <BookOpen className="w-4 h-4" />
                <span>Research Guide</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                <User className="w-4 h-4" />
                <span>Account</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Ocean Data Dashboard</h1>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-lg font-semibold text-gray-900">0</span>
                <span className="text-sm text-gray-600">data points</span>
              </div>
            </div>
          </div>

          {/* Dashboard Tabs */}
          <div className="flex space-x-1">
            {dashboardTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.icon && <tab.icon className="w-4 h-4" />}
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Dashboard Area */}
        <div className="flex-1 px-6 py-8">
          <div className="h-full flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <BarChart3 className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Ready to Explore Ocean Data</h2>
            <p className="text-gray-600 text-center max-w-md">
              Ask questions about ARGO data in the chat sidebar to get started
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;