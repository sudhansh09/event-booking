// // frontend/src/pages/RegisterPage.tsx
// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { apiRequest } from '../api/client';
// import { useAuth } from '../context/AuthContext';
// import { User } from '../types';

// export const RegisterPage = () => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const { loginSuccess } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     try {
//       const data = await apiRequest<{ token: string; user: User }>('/auth/register', {
//         method: 'POST',
//         body: JSON.stringify({ name, email, password }),
//       });
//       loginSuccess(data.token, data.user);
//       navigate('/');
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Registration failed');
//     }
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center px-4">
//       <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
//         <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
//         {error && <div className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}

//         <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//           <div>
//             <label className="text-sm font-medium text-slate-700">Full Name</label>
//             <input
//               required
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-slate-700">Email</label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-slate-700">Password</label>
//             <input
//               type="password"
//               minLength={6}
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
//           >
//             Register
//           </button>
//         </form>

//         <p className="mt-4 text-center text-sm text-slate-600">
//           Already have an account?{' '}
//           <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
//             Sign in
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

import { Lock, Mail, Sparkles, Ticket, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { User } from '../types';

const EVENT_BG =
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest<{ token: string; user: User }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      loginSuccess(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070510] px-4 py-10">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6d28d9 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' }}
      />

      <div className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl md:grid-cols-2">
        {/* Left Visual Panel */}
        <div
          className="relative hidden flex-col justify-between bg-indigo-950 bg-cover bg-center p-8 text-white md:flex"
          style={{ backgroundImage: `url('${EVENT_BG}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#070510]/90 via-indigo-950/80 to-fuchsia-900/65" />

          <div className="relative z-10 flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <Ticket className="h-6 w-6 text-indigo-400" />
            <span>
              EventBook<span className="text-indigo-400">.</span>
            </span>
          </div>

          <div className="relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" /> Join EventBook
            </span>
            <h2 className="text-3xl font-extrabold leading-tight">
              Discover events worth showing up for.
            </h2>
            <p className="text-sm text-slate-300">
              Create your free account to book tickets, track reservations, and cancel anytime before showtime.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10">
          <div className="mb-6 md:hidden">
            <span className="text-xl font-extrabold text-slate-900">
              EventBook<span className="text-indigo-600">.</span>
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500">Start booking in under a minute</p>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Full Name
              </label>
              <div className="relative mt-1.5">
                <UserIcon className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  required
                  placeholder="Sudhansh Shelar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2 pl-10 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2 pl-10 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  minLength={6}
                  required
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2 pl-10 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};