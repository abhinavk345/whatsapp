import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactTabs = ({ activeTab, onTabChange, counts }) => {
  const tabs = [
    { id: 'all', label: 'All Contacts', icon: 'Users', count: counts?.all },
    { id: 'blocked', label: 'Blocked', icon: 'UserX', count: counts?.blocked },
    { id: 'pending', label: 'Pending', icon: 'Clock', count: counts?.pending }
  ];

  return (
    <div className="bg-card border-b border-border">
      <div className="flex overflow-x-auto scrollbar-hide">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`flex-shrink-0 px-4 md:px-6 py-3 md:py-4 flex items-center gap-2 transition-smooth border-b-2 touch-target ${
              activeTab === tab?.id
                ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={18} />
            <span className="font-medium text-sm md:text-base">{tab?.label}</span>
            {tab?.count > 0 && (
              <span className={`min-w-[20px] h-5 px-1.5 rounded-full text-xs font-medium flex items-center justify-center ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {tab?.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ContactTabs;