import EventPageWrapper from '@/components/EventPage/EventPageWrapper';
import Navbar from '@/components/Navbar';
import Shedule from '@/components/Shedule';
import { studentSheduleData } from '@/data/shedule-data';

export default function EventPage() {
  return (
    <div className="w-[95%] max-w-full mx-auto h-full pb-4">
      <div className="flex xl:flex-row flex-col w-[98%] mx-auto  gap-4">
        <div className="w-full">
          <div className="pb-5">
            <Navbar heading={'Events'} bgColor={'#F3F4FF'}></Navbar>
          </div>
          <div className='flex xl:flex-row flex-col w-full gap-5'>
            <EventPageWrapper></EventPageWrapper>
            <div className="w-full xl:max-w-[360px] ">
              <Shedule data={studentSheduleData}></Shedule>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
