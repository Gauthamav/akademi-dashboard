'use client';
import dynamic from 'next/dynamic';

export default function EventPageWrapper() {
  const EventCalendar = dynamic(() => import('./EventCalendar'), {
    ssr: false,
  });
  return <EventCalendar></EventCalendar>;
}
