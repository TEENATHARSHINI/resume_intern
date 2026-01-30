import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { Card } from '../components/Card';
import { Input, Button } from '../components/Form';
import { useAuth } from '../context/AuthContext';
import { Bell, Lock, User, LogOut } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8 animate-slideUp">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Settings
              </h1>
              <p className="text-gray-600">
                Manage your account and preferences
              </p>
            </div>

            {/* Profile Section */}
            <Card className="mb-6">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Profile</h2>
              </div>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  type="text"
                  defaultValue={user?.name}
                  disabled
                />
                <Input
                  label="Email"
                  type="email"
                  defaultValue={user?.email}
                  disabled
                />
                <Input
                  label="Member Since"
                  type="text"
                  defaultValue={new Date(user?.createdAt || '').toLocaleDateString()}
                  disabled
                />
                <Button variant="secondary" className="w-full">
                  Edit Profile (Coming Soon)
                </Button>
              </div>
            </Card>

            {/* Security Section */}
            <Card className="mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Security</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <Button variant="secondary" className="w-full">
                    Change Password (Coming Soon)
                  </Button>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Two-Factor Authentication
                  </label>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-700">Not enabled</span>
                    <Button variant="secondary" size="sm">
                      Enable (Coming Soon)
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Notifications Section */}
            <Card className="mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-600">Get updates about your analyses</p>
                  </div>
                  <button
                    onClick={() => setNotifications(!notifications)}
                    className={`relative w-12 h-6 rounded-full transition ${
                      notifications ? 'bg-primary-600' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition ${
                        notifications ? 'right-0.5' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card className="border-red-200 bg-red-50">
              <h2 className="text-lg font-bold text-red-900 mb-4">Danger Zone</h2>
              <Button
                variant="danger"
                className="w-full justify-center gap-2"
                onClick={() => {
                  if (window.confirm('Are you sure you want to logout?')) {
                    logout();
                    window.location.href = '/login';
                  }
                }}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};
