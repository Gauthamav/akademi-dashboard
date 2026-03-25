import { paymentHistoryData } from '@/data/studentsDetails-data';
import PaymentCard from './PaymentCard';
import DashboardPaginationButton from '../DashboardPaginationButton';

export default function PaymentHistory({heading}) {
 
  return (
    <div className="w-full  bg-white rounded-xl flex flex-col justify-between py-7 px-8">
      <div>

      <h3 className="xl:text-h4 text-lg font-bold text-[#303972] pb-10">{heading}</h3>
      <div className='flex flex-col justify-between  '>

      <div className="flex flex-col gap-10 xl:gap-10">
        {paymentHistoryData.map(item => (
          <PaymentCard key={item.id} status={item.status} color={item.color}></PaymentCard>
        ))}
      
      </div>
      
 
     </div>
        </div>
            <div className='pt-10 flex flex-col items-end justify-end'>

      <DashboardPaginationButton></DashboardPaginationButton>
      </div>
   </div>
  );
}
