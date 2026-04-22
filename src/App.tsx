import { SettingsProvider } from './context/SettingsContext';
import { I18nProvider } from './context/I18nContext';
import AppContent from './AppContent';

export default function App() {
  return (
    <SettingsProvider>
      <I18nProvider>
        <AppContent />
      </I18nProvider>
    </SettingsProvider>
  );
}
