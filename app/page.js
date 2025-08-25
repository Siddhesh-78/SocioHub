"use client";
import Image from "next/image";

export default function Home() {

  const handleclick= ()=>{
    window.location.href="/login"
  }
  return (
    <div className="min-h-screen mt-5 rounded-2xl m-auto w-[80%] bg-purple-100 px-6 py-16 text-center">
      {/* Main Heading */}
      <h2 className="text-4xl font-light text-gray-800">
        Manage Your <span className="text-purple-600">Society</span> Smartly &
        Seamlessly
      </h2>

      {/* Subtext */}
      <p className="text-lg mt-6 text-gray-600">
        From maintenance payments to complaints and notices – everything you
        need to manage your society is just a click away.
      </p>

      {/* Get Started Button */}
     
        <button onClick={handleclick}
          type="button"
          className="text-white cursor-pointer bg-gradient-to-br mt-10 from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
        >
          Get Started
        </button>
     

      {/* Image */}
      <div className="mt-12 max-w-md mx-auto">
        <Image
          src="/society.png" // Ensure your file is named correctly
          alt="Society management illustration"
          width={700}
          height={700}
          className="rounded-lg"
        />
      </div>

      <div className="mt-10 mx-auto">
        <h2 className="text-4xl font-light text-gray-800">
          Manage your society with ease
        </h2>
        <ul className="mt-6 text-lg text-gray-700 text-center ">
          <li>Manage maintenance payments</li>
          <li>Manage notices</li>
          <li>Manage complaints</li>
        </ul>
      </div>
    </div>
  );
}
