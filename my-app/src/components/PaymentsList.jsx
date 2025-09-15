import { useState, useEffect } from 'react';
import { getPayments, createPayment, updatePayment, deletePayment } from '../api/payments';

export default function PaymentsList() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    ID_payment: null,
    Appointment_ID: '',
    PaymentAmount: '',
    PaymentTime: ''
  });

  const [formError, setFormError] = useState(null);

  async function loadPayments() {
    try {
      setLoading(true);
      const data = await getPayments();
      setPayments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPayments(); }, []);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (formData.ID_payment) {
        await updatePayment(formData.ID_payment, formData);
      } else {
        await createPayment(formData);
      }
      setFormData({ ID_payment: null, Appointment_ID: '', PaymentAmount: '', PaymentTime: '' });
      setFormError(null);
      loadPayments();
    } catch (err) {
      setFormError(err.message);
    }
  }

  function handleEdit(payment) {
    setFormData(payment);
  }

  async function handleDelete(id) {
    if (!window.confirm('Вы уверены, что хотите удалить этот платёж?')) return;
    try {
      await deletePayment(id);
      loadPayments();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div>
      <h2>{formData.ID_payment ? 'Редактировать платёж' : 'Добавить новый платёж'}</h2>
      {formError && <p style={{ color: 'red' }}>Ошибка: {formError}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="number"
          name="Appointment_ID"
          placeholder="Appointment ID"
          value={formData.Appointment_ID}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="PaymentAmount"
          placeholder="Payment Amount"
          value={formData.PaymentAmount}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="PaymentTime"
          value={formData.PaymentTime}
          onChange={handleChange}
          required
        />
        <button type="submit">{formData.ID_payment ? 'Обновить' : 'Добавить'}</button>
      </form>

      <h2>Список платежей</h2>
      {payments.length === 0 ? <p>Платежей нет</p> : (
        <ul>
          {payments.map(p => (
            <li key={p.ID_payment}>
              Appointment ID: {p.Appointment_ID}, Сумма: {p.PaymentAmount}, Время: {p.PaymentTime}
              <button onClick={() => handleEdit(p)}>Редактировать</button>
              <button onClick={() => handleDelete(p.ID_payment)} style={{ marginLeft: '10px', color: 'red' }}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}