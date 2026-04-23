import { useState } from 'react';

interface CallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ENGINEERS = [
  { name: 'Sarah Johnson', specialty: 'Residential Architecture', phone: '+1 (555) 123-4567', avatar: '👷‍♀️', rating: 4.9, available: true },
  { name: 'Mike Chen', specialty: 'Structural Engineering', phone: '+1 (555) 234-5678', avatar: '👷‍♂️', rating: 4.8, available: true },
  { name: 'Emma Wilson', specialty: 'Interior Design', phone: '+1 (555) 345-6789', avatar: '👩‍💼', rating: 4.7, available: false },
  { name: 'David Park', specialty: 'Electrical Planning', phone: '+1 (555) 456-7890', avatar: '👨‍🔧', rating: 4.9, available: true },
  { name: 'Lisa Rodriguez', specialty: 'Plumbing & HVAC', phone: '+1 (555) 567-8901', avatar: '👩‍🔧', rating: 4.6, available: true },
];

export default function CallModal({ isOpen, onClose }: CallModalProps) {
  const [callingEngineer, setCallingEngineer] = useState<string | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const simulateCall = (name: string) => {
    setCallingEngineer(name);
    setCallDuration(0);
    const interval = setInterval(() => {
      setCallDuration(prev => {
        if (prev >= 5) {
          clearInterval(interval);
          setCallingEngineer(null);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    alert(`Message sent to engineer: "${message}"`);
    setMessage('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-900 rounded-3xl border border-white/20 shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">📞 Call an Engineer</h2>
              <p className="text-blue-200 text-sm mt-1">Get expert consultation for your design</p>
            </div>
            <button onClick={onClose} className="text-white/80 hover:text-white text-2xl transition-colors">
              ✕
            </button>
          </div>
        </div>

        {/* Quick Message */}
        <div className="p-6 border-b border-white/10">
          <h3 className="text-sm font-semibold text-blue-300 mb-3">💬 Quick Message</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message for the engineer..."
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              onClick={handleSendMessage}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl font-semibold transition-colors text-sm"
            >
              Send
            </button>
          </div>
        </div>

        {/* Engineers List */}
        <div className="p-6">
          <h3 className="text-sm font-semibold text-blue-300 mb-4">👷 Available Engineers</h3>
          <div className="space-y-3">
            {ENGINEERS.map((eng, i) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{eng.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">{eng.name}</span>
                      {eng.available ? (
                        <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">Available</span>
                      ) : (
                        <span className="bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded-full">Busy</span>
                      )}
                    </div>
                    <div className="text-blue-300 text-sm">{eng.specialty}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-400 text-xs">⭐ {eng.rating}</span>
                      <span className="text-white/40 text-xs">|</span>
                      <span className="text-white/50 text-xs">{eng.phone}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => eng.available && simulateCall(eng.name)}
                      disabled={!eng.available || !!callingEngineer}
                      className={`p-3 rounded-xl transition-all ${
                        eng.available && !callingEngineer
                          ? 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/20'
                          : 'bg-white/10 text-white/30 cursor-not-allowed'
                      }`}
                      title="Call"
                    >
                      📞
                    </button>
                    <a
                      href={`mailto:engineer@builder.app`}
                      className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20"
                      title="Email"
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Email would be sent to ${eng.name} at ${eng.phone}`);
                      }}
                    >
                      ✉️
                    </a>
                  </div>
                </div>
                {callingEngineer === eng.name && (
                  <div className="mt-3 bg-green-500/10 rounded-lg p-3 border border-green-500/20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-400 text-sm font-semibold">Calling {eng.name}...</span>
                      </div>
                      <span className="text-green-300 text-sm font-mono">0:{callDuration.toString().padStart(2, '0')}</span>
                    </div>
                    <div className="mt-2 w-full bg-green-900/30 rounded-full h-1.5">
                      <div
                        className="bg-green-500 h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${(callDuration / 5) * 100}%` }}
                      ></div>
                    </div>
                    <button
                      onClick={() => setCallingEngineer(null)}
                      className="mt-2 text-xs bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-lg transition-colors"
                    >
                      End Call
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
