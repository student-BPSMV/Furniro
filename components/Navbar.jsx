import React from 'react'

const Navbar = () => {
  return (
    <header class="text-gray-600 body-font mt-5">
  <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a class="flex title-font font-medium items-center text-gray-900 mb-4 -ml-24 md:mb-0">
     <img src="/img/logo.svg" alt="Logo"></img>
      <span class="ml-3 text-4xl font-bold">Furniro</span>
    </a>
    <nav class="md:ml-auto md:mr-auto flex flex-wrap gap-14 items-center text-lg font-semibold text-black justify-center">
      <a class="mr-5 hover:text-gray-900">Home</a>
      <a class="mr-5 hover:text-gray-900">Shop</a>
      <a class="mr-5 hover:text-gray-900">About</a>
      <a class="mr-5 hover:text-gray-900">Contact</a>
    </nav>

    <div class="flex flex-wrap items-center text-base justify-center gap-12 -mr-10">
       <img src="/img/download.svg" alt="Icon" class="w-7 h-7" />
        <img src="/img/download(10).svg" alt="Download" class="w-7 h-7"></img>
        <img src="/img/download(1).svg" alt="Download" class="w-7 h-7"></img>
        <img src="/img/download(8).svg" alt="Download" class="w-7 h-7"></img>
    </div>
  </div>
</header>
  )
}

export default Navbar