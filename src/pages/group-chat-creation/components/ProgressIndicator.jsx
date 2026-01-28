import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        {steps?.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <React.Fragment key={stepNumber}>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-smooth ${
                    isCompleted
                      ? 'bg-success text-success-foreground'
                      : isCurrent
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isCompleted ? (
                    <Icon name="Check" size={20} />
                  ) : (
                    <span className="data-text">{stepNumber}</span>
                  )}
                </div>
                <div className="text-center hidden sm:block">
                  <p
                    className={`text-xs font-medium caption ${
                      isCurrent ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    {step?.label}
                  </p>
                </div>
              </div>
              {index < steps?.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded transition-smooth ${
                    isCompleted ? 'bg-success' : 'bg-muted'
                  }`}
                  style={{ maxWidth: '80px' }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
      <div className="sm:hidden text-center mt-2">
        <p className="text-sm font-medium text-foreground">
          {steps?.[currentStep - 1]?.label}
        </p>
      </div>
    </div>
  );
};

export default ProgressIndicator;