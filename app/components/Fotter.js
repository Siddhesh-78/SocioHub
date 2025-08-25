import React from "react";

const Footer = () => {
  return (
    <footer className="bg-purple-400 text-white py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} SocietyApp. All rights reserved.</p>
        <div className="mt-2 flex space-x-4 text-sm">
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
          <a href="/terms" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
