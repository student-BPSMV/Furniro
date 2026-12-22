import React from 'react'

const LandingPage = () => {
  return (
    <div class="relative flex justify-center items-center mt-0 ">
        <img src="/img/lp.webp" alt="Landing Page" class="w-full h-auto "></img>
        <div class="absolute top-25  right-13 text-left bg-[#FFF3E3] h-[450px] w-[648px] rounded-lg pt-13 pl-10 mb-10  font-[sans-serif]">
            <h2 class="text-black tracking-[0.2em] font-bold text-md leading-[3]">New Arrival</h2>
            <h1 class="text-[#B88E2F] text-6xl font-bold">Discover Our <br/> New Collection</h1>
            <p class="text-black text-lg pt-5 font-medium w-[500px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
            <button class="text-white px-18 py-6 mt-10 bg-[#B88E2F] font-bold text-md">BUY NOW</button>
        </div>
    </div>
  )
}

export default LandingPage;