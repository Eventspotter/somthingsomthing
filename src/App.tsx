import { PairlyProvider, usePairly } from './context/PairlyContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { VerifyPage } from './pages/VerifyPage';
import { InterestsPage } from './pages/InterestsPage';
import { LobbyPage } from './pages/LobbyPage';
import { ChatRoomPage } from './pages/ChatRoomPage';
import { SparksPage } from './pages/SparksPage';
import { ShoutoutsPage } from './pages/ShoutoutsPage';
import { SafetyPage } from './pages/SafetyPage';
import { AdminPage } from './pages/AdminPage';

function AppRouter() {
  const { route } = usePairly();

  return (
    <div className="min-h-screen bg-white text-[#09090B]">
      <Navbar />
      <main>
        {route === '/' && <HomePage />}
        {route === '/verify' && <VerifyPage />}
        {route === '/interests' && <InterestsPage />}
        {route === '/lobby' && <LobbyPage />}
        {route === '/chat' && <ChatRoomPage />}
        {route === '/sparks' && <SparksPage />}
        {route === '/shoutouts' && <ShoutoutsPage />}
        {route === '/safety' && <SafetyPage />}
        {route === '/admin' && <AdminPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <PairlyProvider>
      <AppRouter />
    </PairlyProvider>
  );
}
