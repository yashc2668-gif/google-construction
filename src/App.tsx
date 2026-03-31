/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Package, 
  FileText, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Search, 
  Bell,
  TrendingUp,
  TrendingDown,
  DollarSign,
  HardHat,
  Construction,
  ChevronRight,
  Plus,
  Filter,
  MoreVertical,
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Clock,
  RefreshCcw,
  ShoppingCart,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// --- Types ---
type Role = 'Admin' | 'Project Manager' | 'Labourer';
type Page = 'dashboard' | 'projects' | 'labour' | 'materials' | 'ra-bills' | 'settings' | 'users';

interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  avatar: string;
}

interface Project {
  id: number;
  name: string;
  location: string;
  progress: number;
  status: string;
  budget: string;
  dependencies: number[];
}

interface Labour {
  id: number;
  name: string;
  role: string;
  site: string;
  status: string;
  dailyWage: number;
}

interface Material {
  id: number;
  name: string;
  category: string;
  stock: number;
  unit: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
  color: string;
  type: string;
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick, hidden }: { icon: any, label: string, active: boolean, onClick: () => void, hidden?: boolean }) => {
  if (hidden) return null;
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active 
          ? 'bg-blue-600 text-white shadow-md' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );
};

const Dashboard = ({ stats, projects, activities }: { stats: any, projects: Project[], activities: Activity[] }) => {
  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444'];
  const projectStatusData = [
    { name: 'On Track', value: projects.filter(p => p.status === 'On Track').length },
    { name: 'Delayed', value: projects.filter(p => p.status === 'Delayed').length },
    { name: 'Almost Done', value: projects.filter(p => p.status === 'Almost Done').length },
    { name: 'Starting', value: projects.filter(p => p.status === 'Starting').length },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Projects', value: stats.activeProjects, icon: Construction, color: 'text-blue-600', bg: 'bg-blue-100', trend: '+2 this month', trendUp: true },
          { label: 'Total Labour', value: stats.totalLabour, icon: HardHat, color: 'text-orange-600', bg: 'bg-orange-100', trend: '+15 today', trendUp: true },
          { label: 'Monthly Spend', value: stats.monthlySpend, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100', trend: '-5% vs last month', trendUp: false },
          { label: 'Pending Bills', value: stats.pendingBills, icon: FileText, color: 'text-purple-600', bg: 'bg-purple-100', trend: '3 urgent', trendUp: false },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card p-6 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${stat.trendUp ? 'text-green-600' : 'text-orange-600'}`}>
                {stat.trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold">Monthly Spending Trend</h3>
              <p className="text-xs text-slate-500 font-medium">Overview of project expenditures over the last 6 months</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
                Actual Spend
              </div>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.spendingHistory}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(val) => `₹${val}M`}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                  formatter={(val) => [`₹${val}M`, 'Spending']}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold mb-2">Project Status</h3>
          <p className="text-xs text-slate-500 font-medium mb-6">Distribution of projects by their current status</p>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {projectStatusData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-xs font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-900">{item.value} Projects</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Active Projects Overview</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                    <Construction size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{project.name}</h4>
                    <p className="text-xs text-slate-500">{project.location} • {project.budget}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="hidden md:block w-32">
                    <div className="flex justify-between text-[10px] mb-1 font-medium text-slate-500 uppercase tracking-wider">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                    project.status === 'Delayed' ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {project.status}
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Activities</h3>
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
              <RefreshCcw size={16} />
            </button>
          </div>
          <div className="space-y-6">
            {activities.map((activity, i) => (
              <div key={activity.id} className="flex gap-4">
                <div className="relative">
                  <div className={`w-2.5 h-2.5 rounded-full mt-2 ${activity.color} ring-4 ring-white shadow-sm`} />
                  {i !== activities.length - 1 && <div className="absolute top-5 left-1 w-px h-full bg-slate-100" />}
                </div>
                <div>
                  <p className="text-sm leading-relaxed">
                    <span className="font-bold text-slate-900">{activity.user}</span> {activity.action}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock size={12} className="text-slate-400" />
                    <p className="text-xs text-slate-400 font-medium">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 text-sm font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
            View Full Activity Log
          </button>
        </div>
      </div>
    </div>
  );
};

const DependencyModal = ({ project, allProjects, onClose, onUpdate }: { project: Project, allProjects: Project[], onClose: () => void, onUpdate: (dependencies: number[]) => void }) => {
  const [selectedIds, setSelectedIds] = useState<number[]>(project.dependencies || []);

  const toggleDependency = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Prevent circular or self dependency
  const availableProjects = allProjects.filter(p => p.id !== project.id);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <RefreshCcw size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Manage Dependencies</h3>
              <p className="text-xs text-slate-500 font-medium">For {project.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select projects that must be completed first:</p>
          <div className="space-y-2">
            {availableProjects.map(p => (
              <div 
                key={p.id} 
                onClick={() => toggleDependency(p.id)}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedIds.includes(p.id) 
                    ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-200' 
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    selectedIds.includes(p.id) ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {selectedIds.includes(p.id) && <CheckCircle2 size={14} />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{p.name}</p>
                    <p className="text-[10px] text-slate-500">{p.location} • {p.status}</p>
                  </div>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  p.progress === 100 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {p.progress}%
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onUpdate(selectedIds)}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsPage = ({ projects, onManageDependencies }: { projects: Project[], onManageDependencies: (project: Project) => void }) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-medium text-slate-600">
          <Filter size={16} />
          Filter
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-medium text-slate-600">
          <Calendar size={16} />
          Date Range
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="btn-secondary flex items-center gap-2">
          Export CSV
        </button>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add Project
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {projects.map((project) => (
        <motion.div 
          key={project.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card hover:shadow-lg transition-shadow group"
        >
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <Construction size={24} />
              </div>
              <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <MoreVertical size={20} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.name}</h3>
            <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
              <MapPin size={14} />
              {project.location}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {project.dependencies && project.dependencies.length > 0 && (
                <div className="pt-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Depends On</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.dependencies.map(depId => {
                      const dep = projects.find(p => p.id === depId);
                      return dep ? (
                        <div key={depId} className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                          dep.progress === 100 ? 'bg-green-50 border-green-100 text-green-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                        }`}>
                          {dep.name}
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button 
                  onClick={() => onManageDependencies(project)}
                  className="w-full py-2 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCcw size={14} />
                  Manage Dependencies
                </button>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Budget</p>
                  <p className="font-bold text-slate-900">{project.budget}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                  project.status === 'Delayed' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {project.status}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const LabourPage = ({ labour, currentUser }: { labour: Labour[], currentUser: User | null }) => {
  // If Labourer, only show their own record
  const filteredLabour = currentUser?.role === 'Labourer' 
    ? labour.filter(l => l.name === currentUser.name)
    : labour;

  return (
    <div className="card overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-bold">
          {currentUser?.role === 'Labourer' ? 'My Attendance & Wages' : 'Labour Attendance & Wages'}
        </h3>
        {currentUser?.role !== 'Labourer' && (
          <div className="flex gap-2">
            <button className="btn-secondary text-sm">Mark Attendance</button>
            <button className="btn-primary text-sm">Add Labour</button>
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Site</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Daily Wage</th>
              {currentUser?.role !== 'Labourer' && <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLabour.map((person) => (
              <tr key={person.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-bold text-slate-900">{person.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{person.role}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{person.site}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                    person.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {person.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900">₹{person.dailyWage}</td>
                {currentUser?.role !== 'Labourer' && (
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-blue-600">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const UsersPage = ({ users }: { users: User[] }) => (
  <div className="card overflow-hidden">
    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
      <h3 className="text-lg font-bold">User Management</h3>
      <button className="btn-primary text-sm">Add New User</button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-100">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                    {user.avatar}
                  </div>
                  <span className="font-bold text-slate-900">{user.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                  user.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                  user.role === 'Project Manager' ? 'bg-blue-100 text-blue-700' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                  Active
                </span>
              </td>
              <td className="px-6 py-4">
                <button className="text-slate-400 hover:text-blue-600">
                  <MoreVertical size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const MaterialsPage = ({ onReorder }: { onReorder: (material: Material) => void }) => {
  const materials: Material[] = [
    { id: 1, name: 'Cement (OPC)', category: 'Binding', stock: 450, unit: 'Bags', status: 'In Stock' },
    { id: 2, name: 'Steel Rods (12mm)', category: 'Structural', stock: 12, unit: 'Tons', status: 'Low Stock' },
    { id: 3, name: 'Bricks (Red)', category: 'Masonry', stock: 15000, unit: 'Pcs', status: 'In Stock' },
    { id: 4, name: 'Sand (River)', category: 'Aggregate', stock: 0, unit: 'Trucks', status: 'Out of Stock' },
    { id: 5, name: 'Paint (White)', category: 'Finishing', stock: 85, unit: 'Liters', status: 'In Stock' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {materials.map((item) => (
        <div key={item.id} className="card p-6 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${
              item.status === 'In Stock' ? 'bg-green-100 text-green-600' :
              item.status === 'Low Stock' ? 'bg-orange-100 text-orange-600' :
              'bg-red-100 text-red-600'
            }`}>
              <Package size={24} />
            </div>
            <div className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
              item.status === 'In Stock' ? 'bg-green-100 text-green-700' :
              item.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
              {item.status}
            </div>
          </div>
          <h4 className="font-bold text-slate-900">{item.name}</h4>
          <p className="text-xs text-slate-500 mb-4">{item.category}</p>
          <div className="flex justify-between items-end mt-auto">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Available</p>
              <p className="text-xl font-black text-slate-900">{item.stock} <span className="text-sm font-medium text-slate-500">{item.unit}</span></p>
            </div>
            {item.status !== 'In Stock' ? (
              <button 
                onClick={() => onReorder(item)}
                className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm"
              >
                <RefreshCcw size={14} />
                Reorder
              </button>
            ) : (
              <button className="p-2 hover:bg-slate-50 rounded-lg text-blue-600">
                <TrendingUp size={18} />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const ReorderModal = ({ material, onClose, onSubmit }: { material: Material, onClose: () => void, onSubmit: (data: any) => void }) => {
  const [quantity, setQuantity] = useState('');
  const [supplier, setSupplier] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <ShoppingCart size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Initiate Reorder</h3>
              <p className="text-xs text-slate-500 font-medium">{material.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={(e) => {
          e.preventDefault();
          onSubmit({ quantity, supplier, notes });
        }} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Reorder Quantity ({material.unit})</label>
            <div className="relative">
              <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                required
                type="number" 
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={`Enter amount in ${material.unit}`}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Preferred Supplier</label>
            <div className="relative">
              <Truck className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select 
                required
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none"
              >
                <option value="">Select a supplier</option>
                <option value="UltraTech Solutions">UltraTech Solutions</option>
                <option value="TATA Steel Direct">TATA Steel Direct</option>
                <option value="Local Building Materials">Local Building Materials</option>
                <option value="Global Aggregates Co.">Global Aggregates Co.</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Additional Notes</label>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any special instructions for the supplier..."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-24 resize-none"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Confirm Order
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [labour, setLabour] = useState<Labour[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Reorder Modal State
  const [reorderModalOpen, setReorderModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  // Dependency Modal State
  const [dependencyModalOpen, setDependencyModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, projectsRes, labourRes, usersRes, activitiesRes] = await Promise.all([
          fetch('/api/stats'),
          fetch('/api/projects'),
          fetch('/api/labour'),
          fetch('/api/users'),
          fetch('/api/activities')
        ]);
        
        const statsData = await statsRes.json();
        const projectsData = await projectsRes.json();
        const labourData = await labourRes.json();
        const usersData = await usersRes.json();
        const activitiesData = await activitiesRes.json();

        setStats(statsData);
        setProjects(projectsData);
        setLabour(labourData);
        setUsers(usersData);
        setActivities(activitiesData);
        
        // Default to first user (Admin) for demo
        if (!currentUser) setCurrentUser(usersData[0]);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleReorderInitiate = (material: Material) => {
    setSelectedMaterial(material);
    setReorderModalOpen(true);
  };

  const handleReorderSubmit = (data: any) => {
    console.log("Reorder submitted for:", selectedMaterial?.name, data);
    // In a real app, this would be an API call
    setReorderModalOpen(false);
    setSelectedMaterial(null);
    // Show a success toast or notification
    alert(`Reorder request for ${data.quantity} ${selectedMaterial?.unit} of ${selectedMaterial?.name} sent to ${data.supplier}!`);
  };

  const handleManageDependencies = (project: Project) => {
    setSelectedProject(project);
    setDependencyModalOpen(true);
  };

  const handleUpdateDependencies = async (dependencies: number[]) => {
    if (!selectedProject) return;

    try {
      const res = await fetch(`/api/projects/${selectedProject.id}/dependencies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dependencies })
      });

      if (res.ok) {
        const updatedProject = await res.json();
        setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
        setDependencyModalOpen(false);
        setSelectedProject(null);
      } else {
        console.error("Failed to update dependencies");
      }
    } catch (error) {
      console.error("Error updating dependencies:", error);
    }
  };

  const renderContent = () => {
    if (loading) return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-blue-600 mb-4"
        >
          <Construction size={48} />
        </motion.div>
        <p className="text-slate-500 font-medium animate-pulse">Loading ERP Data...</p>
      </div>
    );

    switch (activePage) {
      case 'dashboard': return <Dashboard stats={stats} projects={projects} activities={activities} />;
      case 'projects': return <ProjectsPage projects={projects} onManageDependencies={handleManageDependencies} />;
      case 'labour': return <LabourPage labour={labour} currentUser={currentUser} />;
      case 'materials': return <MaterialsPage onReorder={handleReorderInitiate} />;
      case 'users': return <UsersPage users={users} />;
      default: return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
          <Construction size={64} className="mb-4 opacity-20" />
          <h2 className="text-2xl font-bold">Coming Soon</h2>
          <p>The {activePage} module is currently under development.</p>
        </div>
      );
    }
  };

  const hasAccess = (page: Page) => {
    if (!currentUser) return false;
    const role = currentUser.role;
    if (role === 'Admin') return true;
    if (role === 'Project Manager') {
      return ['dashboard', 'projects', 'labour', 'materials', 'ra-bills', 'settings'].includes(page);
    }
    if (role === 'Labourer') {
      return ['dashboard', 'labour'].includes(page);
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <AnimatePresence>
        {reorderModalOpen && selectedMaterial && (
          <ReorderModal 
            material={selectedMaterial} 
            onClose={() => setReorderModalOpen(false)} 
            onSubmit={handleReorderSubmit}
          />
        )}
        {dependencyModalOpen && selectedProject && (
          <DependencyModal 
            project={selectedProject}
            allProjects={projects}
            onClose={() => {
              setDependencyModalOpen(false);
              setSelectedProject(null);
            }}
            onUpdate={handleUpdateDependencies}
          />
        )}
      </AnimatePresence>
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'w-72' : 'w-20'
        } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col fixed h-full z-50`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${!sidebarOpen && 'hidden'}`}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Construction size={24} />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-slate-900">M2N <span className="text-blue-600">ERP</span></h1>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activePage === 'dashboard'} onClick={() => setActivePage('dashboard')} hidden={!hasAccess('dashboard')} />
          <SidebarItem icon={Briefcase} label="Projects" active={activePage === 'projects'} onClick={() => setActivePage('projects')} hidden={!hasAccess('projects')} />
          <SidebarItem icon={Users} label="Labour" active={activePage === 'labour'} onClick={() => setActivePage('labour')} hidden={!hasAccess('labour')} />
          <SidebarItem icon={Package} label="Materials" active={activePage === 'materials'} onClick={() => setActivePage('materials')} hidden={!hasAccess('materials')} />
          <SidebarItem icon={FileText} label="RA Bills" active={activePage === 'ra-bills'} onClick={() => setActivePage('ra-bills')} hidden={!hasAccess('ra-bills')} />
          <SidebarItem icon={Users} label="Users" active={activePage === 'users'} onClick={() => setActivePage('users')} hidden={!hasAccess('users')} />
          <div className="pt-4 mt-4 border-t border-slate-100">
            <SidebarItem icon={Settings} label="Settings" active={activePage === 'settings'} onClick={() => setActivePage('settings')} hidden={!hasAccess('settings')} />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors">
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-20'}`}>
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-xl w-96">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search projects, bills, labour..." 
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-6">
            {/* Role Switcher for Demo */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Demo Role:</span>
              <select 
                value={currentUser?.id}
                onChange={(e) => {
                  const user = users.find(u => u.id === Number(e.target.value));
                  if (user) {
                    setCurrentUser(user);
                    setActivePage('dashboard');
                  }
                }}
                className="bg-transparent border-none outline-none text-xs font-bold text-blue-600 cursor-pointer"
              >
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.role}</option>
                ))}
              </select>
            </div>

            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{currentUser?.name}</p>
                <p className="text-xs text-slate-500 font-medium">{currentUser?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white shadow-sm flex items-center justify-center text-blue-600 font-bold">
                {currentUser?.avatar}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 capitalize">{activePage.replace('-', ' ')}</h2>
              <p className="text-slate-500 font-medium">Welcome back, here's what's happening today.</p>
            </div>
            {activePage === 'dashboard' && (
              <button className="btn-primary flex items-center gap-2">
                <Plus size={18} />
                New Project
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}


