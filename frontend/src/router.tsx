// ************* Managing Route Organization Here *************

import { Route, Routes, Navigate } from 'react-router-dom';
import { useAuth } from "../src/contexts/AuthContext";
import Product from "./components/Product/main";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import { Profile } from './pages/Profile';
import { Orders } from './pages/Orders';
import { Invoices } from './pages/Invoices';
import { useEffect } from 'react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  onUnauthorized?: () => void; // Optional trigger to open login modal
}

const ProtectedRoute = ({ children, onUnauthorized }: ProtectedRouteProps) => {
  const { isAuthenticated } = useAuth();
  
  useEffect(() => {
    if (!isAuthenticated && onUnauthorized) {
      onUnauthorized();
    }
  }, [isAuthenticated, onUnauthorized]);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

interface RouterComponentProps {
  onOpenLoginModal?: () => void;
}

const RouterComponent = ({ onOpenLoginModal }: RouterComponentProps) => {
  return (
    <Routes>
      <Route path="/" element={<Product />} />
      
      <Route
        path="/add-product"
        element={
          <ProtectedRoute onUnauthorized={onOpenLoginModal}>
            <AddProduct />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-product"
        element={
          <ProtectedRoute onUnauthorized={onOpenLoginModal}>
            <EditProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute onUnauthorized={onOpenLoginModal}>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedRoute onUnauthorized={onOpenLoginModal}>
            <Orders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/invoices"
        element={
          <ProtectedRoute onUnauthorized={onOpenLoginModal}>
            <Invoices />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default RouterComponent;