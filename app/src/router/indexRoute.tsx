import { useEffect, useState } from 'react';
import { createRoute, useNavigate } from '@tanstack/react-router';
import { fetchPositions, fetchDepartments, type Position, type Department } from '~/lib/api';
import { SpontaneousApplicationModal } from '~/components/SpontaneousApplicationModal';
import { rootRoute } from './rootRoute';

function Index() {
  const loaderData = indexRoute.useLoaderData() as { positions: Position[]; departments: Department[] };
  const positions = loaderData.positions;
  const departments = loaderData.departments;
  const navigate = useNavigate();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [filteredPositions, setFilteredPositions] = useState<Position[]>(positions);
  const [showSpontaneousModal, setShowSpontaneousModal] = useState(false);

  useEffect(() => {
    const filterPositions = async () => {
      const filtered = await fetchPositions(selectedDepartment);
      setFilteredPositions(filtered);
    };
    filterPositions();
  }, [selectedDepartment]);

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: '600', marginBottom: '32px', textAlign: 'center' }}>
        Open Positions
      </h1>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '32px',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <p style={{ fontSize: '16px', color: '#666' }}>
          We have {filteredPositions.length} open position{filteredPositions.length !== 1 ? 's' : ''}
        </p>

        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          style={{
            padding: '10px 16px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          <option value="all">All departments</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.name}>
              {dept.name}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          borderTop: '1px solid #e0e0e0',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        {filteredPositions.map((position, index) => (
          <div
            key={position.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '24px 0',
              borderTop: index > 0 ? '1px solid #e0e0e0' : 'none',
            }}
          >
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '4px' }}>{position.title}</h3>
              <p style={{ fontSize: '14px', color: '#666' }}>{position.department.name}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>{position.workType}</p>
                <p style={{ fontSize: '14px', color: '#666' }}>{position.location}</p>
              </div>
              <button className="btn btn-secondary" onClick={() => navigate({ to: `/positions/${position.id}` })}>
                Apply
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          textAlign: 'center',
          marginTop: '60px',
          paddingTop: '40px',
          borderTop: '1px solid #e0e0e0',
        }}
      >
        <p style={{ fontSize: '16px', marginBottom: '16px', color: '#666' }}>No matching role right now?</p>
        <button className="btn btn-primary" onClick={() => setShowSpontaneousModal(true)}>
          Apply spontaneously
        </button>
      </div>

      <SpontaneousApplicationModal
        isOpen={showSpontaneousModal}
        onClose={() => setShowSpontaneousModal(false)}
        onSuccess={() => {
          setShowSpontaneousModal(false);
        }}
      />
    </div>
  );
}

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
  loader: async () => {
    const [positions, departments] = await Promise.all([fetchPositions(), fetchDepartments()]);
    return { positions, departments };
  },
});

