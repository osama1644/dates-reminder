import { DateProp } from "../types";

export const initialDates = (): DateProp[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem("dates");
  return data ? JSON.parse(data) : [];
};
export const saveDates = (dates: DateProp[]) => {
  localStorage.setItem("dates", JSON.stringify(dates));
};
