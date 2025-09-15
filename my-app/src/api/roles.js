const API_URL = 'http://localhost:3001/api/roles';

// Получить все роли
export async function getRoles() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Ошибка при получении ролей');
  return await response.json();
}

// Получить роль по ID (опционально)
export async function getRoleById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) throw new Error('Ошибка при получении роли');
  return await response.json();
}