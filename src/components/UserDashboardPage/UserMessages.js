import SearchBar from "../SearchBar"
import MessageCard from "./MessageCard"
import ViewMoreButton from "../ViewMoreButton"
import { messagesData } from "@/data/userDashboard-data"

export default function UserMessages (){

const length = messagesData.length-1

    return(
          <div className="max-w-full h-full  w-full bg-white rounded-xl flex flex-col gap-3 px-3 py-5 sm:p-[32px]">
              <div className="flex flex-col pl-2 gap-2 pb-4">
                <h3 className="text-h3 font-bold text-[#303972]">Messages</h3>
               
              </div>
              
              <div className="w-full flex justify-center">

              <div className="border  rounded-full w-full max-w-[350px] h-full border-[#A098AE] ">
                <SearchBar></SearchBar>
              </div>
              </div>
        
              {messagesData.map((user,index) => (
                <MessageCard key={user.id} index={index} arrLength={length} userName={user.name} count={user.unreadCount} time={user.time} userMessage={user.message} ></MessageCard>
              ))}
              <div className='pt-5'>
        
              <ViewMoreButton></ViewMoreButton>
              </div>
            </div>
    )
}