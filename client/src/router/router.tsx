import { createBrowserRouter } from 'react-router-dom';

import { portfolioRoutes } from './portfolioRoutes';
import GamesPage from '../pages/games/GamesPage';
import HexagonalDefender from '../pages/games/HexagonalDefender';
import MonolithRoute from '../games/monolith/MonolithRoute';

export const router = createBrowserRouter([
  ...portfolioRoutes,
  { path: '/games', element: <GamesPage /> },
  { path: '/games/hexagonal-defender', element: <HexagonalDefender /> },
  { path: '/games/monolith-mayhem', element: <MonolithRoute /> },
]);
