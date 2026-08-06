import { Navigate, Outlet } from 'react-router-dom';
import { getToken } from '../../utils/token';

// Protects authenticated routes by checking for a stored auth token.
// If no token exists, redirect to the login/home page.
function ProtectedRoute() {
  const token = getToken();

  return token ? <Outlet /> : <Navigate to="/" replace />;
}

export default ProtectedRoute