'use client';
import { useState } from 'react';
export default function ParentDetails() {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [numbers, setNumbers] = useState('');
  const [address, setAddress] = useState('');
  return (
    <div className="w-full bg-white flex flex-col pb-5  gap-8 h-full">
      <div className="w-full h-[60px] flex pl-4  items-center rounded-t-2xl justify-start bg-[#4D44B5] ">
        <h3 className="text-h3 text-white font-bold">Parent Details</h3>
      </div>
      <div className="p-4">
        <div className="grid lg:grid-cols-2 gap-x-5 gap-y-4 w-full h-full">
          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              First Name <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="Maria"
              value={name}
              maxLength={50}
              onChange={e => {
                const inputName = e.target.value.replace(/[^A-Za-z ]/g, '');
                setName(inputName);
              }}
              className="w-full border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Last Name <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="Historia"
              value={lastName}
              maxLength={50}
              onChange={e => {
                const inputLastName = e.target.value.replace(/[^A-Za-z ]/g, '');
                setLastName(inputLastName);
              }}
              className="w-full border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Email <span className="text-[#303972]">*</span>
            </label>
            <input
              type="email"
              placeholder="Historia@mail.com"
              value={email}
              maxLength={50}
              onChange={e => {
                const inputEmail = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                setEmail(inputEmail);
              }}
              className="w-full border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Phone <span className="text-[#303972]">*</span>
            </label>
            <input
              type="tel"
              placeholder="+1234567890"
              value={numbers}
              maxLength={20}
              onChange={e => {
                const inputNumbers = e.target.value.replace(/[^0-9]/g, '');
                setNumbers(inputNumbers);
              }}
              className="w-full border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Address <span className="text-[#303972]">*</span>
            </label>
            <textarea
              placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
              value={address}
              maxLength={70}
              onChange={e => {
                const inputAddress = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                setAddress(inputAddress);
              }}
              className="w-full h-[175px] border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "></textarea>
            <div className="text-right text-xs text-[#A098AE]">0/2000</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <input type="radio" className="w-4 h-4  cursor-pointer" />
              <label className="ml-3 text-sm font-medium text-gray-700 cursor-pointer">Debit</label>
            </div>

            <div className="flex items-center">
              <input type="radio" className="w-4 h-4  cursor-pointer" />
              <label className="ml-3 text-sm font-medium text-gray-700 cursor-pointer">Cash</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
