'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface NavigationItem {
  name: string;
  href: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  items?: NavigationItem[];
  className?: string;
}

const defaultItems: NavigationItem[] = [
  { name: 'Dashboards', href: '/dashboards' },
  { name: 'Chat → Chart', href: '/chat' },
  { name: 'Context', href: '/context' },
  { name: 'Integrations', href: '/integrations' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Features', href: '/features' },
];

const Sidebar: React.FC<SidebarProps> = ({ 
  items = defaultItems, 
  className = '' 
}) => {
  const [activeItem, setActiveItem] = useState('Integrations');

  const handleItemClick = (item: NavigationItem) => {
    setActiveItem(item.name);
    // Uncomment the next line if you want actual routing
    // router.push(item.href);
  };

  return (
    <div className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 ${className}`}>
      <nav className="pl-4">
        <ul className="space-y-2">
          {items.map((item) => {
            const isActive = activeItem === item.name;
            return (
              <li key={item.name}>
                <button
                  onClick={() => handleItemClick(item)}
                  className={`
                    text-left transition-all duration-300 ease-out
                    transform origin-left block
                    ${isActive 
                      ? 'scale-110 translate-x-2 text-white font-semibold' 
                      : 'scale-100 translate-x-0 text-gray-500 font-normal hover:text-gray-400'
                    }
                  `}
                  style={{
                    fontSize: isActive ? '1rem' : '0.875rem',
                    background: 'none',
                    border: 'none',
                    padding: '0.25rem 0',
                  }}
                >
                  <span className="whitespace-nowrap">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};



export default Sidebar;