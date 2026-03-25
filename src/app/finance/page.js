import BalanceAnalytics from '@/components/FinancePage/BalanceAnalytics';
import FinanceOverview from '@/components/FinancePage/FinanceOverview';
import Navbar from '@/components/Navbar';
import PaymentHistory from '@/components/StudentDetailsPage/PaymentHistory';
import UnpaidStudentDetails from '@/components/UnpaidStudentsDetails';

export default function FinancePage() {
  return (
    <div className="w-[95%] gap-5 flex flex-col max-w-full mx-auto h-full pb-5">
      <Navbar heading={'Finance'} bgColor={'#F3F4FF'}></Navbar>
      <FinanceOverview></FinanceOverview>
      <BalanceAnalytics></BalanceAnalytics>
      <div className="grid w-[96%] max-w-full h-fit mx-auto grid-cols-1 gap-5 xl:grid-cols-[2.5fr_1.6fr]">
        
          <UnpaidStudentDetails></UnpaidStudentDetails>


          <PaymentHistory heading="School Expense"></PaymentHistory>
     
   
      </div>
    </div>
  );
}
