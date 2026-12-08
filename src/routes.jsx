import App from './App';
import { Home } from './pages/home';
import { createBrowserRouter } from 'react-router-dom';
import { routePaths } from './constants/paths';

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: routePaths.Home,
        element: <Home />,
      },
    ],
  },
]);
