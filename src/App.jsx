import { useState } from "react";
import AppShell from "./components/AppShell";
import HomePage from "./pages/HomePage";
import ClientCallPage from "./pages/ClientCallPage";
import DesignSystemPage from "./pages/DesignSystemPage";
import ModulePage from "./pages/ModulePage";

export default function App() {
  const [route, setRoute] = useState("home");
  const [role, setRole] = useState("admin");
  const [clientId, setClientId] = useState("sunrise");

  const handleOpenClient = (id) => {
    setClientId(id);
    setRoute("client-call");
  };

  let content = null;
  if (route === "home") content = <HomePage onOpenClient={handleOpenClient} role={role} />;
  else if (route === "client-call") content = <ClientCallPage clientId={clientId} onSelectClient={setClientId} />;
  else if (route === "design-system") content = <DesignSystemPage />;
  else if (route.startsWith("app:")) content = <ModulePage appName={route.replace("app:", "")} />;

  return (
    <AppShell route={route} onNavigate={setRoute} role={role} onRoleChange={setRole}>
      {content}
    </AppShell>
  );
}
