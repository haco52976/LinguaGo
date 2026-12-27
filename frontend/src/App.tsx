import { AppProvider } from '@/app/AppContext';
import { AppRouter } from '@/app/AppRouter';
import { NetworkBanner } from '@/components/common/NetworkBanner';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <NetworkBanner />
        <AppRouter />
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
