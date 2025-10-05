import { useState, useEffect } from 'react';
import { Calendar, MapPin, Tag, Bell, Search, BellOff } from 'lucide-react';
import { Event, NotificationPreference } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { SetReminderModal } from './SetReminderModal';
import { ErrorMessage } from '../shared/ErrorMessage';
import { SuccessMessage } from '../shared/SuccessMessage';

export function UserEvents() {
  const { profile } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreference[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchDate, setSearchDate] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchPriority, setSearchPriority] = useState('');

  useEffect(() => {
    // Mock events data
    setLoading(true);
    setTimeout(() => {
      setEvents([
        {
          id: 'event-1',
          name: 'Annual Meeting',
          description: 'Company-wide annual meeting',
          date: '2025-10-10T10:00:00',
          category: 'Work',
          venue: 'Conference Hall',
          priority: 'high',
          created_by: 'user-1',
          created_at: '2025-10-01T10:00:00',
          updated_at: '2025-10-01T10:00:00',
        },
        {
          id: 'event-2',
          name: 'Birthday Party',
          description: 'Celebration for team members',
          date: '2025-10-15T18:00:00',
          category: 'Social',
          venue: 'Cafeteria',
          priority: 'medium',
          created_by: 'user-1',
          created_at: '2025-10-05T10:00:00',
          updated_at: '2025-10-05T10:00:00',
        },
      ]);
      setPreferences([
        {
          id: 'pref-1',
          user_id: profile?.id || 'user-1',
          event_id: 'event-1',
          receive_notifications: true,
          created_at: '2025-10-01T10:00:00',
        },
        {
          id: 'pref-2',
          user_id: profile?.id || 'user-1',
          event_id: 'event-2',
          receive_notifications: false,
          created_at: '2025-10-05T10:00:00',
        },
      ]);
      setLoading(false);
    }, 500);
  }, [profile]);

  useEffect(() => {
    filterEvents();
  }, [events, searchDate, searchCategory, searchPriority]);

  const handleSetReminder = async (message: string, remindAt: string, durationMinutes: number) => {
    if (!profile || !selectedEvent) return;
    try {
      setSuccess('Reminder set successfully!');
      setIsModalOpen(false);
      setSelectedEvent(null);
    } catch (err) {
      setError('Failed to set reminder');
      console.error(err);
    }
    setTimeout(() => setSuccess(''), 3000);
  };

  const toggleNotificationPreference = async (eventId: string) => {
    if (!profile) return;
    const preference = preferences.find((p) => p.event_id === eventId);
    if (preference) {
      try {
        fetchPreferences();
        setSuccess('Notification preference updated!');
      } catch (err) {
        setError('Failed to update notification preference');
        console.error(err);
      }
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const getNotificationPreference = (eventId: string) => {
    const preference = preferences.find((p) => p.event_id === eventId);
    return preference?.receive_notifications ?? true;
  };

  const filterEvents = () => {
    let filtered = [...events];
    if (searchDate) {
      const searchDateObj = new Date(searchDate);
      filtered = filtered.filter((event: Event) => {
        const eventDate = new Date(event.date);
        return eventDate.toDateString() === searchDateObj.toDateString();
      });
    }
    if (searchCategory) {
      filtered = filtered.filter((event: Event) => event.category === searchCategory);
    }
    if (searchPriority) {
      filtered = filtered.filter((event: Event) => event.priority === searchPriority);
    }
    setFilteredEvents(filtered);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300 ring-4 ring-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const categories = ['Work', 'Personal', 'Meeting', 'Conference', 'Workshop', 'Social', 'Other'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">All Events</h1>
          <p className="text-gray-600 mt-2">Browse and set reminders for upcoming events</p>
        </div>
        {error && <ErrorMessage message={error} />}
        {success && <SuccessMessage message={success} />}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-800">Search Events</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="searchDate" className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                id="searchDate"
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label htmlFor="searchCategory" className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                id="searchCategory"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="searchPriority" className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                id="searchPriority"
                value={searchPriority}
                onChange={(e) => setSearchPriority(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
          {(searchDate || searchCategory || searchPriority) && (
            <button
              onClick={() => {
                setSearchDate('');
                setSearchCategory('');
                setSearchPriority('');
              }}
              className="mt-4 text-sm text-blue-600 hover:text-blue-700"
            >
              Clear filters
            </button>
          )}
        </div>
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {events.length === 0 ? 'No events available' : 'No events match your search'}
            </h3>
            <p className="text-gray-500">
              {events.length === 0
                ? 'Check back later for upcoming events'
                : 'Try adjusting your filters'}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event: Event) => (
              <div
                key={event.id}
                className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all overflow-hidden border-2 ${getPriorityColor(
                  event.priority
                )}`}
              >
                <div className={`h-2 ${getPriorityColor(event.priority)}`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">{event.name}</h3>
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
                  <div className="space-y-2 pt-4 border-t">
                    <button
                      onClick={() => {
                        setSelectedEvent(event);
                        setIsModalOpen(true);
                      }}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Bell className="h-4 w-4" />
                      <span>Set Reminder</span>
                    </button>
                    <button
                      onClick={() => toggleNotificationPreference(event.id)}
                      className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        getNotificationPreference(event.id)
                          ? 'bg-green-50 text-green-700 hover:bg-green-100'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {getNotificationPreference(event.id) ? (
                        <>
                          <Bell className="h-4 w-4" />
                          <span className="text-sm">Notifications On</span>
                        </>
                      ) : (
                        <>
                          <BellOff className="h-4 w-4" />
                          <span className="text-sm">Notifications Off</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {selectedEvent && (
          <SetReminderModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedEvent(null);
            }}
            event={selectedEvent}
            onSetReminder={handleSetReminder}
          />
        )}
      </div>
    </div>
  );
}
