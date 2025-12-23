import { createRouter } from '@tanstack/react-router';
import { rootRoute } from './rootRoute';
import { indexRoute } from './indexRoute';
import { positionsIdRoute } from './positionsIdRoute';
import { applySpontaneouslyRoute } from './applySpontaneouslyRoute';
import { adminRoute } from './adminRoute';
import { adminPositionsNewRoute } from './adminPositionsNewRoute';

// Build the route tree once at module scope.
export const routeTree = rootRoute.addChildren([
  indexRoute,
  positionsIdRoute,
  applySpontaneouslyRoute,
  adminRoute,
  adminPositionsNewRoute,
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

