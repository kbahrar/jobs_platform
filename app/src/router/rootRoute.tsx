import { Outlet, Link, createRootRoute } from '@tanstack/react-router';

// Single root route that renders shared layout and the active child route.
export const rootRoute = createRootRoute({
  component: () => (
    <>
      <nav
        style={{
          borderBottom: '1px solid #e0e0e0',
          padding: '16px 0',
          marginBottom: '20px',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Link to="/" style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a' }}>
            Job Platform
          </Link>
          <Link to="/admin" style={{ color: '#666' }}>
            Admin
          </Link>
        </div>
      </nav>
      <Outlet />
    </>
  ),
});

