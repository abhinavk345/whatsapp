import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Checkbox';
import PhoneInput from './components/PhoneInput';
import VerificationCodeInput from './components/VerificationCodeInput';
import ResendCodeTimer from './components/ResendCodeTimer';
import LoginHeader from './components/LoginHeader';
import LoginFooter from './components/LoginFooter';

const UserLogin = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [isRateLimited, setIsRateLimited] = useState(false);

  const mockCredentials = {
    phoneNumber: '2345678900',
    verificationCode: '123456'
  };

  const validatePhoneNumber = () => {
    const newErrors = {};
    
    if (!phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (phoneNumber?.length < 10) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const validateVerificationCode = () => {
    const newErrors = {};
    
    if (!verificationCode) {
      newErrors.verificationCode = 'Verification code is required';
    } else if (verificationCode?.length !== 6) {
      newErrors.verificationCode = 'Code must be 6 digits';
    } else if (verificationCode !== mockCredentials?.verificationCode) {
      newErrors.verificationCode = `Invalid code. Use ${mockCredentials?.verificationCode} to login`;
      setAttemptCount(prev => prev + 1);
      
      if (attemptCount >= 2) {
        setIsRateLimited(true);
        setTimeout(() => {
          setIsRateLimited(false);
          setAttemptCount(0);
        }, 30000);
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSendCode = async () => {
    if (!validatePhoneNumber()) return;

    if (phoneNumber !== mockCredentials?.phoneNumber) {
      setErrors({ phoneNumber: `Use phone number ${mockCredentials?.phoneNumber} to login` });
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setCurrentStep('verification');
    setErrors({});
  };

  const handleVerifyCode = async () => {
    if (isRateLimited) {
      setErrors({ verificationCode: 'Too many attempts. Please wait 30 seconds.' });
      return;
    }

    if (!validateVerificationCode()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    navigate('/main-chat-interface');
  };

  const handleResendCode = async () => {
    setIsLoading(true);
    setVerificationCode('');
    setErrors({});
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  const handleBackToPhone = () => {
    setCurrentStep('phone');
    setVerificationCode('');
    setErrors({});
    setAttemptCount(0);
    setIsRateLimited(false);
  };

  return (
    <>
      <Helmet>
        <title>Login - WhatsApp Clone</title>
        <meta name="description" content="Login to WhatsApp Clone to access your messages and stay connected with friends and family." />
      </Helmet>
      <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-xl sm:rounded-2xl shadow-md p-6 sm:p-8">
            <LoginHeader step={currentStep} />

            {currentStep === 'phone' ? (
              <div className="space-y-6">
                <PhoneInput
                  value={phoneNumber}
                  onChange={setPhoneNumber}
                  error={errors?.phoneNumber}
                  disabled={isLoading}
                />

                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">Test Credentials</p>
                      <p className="text-xs text-muted-foreground">
                        Phone: <span className="data-text font-medium text-foreground">{mockCredentials?.phoneNumber}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleSendCode}
                  loading={isLoading}
                  fullWidth
                  iconName="Send"
                  iconPosition="right"
                >
                  Send Code
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <p className="text-foreground font-medium data-text">
                    +1 {phoneNumber}
                  </p>
                  <button
                    onClick={handleBackToPhone}
                    className="text-sm text-primary hover:underline mt-2 inline-flex items-center gap-1"
                    disabled={isLoading}
                  >
                    <Icon name="ArrowLeft" size={14} />
                    Change number
                  </button>
                </div>

                <VerificationCodeInput
                  value={verificationCode}
                  onChange={setVerificationCode}
                  error={errors?.verificationCode}
                  disabled={isLoading || isRateLimited}
                />

                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <Icon name="Key" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">Test Code</p>
                      <p className="text-xs text-muted-foreground">
                        Code: <span className="data-text font-medium text-foreground">{mockCredentials?.verificationCode}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <ResendCodeTimer
                  onResend={handleResendCode}
                  disabled={isLoading}
                />

                <Checkbox
                  label="Remember this device"
                  description="Stay logged in on this device"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e?.target?.checked)}
                  disabled={isLoading}
                />

                {isRateLimited && (
                  <div className="bg-warning/10 border border-warning rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Icon name="AlertTriangle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-warning-foreground">Too many attempts</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Please wait 30 seconds before trying again
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleVerifyCode}
                  loading={isLoading}
                  disabled={isRateLimited || verificationCode?.length !== 6}
                  fullWidth
                  iconName="Check"
                  iconPosition="right"
                >
                  Verify & Login
                </Button>
              </div>
            )}

            <LoginFooter />
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to our{' '}
              <button className="text-primary hover:underline">Terms of Service</button>
              {' '}and{' '}
              <button className="text-primary hover:underline">Privacy Policy</button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserLogin;