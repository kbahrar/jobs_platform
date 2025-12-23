import { useEffect, useMemo, useState } from 'react';
import { createRoute, useNavigate } from '@tanstack/react-router';
import {
  fetchApplications,
  fetchDepartments,
  fetchPositions,
  getResumeUrl,
  updatePosition,
  deletePosition,
  type Application,
  type Position,
  type Department,
  type CreatePositionPayload,
} from '~/lib/api';
import { rootRoute } from './rootRoute';

function Admin() {
  const { applications, initialPositions, departments: loaderDepartments } = adminRoute.useLoaderData() as {
    applications?: Application[];
    initialPositions?: Position[];
    departments?: Department[];
  };
  const applicationsSafe = Array.isArray(applications) ? applications : [];
  const departmentsSafe = Array.isArray(loaderDepartments) ? loaderDepartments : [];
  const [activeTab, setActiveTab] = useState<'applications' | 'positions'>('applications');

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '32px' }}>Admin Area</h1>

      <div
        style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '32px',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        <button
          className="btn btn-secondary"
          onClick={() => setActiveTab('applications')}
          style={{
            background: activeTab === 'applications' ? '#ff6b35' : '#e0e0e0',
            color: activeTab === 'applications' ? 'white' : '#1a1a1a',
          }}
        >
          Applications
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setActiveTab('positions')}
          style={{
            background: activeTab === 'positions' ? '#ff6b35' : '#e0e0e0',
            color: activeTab === 'positions' ? 'white' : '#1a1a1a',
          }}
        >
          Manage Positions
        </button>
      </div>

      {activeTab === 'applications' && <ApplicationsList applications={applicationsSafe} />}

      {activeTab === 'positions' && (
        <PositionsManagement initialPositions={initialPositions} departments={departmentsSafe} />
      )}
    </div>
  );
}

