import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Calendar, MapPin, Tag } from 'lucide-react';
import { Event } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { AddEventModal } from './AddEventModal';
import { ErrorMessage } from '../shared/ErrorMessage';
import { SuccessMessage } from '../shared/SuccessMessage';

export function AdminDashboard() {
  const { profile } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    } else {
      setEvents([]);
    }
    setLoading(false);
  }, []);

  const handleAddEvent = async (eventData: any) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      if (!profile) throw new Error('No admin profile found');
      const storedEvents = localStorage.getItem('events');
      const eventsArr = storedEvents ? JSON.parse(storedEvents) : [];
      const newEvent = {
        ...eventData,
        id: Math.random().toString(36).substring(2, 15),
        created_by: profile.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      eventsArr.push(newEvent);
      localStorage.setItem('events', JSON.stringify(eventsArr));
      setEvents(eventsArr);
      setSuccess('Event added successfully!');
      setIsModalOpen(false);
      setEditingEvent(null);
    } catch (err) {
      setError('Failed to add event');
      console.error(err);
    }
    setLoading(false);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleUpdateEvent = async (eventData: any) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const storedEvents = localStorage.getItem('events');
      let eventsArr = storedEvents ? JSON.parse(storedEvents) : [];
      eventsArr = eventsArr.map((ev: any) =>
        ev.id === eventData.id
          ? { ...ev, ...eventData, updated_at: new Date().toISOString() }
          : ev
      );
      localStorage.setItem('events', JSON.stringify(eventsArr));
      setEvents(eventsArr);
      setSuccess('Event updated successfully!');
      setIsModalOpen(false);
      setEditingEvent(null);
    } catch (err) {
      setError('Failed to update event');
      console.error(err);
    }
    setLoading(false);
    setTimeout(() => setSuccess(''), 3000);
  };

  const notifyUsers = async (event: Event) => {
    if (Array.isArray(users) && users.length > 0) {
      for (const user of users as any[]) {
      }
    }
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) {
      return;
    }
    const storedEvents = localStorage.getItem('events');
    let eventsArr = storedEvents ? JSON.parse(storedEvents) : [];
    eventsArr = eventsArr.filter((ev: any) => ev.id !== id);
    localStorage.setItem('events', JSON.stringify(eventsArr));
    setEvents(eventsArr);
    setSuccess('Event deleted successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage all events and notifications</p>
        </div>

        {error && <ErrorMessage message={error} />}
        {success && <SuccessMessage message={success} />}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : (
          <>
            {events.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No events yet
                </h3>
                <p className="text-gray-500 mb-6">
                  Create your first event to get started
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                  >
                    <div className={`h-2 ${getPriorityColor(event.priority)}`}></div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {event.name}
                        </h3>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(
                            event.priority
                          )}`}
                        >
                          {event.priority}
                        </span>
                      </div>

                      {event.description && (
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {event.description}
                        </p>
                      )}

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          {new Date(event.date).toLocaleString()}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Tag className="h-4 w-4 mr-2" />
                          {event.category}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          {event.venue}
                        </div>
                      </div>

                      <div className="flex space-x-2 pt-4 border-t">
                        <button
                          onClick={() => handleEdit(event)}
                          className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <button
          onClick={() => {
            setEditingEvent(null);
            setIsModalOpen(true);
          }}
          className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-110"
        >
          <Plus className="h-6 w-6" />
        </button>

        <AddEventModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingEvent(null);
          }}
          onAdd={editingEvent ? handleUpdateEvent : handleAddEvent}
          editEvent={editingEvent}
        />
      </div>
    </div>
  );
}
