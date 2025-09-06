import { PreferencesProvider } from "./context/PreferencesContext";
import TrackerDashboard from "./components/TrackerDashboard";
import "./App.css";

export default function App() {
  return (
    <PreferencesProvider>
      <TrackerDashboard />
    </PreferencesProvider>
  );
}
