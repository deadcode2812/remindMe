export type UserRole = 'admin' | 'user';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  category: string;
  venue: string;
  priority: 'high' | 'medium' | 'low';
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface UserReminder {
  id: string;
  user_id: string;
  event_id: string;
  message: string;
  remind_at: string;
  duration_minutes: number;
  is_active: boolean;
  created_at: string;
  event?: Event;
}

export interface NotificationPreference {
  id: string;
  user_id: string;
  event_id: string;
  receive_notifications: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  event_id: string;
  message: string;
  is_read: boolean;
  created_at: string;
  event?: Event;
}
