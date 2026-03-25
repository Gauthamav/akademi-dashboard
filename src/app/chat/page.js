import ChatMessages from "@/components/ChatPage/ChatMessage";
import Navbar from "@/components/Navbar";
import ChatProfile from "@/components/ChatPage/ChatProfile";


export default function ChatPage () {
    return(
        <div className="w-full bg-[#F3F4FF] h-full">
     <Navbar heading={'Chat'}></Navbar>
        <div className="w-[96%] max-w-full gap-y-10 mx-auto mt-4 grid-cols-1 grid lg:grid-cols-[380px_5fr] bg-white rounded-[20px] rounded-xl">
             <ChatMessages></ChatMessages>
             <ChatProfile></ChatProfile>
        </div>
        </div>
    )
}