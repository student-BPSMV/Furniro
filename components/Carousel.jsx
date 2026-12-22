import React from 'react'

const Carousel = () => {
  return (
   <>
   <section class="w-full h-[700px] bg-[#FCF8F3] flex gap-10 justify-center items-center">
    <div class="text-left ml-5">
        <h1 class="text-4xl font-extrabold leading-12">50+ Beautiful rooms<br/> inspiration</h1>
        <p class="mt-4 font-semibold text-lg text-gray-600">Our designer already made a lot of beautiful <br/> prototipe of rooms that inspire you</p>
        <button class="px-10 py-3 mt-5 bg-[#B88E2F] text-white font-bold">Explore More</button>
    </div>
    <div>
      <div class="flex justify-center items-center gap-7">
        <div class="relative">
        <img src="/img/imgi_14_room.webp" class="h-150 w-100"></img>
       <div>
         <div class="absolute bottom-6 left-6 px-7 py-6 backdrop-blur-sm bg-white/50">
          <h2 class="text-lg font-medium text-gray-500">01 - Bed Room</h2>
          <h1 class="font-bold text-3xl mt-1">Inner Peace</h1>
        </div>
       </div>
      </div>
      <div>
         <img src="/img/imgi_15_room.webp" class="h-130 w-90"></img>
      </div>
      </div>
    </div>
   </section>
   </>
  )
}

export default Carousel