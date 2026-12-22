import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock credentials for different user types
  const mockCredentials = [
    { 
      email: 'priya.sharma@school.gov.in', 
      password: 'teacher123', 
      name: 'Priya Sharma', 
      role: 'Primary Teacher',
      id: 'teacher_1',
      school: 'Government Primary School, Rajpur'
    },
    { 
      email: 'rajesh.kumar@school.gov.in', 
      password: 'admin123', 
      name: 'Rajesh Kumar', 
      role: 'Head Teacher',
      id: 'teacher_2',
      school: 'Government Primary School, Rajpur'
    },
    { 
      email: 'sunita.devi@school.gov.in', 
      password: 'teacher456', 
      name: 'Sunita Devi', 
      role: 'Assistant Teacher',
      id: 'teacher_3',
      school: 'Government Primary School, Rajpur'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Check mock credentials
      const validUser = mockCredentials?.find(
        cred => cred?.email === formData?.email && cred?.password === formData?.password
      );

      if (validUser) {
        // Clear any previous session data completely
        localStorage.clear();
        sessionStorage.clear();
        
        // Store new user data with consistent key naming
        const userData = {
          id: validUser?.id,
          name: validUser?.name,
          email: validUser?.email,
          role: validUser?.role,
          school: validUser?.school,
          loginTime: new Date()?.toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');
        
        // Trigger storage event for other components to update
        window.dispatchEvent(new Event('storage'));
        
        // Navigate to dashboard
        navigate('/teacher-dashboard');
      } else {
        setErrors({
          general: 'Invalid email or password. Please check your credentials and try again.'
        });
      }
    } catch (error) {
      setErrors({
        general: 'Login failed. Please check your internet connection and try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // In real app, this would navigate to forgot password page
    alert('Password reset functionality will be available soon. Please contact your school administrator.');
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Error Message */}
        {errors?.general && (
          <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0" />
              <p className="text-sm text-error font-body">{errors?.general}</p>
            </div>
          </div>
        )}

        {/* Email Input */}
        <Input
          label="Email Address / ईमेल पता"
          type="email"
          name="email"
          placeholder="Enter your school email"
          value={formData?.email}
          onChange={handleInputChange}
          error={errors?.email}
          required
          disabled={isLoading}
        />

        {/* Password Input */}
        <div className="relative">
          <Input
            label="Password / पासवर्ड"
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter your password"
            value={formData?.password}
            onChange={handleInputChange}
            error={errors?.password}
            required
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 p-1 text-muted-foreground hover:text-foreground transition-colors duration-150"
            disabled={isLoading}
          >
            <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
          </button>
        </div>

        {/* Login Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          iconName="LogIn"
          iconPosition="right"
          disabled={isLoading}
        >
          {isLoading ? 'Signing In...' : 'Sign In / साइन इन करें'}
        </Button>

        {/* Forgot Password Link */}
        <div className="text-center">
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm text-primary hover:text-primary/80 font-body transition-colors duration-150"
            disabled={isLoading}
          >
            Forgot Password? / पासवर्ड भूल गए?
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;