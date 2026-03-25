'use client';
import { useState } from 'react';

export default function NewStudentDetails() {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [numbers, setNumbers] = useState('');
  const [address, setAddress] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  return (
    <div className="w-full max-w-full mx-auto bg-white rounded-2xl ">
      <div className="bg-[#4D44B5] text-white font-bold text-h3 px-6 py-4 rounded-t-2xl">Student Details</div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-[1fr_4fr] gap-6">
        <div>
          <label className="block font-semibold text-[#303972] mb-2">
            Photo <span className="text-[#303972]">*</span>
          </label>
          <div className="border-2 border-dashed border-[#C1BBEB] rounded-md w-[175px] h-[175px] flex flex-col items-center justify-center text-sm text-[#A098AE] text-center">
            <p className="text-xs">Drag and drop or</p>
            <p className="text-xs">click here to select file</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 g gap-4 w-full">
          <div className="flex flex-col ">
            <label className="font-semibold text-[#303972] mb-2">First Name *</label>
            <input
              type="text"
              placeholder="Samantha"
              value={name}
              maxLength={50}
              onChange={e => {
                const inputName = e.target.value.replace(/[^A-Za-z ]/g, '');
                setName(inputName);
              }}
              className="border border-[#C1BBEB] rounded-md px-3 py-2 placeholder-[#A098AE] placeholder:text-xs"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-[#303972] mb-2">Last Name *</label>
            <input
              type="text"
              placeholder="William"
              value={lastName}
              maxLength={50}
              onChange={e => {
                const inputLastName = e.target.value.replace(/[^A-Za-z ]/g, '');
                setLastName(inputLastName);
              }}
              className="border border-[#C1BBEB] rounded-md px-3 py-2 placeholder-[#A098AE] placeholder:text-xs"
            />
          </div>

          <div className="flex flex-col md:col-span-1">
            <label className="font-semibold text-[#303972] mb-2">Date & Place of Birth *</label>
            <div className="flex md:flex-row flex-col gap-3">
              <input
                type="text"
                placeholder="24 Februari 1997"
                value={birthDate}
                maxLength={20}
                onChange={e => {
                  const inputBirthDate = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                  setBirthDate(inputBirthDate);
                }}
                className="border border-[#C1BBEB] rounded-md px-3 py-2 w-1/2 placeholder-[#A098AE] placeholder:text-xs"
              />
              <input
                type="text"
                placeholder="Jakarta"
                value={birthPlace}
                maxLength={20}
                onChange={e => {
                  const inputBirthPlace = e.target.value.replace(/[^A-Za-z ]/g, '');
                  setBirthPlace(inputBirthPlace);
                }}
                className="border border-[#C1BBEB] rounded-md px-3 py-2 w-1/2 placeholder-[#A098AE] placeholder:text-xs"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-[#303972] mb-2">Parent Name *</label>
            <input
              type="text"
              placeholder="Mana William"
              value={parentName}
              maxLength={50}
              onChange={e => {
                const inputParentName = e.target.value.replace(/[^A-Za-z ]/g, '');
                setParentName(inputParentName);
              }}
              className="border border-[#C1BBEB] rounded-md px-3 py-2 placeholder-[#A098AE] placeholder:text-xs"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-[#303972] mb-2">Email *</label>
            <input
              type="email"
              placeholder="william@mail.com"
              value={email}
              maxLength={50}
              onChange={e => {
                const inputEmail = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                setEmail(inputEmail);
              }}
              className="border border-[#C1BBEB] rounded-md px-3 py-2 placeholder-[#A098AE] placeholder:text-xs"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-[#303972] mb-2">Phone *</label>
            <input
              type="text"
              placeholder="+1234567890"
              value={numbers}
              maxLength={20}
              onChange={e => {
                const inputNumbers = e.target.value.replace(/[^0-9]/g, '');
                setNumbers(inputNumbers);
              }}
              className="border border-[#C1BBEB] rounded-md px-3 py-2 placeholder-[#A098AE] placeholder:text-xs"
            />
          </div>

          <div className=" flex flex-col">
            <label className="font-semibold text-[#303972] mb-2">Address *</label>
            <textarea
              placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua..."
              rows="4"
              value={address}
              maxLength={70}
              onChange={e => {
                const inputAddress = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                setAddress(inputAddress);
              }}
              className="border border-[#C1BBEB] rounded-md px-3 py-2 placeholder-[#A098AE] placeholder:text-xs"
            />
            <div className="text-right text-xs text-[#A098AE] mt-1">0/2000</div>
          </div>
        </div>
      </div>
    </div>
  );
}
