import { contactsData } from '@/data/userDashboard-data';
import SearchBar from '../SearchBar';
import ContactCard from './ContactCard';
import ViewMoreButton from '../ViewMoreButton';
import { PositiveIcon } from '@/utils/Icons';

export default function UserContact() {
  return (
    <div className="max-w-full w-full bg-white rounded-xl flex flex-col gap-3 px-3 py-5 sm:p-[32px]">
      <div className='flex  justify-between'>

      <div className="flex flex-col pl-2 gap-[2px] pb-4">
        <h3 className="text-h3 font-bold text-[#303972]">Contacts</h3>
        <p className="text-[#A098AE] font-normal text-sm">
          You have <span className="text-sm font-semibold text-[#303972]">741</span> contacts
        </p>
      </div>

       <div className="w-[50px] h-[50px] flex items-center justify-center rounded-full bg-[#4D44B5]">
                  <PositiveIcon></PositiveIcon>
                </div>
      </div>
      <div className="w-full flex justify-center">
        <div className="border  rounded-full w-full max-w-[350px] h-full border-[#A098AE]">
          <SearchBar></SearchBar>
        </div>
      </div>

      {contactsData.map(user => (
        <ContactCard key={user.id} userName={user.name}></ContactCard>
      ))}
      <div className="pt-5">
        <ViewMoreButton></ViewMoreButton>
      </div>
    </div>
  );
}
