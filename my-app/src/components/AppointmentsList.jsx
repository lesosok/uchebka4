import { useState, useEffect } from 'react';
import { getAppointments, createAppointment, updateAppointment, deleteAppointment } from '../api/appointments';

export default function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    appointmentId: null,
    User_ID: '',
    Service_ID: '',
    AppointmentTime: ''
  });

  const [formError, setFormError] = useState(null);

  async function loadAppointments() {
    try {
      setLoading(true);
      const data = await getAppointments();
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (formData.appointmentId) {
        await updateAppointment(formData.appointmentId, formData);
      } else {
        await createAppointment(formData);
      }
      setFormData({ appointmentId: null, User_ID: '', Service_ID: '', AppointmentTime: '' });
      setFormError(null);
      loadAppointments();
    } catch (err) {
      setFormError(err.message);
    }
  }

  function handleEdit(appointment) {
    setFormData({
      appointmentId: appointment.ID_appointment,
      User_ID: appointment.User_ID,
      Service_ID: appointment.Service_ID,
      AppointmentTime: appointment.AppointmentTime
    });
  }

  async function handleDelete(id) {
    if (!window.confirm('Вы уверены, что хотите удалить эту запись?')) return;
    try {
      await deleteAppointment(id);
      loadAppointments();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div>
      <h2>{formData.appointmentId ? 'Редактировать запись' : 'Добавить новую запись'}</h2>
      {formError && <p style={{ color: 'red' }}>Ошибка: {formError}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="number"
          name="User_ID"
          placeholder="User ID"
          value={formData.User_ID}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="Service_ID"
          placeholder="Service ID"
          value={formData.Service_ID}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="AppointmentTime"
          value={formData.AppointmentTime}
          onChange={handleChange}
          required
        />
        <button type="submit">{formData.appointmentId ? 'Обновить' : 'Добавить'}</button>
      </form>

      <h2>Список записей</h2>
      {appointments.length === 0 ? (
        <p>Записей нет</p>
      ) : (
        <ul>
          {appointments.map(a => (
            <li key={a.ID_appointment}>
              ID: {a.ID_appointment}, User: {a.User_ID}, Service: {a.Service_ID}, Время: {a.AppointmentTime}
              <button onClick={() => handleEdit(a)}>Редактировать</button>
              <button onClick={() => handleDelete(a.ID_appointment)} style={{ marginLeft: '10px', color: 'red' }}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
