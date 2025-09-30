import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MdOutlineCancel } from 'react-icons/md';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';

import { links } from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';
import logo from '../data/Logo-STG-Entreprise-et-ecole-75.png';

const Sidebar = () => {
  const { currentColor, activeMenu, setActiveMenu, screenSize } = useStateContext();

  const handleCloseSideBar = () => {
    if (activeMenu !== undefined && screenSize <= 900) {
      setActiveMenu(false);
    }
  };

  const activeLink = 'flex items-center gap-4 pl-5 pt-3.5 pb-3.5 rounded-xl text-white text-md m-2 shadow-lg transition-all duration-300 transform hover:scale-105';
  const normalLink = 'flex items-center gap-4 pl-5 pt-3.5 pb-3.5 rounded-xl text-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 m-2 transition-all duration-200 hover:translate-x-1';

  return (
    <div className="ml-3 h-screen md:overflow-hidden overflow-auto md:hover:overflow-auto pb-10 bg-white dark:bg-secondary-dark-bg">
      {activeMenu && (
        <>
          {/* SVG Icon - Réduit et avec couleurs cohérentes */}
          <div className="flex justify-center items-center py-3">
            <svg width="90" height="90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: currentColor || '#03C9D7', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: currentColor || '#03C9D7', stopOpacity: 0.7}} />
                </linearGradient>
              </defs>
              <circle cx="35" cy="40" r="8" fill="url(#grad2)" opacity="0.7"/>
              <circle cx="50" cy="35" r="9" fill="url(#grad2)"/>
              <circle cx="65" cy="40" r="8" fill="url(#grad2)" opacity="0.7"/>
              <ellipse cx="35" cy="58" rx="10" ry="8" fill="url(#grad2)" opacity="0.7"/>
              <ellipse cx="50" cy="55" rx="12" ry="10" fill="url(#grad2)"/>
              <ellipse cx="65" cy="58" rx="10" ry="8" fill="url(#grad2)" opacity="0.7"/>
              <path d="M 50 20 L 52 26 L 58 26 L 53 30 L 55 36 L 50 32 L 45 36 L 47 30 L 42 26 L 48 26 Z" fill="#FCD34D"/>
            </svg>
          </div>

          {/* Divider */}
          <div className="mx-4 mb-2 border-b border-gray-200 dark:border-gray-700"></div>

          {/* Navigation */}
          <div className="px-2">
            {links.map((item) => (
              <div key={item.title} className="mb-4">
                {/* Section Title */}
                <p className="text-gray-400 dark:text-gray-500 mx-4 mt-4 mb-2 uppercase text-xs font-bold tracking-wider">
                  {item.title}
                </p>
                
                {/* Links */}
                <div className="space-y-1">
                  {item.links.map((link) => (
                    <NavLink
                      to={`/${link.name}`}
                      key={link.name}
                      onClick={handleCloseSideBar}
                      style={({ isActive }) => ({
                        backgroundColor: isActive ? currentColor : '',
                      })}
                      className={({ isActive }) => (isActive ? activeLink : normalLink)}
                    >
                      <span className="text-xl">
                        {link.icon}
                      </span>
                      <span className="capitalize font-medium">
                        {link.name}
                      </span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;