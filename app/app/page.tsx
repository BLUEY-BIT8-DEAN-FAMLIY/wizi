import type { Metadata } from 'next';
import { NavApp } from '@/components/NavApp';

export const metadata: Metadata = {
  title: 'WIZI — Live navigation',
  description: 'The WIZI navigation app, running right in your browser. Search, route, and drive with voice guidance.',
};

export default function NavAppPage() {
  return <NavApp />;
}
