import { useState } from 'react';
import { createRoute, useNavigate } from '@tanstack/react-router';
import { fetchPosition } from '~/lib/api';
import { ApplicationForm } from '~/components/ApplicationForm';
import { rootRoute } from './rootRoute';

function PositionDetail() {
  const position = positionsIdRoute.useLoaderData();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);

  const formatText = (text?: string) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => (
      <p key={i} style={{ marginBottom: '12px' }}>
        {line.startsWith('•') || line.startsWith('-') ? (
          <span style={{ marginLeft: '20px', display: 'block' }}>{line}</span>
        ) : (
          line
        )}
      </p>
    ));
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          navigate({ to: '/' });
        }}
        style={{ color: '#666', marginBottom: '24px', display: 'inline-block' }}
      >
        ← Browse all open positions
      </a>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '60px', marginTop: '32px' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '16px' }}>{position.title}</h1>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '24px' }}>
            {position.workType} · {position.location}
          </p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ width: '100%' }}>
            Apply
          </button>
        </div>

        <div>
          {position.whatWeDo && (
            <section style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>What We do</h2>
              <div style={{ color: '#666', lineHeight: '1.6' }}>{formatText(position.whatWeDo)}</div>
            </section>
          )}

          {position.yourMission && (
            <section style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>Your Mission</h2>
              <div style={{ color: '#666', lineHeight: '1.6' }}>{formatText(position.yourMission)}</div>
            </section>
          )}

          {position.yourProfile && (
            <section style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>Your Profile</h2>
              <div style={{ color: '#666', lineHeight: '1.6' }}>{formatText(position.yourProfile)}</div>
            </section>
          )}

          {position.techStack && (
            <section style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>Tech Stack</h2>
              <div style={{ color: '#666', lineHeight: '1.6' }}>{formatText(position.techStack)}</div>
            </section>
          )}

          {position.whatWeOffer && (
            <section style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>What We Offer</h2>
              <div style={{ color: '#666', lineHeight: '1.6' }}>{formatText(position.whatWeOffer)}</div>
            </section>
          )}

          {showForm && (
            <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid #e0e0e0' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>Application</h2>
              <ApplicationForm
                positionId={position.id}
                onSuccess={() => {
                  setShowForm(false);
                  alert('Application submitted successfully!');
                }}
              />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export const positionsIdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/positions/$id',
  component: PositionDetail,
  loader: async ({ params }) => fetchPosition(params.id),
});

