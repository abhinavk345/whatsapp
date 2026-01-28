import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const AuthenticationFlow = ({ type = 'login' }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    phoneNumber: '',
    verificationCode: '',
    name: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const totalSteps = type === 'register' ? 3 : 2;

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = () => {
    const newErrors = {};

    if (currentStep === 1) {
      if (!formData?.phoneNumber) {
        newErrors.phoneNumber = 'Phone number is required';
      } else if (!/^\+?[1-9]\d{1,14}$/?.test(formData?.phoneNumber)) {
        newErrors.phoneNumber = 'Please enter a valid phone number';
      }
    }

    if (currentStep === 2 && type === 'register') {
      if (!formData?.name) {
        newErrors.name = 'Name is required';
      }
      if (!formData?.email) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
        newErrors.email = 'Please enter a valid email';
      }
    }

    if ((currentStep === 2 && type === 'login') || (currentStep === 3 && type === 'register')) {
      if (!formData?.verificationCode) {
        newErrors.verificationCode = 'Verification code is required';
      } else if (formData?.verificationCode?.length !== 6) {
        newErrors.verificationCode = 'Code must be 6 digits';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = async () => {
    if (!validateStep()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);

    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      navigate('/main-chat-interface');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSwitchMode = () => {
    if (type === 'login') {
      navigate('/user-registration');
    } else {
      navigate('/user-login');
    }
  };

  const renderStepContent = () => {
    if (currentStep === 1) {
      return (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Icon name="MessageCircle" size={32} color="var(--color-primary)" />
            </div>
            <h1 className="text-2xl font-heading font-semibold text-foreground mb-2">
              {type === 'register' ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-muted-foreground">
              {type === 'register' ?'Enter your phone number to get started' :'Enter your phone number to continue'}
            </p>
          </div>
          <Input
            label="Phone Number"
            type="tel"
            name="phoneNumber"
            placeholder="+1 234 567 8900"
            value={formData?.phoneNumber}
            onChange={handleInputChange}
            error={errors?.phoneNumber}
            required
          />
        </div>
      );
    }

    if (currentStep === 2 && type === 'register') {
      return (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
              Personal Information
            </h2>
            <p className="text-muted-foreground">
              Tell us a bit about yourself
            </p>
          </div>
          <Input
            label="Full Name"
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData?.name}
            onChange={handleInputChange}
            error={errors?.name}
            required
          />
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData?.email}
            onChange={handleInputChange}
            error={errors?.email}
            required
          />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
            Verify Your Number
          </h2>
          <p className="text-muted-foreground">
            Enter the 6-digit code sent to
          </p>
          <p className="text-foreground font-medium data-text mt-1">
            {formData?.phoneNumber}
          </p>
        </div>
        <Input
          label="Verification Code"
          type="text"
          name="verificationCode"
          placeholder="000000"
          value={formData?.verificationCode}
          onChange={handleInputChange}
          error={errors?.verificationCode}
          maxLength={6}
          required
          className="text-center data-text text-2xl tracking-widest"
        />
        <div className="text-center">
          <button
            className="text-sm text-primary hover:underline"
            onClick={() => {}}
          >
            Resend Code
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-xl shadow-md p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {Array.from({ length: totalSteps })?.map((_, index) => (
                <React.Fragment key={index}>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-smooth ${
                      index + 1 <= currentStep
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < totalSteps - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded transition-smooth ${
                        index + 1 < currentStep ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {renderStepContent()}

          <div className="mt-8 space-y-4">
            <div className="flex gap-3">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={isLoading}
                  iconName="ArrowLeft"
                  iconPosition="left"
                >
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                loading={isLoading}
                fullWidth={currentStep === 1}
                iconName={currentStep === totalSteps ? "Check" : "ArrowRight"}
                iconPosition="right"
              >
                {currentStep === totalSteps ? 'Complete' : 'Continue'}
              </Button>
            </div>

            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                {type === 'register' ? 'Already have an account?' : "Don't have an account?"}
                {' '}
                <button
                  onClick={handleSwitchMode}
                  className="text-primary hover:underline font-medium"
                >
                  {type === 'register' ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationFlow;