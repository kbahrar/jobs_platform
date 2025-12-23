import { createRoute, useNavigate } from '@tanstack/react-router';
import { SpontaneousApplicationForm } from '~/components/SpontaneousApplicationForm';
import { rootRoute } from './rootRoute';

function SpontaneousApplication() {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '32px' }}>Apply spontaneously</h1>
        <SpontaneousApplicationForm
          onSuccess={() => {
            alert('Application submitted successfully!');
            navigate({ to: '/' });
          }}
        />
      </div>
    </div>
  );
}

export const applySpontaneouslyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/apply-spontaneously',
  component: SpontaneousApplication,
});

