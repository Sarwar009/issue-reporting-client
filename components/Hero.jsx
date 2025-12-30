import React from 'react';
import {PlusIcon, SearchIcon} from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  return (
    <div className="py-3 md:pb-7 text-center items-center">
      <div className="py-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black py-4">
        Real-World Developer Problems & Practical Solutions
      </h1>
        <p className="font-semibold text-xl ">
          Solve bugs faster. Learn from real issues faced by developers.
        </p>
      </div>
      <div className="flex justify-center gap-4 my-6">

        <Link href="" className="relative px-5 py-2 font-medium text-white group">
          <span className="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform translate-x-0 -skew-x-12 bg-purple-500 group-hover:bg-purple-700 group-hover:skew-x-12" />
          <span className="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform skew-x-12 bg-purple-700 group-hover:bg-purple-500 group-hover:-skew-x-12" />

          <span className="absolute bottom-0 left-0 hidden w-10 h-20 transition-all duration-100 ease-out transform -translate-x-8 translate-y-10 bg-purple-600 -rotate-12" />
          <span className="absolute bottom-0 right-0 hidden w-10 h-20 transition-all duration-100 ease-out transform translate-x-10 translate-y-8 bg-purple-400 -rotate-12" />
          <span className="relative items-center flex justify-center gap-3">
            <SearchIcon className="animite-spin" size={18} /> Browse Problem
          </span>
        </Link>

        <Link
          href=""
          className="relative inline-flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all bg-red-500 rounded-xl group hover:bg-red-800"
        >
          <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-red-700 rounded group-hover:-mr-4 group-hover:-mt-4">
            <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white" />
          </span>
          <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-200 ease-in-out delay-200 -translate-x-full translate-y-full bg-red-600 rounded-2xl group-hover:mb-12 group-hover:translate-x-0 hover:bg-red-800" />
          <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-white flex items-center gap-3">
            <PlusIcon className="animite-spin" size={18} /> Report Problem
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Hero;
