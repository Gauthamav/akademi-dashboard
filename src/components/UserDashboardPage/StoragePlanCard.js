import { DottedIcon, RectangleRingRed, RectangleRingYellow } from "@/utils/Icons";

export default function StoragePlanCard() {
  return (
    <div className="relative rounded-xl p-[32px] bg-[linear-gradient(178.76deg,#4D44B5_-47.98%,#303972_163.51%)] flex text-white  flex-col gap-4 max-w-full xl:w-full w-full ">
      
      <div className="pb-2 relative flex flex-col z-50 gap-1">
        <p className="text-base font-normal">Your Plan</p>
        <h2 className="text-h2 font-bold ">Free</h2>
      </div>
      <ol className="flex list-disc relative z-30 pl-[15px] flex-col gap-3">
        <li className="text-base font-semibold ">50 GB Storage</li>
        <li className="text-base font-semibold ">Limited Features</li>
      </ol>

      <p className="text-sm relative z-10 font-normal pb-7 max-w-[322px]">Upgrade to Premium Plan to get more Features & Storage memory </p>
            <button className="max-w-[140px] relative h-[37px] z-10 w-full rounded-full text-sm bg-[#FFFFFF] text- font-semibold text-[#303972] flex items-center justify-center">Upgrade Plan</button>
      <div className="absolute top-[32px] right-[32px]">
        <DottedIcon ></DottedIcon>
      </div>
       <div className="absolute bottom-0 z-1 right-0">
        <RectangleRingYellow></RectangleRingYellow>
      </div>
        <div className="absolute bottom-0  right-3">
       <RectangleRingRed></RectangleRingRed>
      </div>
    </div>
  );
}
