import { useQuery } from 'react-query';
import { useAuth } from '../hooks/useAuth';
import { customersAPI } from '../services/api';
import { Users, MessageSquare, TrendingUp, Calendar } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const { data: customers, isLoading } = useQuery(
    'customers-summary',
    () => customersAPI.getAll({ page: 0, size: 5 }),
    {
      select: (response) => response.data,
    }
  );

  const stats = [
    {
      name: 'Total Customers',
      value: customers?.totalElements || 0,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Recent Interactions',
      value: '24',
      icon: MessageSquare,
      color: 'bg-green-500',
    },
    {
      name: 'This Month Growth',
      value: '+12%',
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
    {
      name: 'Follow-ups Due',
      value: '8',
      icon: Calendar,
      color: 'bg-orange-500',
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">
          Here's what's happening with your customers today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Customers</h3>
          <div className="space-y-3">
            {customers?.content?.slice(0, 5).map((customer) => (
              <div key={customer.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-500">{customer.email}</p>
                </div>
                <div className="text-sm text-gray-500">
                  {customer.company}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Add New Customer</div>
              <div className="text-sm text-gray-500">Create a new customer record</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Log Interaction</div>
              <div className="text-sm text-gray-500">Record a customer interaction</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">View Reports</div>
              <div className="text-sm text-gray-500">Access analytics and reports</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;