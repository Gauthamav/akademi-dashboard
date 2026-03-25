import Week from '../Week';
import FinanceLineChart from './FinanceLineChart';
import { TopDownIcon } from '@/utils/Icons';

export default function BalanceAnalytics() {
  return (
    <div className="bg-white max-w-full w-[96%] mx-auto rounded-lg p-4">
      <div className="w-full flex-col pb-8 md:flex-row flex md:items-center gap-5 justify-between">
        <h3 className="xl:text-h3 text-lg font-bold text-[#303972]">Balance Analytics</h3>
        <div className="max-w-[350px] lg:pb-0 pb-8 flex-col md:flex-row flex md:items-center w-full gap-5">
          <Week color="#FCC43E" week="Expense" value="1.245"></Week>
          <Week color="#FB7D5B" week="Income " value="1.356"></Week>
          <div className="flex w-full max-w-[207px] py-[16px] items-center  justify-center rounded-full border-2 border-[#4D44B5]  cursor-pointer gap-5">
            <p className="text-base text-[#4D44B5] font-normal">Month</p>
            <TopDownIcon color="#4D44B5"></TopDownIcon>
          </div>
        </div>
      </div>
      <FinanceLineChart></FinanceLineChart>
    </div>
  );
}
