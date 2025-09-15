import { useState, useEffect } from 'react';
import { getServices, createService, updateService, deleteService } from '../api/services';

export default function ServicesList() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    ID_service: null,
    ServiceName: '',
    Description: '',
    Duration: '',
    ServicePrice: ''
  });

  const [formError, setFormError] = useState(null);

  async function loadServices() {
    try {
      setLoading(true);
      const data = await getServices();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadServices(); }, []);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (formData.ID_service) {
        await updateService(formData.ID_service, formData);
      } else {
        await createService(formData);
      }
      setFormData({ ID_service: null, ServiceName: '', Description: '', Duration: '', ServicePrice: '' });
      setFormError(null);
      loadServices();
    } catch (err) {
      setFormError(err.message);
    }
  }

  function handleEdit(service) {
    setFormData(service);
  }

  async function handleDelete(id) {
    if (!window.confirm('Вы уверены, что хотите удалить эту услугу?')) return;
    try {
      await deleteService(id);
      loadServices();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div>
      <h2>{formData.ID_service ? 'Редактировать услугу' : 'Добавить новую услугу'}</h2>
      {formError && <p style={{ color: 'red' }}>Ошибка: {formError}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input type="text" name="ServiceName" placeholder="Service Name" value={formData.ServiceName} onChange={handleChange} required />
        <input type="text" name="Description" placeholder="Description" value={formData.Description} onChange={handleChange} />
        <input type="number" name="Duration" placeholder="Duration (minutes)" value={formData.Duration} onChange={handleChange} required />
        <input type="number" name="ServicePrice" placeholder="Price" step="0.01" value={formData.ServicePrice} onChange={handleChange} required />
        <button type="submit">{formData.ID_service ? 'Обновить' : 'Добавить'}</button>
      </form>

      <h2>Список услуг</h2>
      {services.length === 0 ? <p>Услуг нет</p> : (
        <ul>
          {services.map(s => (
            <li key={s.ID_service}>
              {s.ServiceName} - {s.Description} - {s.Duration} мин - ${s.ServicePrice}
              <button onClick={() => handleEdit(s)}>Редактировать</button>
              <button onClick={() => handleDelete(s.ID_service)} style={{ marginLeft: '10px', color: 'red' }}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}