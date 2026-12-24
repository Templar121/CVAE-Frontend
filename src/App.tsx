import { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import LatentSpace from './pages/LatentSpace';
import Research from './pages/Research';
import Team from './pages/Team';

import { checkHealth } from './api';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const [backendStatus, setBackendStatus] = useState<
    'checking' | 'online' | 'offline'
  >('checking');

  useEffect(() => {
    const verifyBackend = async () => {
      try {
        await checkHealth();

        setBackendStatus('online');
      } catch (error) {
        console.error('Backend health check failed:', error);

        setBackendStatus('offline');
      }
    };

    verifyBackend();
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;

      case 'latent':
        return <LatentSpace />;

      case 'research':
        return <Research />;

      case 'team':
        return <Team />;

      default:
        return <Home />;
    }
  };

  if (backendStatus === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-medium">
          Checking backend connection...
        </p>
      </div>
    );
  }

  if (backendStatus === 'offline') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Backend Offline
          </h1>

          <p className="text-gray-600">
            Please start the FastAPI server.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <main>{renderPage()}</main>
    </div>
  );
}

export default App;