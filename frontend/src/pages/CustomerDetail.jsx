import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useForm } from 'react-hook-form';
import { customersAPI } from '../services/api';
import { Edit, Save, X, Plus, MessageSquare, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

const CustomerDetail = () => {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [showInteractionForm, setShowInteractionForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: customer, isLoading } = useQuery(
    ['customer', id],
    () => customersAPI.getById(id),
    {
      select: (response) => response.data,
    }
  );

  const { data: interactions } = useQuery(
    ['customer-interactions', id],
    () => customersAPI.getInteractions(id, { page: 0, size: 10 }),
    {
      select: (response) => response.data,
    }
  );

  const { data: orders } = useQuery(
    ['customer-orders', id],
    () => customersAPI.getOrders(id),
    {
      select: (response) => response.data,
    }
  );

  const updateMutation = useMutation(
    (data) => customersAPI.update(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['customer', id]);
        setIsEditing(false);
        toast.success('Customer updated successfully');
      },
      onError: () => {
        toast.error('Failed to update customer');
      },
    }
  );

  const interactionMutation = useMutation(
    (data) => customersAPI.createInteraction(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['customer-interactions', id]);
        setShowInteractionForm(false);
        toast.success('Interaction logged successfully');
      },
      onError: () => {
        toast.error('Failed to log interaction');
      },
    }
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const {
    register: registerInteraction,
    handleSubmit: handleInteractionSubmit,
    reset: resetInteraction,
    formState: { errors: interactionErrors },
  } = useForm();

  const onUpdateSubmit = (data) => {
    updateMutation.mutate(data);
  };

  const onInteractionSubmit = (data) => {
    interactionMutation.mutate(data);
    resetInteraction();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Customer not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Customer Details</h1>
        <button
          onClick={() => {
            if (isEditing) {
              setIsEditing(false);
              reset();
            } else {
              setIsEditing(true);
              reset(customer);
            }
          }}
          className="btn-secondary flex items-center"
        >
          {isEditing ? (
            <>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </>
          ) : (
            <>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </>
          )}
        </button>
      </div>

      {/* Customer Information */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Customer Information</h2>
        
        {isEditing ? (
          <form onSubmit={handleSubmit(onUpdateSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="input-field mt-1"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  type="email"
                  className="input-field mt-1"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  {...register('phone')}
                  className="input-field mt-1"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Company</label>
                <input
                  {...register('company')}
                  className="input-field mt-1"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea
                {...register('notes')}
                rows={3}
                className="input-field mt-1"
              />
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={updateMutation.isLoading}
                className="btn-primary flex items-center"
              >
                <Save className="h-4 w-4 mr-2" />
                {updateMutation.isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">Name</label>
              <p className="mt-1 text-sm text-gray-900">{customer.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Email</label>
              <p className="mt-1 text-sm text-gray-900">{customer.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Phone</label>
              <p className="mt-1 text-sm text-gray-900">{customer.phone || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Company</label>
              <p className="mt-1 text-sm text-gray-900">{customer.company || '-'}</p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-500">Notes</label>
              <p className="mt-1 text-sm text-gray-900">{customer.notes || '-'}</p>
            </div>
          </div>
        )}
      </div>

      {/* Interactions */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-gray-900 flex items-center">
            <MessageSquare className="h-5 w-5 mr-2" />
            Interaction History
          </h2>
          <button
            onClick={() => setShowInteractionForm(!showInteractionForm)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Log Interaction
          </button>
        </div>

        {showInteractionForm && (
          <form onSubmit={handleInteractionSubmit(onInteractionSubmit)} className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select
                  {...registerInteraction('type', { required: 'Type is required' })}
                  className="input-field mt-1"
                >
                  <option value="">Select type</option>
                  <option value="CALL">Call</option>
                  <option value="EMAIL">Email</option>
                  <option value="MEETING">Meeting</option>
                  <option value="TICKET">Ticket</option>
                </select>
                {interactionErrors.type && (
                  <p className="mt-1 text-sm text-red-600">{interactionErrors.type.message}</p>
                )}
              </div>
            </div>
            
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea
                {...registerInteraction('notes', { required: 'Notes are required' })}
                rows={3}
                className="input-field mt-1"
                placeholder="Enter interaction details..."
              />
              {interactionErrors.notes && (
                <p className="mt-1 text-sm text-red-600">{interactionErrors.notes.message}</p>
              )}
            </div>
            
            <div className="mt-4 flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowInteractionForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={interactionMutation.isLoading}
                className="btn-primary"
              >
                {interactionMutation.isLoading ? 'Saving...' : 'Save Interaction'}
              </button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          {interactions?.content?.map((interaction) => (
            <div key={interaction.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {interaction.type}
                    </span>
                    <span className="text-sm text-gray-500">
                      by {interaction.userName}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-900">{interaction.notes}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {formatDate(interaction.interactionDate)}
                </span>
              </div>
            </div>
          ))}
          
          {!interactions?.content?.length && (
            <p className="text-gray-500 text-center py-4">No interactions recorded yet.</p>
          )}
        </div>
      </div>

      {/* Order History */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <ShoppingCart className="h-5 w-5 mr-2" />
          Order History
        </h2>
        
        <div className="space-y-4">
          {orders?.map((order) => (
            <div key={order.orderId} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">#{order.orderId}</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {order.items?.length} items • ${order.totalValue}
                  </p>
                </div>
                <span className="text-sm text-gray-500">
                  {formatDate(order.orderDate)}
                </span>
              </div>
            </div>
          ))}
          
          {!orders?.length && (
            <p className="text-gray-500 text-center py-4">No orders found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDetail;