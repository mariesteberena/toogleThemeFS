import { useEffect } from "react";
import Header from "./components/Header";
import ThemeProvider from "./components/ThemeProvider";
import { useTheme } from "./components/useTheme";

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { theme } = useTheme();
  
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  
  return (
    <div className={theme}>
      <Header />
      <main>
        <p> Contenido de mi app</p>
      </main>
    </div>
  );
}

export default App;
