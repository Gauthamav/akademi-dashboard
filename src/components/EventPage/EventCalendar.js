'use client';
import { PositiveIcon, TopDownIcon } from '@/utils/Icons';

import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function EventCalendar() {
  const [isMobile, setIsMobile] = useState(false);
  const events = [
    { date: new Date(2025, 10, 5), color: '#4D44B5', name: 'Johnny', lineColor: '#FB7D5B' },
    { date: new Date(2025, 10, 12), color: '#FF6B6B', bgColor: '#FB7D5B', content: ['1', '2', '3', '4', '5'] },
    { date: new Date(2025, 10, 22), color: '#FFD700', dots: true },
  ];

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  return (
    <div className="max-w-full custom-calendar  w-full">
      <div className="relative ">
        <Calendar
          formatShortWeekday={(locale, date) => {
            return date.toLocaleDateString(locale, { weekday: isMobile ? 'short' : 'long' });
          }}
          calendarType="gregory"
          navigationLabel={({ date }) => (
            <div className="grid xl:grid-cols-4  grid-cols-1 gap-y-5  gap-x-4  justify-between items-center !py-8 lg:!pt-8 !pt-10 w-full">
              <h3 className="text-[#4D44B5] pl-3 text-left font-bold max-w-fit text-h3">Calendar</h3>
              <div className="flex w-full max-w-[207px] py-[16px] items-center  justify-center rounded-full border-2 border-[#4D44B5]  cursor-pointer gap-5">
                <p className="text-base text-[#4D44B5] font-normal">
                  {date.toLocaleDateString('en-US', { month: 'long' })}
                </p>

                <TopDownIcon color="#4D44B5"></TopDownIcon>
              </div>
              <div className="flex w-full max-w-[207px] py-[16px] items-center rounded-full border-2 border-[#4D44B5]  justify-center cursor-pointer gap-5">
                <p className="text-base text-[#4D44B5] font-normal">{date.getFullYear()} </p>
                <TopDownIcon color="#4D44B5"></TopDownIcon>
              </div>
              <div className="flex w-full max-w-[207px] py-[16px] items-center rounded-full bg-[#4D44B5]  justify-center cursor-pointer gap-5">
                <PositiveIcon></PositiveIcon>
                <p className="text-base text-white font-normal">New Student</p>
              </div>
            </div>
          )}
          tileClassName={({ date, view }) => {
            if (view === 'month') {
              const event = events.find(
                e =>
                  e.date.getFullYear() === date.getFullYear() &&
                  e.date.getMonth() === date.getMonth() &&
                  e.date.getDate() === date.getDate()
              );
              if (event) {
                if (event?.bgColor) {
                  return `!bg-[${event.bgColor}] event-day`;
                }
              }
            }
          }}
          tileContent={({ date, view }) => {
            if (view === 'month') {
              const dayEvents = events.find(
                e =>
                  e.date.getFullYear() === date.getFullYear() &&
                  e.date.getMonth() === date.getMonth() &&
                  e.date.getDate() === date.getDate()
              );

              if (dayEvents) {
                if (dayEvents.dots) {
                  return (
                    <ul className="!w-full !h-full flex absolute  !bottom-2 !right-6 justify-end gap-2 items-end pb-4">
                      <li className="w-[15px] rounded-full h-[15px] bg-[#FCC43E]"></li>
                      <li className="w-[15px] rounded-full h-[15px] bg-[#4D44B5]"></li>
                      <li className="w-[15px] rounded-full h-[15px] bg-[#FB7D5B]"></li>
                    </ul>
                  );
                }
                if (dayEvents?.name) {
                  return (
                    <div className="!w-full !h-full flex absolute bottom-2 right-5 justify-end gap-2 items-end pb-4">
                      <div className={`h-6 w-0.5 bg-[${dayEvents.lineColor}]`}></div>
                      <p className="text-sm text-[#303972]">{dayEvents.name}</p>
                    </div>
                  );
                }

                return (
                  <div className="!w-full !h-full flex absolute bottom-2 right-5 justify-end items-end pb-4">
                    <div className="w-6 h-6 rounded-full -ml-2 bg-[#C1BBEB]"></div>
                    <div className="w-6 h-6 rounded-full -ml-2 bg-[#C1BBEB]"></div>
                    <div className="w-6 h-6 rounded-full -ml-2 flex items-center text-xs text-white font-semibold justify-center bg-[#303972]">
                      7+
                    </div>
                  </div>
                );
              }
            }
          }}
          className="!shadow-none !w-full !max-w-full !h-full !flex !flex-col !pb-10  "
        />
      </div>
    </div>
  );
}
