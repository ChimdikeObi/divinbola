import { Menu, X } from 'lucide-react';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/context';
import supabase from '../lib/supabase';

const getUserInitials = (user) => {
  const name = user?.user_metadata?.full_name || user?.email || '';
  const segments = name.split(/[@.\s]+/).filter(Boolean);
  if (segments.length === 0) return '';
  if (segments.length === 1) return segments[0].slice(0, 2).toUpperCase();
  return `${segments[0][0]}${segments[1][0]}`.toUpperCase();
};

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const navItems = ['Home', 'Contact', 'About'];
  const { user } = useAuth();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
      navigate('/login');
    } catch (error) {
      console.warn('Error signing out', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
      <header className='sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm'>
        <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8'>
          <div className='flex items-center gap-3'>
            <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-xl font-bold text-white shadow-lg shadow-emerald-500/20'>A</div>
            <div>
              <p className='text-lg font-semibold text-slate-900'>Aromentro</p>
              <p className='text-sm text-slate-500'>Premium scents</p>
            </div>
          </div>

          <nav className='hidden items-center gap-8 md:flex'>
            {navItems.map((item) => (
              <button key={item} className='text-slate-700 transition hover:text-emerald-600'>
                {item}
              </button>
            ))}
          </nav>

          {user ? (
            <div className='hidden items-center gap-3 md:flex'>
              <div className='flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 
              text-sm font-semibold text-white shadow-lg shadow-emerald-500/20'>
                {getUserInitials(user)}
              </div>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className='rounded-full border border-slate-300 bg-white px-4 py-2 
                text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 disabled:cursor-not-allowed 
                disabled:opacity-60'
              >
                {isLoggingOut ? 'Signing out...' : 'Logout'}
              </button>
            </div>
          ) : (
            <div className='hidden items-center gap-3 md:flex'>
              <button
                onClick={() => navigate('/login')}
                className='rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold
                 text-emerald-600 transition hover:bg-emerald-50'
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className='rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white 
                shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-700'
              >
                Create account
              </button>
            </div>
          )}

          <button
            className='md:hidden rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-sm shadow-slate-200/40'
            onClick={() => setIsOpen(!isOpen)}
            aria-label='Toggle menu'
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isOpen && (
          <div className='md:hidden border-t border-slate-200 bg-white/95 px-4 py-4 shadow-sm shadow-slate-200/30'>
            <div className='space-y-3'>
              {navItems.map((item) => (
                <button
                  key={item}
                  className='block w-full rounded-2xl px-4 py-3 text-left text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700'
                >
                  {item}
                </button>
              ))}
              {user ? (
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className='w-full rounded-2xl bg-white border border-slate-300 px-4 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60'
                >
                  {isLoggingOut ? 'Signing out...' : 'Logout'}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/login')}
                    className='w-full rounded-2xl bg-white border border-slate-300 px-4 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50'
                  >
                    Login
                  </button>
                  <button
                    onClick={() => navigate('/register')}
                    className='w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700'
                  >
                    Create account
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>
  )
}


export default Header
