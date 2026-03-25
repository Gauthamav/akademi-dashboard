'use client';
import { TopDownIcon } from '@/utils/Icons';
import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function MyCalendar() {
  const [value, setValue] = useState(new Date());
  const [view, setView] = useState('month');
  const [selectedDates, setSelectedDates] = useState([]);

  const handleArrowClick = () => {
    setView(prev => (prev === 'month' ? 'year' : 'month'));
  };
  const handleDateClick = date => {
    const dateStr = date.toDateString();

    if (selectedDates.find(d => d.toDateString() === dateStr)) {
      setSelectedDates(selectedDates.filter(d => d.toDateString() !== dateStr));
    } else {
      setSelectedDates([...selectedDates, date]);
    }
  };

  const getColorClass = date => {
    const day = date.getDay();
    const dateNum = date.getDate();

    if (day === 0 || day === 6) return '!bg-[#FCC43E] !text-white';
    if (dateNum % 2 === 0) return '!bg-[#4D44B5] !text-white';
    return '!bg-[#FB7D5B] !text-white';
  };
  return (
    <div className="max-w-full h-full">
      <div className="relative h-full">
        <Calendar
          onChange={setValue}
          value={value}
          view={view}
          onViewChange={({ view }) => setView(view)}
          calendarType="gregory"
          onClickDay={date => handleDateClick(date)}
          navigationLabel={({ date }) => (
            <div className="flex  justify-between items-center !pt-4 !pb-6 w-full">
              <h3 className="text-[#303972] font-bold md:text-lg text-base 2xl:text-h3">Attendance Calendar</h3>
              <div className="flex items-center gap-3">
                <div className="2xl:text-base text-sm text-[#303972] font-normal">
                  {date.toLocaleString('default', { month: 'long' })} {date.getFullYear()}
                </div>
                <div onClick={handleArrowClick} className="cursor-pointer">
                  <TopDownIcon color="#A098AE"></TopDownIcon>
                </div>
              </div>
            </div>
          )}
          tileContent={({ date }) => {
            const isSelected = selectedDates.find(d => d.toDateString() === date.toDateString());
            return (
              <div
                className={
                  isSelected
                    ? `max-w-[40px] w-full h-[40px]  flex items-center justify-center ${getColorClass(date)} rounded-full text-base text-white`
                    : 'max-w-[40px] w-full h-[40px] flex items-center text-base justify-center rounded-full'
                }>
                {date.getDate()}
              </div>
            );
          }}
          className="!shadow-none !rounded-[20px] !h-full "
        />
      </div>
    </div>
  );
}
