import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, UserRole } from '../../types';
import {
  Users,
  Search,
  Filter,
  Shield,
  UserCheck,
  UserX,
  Phone,
  Mail,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Plus,
} from 'lucide-react';

export const UserManagementView: React.FC = () => {
  const { users, addToast } = useApp();

  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [userList, setUserList] = useState<User[]>(users);

  const filteredUsers = userList.filter(u => {
    const matchesRole =
      roleFilter === 'All'
        ? true
        : roleFilter === 'Citizen'
        ? u.role === 'citizen'
        : roleFilter === 'Authority'
        ? u.role === 'admin'
        : u.role === 'maintenance';

    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.mobile.includes(searchTerm);

    return matchesRole && matchesSearch;
  });

  const toggleUserStatus = (id: string) => {
    setUserList(prev =>
      prev.map(u => {
        if (u.id !== id) return u;
        const newStatus = u.status === 'active' ? 'suspended' : 'active';
        addToast(
          'User Status Changed',
          `${u.name} is now ${newStatus.toUpperCase()}`,
          newStatus === 'active' ? 'success' : 'warning'
        );
        return { ...u, status: newStatus };
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Municipal User Directory & Access Control
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Role-Based Access Control (RBAC) across Citizen reporters, MBMC authorities, and contractor crews.
          </p>
        </div>

        <button
          onClick={() => addToast('Invite Sent', 'Registration dispatch simulated for new municipal field inspector.', 'info')}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition-colors shadow-2xs self-start md:self-auto"
        >
          <Plus className="w-4 h-4 text-cyan-400" />
          <span>Add User Account</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or mobile..."
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {['All', 'Citizen', 'Authority', 'Maintenance'].map(rf => (
            <button
              key={rf}
              onClick={() => setRoleFilter(rf)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                roleFilter === rf
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {rf}
            </button>
          ))}
        </div>
      </div>

      {/* User Table (Section 20) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/70 border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3">User Name</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Mobile Contact</th>
                <th className="px-5 py-3">Email Address</th>
                <th className="px-5 py-3">Reports Logged</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredUsers.map(user => {
                const roleColors = {
                  citizen: 'bg-cyan-50 text-cyan-800 border-cyan-200',
                  admin: 'bg-indigo-50 text-indigo-800 border-indigo-200',
                  maintenance: 'bg-amber-50 text-amber-800 border-amber-200',
                };

                return (
                  <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center justify-center">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-900 block">{user.name}</span>
                          {user.department && (
                            <span className="text-[10px] text-slate-400 block truncate max-w-xs">
                              {user.department}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          roleColors[user.role]
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap font-mono text-[11px] text-slate-600">
                      {user.mobile}
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap text-slate-600">
                      {user.email}
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap font-mono text-slate-900 font-bold">
                      {user.reportsCount ?? 0}
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          user.status === 'active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {user.status === 'active' ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <XCircle className="w-3 h-3 text-rose-600" />
                        )}
                        <span className="capitalize">{user.status}</span>
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => toggleUserStatus(user.id)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors ${
                          user.status === 'active'
                            ? 'text-rose-600 hover:bg-rose-50'
                            : 'text-emerald-700 hover:bg-emerald-50'
                        }`}
                      >
                        {user.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
