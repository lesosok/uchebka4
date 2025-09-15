import { useState, useEffect } from 'react';
import { getRoles } from '../api/roles';

export default function RolesList() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadRoles() {
    try {
      setLoading(true);
      const data = await getRoles();
      setRoles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRoles();
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div>
      <h2>Список ролей</h2>
      {roles.length === 0 ? (
        <p>Ролей нет</p>
      ) : (
        <ul>
          {roles.map(role => (
            <li key={role.ID_role}>{role.UserRole}</li>
          ))}
        </ul>
      )}
    </div>
  );
}