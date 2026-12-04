'use client'
import Image from 'next/image';
import React from 'react'
import { FaCalendarWeek } from 'react-icons/fa';
import { FaUserGroup } from "react-icons/fa6";
import SearchCard from './SearchCard';
import { searchCardData } from '@/data/data';
import { useAuth } from '@/context/AuthContext';

type SearchValues = {
  location: string;
  startDate: string;
  endDate: string;
  guests: number;
};

type Props = {
  searchValues: SearchValues;
};


const SearchResult = ({ searchValues }: Props) => {

  const getNumberOfDays = () => {
    const start = new Date(searchValues.startDate)
    const end = new Date(searchValues.endDate)

    const timeDiff = end.getTime() - start.getTime()

    const days = timeDiff / (1000 * 60 * 60 * 24)

    return days
  }

  const {isAuthenticated,user} = useAuth()

  return (
    <div>
      {/* image container */}
      <div className='relative'>
        <div className='hidden md:block md:w-full'>
          <Image
            src='/images/searchImg2.png'
            alt=''
            width={1920}
            height={500}
            quality={95}
            className='object-cover [mask-image:linear-gradient(to_right,transparent,black_60%)] md:w-[30%] lg:w-[40%] xl:w-[45%] h-full absolute right-0'
          />
        </div>

        {/* Text container */}
        <div className='w-[80%] mx-auto space-y-4 pt-20'>
          <div>
            <h1 className='text-xl sm:text-3xl font-bold text-blue-950'>Welcome {isAuthenticated ? user?.name : ''}</h1>
            <p className='text-gray-700 mt-1 font-medium sm:text-base text-sm'>Here are your necessary details</p>
          </div>

          {/* Search Details */}
<div className='flex w-fit flex-col gap-3 rounded-sm bg-blue-100 px-2 py-2 lg:flex-row lg:items-center lg:gap-0 lg:divide-x lg:divide-gray-400'>
             <div className='flex items-center space-x-4 px-4 w-fit xl:border-r-1 border-gray-400'>
              <FaCalendarWeek className='text-blue-600 w-4 h-4' />
              <div>
                <p className='text-xs md:text-sm text-gray-700 font-normal'>Location</p>
                <div className='flex gap-2 items-center'>
                  <p className='text-xs md:text-sm font-bold'>{searchValues.location} </p>
                </div>
              </div>
            </div>
            <div className='flex items-center space-x-4 px-4 w-fit xl:border-r-1 border-gray-400'>
              <FaCalendarWeek className='text-blue-600 w-4 h-4' />
              <div>
                <p className='text-xs md:text-sm text-gray-700 font-normal'>Travel Date</p>
                <div className='flex gap-2 items-center'>
                  <p className='text-xs md:text-sm font-bold'>{searchValues.startDate} - {searchValues.endDate} </p>
                  <span className='text-blue-600 text-xs md:text-sm font-bold'>({getNumberOfDays()} Days)</span>
                </div>
              </div>
            </div>

            <div className='flex gap-4 items-center px-4 w-fit'>
              <FaUserGroup className='text-blue-600 w-4 h-4' />
              <div>
                <p className='text-xs md:text-sm text-gray-700 font-normal'>Guests</p>
                <p className='text-xs md:text-sm font-bold'>{searchValues.guests} Guests </p>
              </div>
            </div>
          </div>

          <p className='mt-8 lg:text-sm xl:text-base text-xs font-semibold'>Below are the available options for you to {searchValues.location}. Select one and proceed your booking</p>
        </div>
      </div>

      <div className='w-[80%] mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
        {searchCardData.map((search, index) => (
          <div key={index} data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay={`${index*100}`}>
            <SearchCard data={search} isAuthenticated={isAuthenticated} />
          </div>
        ))}
      </div>

      <div className='w-[80%] mx-auto mt-12 pt-0.5 border-t border-gray-500'></div>
    </div>
  )
}

export default SearchResult