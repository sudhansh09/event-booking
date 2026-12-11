// // frontend/src/components/Navbar.tsx
// import { Calendar, LogOut, ShieldCheck, Ticket } from 'lucide-react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// export const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const { pathname } = useLocation();

//   if (!user) return null;

//   const linkClass = (path: string) =>
//     `px-3 py-2 rounded-lg text-sm font-medium transition ${
//       pathname === path
//         ? 'bg-indigo-600 text-white'
//         : 'text-slate-600 hover:bg-slate-100'
//     }`;

//   return (
//     <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
//       <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
//         <Link to="/" className="flex items-center gap-2 text-lg font-bold text-indigo-600">
//           <Ticket className="h-6 w-6" />
//           <span>EventBook</span>
//         </Link>

//         <nav className="flex items-center gap-2">
//           <Link to="/" className={linkClass('/')}>
//             <span className="inline-flex items-center gap-1.5">
//               <Calendar className="h-4 w-4" /> Events
//             </span>
//           </Link>
//           <Link to="/bookings" className={linkClass('/bookings')}>
//             My Bookings
//           </Link>
//           {user.role === 'ADMIN' && (
//             <Link to="/admin" className={linkClass('/admin')}>
//               <span className="inline-flex items-center gap-1.5">
//                 <ShieldCheck className="h-4 w-4" /> Admin
//               </span>
//             </Link>
//           )}
//         </nav>

//         <div className="flex items-center gap-3">
//           <span className="hidden text-sm text-slate-600 sm:inline">
//             {user.name} <span className="text-xs text-slate-400">({user.role})</span>
//           </span>
//           <button
//             onClick={() => {
//               logout();
//               navigate('/login');
//             }}
//             className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
//           >
//             <LogOut className="h-4 w-4" /> Logout
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

import { LogOut, ShieldCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (!user) return null;

  const linkClass = (path: string) =>
    `text-sm font-medium transition ${
      pathname === path ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-slate-900">
          EventBook<span className="text-indigo-600">.</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/" className={linkClass('/')}>
            Events
          </Link>
          <Link to="/bookings" className={linkClass('/bookings')}>
            My bookings
          </Link>
          {user.role === 'ADMIN' && (
            <Link to="/admin" className={linkClass('/admin')}>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" /> Admin
              </span>
            </Link>
          )}
          <span className="hidden text-sm text-slate-500 sm:inline">
            Hi, {user.name}
          </span>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </nav>
      </div>
    </header>
  );
};