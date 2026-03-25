
import ChatMessageCard from './ChatMessageCard';
import SearchBar from '../SearchBar';
import ViewMoreButton from '../ViewMoreButton';
import { GroupmessagesData, messagesData } from '@/data/userDashboard-data';


export default function ChatMessages() {
  return (
    <div className="max-w-full h-full  w-full bg-white rounded-xl flex flex-col gap-3 px-3 py-5 sm:p-[32px]">
      <div className="flex flex-col pl-2 gap-2 pb-4">
        <h3 className="text-h3 font-bold text-[#303972]">Messages</h3>
      </div>

      <div className="w-full flex justify-center">
        <div className="border  rounded-full w-full max-w-[350px] h-full border-[#A098AE] ">
          <SearchBar></SearchBar>
        </div>
      </div>
      <p className="text-sm pt-4 font-semibold text-[#A098AE]">Groups</p>
      {GroupmessagesData.map(user => (
        <ChatMessageCard
          key={user.id}
          userName={user.name}
          count={user.unreadCount}
          time={user.time}
          bgColor={user.bgColor}
          userMessage={user.message}></ChatMessageCard>
      ))}

      <p className="text-sm pt-4 font-semibold text-[#A098AE]">Chats</p>
      {messagesData.slice(0,3).map(user => (
        <ChatMessageCard
          key={user.id}
          userName={user.name}
          count={user.unreadCount}
          time={user.time}
          userMessage={user.message}></ChatMessageCard>
      ))}
      <div className="pt-5">
        <ViewMoreButton></ViewMoreButton>
      </div>
    </div>
  );
}
