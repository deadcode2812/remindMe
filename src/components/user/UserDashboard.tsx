import { useState, useEffect } from 'react';
import { Calendar, MapPin, Tag, Clock, Trash2, BellRing } from 'lucide-react';
// import pool from '../../lib/mysql';
import { UserReminder } from '../../types';
import { SuccessMessage } from '../shared/SuccessMessage';

export function UserDashboard() {
  // Mock reminders data
  const mockReminders: UserReminder[] = [
    {
      id: '1',
      user_id: 'user-1',
      event_id: 'event-1',
      message: 'Don\'t forget the annual meeting!',
      remind_at: '2025-10-10T09:00:00',
      duration_minutes: 60,
      is_active: true,
      created_at: '2025-10-01T10:00:00',
      event: {
        id: 'event-1',
        name: 'Annual Meeting',
        description: 'Company-wide annual meeting',
        date: '2025-10-10T10:00:00',
        category: 'Business',
        venue: 'Conference Hall',
        priority: 'high',
        created_by: 'user-1',
        created_at: '2025-10-01T10:00:00',
        updated_at: '2025-10-01T10:00:00',
      },
    },
    {
      id: '2',
      user_id: 'user-1',
      event_id: 'event-2',
      message: 'Birthday party reminder!',
      remind_at: '2025-10-15T17:00:00',
      duration_minutes: 60,
      is_active: true,
      created_at: '2025-10-05T10:00:00',
      event: {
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
    },
  ];

  const [reminders, setReminders] = useState<UserReminder[]>([]);
  // Removed unused error state
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      setReminders(mockReminders);
      setLoading(false);
    }, 500);
  }, []);

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this reminder?')) {
      return;
    }
    setReminders(reminders => reminders.filter(r => r.id !== id));
    setSuccess('Reminder deleted successfully!');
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

  const isUpcoming = (remindAt: string) => {
    return new Date(remindAt) > new Date();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Reminders</h1>
          <p className="text-gray-600 mt-2">Manage your event reminders</p>
        </div>

  {/* Removed error message rendering since error state is not used */}
        {success && <SuccessMessage message={success} />}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : reminders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <BellRing className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No reminders set
            </h3>
            <p className="text-gray-500 mb-6">
              Browse events and set reminders to stay organized
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {reminder.event?.name}
                        </h3>
                        {reminder.event && (
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(
                              reminder.event.priority
                            )}`}
                          >
                            {reminder.event.priority}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-700 mb-3">{reminder.message}</p>
                    </div>
                    <button
                      onClick={() => handleDelete(reminder.id)}
                      className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete reminder"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                  {reminder.event && (
                    <div className="grid md:grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span className="font-medium">Event Date:</span>
                          <span className="ml-2">
                            {new Date(reminder.event.date).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Tag className="h-4 w-4 mr-2" />
                          <span className="font-medium">Category:</span>
                          <span className="ml-2">{reminder.event.category}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span className="font-medium">Venue:</span>
                          <span className="ml-2">{reminder.event.venue}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span className="font-medium">Remind At:</span>
                          <span className="ml-2">
                            {new Date(reminder.remind_at).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <BellRing className="h-4 w-4 mr-2" />
                          <span className="font-medium">Duration:</span>
                          <span className="ml-2">
                            {reminder.duration_minutes < 60
                              ? `${reminder.duration_minutes} minutes before`
                              : reminder.duration_minutes < 1440
                              ? `${Math.floor(reminder.duration_minutes / 60)} hours before`
                              : `${Math.floor(reminder.duration_minutes / 1440)} days before`}
                          </span>
                        </div>
                        <div className="flex items-center text-sm">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              isUpcoming(reminder.remind_at)
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-200 text-gray-700'
                            }`}
                          >
                            {isUpcoming(reminder.remind_at) ? 'Upcoming' : 'Past'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
