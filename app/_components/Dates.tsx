"use client"
import { useAppSelector } from "../context/hooks";
import Date from "./Date";

function Dates() {
  const dates = useAppSelector((state) => state.dates.dates);
  return (
    <div className=" mt-4 border rounded p-3 mx-3 md:mx-6 lg:mx-12">
      {dates.length === 0 ? (
        <p className="text-center text-white text-4xl">لا يوجد لديك مواعيد</p>
      ) : (
        <Date />
        
      )}
    </div>
  );
}

export default Dates;
