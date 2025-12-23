import { useState } from 'react';
import { submitApplication, fetchPositions, type Position } from '~/lib/api';
import { useEffect } from 'react';

interface SpontaneousApplicationFormProps {
  onSuccess: () => void;
}

export function SpontaneousApplicationForm({ onSuccess }: SpontaneousApplicationFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [positionId, setPositionId] = useState<string>('');
  const [resume, setResume] = useState<File | null>(null);
  const [resumeName, setResumeName] = useState('');
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPositions().then(setPositions).catch(console.error);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Only PDF files are allowed');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setError('File size must be less than 2MB');
        return;
      }
      setResume(file);
      setResumeName(file.name);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName || !email || !resume) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      await submitApplication(
        fullName,
        email,
        resume,
        positionId ? parseInt(positionId) : undefined
      );
      onSuccess();
      setFullName('');
      setEmail('');
      setPositionId('');
      setResume(null);
      setResumeName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ 
          padding: '12px', 
          background: '#fee', 
          color: '#c33', 
          borderRadius: '6px',
          marginBottom: '20px',
        }}>
          {error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="fullName">Full name *</label>
        <input
          id="fullName"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email address *</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="position">Position applying for *</label>
        <select
          id="position"
          value={positionId}
          onChange={(e) => setPositionId(e.target.value)}
          required
        >
          <option value="">Select a position</option>
          {positions.map((pos) => (
            <option key={pos.id} value={pos.id.toString()}>
              {pos.title} - {pos.department.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="resume">Resume *</label>
        <div className="file-upload">
          <input
            id="resume"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            required
          />
          <label htmlFor="resume" className="file-upload-label">
            {resumeName || 'Resume'}
          </label>
        </div>
        <p style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
          PDF Only, 2 MB Max
        </p>
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading}
        style={{ marginTop: '8px' }}
      >
        {loading ? 'Submitting...' : 'Submit application'}
      </button>
    </form>
  );
}

