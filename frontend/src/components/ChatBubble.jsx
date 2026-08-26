import React from 'react'
import { CgProfile } from "react-icons/cg";
const ChatBubble=({name,content})=> {
    const time =new Date()
console.log(name)
  return (
   
<div className="flex items-start gap-2.5">

<CgProfile/>
  <div className="flex flex-col gap-1 w-full max-w-[320px]">
    <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
      <span className="text-sm font-semibold text-heading text-red-500">{name}</span>
      <span className="text-sm text-body">{time.toLocaleTimeString()}</span>
    </div>
    <div className="flex flex-col leading-1.5 p-4 bg-neutral-secondary-soft rounded-e-base rounded-es-bas">
      <p className="text-sm text-body"> {content}</p>
    </div>
    <span className="text-sm text-body">Delivered</span>
  </div>
  <button id="dropdownMenuIconButton" data-dropdown-toggle="dropdownDots" data-dropdown-placement="bottom-start" className="inline-flex self-center items-center text-body hover:text-heading bg-neutral-primary box-border border border-transparent hover:bg-neutral-tertiary focus:ring-4 focus:ring-neutral-tertiary rounded-base p-1.5 focus:outline-none" type="button">
    <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={3} d="M12 6h.01M12 12h.01M12 18h.01" /></svg>
  </button>
  <div id="dropdownDots" className="z-10 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-40 block hidden">
    <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownMenuIconButton">
      <li>
        <a href="#" className="block w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md">Reply</a>
      </li>
      <li>
        <a href="#" className="block w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md">Forward</a>
      </li>
      <li>
        <a href="#" className="block w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md">Copy</a>
      </li>
      <li>
        <a href="#" className="block w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md">Report</a>
      </li>
      <li>
        <a href="#" className="block w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md">Delete</a>
      </li>
    </ul>
  </div>
</div>
  )
}

export default ChatBubble