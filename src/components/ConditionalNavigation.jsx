'use client';

import { usePathname } from 'next/navigation';
import Navigation from './Navigation';

export default function ConditionalNavigation() {
  const pathname = usePathname();
  
  // tomiwa: Don't show main navigation on dashboard pages
  // Dashboard pages have their own navigation systems
  const isDashboardPage = pathname?.startsWith('/dashboard');
  
  // johnson: Only render the main navigation for non-dashboard pages
  if (isDashboardPage) {
    return null;
  }
  
  return <Navigation />;
}
