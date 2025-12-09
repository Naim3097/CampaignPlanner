import React, { useState } from 'react';
import { Calendar, Plus, Clock, CheckCircle, AlertCircle, ChevronRight, Trash2 } from 'lucide-react';

const CampaignPlanner = () => {
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'Summer Sale 2025',
      startDate: '2025-06-01',
      endDate: '2025-06-30',
      tasks: [
        { id: 101, title: 'Draft Ad Copy', status: 'completed', assignee: 'Sarah' },
        { id: 102, title: 'Design Creatives', status: 'in-progress', assignee: 'Mike' },
        { id: 103, title: 'Setup FB Ads', status: 'pending', assignee: 'John' },
      ]
    }
  ]);

  const [newTask, setNewTask] = useState({ title: '', assignee: '' });
  const [selectedCampaignId, setSelectedCampaignId] = useState(1);

  const handleAddTask = (campaignId) => {
    if (!newTask.title) return;
    
    setCampaigns(campaigns.map(c => {
      if (c.id === campaignId) {
        return {
          ...c,
          tasks: [...c.tasks, { 
            id: Date.now(), 
            title: newTask.title, 
            assignee: newTask.assignee || 'Unassigned', 
            status: 'pending' 
          }]
        };
      }
      return c;
    }));
    setNewTask({ title: '', assignee: '' });
  };

  const updateTaskStatus = (campaignId, taskId, newStatus) => {
    setCampaigns(campaigns.map(c => {
      if (c.id === campaignId) {
        return {
          ...c,
          tasks: c.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
        };
      }
      return c;
    }));
  };

  const deleteTask = (campaignId, taskId) => {
    setCampaigns(campaigns.map(c => {
      if (c.id === campaignId) {
        return {
          ...c,
          tasks: c.tasks.filter(t => t.id !== taskId)
        };
      }
      return c;
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in-progress': return <Clock className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const selectedCampaign = campaigns.find(c => c.id === selectedCampaignId);

  // Simple Timeline Visualization
  const TimelineView = ({ campaign }) => {
    const totalDays = 30; // Mock 30 day view
    return (
      <div className="mt-8 border-t border-gray-200 pt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Timeline Visualization</h3>
        <div className="relative h-24 bg-gray-50 rounded-lg border border-gray-200 overflow-hidden flex items-center px-4">
          {/* Mock Timeline Bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full relative">
            <div className="absolute left-0 top-0 h-full bg-indigo-500 rounded-full" style={{ width: '60%' }}></div>
            
            {/* Milestones */}
            <div className="absolute left-[20%] -top-3 w-4 h-4 bg-white border-2 border-indigo-500 rounded-full" title="Phase 1"></div>
            <div className="absolute left-[60%] -top-3 w-4 h-4 bg-white border-2 border-indigo-500 rounded-full" title="Phase 2"></div>
            <div className="absolute left-[100%] -top-3 w-4 h-4 bg-white border-2 border-gray-400 rounded-full" title="End"></div>
          </div>
          <div className="absolute bottom-2 left-4 text-xs text-gray-500">{campaign.startDate}</div>
          <div className="absolute bottom-2 right-4 text-xs text-gray-500">{campaign.endDate}</div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          * Visual timeline representation based on start/end dates
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-indigo-600" />
              Campaign Planner
            </h1>
            <p className="mt-2 text-gray-600">
              Visualize schedules, track tasks, and manage campaign milestones.
            </p>
          </div>
          <button 
            onClick={() => window.print()}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
          >
            Export Summary
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar: Campaign List */}
          <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="font-semibold text-gray-800">Campaigns</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {campaigns.map(campaign => (
                <button
                  key={campaign.id}
                  onClick={() => setSelectedCampaignId(campaign.id)}
                  className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${selectedCampaignId === campaign.id ? 'bg-indigo-50 border-l-4 border-indigo-500' : ''}`}
                >
                  <h3 className={`font-medium ${selectedCampaignId === campaign.id ? 'text-indigo-900' : 'text-gray-900'}`}>
                    {campaign.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {campaign.startDate}
                  </p>
                </button>
              ))}
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-indigo-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> New Campaign
              </button>
            </div>
          </div>

          {/* Main Content: Task Board */}
          <div className="lg:col-span-3">
            {selectedCampaign ? (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">{selectedCampaign.name}</h2>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                    {selectedCampaign.tasks.filter(t => t.status === 'completed').length} / {selectedCampaign.tasks.length} Tasks
                  </span>
                </div>

                {/* Add Task Form */}
                <div className="flex gap-3 mb-8 bg-gray-50 p-4 rounded-lg">
                  <input
                    type="text"
                    placeholder="New task title..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Assignee..."
                    className="w-48 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                  />
                  <button 
                    onClick={() => handleAddTask(selectedCampaign.id)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>

                {/* Task List */}
                <div className="space-y-3">
                  {selectedCampaign.tasks.map(task => (
                    <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow bg-white group">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full ${getStatusColor(task.status)}`}>
                          {getStatusIcon(task.status)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <p className="text-sm text-gray-500">Assigned to: {task.assignee}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <select
                          value={task.status}
                          onChange={(e) => updateTaskStatus(selectedCampaign.id, task.id, e.target.value)}
                          className="text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                        
                        <button 
                          onClick={() => deleteTask(selectedCampaign.id, task.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {selectedCampaign.tasks.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      No tasks yet. Add one above to get started.
                    </div>
                  )}
                </div>

                <TimelineView campaign={selectedCampaign} />
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">
                Select a campaign to view details
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignPlanner;
