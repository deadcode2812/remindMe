import { Calendar, Bell, Shield, Users, Clock, Star } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const quotes = [
    "Never miss an important moment. Stay organized, stay ahead.",
    "Your time is precious. Let us help you make the most of it.",
    "Smart reminders for a smarter you.",
    "Success is about timing. We've got you covered.",
  ];

  const features = [
    {
      icon: Calendar,
      title: "Event Management",
      description: "Organize and track all your important events in one place",
    },
    {
      icon: Bell,
      title: "Smart Reminders",
      description: "Get timely notifications so you never miss what matters",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is protected with enterprise-grade security",
    },
    {
      icon: Users,
      title: "Multi-User Support",
      description: "Perfect for teams and individuals alike",
    },
    {
      icon: Clock,
      title: "Custom Scheduling",
      description: "Set reminders at your preferred intervals",
    },
    {
      icon: Star,
      title: "Priority Events",
      description: "Highlight important events with priority levels",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center pt-20 pb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-4 rounded-full">
              <Bell className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to RemindMe
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {quotes[Math.floor(Math.random() * quotes.length)]}
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              Get Started
            </button>
            <button
              onClick={() => onNavigate('user-login')}
              className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-20">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Create Account
              </h3>
              <p className="text-gray-600">
                Sign up in seconds and start organizing your events
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Browse Events
              </h3>
              <p className="text-gray-600">
                View all available events and choose what matters to you
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Set Reminders
              </h3>
              <p className="text-gray-600">
                Customize your reminders and never miss an important event
              </p>
            </div>
          </div>
        </div>

        <div className="text-center pb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to get organized?
          </h2>
          <p className="text-gray-600 mb-8">
            Join thousands of users who never miss what matters
          </p>
          <button
            onClick={() => onNavigate('register')}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg hover:shadow-xl"
          >
            Create Free Account
          </button>
        </div>
      </div>
    </div>
  );
}
