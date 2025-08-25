import React from 'react'

const page = () => {
  return (
    <>
   <section class="text-gray-700 body-font">
  <div class="container px-5 py-20 mx-auto max-w-5xl">
  
    <div class="flex flex-col text-center w-full mb-12">
      <h1 class="sm:text-4xl text-3xl font-semibold title-font mb-4 text-gray-900">
        About Us
      </h1>
      <p class="lg:w-3/4 mx-auto leading-relaxed text-base text-gray-600">
        Our Society Management App is designed to simplify daily operations 
        like event updates, maintenance tracking, and resident communication. 
        We aim to make apartment living easier and more organized for everyone.
      </p>
    </div>

  
    <div class="flex flex-wrap items-center">
    
      <div class="lg:w-1/2 w-full lg:pr-10 mb-10 lg:mb-0">
        <h2 class="text-2xl font-medium text-gray-800 mb-4">Our Mission</h2>
        <p class="leading-relaxed mb-6">
          To provide societies with a digital platform that improves 
          communication, ensures transparency, and simplifies management.  
        </p>
        <h2 class="text-2xl font-medium text-gray-800 mb-4">Our Story</h2>
        <p class="leading-relaxed">
          We started this project after noticing how much time and effort 
          residents spend on manual society management. With technology, 
          we want to save time, reduce confusion, and bring communities closer.
        </p>
      </div>

   
      <div class="lg:w-1/2 w-full">
        <img 
          class="object-cover object-center rounded-lg shadow-lg" 
          alt="society management" 
          src="/society.png"
        />
      </div>
    </div>
  </div>
</section>

    </>
  )
}

export default page
