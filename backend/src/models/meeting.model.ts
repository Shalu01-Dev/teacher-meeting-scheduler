import mongoose, { Document, Schema } from "mongoose";
import {
  IMeeting,
  MeetingStatus,
  MeetingType,
} from "../interfaces/meeting.interface";

export interface IMeetingDocument extends IMeeting, Document {}

const meetingSchema = new Schema<IMeetingDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    candidateIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    meetingType: {
      type: String,
      enum: Object.values(MeetingType),
      required: true,
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    meetLink: {
      type: String,
      default: "",
    },

    googleEventId: {
      type: String,
      default: "",
    },

    notes: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: Object.values(MeetingStatus),
      default: MeetingStatus.UPCOMING,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IMeetingDocument>(
  "Meeting",
  meetingSchema
);