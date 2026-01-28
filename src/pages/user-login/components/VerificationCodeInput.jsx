import React, { useRef, useEffect } from 'react';


const VerificationCodeInput = ({ value, onChange, error, disabled }) => {
  const inputRefs = useRef([]);
  const digits = value?.split('');

  useEffect(() => {
    if (inputRefs?.current?.[0]) {
      inputRefs?.current?.[0]?.focus();
    }
  }, []);

  const handleChange = (index, newValue) => {
    const sanitizedValue = newValue?.replace(/\D/g, '');
    
    if (sanitizedValue?.length > 1) {
      const pastedDigits = sanitizedValue?.slice(0, 6)?.split('');
      const newCode = [...digits];
      pastedDigits?.forEach((digit, i) => {
        if (index + i < 6) {
          newCode[index + i] = digit;
        }
      });
      onChange(newCode?.join(''));
      
      const nextIndex = Math.min(index + pastedDigits?.length, 5);
      if (inputRefs?.current?.[nextIndex]) {
        inputRefs?.current?.[nextIndex]?.focus();
      }
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = sanitizedValue;
    onChange(newDigits?.join(''));

    if (sanitizedValue && index < 5) {
      inputRefs?.current?.[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e?.key === 'Backspace' && !digits?.[index] && index > 0) {
      inputRefs?.current?.[index - 1]?.focus();
    } else if (e?.key === 'ArrowLeft' && index > 0) {
      inputRefs?.current?.[index - 1]?.focus();
    } else if (e?.key === 'ArrowRight' && index < 5) {
      inputRefs?.current?.[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e?.preventDefault();
    const pastedData = e?.clipboardData?.getData('text')?.replace(/\D/g, '')?.slice(0, 6);
    onChange(pastedData);
    
    const focusIndex = Math.min(pastedData?.length, 5);
    if (inputRefs?.current?.[focusIndex]) {
      inputRefs?.current?.[focusIndex]?.focus();
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-foreground">
        Verification Code <span className="text-destructive">*</span>
      </label>
      <div className="flex gap-2 sm:gap-3 justify-center">
        {[0, 1, 2, 3, 4, 5]?.map((index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digits?.[index] || ''}
            onChange={(e) => handleChange(index, e?.target?.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-semibold data-text rounded-lg border-2 transition-smooth focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
              error
                ? 'border-destructive bg-destructive/5' :'border-input bg-background hover:border-primary/50'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            aria-label={`Digit ${index + 1}`}
          />
        ))}
      </div>
      {error && (
        <p className="text-sm text-destructive mt-2 text-center">{error}</p>
      )}
    </div>
  );
};

export default VerificationCodeInput;