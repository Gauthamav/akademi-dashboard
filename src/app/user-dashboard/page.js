import Navbar from '@/components/Navbar';
import UserContact from '@/components/UserDashboardPage/UserContact';
import UserMessages from '@/components/UserDashboardPage/UserMessages';
import UserProfile from '@/components/UserDashboardPage/UserProfile';
import UserRightBar from '@/components/UserDashboardPage/UserRightBar';

export default function UserDashboard() {
  return (
    <div className="w-full">

      
      <div className='grid w-full xl:grid-cols-[2fr_1fr] grid-cols-1 '>
        <div>
      <Navbar heading={'User Dashboard'} bgColor="#FFFFFF"></Navbar>
        <UserProfile></UserProfile>
        <div className='grid max-w-full gap-x-4 gap-y-8 justify-between w-[96%] place-items-center mx-auto lg:grid-cols-2 grid-cols-1'>
            <UserContact></UserContact>
            <UserMessages></UserMessages>
        </div>

        </div>

        <div className='w-full flex justify-end'>
          <UserRightBar></UserRightBar>
        </div>
      </div>
    </div>
  );
}
