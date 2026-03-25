
export default function TimeLineCard({ data,activity, index }) {
  const isLast = index === data.length - 1;

  return (
    <div key={activity.id} className="flex gap-5 w-full ">
      <div className="flex flex-col items-center ">
        <div
          className={`w-[16px] ${
            isLast ? 'h-[16px]' : 'h-[18px]'
          } rounded-full bg-white border-4 border-[#4D44B5]`}></div>
        {!isLast && <div className="w-[2px] h-full bg-[#A098AE]"></div>}
      </div>

      <div className="w-full pb-8">
        <p className="text-sm max-w-fit pb-3 sm:pb-0 text-[#A098AE] font-normal">{activity.date}</p>
        <p className="">
          <span className=" max-w-fit text-base pl-1 font-bold" style={{ color: activity.userColor }}>
            {activity.user}
          </span>
          <span className="text-base font-normal pl-1 text-[#303972]">{activity.action}</span>
          <span className="max-w-fit text-base pl-1 font-bold" style={{ color: activity.taskColor }}>
            {activity.task}
          </span>

          {activity?.last ? <span className="text-base font-normal text-[#303972]">{activity.last}</span> : ''}
        </p>
        {activity.images ? (
          <div className='grid md:grid-cols-4 gap-y-4 sm:grid-cols-2 w-full gap-x-4'>
            {activity.images.map(index => (
              <div key={index} className="max-w-[279px] w-full h-[162px] bg-[#C1BBEB] rounded-2xl "></div>
            ))}
          </div>
        ) : (
          ''
        )}
      </div>
    </div>
  );
}
