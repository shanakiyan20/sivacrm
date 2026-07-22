import React, { useState } from 'react';
import { FormInput, ShieldAlert, KeyRound, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success && data.user) {
        onLoginSuccess(data.user);
      } else {
        setErrorMsg(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setErrorMsg('Failed to connect to backend server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 py-12 relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.05) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(2, 132, 199, 0.04) 0px, transparent 50%)'
      }}
    >
      <Card className="w-full max-w-md bg-white/95 shadow-xl border-slate-200/80 rounded-2xl relative z-10">
        <CardHeader className="text-center pb-4 space-y-2">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 flex items-center justify-center shadow-md shadow-indigo-150">
            <FormInput size={24} color="#fff" />
          </div>
          <div>
            <CardTitle className="text-2xl font-extrabold text-slate-900 tracking-tight">Welcome to SivaCRM</CardTitle>
            <CardDescription className="text-xs mt-1">Multi-Tenant Lead Capture & Pipeline Suite</CardDescription>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Error Message */}
            {errorMsg && (
              <div className="flex gap-2 p-3 text-xs bg-rose-50 border border-rose-200 text-rose-700 rounded-lg items-center">
                <ShieldAlert size={16} className="flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="form-label text-xs">Username</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter your username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="form-label text-xs">Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full mt-4 flex items-center justify-center gap-2" disabled={loading}>
              <KeyRound size={16} />
              {loading ? 'Authenticating...' : 'Sign In'}
            </Button>
          </form>

          {/* Test Account Helper Badge */}
          <div className="mt-8 border-t border-slate-100 pt-4 text-center">
            <span className="text-[11px] font-bold text-slate-500 flex items-center justify-center gap-1.5 uppercase tracking-wide mb-2">
              <Sparkles size={12} className="text-amber-500 animate-pulse" /> Seed Test Credentials
            </span>
            <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-500 font-semibold bg-slate-50 p-2.5 rounded-lg border border-slate-200/50">
              <div className="border-r border-slate-200">
                <div className="text-slate-900">Superadmin</div>
                <div>admin / admin123</div>
              </div>
              <div className="border-r border-slate-200">
                <div className="text-slate-900">Acme Org</div>
                <div>acme / acme123</div>
              </div>
              <div>
                <div className="text-slate-900">Apex Org</div>
                <div>apex / apex123</div>
              </div>
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
