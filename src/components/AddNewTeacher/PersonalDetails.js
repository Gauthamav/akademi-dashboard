'use client';

import { use, useState } from 'react';

export default function PersonalDetails() {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [numbers, setNumbers] = useState('');
  const [address, setAddress] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthPlace, setBirthPlace] = useState('');

  return (
    <div className="bg-white rounded-2xl pb-10">
      <div className="bg-[#4D44B5]  px-6 py-4 rounded-t-2xl">
        <h3 className="text-h3  text-white font-bold">Personal Details</h3>
      </div>

      <form className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Photo <span className="text-[#303972]">*</span>
            </label>
            <div className=" flex  max-w-[175px] h-[175px] items-center justify-center border-2 border-dashed border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] p-6 text-center text-gray-500">
              <p className="text-xs text-[#A098AE]">Drag and drop or click here to select file</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Date of Birth <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="24 February 1997"
              value={birthDate}
              maxLength={20}
              onChange={e => {
                const inputBirthDate = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                setBirthDate(inputBirthDate);
              }}
              className="w-full border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className=" font-semibold text-base text-[#303972] ">
              Place of Birth <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="Jakarta, Indonesia"
              value={birthPlace}
              maxLength={20}
              onChange={e => {
                const inputBirthPlace = e.target.value.replace(/[^A-Za-z ]/g, '');
                setBirthPlace(inputBirthPlace );
              }}
              className="w-full border border-[#C1BBEB] rounded-md placeholder:text-xs placeholder:text-[#A098AE] px-3 py-2 "
            />
          </div>
        </div>
      </form>
    </div>
  );
}
