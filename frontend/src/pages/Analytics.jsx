import { useState } from 'react';
import { useQuery } from 'react-query';
import { analyticsAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, Users, MessageSquare } from 'lucide-react';

const Analytics = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  const { data: customerGrowth } = useQuery(
    ['analytics', 'customer_growth', dateRange],
    () => analyticsAPI.getKpis({
      type: 'customer_growth',
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    }),
    {
      select: (response) => response.data,
    }
  );

  const { data: interactionVolume } = useQuery(
    ['analytics', 'interaction_volume', dateRange],
    () => analyticsAPI.getKpis({
      type: 'interaction_volume',
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    }),
    {
      select: (response) => response.data,
    }
  );

  const { data: averageOrderValue } = useQuery(
    ['analytics', 'average_order_value', dateRange],
    () => analyticsAPI.getKpis({
      type: 'average_order_value',
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    }),
    {
      select: (response) => response.data,
    }
  );

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const kpiCards = [
    {
      title: 'Total Customers',
      value: customerGrowth?.data?.reduce((sum, item) => sum + Number(item.value), 0) || 0,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Total Interactions',
      value: interactionVolume?.data?.reduce((sum, item) => sum + Number(item.value), 0) || 0,
      icon: MessageSquare,
      color: 'bg-green-500',
      change: '+8%', 
    },
    {
      title: 'Avg Order Value',
      value: `$${averageOrderValue?.data?.reduce((sum, item) => sum + Number(item.value), 0) / (averageOrderValue?.data?.length || 1) || 0}`,
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '+15%',
    },
    {
      title: 'Active Period',
      value: `${Math.ceil((new Date(dateRange.endDate) - new Date(dateRange.startDate)) / (1000 * 60 * 60 * 24))} days`,
      icon: Calendar,
      color: 'bg-orange-500',
      change: '',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">From:</label>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
              className="input-field text-sm"
            />
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">To:</label>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
              className="input-field text-sm"
            />
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.title} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`${kpi.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{kpi.title}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{kpi.value}</p>
                    {kpi.change && (
                      <p className="ml-2 text-sm font-medium text-green-600">{kpi.change}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Growth Chart */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Customer Growth</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowth?.data || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  formatter={(value) => [value, 'New Customers']}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interaction Volume by Agent */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Interaction Volume by Agent</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={interactionVolume?.data || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Interactions']} />
                <Bar dataKey="value" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Order Value by Category */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Average Order Value by Category</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={averageOrderValue?.data || []}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ label, percent }) => `${label} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {(averageOrderValue?.data || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${value}`, 'Average Order Value']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Summary Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm font-medium text-gray-600">Total New Customers</span>
              <span className="text-sm font-semibold text-gray-900">
                {customerGrowth?.data?.reduce((sum, item) => sum + Number(item.value), 0) || 0}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm font-medium text-gray-600">Total Interactions</span>
              <span className="text-sm font-semibold text-gray-900">
                {interactionVolume?.data?.reduce((sum, item) => sum + Number(item.value), 0) || 0}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm font-medium text-gray-600">Most Active Agent</span>
              <span className="text-sm font-semibold text-gray-900">
                {interactionVolume?.data?.reduce((max, item) => 
                  Number(item.value) > Number(max.value || 0) ? item : max, {}
                )?.label || 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm font-medium text-gray-600">Highest AOV Category</span>
              <span className="text-sm font-semibold text-gray-900">
                {averageOrderValue?.data?.reduce((max, item) => 
                  Number(item.value) > Number(max.value || 0) ? item : max, {}
                )?.label || 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;