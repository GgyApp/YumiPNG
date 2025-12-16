import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { store } from '../services/store';

const Navbar = () => {
  const user = store.getCurrentUser();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    store.logout();
    navigate('/login');
  };

  if (!user && location.pathname === '/login') return null;

  const isActive = (path: string) => location.pathname === path ? 'text-rose-600 font-bold bg-rose-50' : 'text-gray-500 hover:text-rose-500 hover:bg-gray-50';

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-rose-200 transition-all duration-300">
                Y
              </div>
              <span className="text-xl font-bold text-gray-800 tracking-tight group-hover:text-rose-600 transition-colors">Yumi</span>
            </Link>
          </div>
          
          {user && (
            <div className="hidden md:flex items-center space-x-1">
              <Link to="/" className={`px-4 py-2 rounded-xl transition-all duration-200 text-sm ${isActive('/')}`}>Feed</Link>
              <Link to="/chat" className={`px-4 py-2 rounded-xl transition-all duration-200 text-sm ${isActive('/chat')}`}>AI Chat</Link>
              <Link to="/generate" className={`px-4 py-2 rounded-xl transition-all duration-200 text-sm ${isActive('/generate')}`}>Studio</Link>
              
              <div className="w-px h-6 bg-gray-200 mx-2"></div>
              
              <Link to="/create" className="px-5 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition shadow-lg shadow-gray-200 font-medium text-sm transform hover:-translate-y-0.5">
                New Post
              </Link>
              
              <div className="relative group ml-4">
                 <button className="flex items-center gap-2 focus:outline-none p-1 rounded-full border border-transparent hover:border-gray-200 transition">
                    <img src={user.avatar} alt="Me" className="w-9 h-9 rounded-full object-cover border border-gray-100 shadow-sm" />
                 </button>
                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl py-2 border border-gray-100 hidden group-hover:block transform origin-top-right transition-all">
                    <div className="px-4 py-2 border-b border-gray-50 mb-1">
                      <p className="text-xs font-bold text-gray-400 uppercase">Signed in as</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                    </div>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-600 hover:bg-rose-50 hover:text-rose-600 transition-colors">Profile</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors">Logout</button>
                 </div>
              </div>
            </div>
          )}

          {/* Mobile Menu Button */}
          {user && (
            <div className="md:hidden flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && user && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 shadow-xl">
               <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl mb-1 text-gray-700 hover:bg-rose-50 hover:text-rose-600 font-medium">Feed</Link>
               <Link to="/chat" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl mb-1 text-gray-700 hover:bg-rose-50 hover:text-rose-600 font-medium">AI Chat</Link>
               <Link to="/generate" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl mb-1 text-gray-700 hover:bg-rose-50 hover:text-rose-600 font-medium">Studio</Link>
               <Link to="/create" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl mb-1 text-rose-600 bg-rose-50 font-bold">Create Post</Link>
               <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 rounded-xl mb-1 text-gray-700 hover:bg-gray-50">My Profile</Link>
               <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 font-medium">Logout</button>
          </div>
      )}
    </nav>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Navbar />
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-100 py-8 mt-auto">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-8 h-8 rounded-lg bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-4 font-bold">Y</div>
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Yumi. Experience the future of social.
          </p>
        </div>
      </footer>
    </div>
  );
};