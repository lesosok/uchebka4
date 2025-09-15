import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UsersList from './components/UsersList';
import ServicesList from './components/ServicesList';
import AppointmentsList from './components/AppointmentsList';
import PaymentsList from './components/PaymentsList';
import RolesList from './components/RolesList';
import AuthForm from './components/AuthForm';

function App() {
  return (
    <Router>
      <div>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/users" style={{ marginRight: '10px' }}>Пользователи</Link>
          <Link to="/roles" style={{ marginRight: '10px' }}>Роли</Link>
          <Link to="/services" style={{ marginRight: '10px' }}>Услуги</Link>
          <Link to="/appointments" style={{ marginRight: '10px' }}>Записи</Link>
          <Link to="/payments">Платежи</Link>
        </nav>

        <Routes>
          <Route path="/login" element={<AuthForm />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/roles" element={<RolesList />} />
          <Route path="/services" element={<ServicesList />} />
          <Route path="/appointments" element={<AppointmentsList />} />
          <Route path="/payments" element={<PaymentsList />} />
          <Route path="*" element={<p>Выберите раздел из меню</p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;