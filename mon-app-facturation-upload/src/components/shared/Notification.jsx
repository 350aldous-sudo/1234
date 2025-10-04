import React from 'react';
import { Check } from 'lucide-react';

export default function Notification({ notif }) {
  if (!notif) return null;
  
  return (
    <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg flex items-center gap-2 z-50 text-sm md:text-base">
      <Check size={20} strokeWidth={1.5} /> {notif}
    </div>
  );
}