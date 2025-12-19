import AppRoutes from "./AppRoutes";
import { BrowserRouter } from 'react-router-dom'
import { ThemeProviderRoot } from "./components/ThemeProviderRoot";

function App() {
  return (
    <BrowserRouter>
      <ThemeProviderRoot>
        <AppRoutes />
      </ThemeProviderRoot>
    </BrowserRouter>
  );
}

export default App;
