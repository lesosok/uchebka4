import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../api/users';

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    ID_user: null,
    Role_ID: '',
    FirstName: '',
    MiddleName: '',
    LastName: '',
    Email: '',
    Password: ''
  });

  const [formError, setFormError] = useState(null);

  async function loadUsers() {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadUsers(); }, []);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (formData.ID_user) {
        await updateUser(formData.ID_user, formData);
      } else {
        await createUser(formData);
      }
      setFormData({
        ID_user: null,
        Role_ID: '',
        FirstName: '',
        MiddleName: '',
        LastName: '',
        Email: '',
        Password: ''
      });
      setFormError(null);
      loadUsers();
    } catch (err) {
      setFormError(err.message);
    }
  }

  function handleEdit(user) {
    setFormData(user);
  }

  async function handleDelete(id) {
    if (!window.confirm('Вы уверены, что хотите удалить этого пользователя?')) return;
    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div>
      <h2>{formData.ID_user ? 'Редактировать пользователя' : 'Добавить нового пользователя'}</h2>
      {formError && <p style={{ color: 'red' }}>Ошибка: {formError}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input type="number" name="Role_ID" placeholder="Role ID" value={formData.Role_ID} onChange={handleChange} required />
        <input type="text" name="FirstName" placeholder="First Name" value={formData.FirstName} onChange={handleChange} required />
        <input type="text" name="MiddleName" placeholder="Middle Name" value={formData.MiddleName} onChange={handleChange} />
        <input type="text" name="LastName" placeholder="Last Name" value={formData.LastName} onChange={handleChange} required />
        <input type="email" name="Email" placeholder="Email" value={formData.Email} onChange={handleChange} required />
        <input type="password" name="Password" placeholder="Password" value={formData.Password} onChange={handleChange} required />
        <button type="submit">{formData.ID_user ? 'Обновить' : 'Добавить'}</button>
      </form>

      <h2>Список пользователей</h2>
      {users.length === 0 ? <p>Пользователей нет</p> : (
        <ul>
          {users.map(u => (
            <li key={u.ID_user}>
              {u.FirstName} {u.LastName} (Role: {u.Role_ID})
              <button onClick={() => handleEdit(u)}>Редактировать</button>
              <button onClick={() => handleDelete(u.ID_user)} style={{ marginLeft: '10px', color: 'red' }}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}