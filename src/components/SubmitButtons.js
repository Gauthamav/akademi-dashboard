export default function SubmitButtons() {
  return (
    <div className="w-full flex sm:flex-row flex-col  pb-10 items-center gap-4 justify-end">
      <button className="max-w-[170px] w-full h-[60px] rounded-full text-[#4D44B5] sm:text-sm text-xs   border  border-[#4D44B5]   ">Save as Draft</button>
      <button className="max-w-[115px] w-full h-[60px] sm:text-sm text-xs bg-[#4D44B5] text-white rounded-full text-[#4D44B5] ">
       Submit
      </button>
    </div>
  );
}
