const API_BASE_URL = 'http://localhost:3000';

export interface Settings {
  id?: number;
  interval_minutes: number;
  squat_count: number;
  sound_enabled: boolean;
  notification_enabled: boolean;
}

export interface SquatLog {
  id: number;
  completed_at: string;
  squat_count: number;
}

export async function getSettings(): Promise<Settings> {
  const response = await fetch(`${API_BASE_URL}/api/settings`);
  if (!response.ok) throw new Error('Failed to fetch settings');
  return response.json();
}

export async function updateSettings(settings: Settings): Promise<Settings> {
  const response = await fetch(`${API_BASE_URL}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  if (!response.ok) throw new Error('Failed to update settings');
  return response.json();
}

export async function getLogs(): Promise<SquatLog[]> {
  const response = await fetch(`${API_BASE_URL}/api/logs`);
  if (!response.ok) throw new Error('Failed to fetch logs');
  return response.json();
}

export async function createLog(squatCount: number): Promise<SquatLog> {
  const response = await fetch(`${API_BASE_URL}/api/logs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ squat_count: squatCount }),
  });
  if (!response.ok) throw new Error('Failed to create log');
  return response.json();
}
