"use client";
import Image from 'next/image'
import img1 from "@/public/dat.png";
import { MdDelete } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../context/hooks";
import { removeDate } from "../context/dateSlice";

function Date() {
    const dispatch = useAppDispatch();
    const dates = useAppSelector((state) => state.dates.dates);
  return (
    <ul className="space-y-4" dir="rtl">
          {dates.map((date) => (
            <li
              key={date.id}
              className="bg-gray-800 p-4 rounded-lg flex justify-between "
            >
              <div className="flex  gap-4">
                <Image
                  src={img1}
                  alt="date image"
                  width={50}
                  height={50}
                  className=" rounded-full self-start"
                />
                <div>
                  <h2 className="text-white text-2xl font-bold">
                    {date.title}
                  </h2>
                  <p className="text-gray-300">{date.date}</p>
                  <p className="text-gray-400">{date.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 *:w-5 *:h-5 *:hover:text-white cursor-pointer transition ">
                <MdDelete onClick={()=>dispatch(removeDate(date))} />
              </div>
            </li>
          ))}
        </ul>
  )
}

export default Date