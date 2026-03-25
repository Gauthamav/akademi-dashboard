import { unpaidStudentsData } from "@/data/unpaidStudentsData";
import ChatMessage from "./ChatMessage";
export default function RightMenuMessages() {
  return (
    <div className="flex flex-col gap-4 ">
      <h3 className="2xl:text-h3 text-xl font-bold text-[#303972]  ">Messages</h3>
       {
        unpaidStudentsData.map((student) => (
            <ChatMessage key={student.id} studentName={student.name}></ChatMessage>
        ))
       }
    </div>
  );
}
