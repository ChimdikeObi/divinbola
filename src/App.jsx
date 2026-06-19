import { Menu, X } from 'lucide-react';
import Login from './pages/Login';
import Register from './pages/Register';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import Header from './pages/Header';
import { AuthProvider, useAuth } from './lib/context';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return;
  }
  if (!user) {
    return <Navigate to='/login' replace />
  }

  return children;
}

function App() {

  return (
    <>
    <AuthProvider>
      <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
    </AuthProvider>
    </>
  );
}

export default App