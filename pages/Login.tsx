import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '../services/store';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        setError('Please enter all fields');
        return;
    }
    const user = store.login(email);
    if (user) {
        navigate('/');
    } else {
        const newUser = {
            id: Date.now().toString(),
            name: email.split('@')[0],
            email: email,
            avatar: `https://api.dicebear.com/7.x/notionists/svg?seed=${email}`,
            bio: 'New explorer on YumiPNG'
        };
        store.addUser(newUser);
        store.login(email);
        navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-white to-orange-50 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl shadow-rose-100/50 p-8 md:p-10 border border-white">
        <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-tr from-rose-500 to-orange-400 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-rose-200">
                <span className="text-3xl font-bold text-white">Y</span>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">YumiPNG</h1>
            <p className="text-gray-500 font-medium">Wokbung na Strongim Nation</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Email Address</label>
                <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 text-gray-900 focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:outline-none transition-all"
                    placeholder="Enter your email"
                />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Password</label>
                <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 text-gray-900 focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:outline-none transition-all"
                    placeholder="••••••••"
                />
            </div>

            {error && <div className="bg-red-50 text-red-500 text-sm px-4 py-3 rounded-xl border border-red-100 flex items-center"><span className="mr-2">⚠️</span>{error}</div>}

            <button type="submit" className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition transform hover:-translate-y-0.5 shadow-lg shadow-gray-200">
                Sign In
            </button>
        </form>
        
        <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
                Just enter any email to create a new demo account automatically.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;