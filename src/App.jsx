import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import OrderDetailsPage from './pages/OrderDetailsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/order-details" element={<OrderDetailsPage />} />
        <Route path="/" element={<Navigate to="/order-details" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
