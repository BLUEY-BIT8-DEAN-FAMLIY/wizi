import type { Metadata } from 'next';
import { AssistantChat } from '@/components/AssistantChat';

export const metadata: Metadata = {
  title: 'WIZI — AI co-pilot',
  description: 'Chat with the WIZI AI driving assistant. Voice in, voice out. English and Hebrew.',
};

export default function AIPage() {
  return <AssistantChat />;
}
