import { I18nProvider } from './context/I18nContext';
import AppContent from './AppContent';

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}
