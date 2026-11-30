import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const { adminUser, adminLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (adminUser?.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminLogin(email, password);
      toast.success('Signed in to Admin Atelier');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid administrator credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-deep uzbek-pattern-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-gold/40 p-8 sm:p-10 max-w-md w-full shadow-2xl">
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-royal text-gold mx-auto flex items-center justify-center mb-4">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-wider text-emerald-deep">
            ZARBAFT ADMIN
          </h1>
          <p className="mt-1 text-xs uppercase tracking-widest text-gold-dark">
            Authorized Personnel Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@zarbaft.uz"
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-emerald-royal hover:bg-emerald-deep text-gold text-xs font-bold uppercase tracking-widest transition disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Enter Admin Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}
