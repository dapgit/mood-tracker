import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { Sparkles, Smile, Frown, Clock, Loader2, RefreshCcw } from 'lucide-react';

function App() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inserting, setInserting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchLogs = async () => {
    setLoading(true);
    setErrorMsg('');
    const { data, error } = await supabase
      .from('mood_logs')
      .select('*')
      .order('id', { ascending: false })
      .limit(10);
    
    if (error) {
      console.error('Error fetching logs:', error);
      setErrorMsg('Failed to fetch logs: ' + error.message);
    } else {
      setLogs(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const addMood = async (moodValue) => {
    setInserting(true);
    setErrorMsg('');
    
    // As per requirement: negative testing - give blank as mood
    const { error } = await supabase
      .from('mood_logs')
      .insert([{ mood: moodValue }]);
    
    if (error) {
      console.error('Error inserting mood:', error);
      setErrorMsg('Failed to log mood: ' + error.message);
    } else {
      await fetchLogs();
    }
    setInserting(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="z-10 w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Mood Tracker
          </h1>
          <p className="text-slate-400 text-lg">How are you feeling right now?</p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-md mx-auto w-full gap-4">
          <button
            onClick={() => addMood('happy')}
            disabled={inserting}
            className="group relative glass rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:bg-white/5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center justify-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Smile className="w-12 h-12 text-green-400" />
            <span className="font-semibold text-lg">Happy</span>
          </button>

          <button
            onClick={() => addMood('sad')}
            disabled={inserting}
            className="group relative flex flex-col items-center justify-center gap-3 p-6 glass rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:bg-white/5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Frown className="w-12 h-12 text-blue-400" />
            <span className="font-semibold text-lg">Sad</span>
          </button>
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center gap-2">
            <span className="text-sm font-medium">{errorMsg}</span>
          </div>
        )}

        {/* History Section */}
        <div className="glass rounded-3xl p-6 md:p-8 mt-12 space-y-6 relative overflow-hidden">
           <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
          
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Clock className="w-6 h-6 text-indigo-400" />
              Recent Logs
            </h2>
            <button 
              onClick={fetchLogs} 
              disabled={loading}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors disabled:opacity-50"
            >
              <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="space-y-4">
            {loading && logs.length === 0 ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <p>No moods logged yet. Let's record one!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {logs.map((log) => (
                  <div 
                    key={log.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2 sm:mb-0">
                      <div className="p-2 bg-slate-900 rounded-lg">
                        {log.mood === 'happy' ? (
                          <Smile className="w-5 h-5 text-green-400" />
                        ) : log.mood === 'sad' ? (
                          <Frown className="w-5 h-5 text-blue-400" />
                        ) : (
                          <span className="w-5 h-5 block text-center text-slate-500 text-sm font-bold">∅</span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-200 capitalize">
                          {log.mood ? log.mood : <span className="text-slate-500 italic">Blank</span>}
                        </p>
                        <p className="text-xs text-slate-500">ID: {log.id}</p>
                      </div>
                    </div>
                    
                    <div className="text-sm text-slate-400 sm:text-right pl-12 sm:pl-0">
                      {log.created_at1 ? new Date(log.created_at1).toLocaleString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : 'No date'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
