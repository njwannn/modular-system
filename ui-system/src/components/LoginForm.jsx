import { useState } from 'react';
import api, { TOKEN_STORAGE_KEY } from '../services/api';

const LoginForm = ({ onLoginSuccess, initialError = '' }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [loginError, setLoginError] = useState(initialError);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const response = await api.post('/auth/login', { username, password });
      const accessToken = response.data.access_token;
      localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
      onLoginSuccess(accessToken);
    } catch (error) {
      setLoginError(
        error.response?.data?.message || 'Login gagal. Periksa kredensial Anda.',
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-black uppercase tracking-tight">
        SensorNodes <span className="text-tech-primary">Login</span>
      </h1>
      <p className="mt-1 text-xs font-medium text-slate-500">
        Autentikasi JWT untuk mengakses dashboard BFF NestJS
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="username"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-tech-primary focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-tech-primary focus:outline-none"
            required
          />
        </div>

        {loginError && (
          <p className="rounded-lg bg-red-50 p-2.5 text-xs font-semibold text-tech-danger">
            {loginError}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoggingIn}
          className="w-full rounded-lg bg-tech-primary py-2.5 text-sm font-bold text-white transition hover:bg-blue-600 disabled:opacity-60"
        >
          {isLoggingIn ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
