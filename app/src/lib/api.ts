const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002';

export interface Department {
  id: number;
  name: string;
}

export interface Position {
  id: number;
  title: string;
  workType: string;
  location: string;
  description: string;
  whatWeDo?: string;
  yourMission?: string;
  yourProfile?: string;
  techStack?: string;
  whatWeOffer?: string;
  createdAt: string;
  department: Department;
}

export interface Application {
  id: number;
  fullName: string;
  email: string;
  resumePath: string;
  isSpontaneous: number;
  createdAt: string;
  position?: {
    id: number;
    title: string;
  };
  department?: {
    id: number;
    name: string;
  };
}

export interface CreatePositionPayload {
  title: string;
  departmentId: number;
  workType: string;
  location: string;
  description: string;
  whatWeDo?: string;
  yourMission?: string;
  yourProfile?: string;
  techStack?: string;
  whatWeOffer?: string;
}

export async function fetchPositions(department?: string): Promise<Position[]> {
  const url = department && department !== 'all' 
    ? `${API_URL}/positions?department=${encodeURIComponent(department)}`
    : `${API_URL}/positions`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch positions');
  return response.json();
}

export async function fetchPosition(id: string): Promise<Position> {
  const response = await fetch(`${API_URL}/positions/${id}`);
  if (!response.ok) throw new Error('Failed to fetch position');
  return response.json();
}

export async function fetchDepartments(): Promise<Department[]> {
  const response = await fetch(`${API_URL}/departments`);
  if (!response.ok) throw new Error('Failed to fetch departments');
  return response.json();
}

export async function submitApplication(
  fullName: string,
  email: string,
  resume: File,
  positionId?: number
): Promise<{ success: boolean; id: number }> {
  const formData = new FormData();
  formData.append('fullName', fullName);
  formData.append('email', email);
  formData.append('resume', resume);
  
  if (positionId) {
    formData.append('positionId', positionId.toString());
    formData.append('isSpontaneous', 'false');
  } else {
    formData.append('isSpontaneous', 'true');
  }

  const response = await fetch(`${API_URL}/applications`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to submit application');
  }

  return response.json();
}

export async function fetchApplications(): Promise<Application[]> {
  const response = await fetch(`${API_URL}/admin/applications`);
  if (!response.ok) throw new Error('Failed to fetch applications');
  return response.json();
}

export function getResumeUrl(resumePath: string): string {
  const filename = resumePath.split(/[/\\]/).pop();
  return `${API_URL}/uploads/${filename}`;
}

export async function createPosition(data: CreatePositionPayload): Promise<Position> {
  const response = await fetch(`${API_URL}/admin/positions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create position');
  return response.json();
}

export async function updatePosition(id: number, data: Partial<CreatePositionPayload>): Promise<Position> {
  const response = await fetch(`${API_URL}/admin/positions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update position');
  return response.json();
}

export async function deletePosition(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/admin/positions/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete position');
}

