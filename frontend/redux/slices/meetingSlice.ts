import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Meeting } from "@/types/meeting";

interface MeetingState {
  meetings: Meeting[];
}

const initialState: MeetingState = {
  meetings: [],
};

const meetingSlice = createSlice({
  name: "meetings",
  initialState,
  reducers: {
    setMeetings(state, action: PayloadAction<Meeting[]>) {
      state.meetings = action.payload;
    },

    addMeeting(state, action: PayloadAction<Meeting>) {
      state.meetings.push(action.payload);
    },
  },
});

export const { setMeetings, addMeeting } = meetingSlice.actions;

export default meetingSlice.reducer;