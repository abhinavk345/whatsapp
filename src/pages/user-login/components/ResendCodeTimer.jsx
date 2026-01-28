import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResendCodeTimer = ({ onResend, disabled }) => {
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleResend = () => {
    if (canResend && !disabled) {
      setCountdown(60);
      setCanResend(false);
      onResend();
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 py-4">
      {!canResend ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon name="Clock" size={18} />
          <span className="text-sm caption">
            Resend code in <span className="data-text font-medium">{countdown}s</span>
          </span>
        </div>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleResend}
          disabled={disabled}
          iconName="RefreshCw"
          iconPosition="left"
        >
          Resend Code
        </Button>
      )}
    </div>
  );
};

export default ResendCodeTimer;