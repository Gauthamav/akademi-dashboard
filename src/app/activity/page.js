import TimeLine from "@/components/ActivityPage/Timeline";
import Navbar from "@/components/Navbar";

export default function ActivityPage () {
    return(

        <div className="w-full h-full">
            <Navbar heading={'Notification & Lastest Activity'} bgColor='#F3F4FF'></Navbar>
            <TimeLine></TimeLine>
        </div>
    ) 
}