// components/HeaderNavigation.js
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import { useRouter } from 'next/router';

const HeaderNavigation = ({ navOptions }) => {
  const router = useRouter();

  const currentPath = router.pathname;

  return (
    <nav className="bg-gray-100 rounded-lg py-2 px-1 max-w-max">
      <ul className="flex space-x-4">
        {navOptions.map((option) => (
          <li key={option.path}>
            <Link href={option.path}>          
              <span
                className={`px-4 py-[6px] text-sm rounded-lg transition-colors duration-200 cursor-pointer ${
                  currentPath.includes(option.path)
                    ? 'bg-black text-white'
                    : 'text-gray-700 '
                }`}>
                {option.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default HeaderNavigation;
