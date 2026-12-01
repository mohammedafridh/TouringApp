import Image from 'next/image';
import React from 'react'
import { TiTick } from "react-icons/ti";
import { FaUser } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { MdLuggage } from "react-icons/md";
import { MdAcUnit } from "react-icons/md";
import { BsArrowRightShort } from "react-icons/bs";

type Props = {
    data: {
        id: number;
        vehicleType: string;
        guests: number;
        ratings: number;
        reviews: number;
        pricePerDay: number;
        image: string;
    },
    isAuthenticated: boolean
}

const SearchCard = ({ data, isAuthenticated }: Props) => {
    return (
        <div className='flex flex-col space-y-4 rounded-lg border-1 border-gray-200 pb-4'>
            {/* Image Container */}
            <div className='relative h-[300px]'>
                <div className='bg-black opacity-25 absolute inset-0 rounded-t-lg'></div>
                <div className='flex gap-1 items-center absolute left-2 top-1.5 text-xs font-semibold bg-green-400 p-1 rounded-lg'>
                    <TiTick className='bg-white rounded-full text-green-400' />
                    Most Popular
                </div>
                <Image src={data.image} alt={data.vehicleType} width={500} height={500} className='w-full h-full object-cover overflow-hidden 
        transition-all duration-300 group-hover:scale-110 rounded-t-lg'/>
            </div>

            {/* bottom details container */}
            <div className='flex flex-col space-y-2 px-3'>
                <h1 className='text-base font-bold'>{data.vehicleType}</h1>
                <div className='flex items-center gap-2 text-gray-600 font-normal text-sm'>
                    <FaUser className='text-xs' />
                    <p>Max {data.guests} Guests</p>
                </div>

                <div className='flex items-center gap-2 text-blue-900 font-semibold text-sm'>
                    <FaStar className='text-yellow-500 w-3 h-3 md:w-4 md:h-4' />
                    <p>{data.ratings}</p>
                    <p>({data.reviews} Reviews)</p>
                </div>

                {/* specs */}
                <div className='grid items-center justify-center grid-cols-3 mt-2 gap-4 text-blue-900'>
                    <div className='border-r-1 pr-2 border-gray-200 flex flex-col items-center text-center'>
                        <MdLuggage className='w-6 h-6' />
                        <h1 className='font-semibold text-sm md:text-[11px]'>Large</h1>
                        <p className='text-[10px]'>Luggage Space</p>
                    </div>

                    <div className='border-r-1  pr-2 border-gray-200 flex flex-col items-center text-center'>
                        <MdAcUnit className='w-6 h-6' />
                        <h1 className='font-semibold text-sm md:text-[11px]'>AC</h1>
                        <p className='text-[10px]'>Included</p>
                    </div>

                    <div className='flex  pr-2 flex-col items-center text-center'>
                        <FaUser className='w-6 h-6' />
                        <h1 className='font-semibold text-sm md:text-[11px]'>Professional</h1>
                        <p className='text-[10px]'>Driver</p>
                    </div>
                </div>

                <h1 className='text-center mt-2 font-bold text-base text-blue-600'>${data.pricePerDay} <span className='font-normal'>/ Day</span></h1>

                <button
                    disabled={!isAuthenticated}
                    className='bg-blue-700 hover:bg-blue-900 transition-all duration-200 cursor-pointer flex items-center 
                    text-center justify-center rounded-sm py-1 font-semibold text-white text-sm md:text-[14px]
                     disabled:bg-gray-400 disabled:cursor-not-allowed'>Select Vehicle <BsArrowRightShort className='w-6 h-6' /></button>

                {!isAuthenticated &&
                    <p className='text-xs text-red-600 text-center'>Please Login to proceed!</p>
                }

            </div>
        </div>
    )
}

export default SearchCard