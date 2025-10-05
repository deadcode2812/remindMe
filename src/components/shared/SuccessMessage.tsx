import { CheckCircle } from 'lucide-react';

interface SuccessMessageProps {
  message: string;
}

export function SuccessMessage({ message }: SuccessMessageProps) {
  if (!message) return null;

  return (
    <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
      <p className="text-sm text-green-800">{message}</p>
    </div>
  );
}
