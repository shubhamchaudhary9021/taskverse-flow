import { Navigate, useLocation } from 'react-router-dom';
import { useUser } from '../../contexts/UserContext';
import { ROUTES } from '../../constants/routes';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useUser();
  const location = useLocation();
// Redirect to login page if user is not authenticated
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return children;
}
