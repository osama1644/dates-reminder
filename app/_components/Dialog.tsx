"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DatePicker } from "./DatePicker";
import { useState } from "react";
import { useAppDispatch } from "../context/hooks";
import { addDate } from "../context/dateSlice";
import { toast } from "sonner";

export function DialogComp() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("10:30:00");
  const dispatch = useAppDispatch();
  const handleAppointment = () => {
    if (!title || !date || !time) {
      toast.error("ارجو ملئ جميع الحقول");
      return;
    };

    const appointment = {
      id: Date.now().toString(),
      title,
      date: date.toLocaleDateString(),
      time,
    };
    console.log("FROM DIALOG 👉", appointment);
    dispatch(addDate(appointment));
    toast.success("تم حفظ المعاد بنجاح");
    setTitle("");
  };
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="block w-fit mx-auto  text-2xl h-auto cursor-pointer">
            حدد المعاد
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-106">
          <DialogHeader>
            <DialogTitle>المعاد</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Input
                id="name-1"
                name="name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
     
              <DatePicker
                date={date}
                setDate={setDate}
                time={time}
                setTime={setTime}
              />
         
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">الغاء</Button>
            </DialogClose>
            <Button type="submit" onClick={handleAppointment}>
              حفظ المعاد{" "}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
