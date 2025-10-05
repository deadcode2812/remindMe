import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { ErrorMessage } from '../shared/ErrorMessage';
import { Event } from '../../types';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (event: Omit<Event, 'id' | 'created_by' | 'created_at' | 'updated_at'>) => Promise<void>;
  editEvent?: Event | null;
}

export function AddEventModal({ isOpen, onClose, onAdd, editEvent }: AddEventModalProps) {
  const [name, setName] = useState(editEvent?.name || '');
  const [description, setDescription] = useState(editEvent?.description || '');
  const [date, setDate] = useState(editEvent?.date?.slice(0, 16) || '');
  const [category, setCategory] = useState(editEvent?.category || '');
  const [venue, setVenue] = useState(editEvent?.venue || '');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>(editEvent?.priority || 'medium');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const categories = ['Work', 'Personal', 'Meeting', 'Conference', 'Workshop', 'Social', 'Other'];

  const validateForm = () => {
    if (!name.trim()) {
      setError('Event name is required');
      return false;
    }

    if (name.trim().length < 3) {
      setError('Event name must be at least 3 characters long');
      return false;
    }

    if (!date) {
      setError('Event date and time are required');
      return false;
    }

    const eventDate = new Date(date);
    if (eventDate < new Date()) {
      setError('Event date must be in the future');
      return false;
    }

    if (!category) {
      setError('Event category is required');
      return false;
    }

    if (!venue.trim()) {
      setError('Event venue is required');
      return false;
    }

    if (venue.trim().length < 3) {
      setError('Event venue must be at least 3 characters long');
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
      await onAdd({
        name: name.trim(),
        description: description.trim(),
        date: new Date(date).toISOString(),
        category,
        venue: venue.trim(),
        priority,
      });
      handleClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setDate('');
    setCategory('');
    setVenue('');
    setPriority('medium');
    setError('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={editEvent ? 'Edit Event' : 'Add New Event'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorMessage message={error} />}

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Event Name *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="Enter event name"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Enter event description"
          />
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Date & Time *
          </label>
          <input
            id="date"
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category *
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="venue" className="block text-sm font-medium text-gray-700 mb-1">
            Venue *
          </label>
          <input
            id="venue"
            type="text"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="Enter event venue"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority *
          </label>
          <div className="flex space-x-4">
            {(['high', 'medium', 'low'] as const).map((p) => (
              <label key={p} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value={p}
                  checked={priority === p}
                  onChange={(e) => setPriority(e.target.value as 'high' | 'medium' | 'low')}
                  className="mr-2"
                />
                <span className="capitalize">{p}</span>
              </label>
            ))}
          </div>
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
            {loading ? 'Saving...' : editEvent ? 'Update Event' : 'Add Event'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
