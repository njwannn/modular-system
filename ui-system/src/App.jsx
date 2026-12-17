import { useState, useEffect, useCallback } from 'react';
import api, { TOKEN_STORAGE_KEY } from './services/api';
import StatusCard from './components/StatusCard';
import LightControlCard from './components/LightControlCard';
import LoginForm from './components/LoginForm';
import './index.css';

const CACHED_SENSORS_KEY = 'cached_sensors';
const CACHED_LIGHT_KEY = 'cached_light';

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY),
  );
  const [authError, setAuthError] = useState('');

  const [sensors, setSensors] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHED_SENSORS_KEY);
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });
  const [lightStatus, setLightStatus] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHED_LIGHT_KEY);
      return cached ? JSON.parse(cached) : { isOn: false, brightness: 0 };
    } catch {
      return { isOn: false, brightness: 0 };
    }
  });
  const [loading, setLoading] = useState(false);
  const [togglingLight, setTogglingLight] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setApiError('');
  }, []);

  const fetchDashboardData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setApiError('');

    try {
      const [sensorRes, lightRes] = await Promise.all([
        api.get('/sensor/web/analytics'),
        api.get('/light-control/web'),
      ]);

      setSensors(sensorRes.data);
      setLightStatus(lightRes.data);
      localStorage.setItem(CACHED_SENSORS_KEY, JSON.stringify(sensorRes.data));
      localStorage.setItem(CACHED_LIGHT_KEY, JSON.stringify(lightRes.data));
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
        setAuthError('Sesi JWT berakhir atau tidak valid. Silakan login ulang.');
      } else {
        setApiError(
          'Gagal terhubung ke BFF NestJS. Menampilkan data cadangan lokal.',
        );
      }
      console.error('Gagal terhubung ke BFF NestJS:', error);
    } finally {
      setLoading(false);
    }
  }, [token, handleLogout]);

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token, fetchDashboardData]);

  const handleToggleLight = async () => {
    setTogglingLight(true);
    try {
      const response = await api.post('/light-control/toggle');
      setLightStatus(response.data);
      localStorage.setItem(CACHED_LIGHT_KEY, JSON.stringify(response.data));
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
      } else {
        console.error('Gagal mengubah status lampu:', error);
      }
    } finally {
      setTogglingLight(false);
    }
  };

  const offlineBanner = !isOnline && (
    <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 p-2.5 text-center text-xs font-bold text-white shadow-md animate-pulse">
      PERINGATAN OFFLINE: Koneksi internet terputus. Menampilkan data cadangan lokal.
    </div>
  );

  if (!token) {
    return (
      <div className="min-h-screen bg-tech-bg p-safe-area flex items-center justify-center font-sans text-slate-900">
        {offlineBanner}
        <LoginForm
          initialError={authError}
          onLoginSuccess={(newToken) => {
            setAuthError('');
            setToken(newToken);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tech-bg p-safe-area font-sans text-slate-900">
      {offlineBanner}

      <header className="max-w-5xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isOnline ? 'bg-green-400' : 'bg-red-400'
              }`}
            ></span>
            <span
              className={`relative inline-flex rounded-full h-3 w-3 ${
                isOnline ? 'bg-green-500' : 'bg-red-500'
              }`}
            ></span>
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tighter">
              SensorNodes <span className="text-tech-primary">Controller</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">
              {isOnline
                ? 'BFF Connected & JWT Authenticated'
                : 'Offline Cache Mode'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {loading ? 'Memuat...' : 'Refresh'}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700"
          >
            Logout
          </button>
        </div>
      </header>

      {apiError && (
        <div className="max-w-5xl mx-auto mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-800">
          {apiError}
        </div>
      )}

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.isArray(sensors) &&
          sensors.map((sensor) => {
            let status = 'OK';
            if (!sensor.reading?.isOptimal) {
              status = 'DANGER';
            } else if (sensor.status?.isBatteryCritical) {
              status = 'WARNING';
            }

            return (
              <StatusCard
                key={sensor.id}
                label={sensor.deviceName}
                value={sensor.reading?.current ?? 0}
                unit={sensor.reading?.unit ?? ''}
                status={status}
                isCompact={false}
              />
            );
          })}

        <LightControlCard
          isOn={lightStatus.isOn}
          brightness={lightStatus.brightness ?? 0}
          isUpdating={togglingLight}
          onToggle={handleToggleLight}
        />
      </main>

      <footer className="max-w-5xl mx-auto mt-12 opacity-50 text-center">
        <p className="text-[10px] font-medium italic">
          BFF Node.js Connected System Version 2.0.4
        </p>
      </footer>
    </div>
  );
}

export default App;
