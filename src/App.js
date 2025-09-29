import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes'; // 👈 Tu vas créer ce fichier

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
