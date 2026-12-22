import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginBackground from './components/LoginBackground';
import SchoolBranding from './components/SchoolBranding';
import LoginForm from './components/LoginForm';
import MockCredentials from './components/MockCredentials';

const TeacherLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/teacher-dashboard');
    }
  }, [navigate]);

  return (
    <LoginBackground>
      <div className="space-y-6">
        <SchoolBranding />
        <LoginForm />
        <MockCredentials />
      </div>
    </LoginBackground>
  );
};

export default TeacherLogin;