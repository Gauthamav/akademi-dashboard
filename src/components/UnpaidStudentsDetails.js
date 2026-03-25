import DashboardPaginationButton from './DashboardPaginationButton';
import UnpaidStudentCard from './UnpaidStudentCard';
import { unpaidStudentsData } from '@/data/unpaidStudentsData';
export default function UnpaidStudentDetails() {
  return (
    <div className="max-w-full flex flex-col bg-white rounded-2xl p-4 gap-5">
      <h3 className="2xl:text-h3 text-lg font-bold text-[#303972]">Unpaid Student Intuition</h3>

      <div className="flex w-full flex-col gap-4">
        {unpaidStudentsData.map(student => (
          <UnpaidStudentCard key={student.id} studentName={student.name}></UnpaidStudentCard>
        ))}
      </div>
      <DashboardPaginationButton></DashboardPaginationButton>
    </div>
  );
}