function ApplicationsList({ applications }: { applications: Application[] }) {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
        Applications ({applications.length})
      </h2>

      {applications.length === 0 ? (
        <p style={{ color: '#666' }}>No applications yet.</p>
      ) : (
        <div
          style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          {applications.map((app, index) => (
            <div
              key={app.id}
              style={{
                padding: '20px',
                borderTop: index > 0 ? '1px solid #e0e0e0' : 'none',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr auto',
                gap: '16px',
                alignItems: 'center',
              }}
            >
              <div>
                <p style={{ fontWeight: '600', marginBottom: '4px' }}>{app.fullName}</p>
                <p style={{ fontSize: '14px', color: '#666' }}>{app.email}</p>
              </div>
              <div>
                {app.isSpontaneous ? (
                  <span
                    style={{
                      padding: '4px 12px',
                      background: '#fff3cd',
                      color: '#856404',
                      borderRadius: '4px',
                      fontSize: '14px',
                    }}
                  >
                    Spontaneous
                  </span>
                ) : (
                  <div>
                    <p style={{ fontWeight: '500', marginBottom: '4px' }}>{app.position?.title}</p>
                    {app.department && (
                      <p style={{ fontSize: '14px', color: '#666' }}>
                        {app.department.name}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div>
                <p style={{ fontSize: '14px', color: '#666' }}>{new Date(app.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <a
                  href={getResumeUrl(app.resumePath)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '14px' }}
                >
                  View Resume
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type PositionsManagementProps = {
  initialPositions?: Position[];
  departments?: Department[];
};

function PositionsManagement({ initialPositions, departments }: PositionsManagementProps) {
  const navigate = useNavigate();
  const [positions, setPositions] = useState<Position[]>(Array.isArray(initialPositions) ? initialPositions : []);
  const [departmentsSafe, setDepartmentsSafe] = useState<Department[]>(Array.isArray(departments) ? departments : []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Partial<CreatePositionPayload>>({});

  const sortedPositions = useMemo(() => {
    if (!Array.isArray(positions)) return [];
    return [...positions].sort((a, b) => b.id - a.id);
  }, [positions]);

  const loadPositions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPositions();
      setPositions(data);
      // ensure departments list stays defined
      if (!departmentsSafe.length) {
        const deps = await fetchDepartments();
        setDepartmentsSafe(deps);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load positions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // refresh to ensure latest data
    loadPositions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startEdit = (position: Position) => {
    setEditingId(position.id);
    setForm({
      title: position.title,
      departmentId: position.department?.id,
      workType: position.workType,
      location: position.location,
      description: position.description,
      whatWeDo: position.whatWeDo ?? '',
      yourMission: position.yourMission ?? '',
      yourProfile: position.yourProfile ?? '',
      techStack: position.techStack ?? '',
      whatWeOffer: position.whatWeOffer ?? '',
    });
  };

  const handleChange = (key: keyof CreatePositionPayload, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({});
  };

  const saveEdit = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await updatePosition(id, form);
      await loadPositions();
      cancelEdit();
      alert('Position updated');
    } catch (err: any) {
      setError(err.message || 'Failed to update position');
    } finally {
      setLoading(false);
    }
  };

  const removePosition = async (id: number) => {
    if (!confirm('Delete this position?')) return;
    setLoading(true);
    setError(null);
    try {
      await deletePosition(id);
      await loadPositions();
      alert('Position deleted');
    } catch (err: any) {
      setError(err.message || 'Failed to delete position');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
        }}
      >
        <h2 style={{ fontSize: '24px', fontWeight: '600' }}>Manage Positions</h2>
        <button className="btn btn-primary" onClick={() => navigate({ to: '/admin/positions/new' })}>
          Add New Position
        </button>
      </div>
      {error && <p style={{ color: 'red', marginBottom: '12px' }}>{error}</p>}
      {loading && <p style={{ color: '#666', marginBottom: '12px' }}>Loading...</p>}

      {sortedPositions.length === 0 ? (
        <p style={{ color: '#666' }}>No positions yet.</p>
      ) : (
        <div style={{ border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden' }}>
          {sortedPositions.map((position) => {
            const isEditing = editingId === position.id;
            return (
              <div
                key={position.id}
                style={{
                  padding: '20px',
                  borderTop: '1px solid #e0e0e0',
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr auto',
                  gap: '16px',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'grid', gap: '8px' }}>
                  {isEditing ? (
                    <>
                      <input
                        value={form.title ?? ''}
                        onChange={(e) => handleChange('title', e.target.value)}
                        style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                      />
                      <select
                        value={form.departmentId ?? position.department?.id ?? ''}
                        onChange={(e) => handleChange('departmentId', Number(e.target.value))}
                        style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                      >
                        {departmentsSafe.map((dept) => (
                          <option key={dept.id} value={dept.id}>
                            {dept.name}
                          </option>
                        ))}
                      </select>
                      <input
                        value={form.workType ?? ''}
                        onChange={(e) => handleChange('workType', e.target.value)}
                        placeholder="Work type"
                        style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                      />
                      <input
                        value={form.location ?? ''}
                        onChange={(e) => handleChange('location', e.target.value)}
                        placeholder="Location"
                        style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                      />
                    </>
                  ) : (
                    <>
                      <p style={{ fontWeight: '600', marginBottom: '2px' }}>{position.title}</p>
                      <p style={{ fontSize: '14px', color: '#666' }}>{position.department.name}</p>
                    </>
                  )}
                </div>
                <div>
                  {isEditing ? (
                    <input
                      value={form.description ?? ''}
                      onChange={(e) => handleChange('description', e.target.value)}
                      placeholder="Description"
                      style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                    />
                  ) : (
                    <p style={{ fontSize: '14px', color: '#666' }}>
                      {position.workType} · {position.location}
                    </p>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {!isEditing && (
                    <>
                      <small style={{ color: '#666' }}>{position.techStack || 'No tech stack set'}</small>
                      <small style={{ color: '#666' }}>{position.whatWeOffer || 'No offer set'}</small>
                    </>
                  )}
                  {isEditing && (
                    <>
                      <input
                        value={form.techStack ?? ''}
                        onChange={(e) => handleChange('techStack', e.target.value)}
                        placeholder="Tech stack"
                        style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                      />
                      <input
                        value={form.whatWeOffer ?? ''}
                        onChange={(e) => handleChange('whatWeOffer', e.target.value)}
                        placeholder="What we offer"
                        style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
                      />
                    </>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  {isEditing ? (
                    <>
                      <button className="btn btn-secondary" onClick={cancelEdit} disabled={loading}>
                        Cancel
                      </button>
                      <button className="btn btn-primary" onClick={() => saveEdit(position.id)} disabled={loading}>
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-secondary" onClick={() => startEdit(position)}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => removePosition(position.id)} disabled={loading}>
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: Admin,
  loader: async () => {
    const [applications, initialPositions, departments] = await Promise.all([
      fetchApplications(),
      fetchPositions(),
      fetchDepartments(),
    ]);
    return { applications, initialPositions, departments };
  },
});

