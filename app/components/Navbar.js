"use client";
import React from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  // if (session) {
  //   return (
  //     <>
  //       <button onClick={() => signOut()}>Sign out</button>
  //     </>
  //   );
  // }

  return (
    <nav className="bg-purple-50 border-b border-purple-200 px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="text-xl font-semibold text-purple-600">
        Society<span className="text-gray-800">App</span>
      </div>

      {/* Nav Items */}
      <ul className="flex space-x-4 text-sm font-medium text-black items-center">
        <li>
          <Link href="/">
            <span className="hover:text-purple-800 transition-colors cursor-pointer">
              Home
            </span>
          </Link>
        </li>
        <li>
          <Link href="/about">
            <span className="hover:text-purple-800 transition-colors cursor-pointer">
              About
            </span>
          </Link>
        </li>
        <li>
          <Link href="/contact">
            <span className="hover:text-purple-800 transition-colors cursor-pointer">
              Contact
            </span>
          </Link>
        </li>
        <li>
          <Link href="/admin">
            <span className="hover:text-purple-800 transition-colors cursor-pointer">
              Admin
            </span>
          </Link>
        </li>

        {session ? (
          <>
              <li className="text-gray-700 text-sm">
                <span className="hover:text-purple-800 transition-colors cursor-pointer">
                  Signed in as {session.user.email}
                </span>
              </li>
            
            <li>
              <Link href={"/login"}>
              <button 
                onClick={() => signOut()}                
                className="text-white bg-red-500 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2 transition"
              >
                Sign out
              </button>
              </Link>
            </li>
          </>
        ) : (
          <Link href="/login">
            <li>
              <button
                // onClick={() => signIn()}
                className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 transition"
              >
                <span className="hover:text-purple-800 transition-colors cursor-pointer">
                  Login
                </span>
              </button>
            </li>
          </Link>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
