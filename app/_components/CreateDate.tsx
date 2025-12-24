"use client"
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "../context/hooks";
import { DialogComp } from "./Dialog";
import { clearDates } from "../context/dateSlice";


function CreateDate() {
  const dispatch = useAppDispatch();
  const {dates} =useAppSelector(state=>state.dates)
  console.log(dates)
  return (
      <div className="flex justify-center items-center gap-3 mt-5">
      <DialogComp />
      {
        dates.length>0 && (
          <Button className="text-2xl h-auto cursor-pointer" onClick={() => dispatch(clearDates())}>امسح جميع المواعيد</Button>
        )
      }
      </div>
  );
}

export default CreateDate;
