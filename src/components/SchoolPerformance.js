import LineChart from './LineChart';
import Week from './Week';

export default function SchoolPerformance() {
  return (
    <div className="bg-white max-w-full rounded-lg">
      <div className="w-full flex items-center justify-between">
        <h3 className="2xl:text-h3 p-4 md:text-lg text-base font-bold text-[#303972]">School Performance</h3>
        <div className="max-w-[250px] p-4 flex items-center gap-5">
          <Week color="#FCC43E" week="This Week " value="1.245"></Week>
          <Week color="#FB7D5B" week="Last Week " value="1.356"></Week>
        </div>
      </div>
      <LineChart></LineChart>
    </div>
  );
}
