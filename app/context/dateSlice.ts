import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DateProp } from "../types";
import { initialDates, saveDates } from "./LocalStorage";

interface DateSliceState {
  dates: DateProp[];
}

const initialState: DateSliceState = {
  dates: initialDates(),
};

const dateSlice = createSlice({
  name: "dates",
  initialState,
  reducers: {
    addDate(state, action: PayloadAction<DateProp>) {
      state.dates.push(action.payload);
      saveDates(state.dates);
    },
    removeDate(state,action: PayloadAction<DateProp>) {
      state.dates =state.dates.filter(date=>date.id !==action.payload.id) ;
      saveDates(state.dates);
    }  ,
    clearDates(state) {
      state.dates = [];
      saveDates(state.dates);
    }
  },
});

export const { addDate, removeDate, clearDates } = dateSlice.actions;
export default dateSlice.reducer;
