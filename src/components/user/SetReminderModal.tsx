import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { ErrorMessage } from '../shared/ErrorMessage';
import { Event } from '../../types';

interface SetReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event;
  onSetReminder: (message: string, remindAt: string, durationMinutes: number) => Promise<void>;
}

export function SetReminderModal({ isOpen, onClose, event, onSetReminder }: SetReminderModalProps) {
  const [message, setMessage] = useState('');
  const [durationMinutes, setDurationMinutes] = useState('30');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!message.trim()) {
      setError('Reminder message is required');
      return false;
    }

    if (message.trim().length < 3) {
      setError('Reminder message must be at least 3 characters long');
      return false;
    }

    const duration = parseInt(durationMinutes);
    if (isNaN(duration) || duration <= 0) {
      setError('Duration must be a positive number');
      return false;
    }

    const eventDate = new Date(event.date);
    const reminderDate = new Date(eventDate.getTime() - duration * 60000);

    if (reminderDate < new Date()) {
      setError('Reminder time cannot be in the past');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const duration = parseInt(durationMinutes);
      const eventDate = new Date(event.date);
      const remindAt = new Date(eventDate.getTime() - duration * 60000).toISOString();

      await onSetReminder(message.trim(), remindAt, duration);
      handleClose();
    } catch (err: any) {
      setError(err.message || 'Failed to set reminder. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setMessage('');
    setDurationMinutes('30');
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Set Reminder">
      <div className="mb-4">
        <h3 className="font-semibold text-gray-800 mb-1">{event.name}</h3>
        <p className="text-sm text-gray-600">
          {new Date(event.date).toLocaleString()}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorMessage message={error} />}

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Reminder Message *
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Enter your reminder message"
          />
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
            Remind me before (minutes) *
          </label>
          <select
            id="duration"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          >
            <option value="5">5 minutes before</option>
            <option value="10">10 minutes before</option>
            <option value="15">15 minutes before</option>
            <option value="30">30 minutes before</option>
            <option value="60">1 hour before</option>
            <option value="120">2 hours before</option>
            <option value="1440">1 day before</option>
            <option value="2880">2 days before</option>
            <option value="10080">1 week before</option>
          </select>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            You will be reminded on{' '}
            <span className="font-semibold">
              {new Date(
                new Date(event.date).getTime() - parseInt(durationMinutes) * 60000
              ).toLocaleString()}
            </span>
          </p>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Setting...' : 'Set Reminder'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
