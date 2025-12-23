import { useState, type FormEvent } from 'react';
import { createRoute, useNavigate } from '@tanstack/react-router';
import { rootRoute } from './rootRoute';
import { createPosition, fetchDepartments, type CreatePositionPayload, type Department } from '~/lib/api';

export const adminPositionsNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/positions/new',
  loader: async () => {
    const departments = await fetchDepartments();
    return { departments };
  },
  component: () => <NewPosition />,
});

function NewPosition() {
  const { departments } = adminPositionsNewRoute.useLoaderData() as { departments: Department[] };
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CreatePositionPayload>({
    title: '',
    departmentId: departments[0]?.id ?? 0,
    workType: '',
    location: '',
    description: '',
    whatWeDo: '',
    yourMission: '',
    yourProfile: '',
    techStack: '',
    whatWeOffer: '',
  });

  const handleChange = (key: keyof CreatePositionPayload, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: key === 'departmentId' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (!form.departmentId) {
        throw new Error('Please choose a department.');
      }

      await createPosition(form);
      alert('Position created successfully');
      navigate({ to: '/admin' });
    } catch (err: any) {
      setError(err.message || 'Failed to create position');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px', maxWidth: '800px' }}>
      <button
        className="btn btn-secondary"
        onClick={() => navigate({ to: '/admin' })}
        style={{ marginBottom: '24px' }}
      >
        ← Back to Admin
      </button>

      <h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '24px' }}>Create Position</h1>
      {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Title</span>
          <input
            required
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Department</span>
          <select
            required
            value={form.departmentId}
            onChange={(e) => handleChange('departmentId', e.target.value)}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          >
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Work Type</span>
          <input
            required
            value={form.workType}
            onChange={(e) => handleChange('workType', e.target.value)}
            placeholder="Full-time, Contract, Remote..."
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Location</span>
          <input
            required
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="City, Country or Remote"
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Description</span>
          <textarea
            required
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={4}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>What We Do</span>
          <textarea
            value={form.whatWeDo}
            onChange={(e) => handleChange('whatWeDo', e.target.value)}
            rows={3}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Your Mission</span>
          <textarea
            value={form.yourMission}
            onChange={(e) => handleChange('yourMission', e.target.value)}
            rows={3}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Your Profile</span>
          <textarea
            value={form.yourProfile}
            onChange={(e) => handleChange('yourProfile', e.target.value)}
            rows={3}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Tech Stack</span>
          <textarea
            value={form.techStack}
            onChange={(e) => handleChange('techStack', e.target.value)}
            rows={3}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <label style={{ display: 'grid', gap: '8px' }}>
          <span>What We Offer</span>
          <textarea
            value={form.whatWeOffer}
            onChange={(e) => handleChange('whatWeOffer', e.target.value)}
            rows={3}
            style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
          />
        </label>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
          style={{ padding: '12px 18px', fontSize: '16px' }}
        >
          {submitting ? 'Creating...' : 'Create Position'}
        </button>
      </form>
    </div>
  );
}

