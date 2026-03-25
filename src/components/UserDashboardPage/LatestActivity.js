export default function LatestActivity({data,activity, index }) {
  const isLast = index === data.length - 1;

  return (
    <div key={activity.id} className="flex gap-4 w-full ">
      <div className="flex flex-col  items-center ">
        <div
          className={`w-[40px] max-w-full  max-h-[40px] h-full
          rounded-full bg-[#C1BBEB]`}></div>
        {!isLast && <div className="w-[2px] h-full bg-[#C1BBEB]"></div>}
      </div>

      <div className="w-full">
   
        <p className=" pb-[4px] pt-[2px] ">
          <span className="  text-sm font-bold" style={{ color: activity.userColor }}>
            {activity.user}
          </span>
          <span className="text-sm pl-1 font-normal text-[#303972]">{activity.action}</span>
          <span className=" text-sm pl-1 font-bold" style={{ color: activity.taskColor }}>
            {activity.task}
          </span>

          {activity?.last ? <span className="text-sm pl-1 font-normal text-[#303972]">{activity.last}</span> : ''}
        </p>
          <p className="text-xs   pb-8 text-[#A098AE] font-normal">{activity.date}</p>
      </div>
    </div>
  );
}
