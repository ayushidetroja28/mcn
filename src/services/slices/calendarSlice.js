import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import {
  api,
  calendar,
  project,
  projectIDE,
  uploadFilesURL,
} from "../../axiosCommon";
import { apiUrl } from "../../constants/apiUrl";
import { getDate } from "../../components/Survey/utilities/helpers";
import moment from "moment";

const initialStates = {
  loading: false,
  events: null,
};

const getTime = (data) => {
  let hours = new Date(data).getHours();
  let minutes = new Date(data).getMinutes();
  if (minutes < 10) {
    minutes = "0" + minutes;
  }
  let suffix = "";
  if (hours >= 12) {
    suffix = "PM";
    hours -= 12;
  } else {
    suffix = "AM";
  }
  return `${hours}:${minutes} ${suffix}`;
};

const createEvents = (data) => {
  let events = [];
  for (let event in data) {
    events.push(...data[event]);
  }
  let tmp_arr = [];

  events.forEach((event) => {
    let tmp_obj = {};
    let title = "";
    if (
      event.type === "interview" ||
      event.type === "mentoring" ||
      event.type === "coaching" ||
      event.type === "interviews" ||
      event.type === "coaching_sessions" ||
      event.type === "mentoring_sessions"
    ) {
      if (event.interview_type) {
        tmp_obj.interview_type = event.interview_type
      }
      if (event.time) {
        title = event.time + " " + event.name;
        let dummyTime = event.time.split(" - ");
        let date = moment(event.startDate).format("YYYY-MM-DD");
        let startTime = moment(dummyTime?.[0], "hh:mm a").format('HH:mm:ss');
        let endTime = moment(dummyTime?.[1], "hh:mm a").format('HH:mm:ss');
        tmp_obj.start = new Date(Date.parse(moment(date + ' ' + startTime).format('YYYY-MM-DDTHH:mm:ss')));
        tmp_obj.end = new Date(Date.parse(moment(date + ' ' + endTime).format('YYYY-MM-DDTHH:mm:ss')));
      } else {
        title = event.name;
        tmp_obj.start = new Date(Date.parse(event.startDate));
        let endDate = new Date(Date.parse(event.startDate));
        endDate.setMinutes(endDate.getMinutes() + 30);

        tmp_obj.end = new Date(Date.parse(endDate));
      }

    } else {
      title =
        moment(event.startDate).format("hh:mm a") +
        " - " +
        event.name;
      tmp_obj.start = new Date(Date.parse(moment(event.startDate).format('YYYY-MM-DDTHH:mm:ss')));
      tmp_obj.end = event.endDate ? new Date(Date.parse(moment(event.endDate).format('YYYY-MM-DDTHH:mm:ss'))) : new Date(Date.parse(moment(event.startDate).format('YYYY-MM-DDTHH:mm:ss')));
    }

    tmp_obj.id = event.id;
    tmp_obj.instance_id = event.instance_id;
    tmp_obj.status = event.status ? event.status : null;
    tmp_obj.title = title;
    // tmp_obj.end = event.endDate ? (event.endDate?.includes("00:00:00") ? new Date(Date.parse(moment(event.endDate).format("YYYY-MM-DDT23:59:59"))) : new Date(Date.parse(event.endDate))) : (event.startDate?.includes("00:00:00") ? new Date(Date.parse(moment(event.startDate).format("YYYY-MM-DDT23:59:59"))) : new Date(Date.parse(event.startDate)));
    tmp_obj.allDay = false;
    tmp_obj.type = event.type;
    tmp_arr.push(tmp_obj);
  });
  console.log(tmp_arr);
  return tmp_arr;
};

const createEventsForDashboard = (data) => {
  let events = [];
  for (let event in data) {
    events.push(...data[event]);
  }
  let tmp_arr = [];
  events.forEach((event) => {
    let tmp_obj = {};
    // let title = event.name;
    let title;
    if (event.type === "mentoring" || event.type === "coaching") {
      title = event.type + " Session";
    } else {
      title = event.type + " on " + event.name;
    }
    tmp_obj.id = event.id;
    tmp_obj.title = title;
    tmp_obj.instance_id = event.instance_id;
    tmp_obj.status = event.status ? event.status : null;
    tmp_obj.date = getDate(event.startDate) + " at " + getTime(event.startDate);
    tmp_obj.type = event.type;
    tmp_arr.push(tmp_obj);
  });
  return tmp_arr;
};

/**
 * @param {cleanCalendarStates}
 */
export const cleanCalendarStates = (payload) => async (dispatch) => {
  dispatch(calendarSetState([{ key: "events", value: null }]));
};

/**
 * @param {getEvents}
 */
export const getEvents = (payload) => async (dispatch) => {
  try {
    dispatch(calendarSetState([{ key: "loading", value: true }]));
    const response = await calendar.get("/upcoming_calender_activities");
    let projectCount = response.data.response.projects?.length
      ? response.data.response.projects?.length
      : 0;
    let interviewCount = (response.data.response.interview?.length || response.data.response.interviews?.length)
      ? (response.data.response.interview?.length || response.data.response.interviews?.length)
      : 0;
    let mentorCount = (response.data.response.mentor?.length || response.data.response.mentoring_sessions?.length)
      ? (response.data.response.mentor?.length || response.data.response.mentoring_sessions?.length)
      : 0;
    let coachingCount = (response.data.response.coach?.length || response.data.response.coaching_sessions?.length)
      ? (response.data.response.coach?.length || response.data.response.coaching_sessions?.length)
      : 0;
    let trainingCount = (response.data.response.training?.length || response.data.response.trainings?.length)
      ? (response.data.response.training?.length || response.data.response.trainings?.length)
      : 0;
    let testCount = response.data.response.tests?.length
      ? response.data.response.tests?.length
      : 0;
    let assignmentCount = response.data.response.assignments?.length
      ? response.data.response.assignments?.length
      : 0;
    let events = createEvents(response.data.response);
    let dashboardEvents = createEventsForDashboard(response.data.response);
    dispatch(
      calendarSetState([
        { key: "loading", value: false },
        { key: "events", value: events },
        { key: "dashboardEvents", value: dashboardEvents },
        { key: "projectCount", value: projectCount },
        { key: "interviewCount", value: interviewCount },
        { key: "mentorCount", value: mentorCount },
        { key: "coachingCount", value: coachingCount },
        { key: "trainingCount", value: trainingCount },
        { key: "testCount", value: testCount },
        { key: "assignmentCount", value: assignmentCount },
      ])
    );
    return response;
  } catch (error) {
    dispatch(calendarSetState([{ key: "loading", value: false }]));
  }
};

// ** Create Slice
/**
 * @param {calendarSlice}
 */
const calendarSlice = createSlice({
  name: "calendar",
  initialState: initialStates,
  reducers: {
    calendarSetState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) {
          _.set(state, obj.key, obj.value);
        }
      } else {
        _.set(state, payload.key, payload.value);
      }
    },
  },
});

export const { calendarSetState } = calendarSlice.actions;

const { reducer } = calendarSlice;

export default reducer;
