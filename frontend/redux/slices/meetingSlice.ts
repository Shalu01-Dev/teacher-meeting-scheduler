import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IMeeting } from "@/types/meeting";

interface MeetingState {
  meetings: IMeeting[];
}

const initialState: MeetingState = {
  meetings: [],
};

const meetingSlice = createSlice({
  name: "meetings",
  initialState,
  reducers: {
    setMeetings(state, action: PayloadAction<IMeeting[]>) {
      state.meetings = action.payload;
    },

    addMeeting(state, action: PayloadAction<IMeeting>) {
      state.meetings.push(action.payload);
    },
  },
});

export const { setMeetings, addMeeting } = meetingSlice.actions;

export default meetingSlice.reducer;