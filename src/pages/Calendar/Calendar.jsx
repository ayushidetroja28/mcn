import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
// import events from "./events";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./Calendar.css";
import { useCallback, useEffect, useRef, useState } from "react";
import nextArrow from "../../assets/images/survey/next-arrow.png";
import previousArrow from "../../assets/images/survey/previous-arrow.png";
import ActivityCount from "../../components/ActivityCount/ActivityCount";
import { useDispatch } from "react-redux";
import {
  cleanCalendarStates,
  getEvents,
} from "../../services/slices/calendarSlice";
import { useSelector } from "react-redux";
import Loader from "../../components/Loader/Loader";
import dropDown from "../../assets/images/survey/clip-1346-copy-3@3x.png";
import {
  cleanStates,
  getTestInstance,
  setQuestionSet,
} from "../../services/slices/testSlice";
import { useNavigate } from "react-router-dom";
import {
  getProjectDetails,
  getProjectInstance,
  setProjectInstanceId,
} from "../../services/slices/projectSlice";
import {
  getAssignmentDetails,
  getAssignmentInstance,
} from "../../services/slices/assignmentSlice";
import { toast } from "react-toastify";

export default function CalendarComponent() {
  const localizer = momentLocalizer(moment); // or globalizeLocalizer
  const calendarRef = useRef();
  const [activeDate, setActiveDate] = useState("");
  const [view, setView] = useState("Month");
  const dispatch = useDispatch();
  const {
    events,
    loading,
    projectCount,
    interviewCount,
    mentorCount,
    trainingCount,
    assignmentCount,
    testCount,
    coachingCount,
  } = useSelector((state) => state.calendar);
  // const {  loading } = useSelector((state) => state.calendar);
  const [loading_calendar, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(cleanCalendarStates()).then(() => {
      dispatch(getEvents());
    });
  }, []);

  const handleCurrentDate = () => {
    let innerDate = document.querySelectorAll(".rbc-toolbar-label")[0];
    setActiveDate(innerDate?.innerHTML);
  };

  useEffect(() => {
    let month = new Date().getMonth();
    let year = new Date().getFullYear();
    let activeMonth = monthArr[month];
    setActiveDate(activeMonth + " " + year);
  }, []);

  useEffect(() => {
    if (view === "Month") {
      let button = document.querySelectorAll(".rbc-btn-group button");
      button[3]?.click();
    }
    if (view === "Week") {
      let button = document.querySelectorAll(".rbc-btn-group button");
      button[4]?.click();
    }
    if (view === "Day") {
      let button = document.querySelectorAll(".rbc-btn-group button");
      button[5]?.click();
    }
  }, [view]);

  const handlePrevious = () => {
    let button = document.querySelectorAll(".rbc-btn-group button")[1];
    button.click();
  };

  const handleNext = () => {
    let button = document.querySelectorAll(".rbc-btn-group button")[2];
    button.click();
  };
  const eventPropGetter = useCallback(
    (event, start, end, isSelected) => ({
      ...((event.type === "test" || event.type === "tests") && {
        className: "calendar-test-activity-container",
      }),
      ...(event.type === "trainings" && {
        className: "calendar-training-activity-container",
      }),
      ...((event.type === "interview" || event.type === "interviews") && {
        className: "calendar-interview-activity-container",
      }),
      ...((event.type === "coaching" || event.type === "coachings" || event.type === 'coaching_sessions') && {
        className: "calendar-coaching-activity-container",
      }),
      ...((event.type === "mentoring" || event.type === "mentorings" || event.type === 'mentoring_sessions') && {
        className: "calendar-mentoring-activity-container",
      }),
      ...(event.type === "projects" && {
        className: "calendar-project-activity-container",
      }),
      ...((event.type === "assignment" || event.type === "assignments") && {
        className: "calendar-assignment-activity-container",
      }),
    }),
    []
  );

  const monthArr = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
    "January",
  ];

  const dayArr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const createDayDate = (data) => {
    let date = new Date(data[0]).getDate();
    let month = new Date(data[0]).getMonth();
    let year = new Date(data[0]).getFullYear();
    let activeMonth = monthArr[month];
    let day = new Date(data[0]).getDay();
    setActiveDate(date + " " + activeMonth + " " + year + ` (${dayArr[day]})`);
  };

  const createMonthDate = (data) => {
    let date = new Date(data.start).getDate();
    let month_start = new Date(data.start).getMonth();
    let month_end = new Date(data.end).getMonth();
    let month;
    let year_start = new Date(data.start).getFullYear();
    let year_end = new Date(data.end).getFullYear();
    let year;
    if (date === 1) {
      month = monthArr[month_start];
    } else {
      month = monthArr[month_start + 1];
    }
    if (month === "January") {
      year = year_end;
    } else {
      year = year_start;
    }
    if (date === 1) {
      setActiveDate(month + " " + year);
    } else {
      setActiveDate(month + " " + year);
    }
  };

  const createWeekDate = (data) => {
    let date1 = data[0];
    let date2 = data[6];
    let month1 = new Date(date1).getMonth();
    let day1 = new Date(date1).getDate();
    let activeMonth1 = monthArr[month1];
    let month2 = new Date(date2).getMonth();
    let day2 = new Date(date2).getDate();
    let activeMonth2 = monthArr[month2];
    setActiveDate(
      activeMonth1 + " " + day1 + " - " + activeMonth2 + " " + day2
    );
  };

  const getCount = (count) => {
    if (count === 0) {
      return count;
    }
    if (count?.toString().length < 2) {
      return `0${count}`;
    } else {
      return count;
    }
  };

  const handleTest = (id, testId, status) => {
    if (status === 'pending') {
      navigate("/test/test_instructions/" + testId + "/" + id);
    } else if (status === 'Processing') {
      toast.info("We are evaluating your test!")
      // navigate("/attempted_test")
    } else if (status === 'done') {
      navigate("/attempted_test/results/" + id);
    }
  };

  const handleProject = (id, projectId, status) => {
    setLoading(true);
    if (status === "pending" || status === "Assign") {
      dispatch(getProjectDetails(projectId)).then((res) => {
        dispatch(setProjectInstanceId(id)).then((res) => {
          if (projectId && id) {
            navigate(`/my_projects/view_project/${projectId}/${id}`);
          } else {
            toast.error("Project id or instance id missing!")
          }
        })
      });
    } else if (status === 'Ongoing') {
      dispatch(getProjectInstance(id)).then((res) => {
        if (projectId && id) {
          navigate(`/my_projects/view_project/submit/${projectId}/${id}`);
        } else {
          toast.error("Project id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (projectId && id) {
        navigate(`/my_projects/past_submitted_project/${id}`);
      } else {
        toast.error("Project id or instance id missing!")
      }
    }
  };
  const handleAssignment = (id, assignmentId, status) => {
    setLoading(true);
    if (status === "pending" || status === "Assign") {
      dispatch(getAssignmentDetails(assignmentId)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Ongoing') {
      dispatch(getAssignmentInstance(id)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/submit/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (id) {
        navigate(`/my_assignments/past_submitted_assignment/${id}`);
      } else {
        toast.error("Assignment id or instance id missing!")
      }
    }
  };
  const handleInterview = (interviewId, interview_type, status) => {
    if (interview_type === "ai_interview") {
      if (status === 'done') {
        navigate(`/interview/past/details/${interviewId}`)
      } else if (status === 'accept') {
        navigate(`/interview/start-ai/${interviewId}`);
      } else {
        navigate(`/interview/overview`);
      }
    } else if (interview_type === "normal") {
      if (status === 'done') {
        navigate(`/interview/past/details/${interviewId}`)
      } else if (status === 'accept') {
        navigate(`/interview/start/${interviewId}`);
      } else {
        navigate(`/interview/overview`);
      }
    } else if (interview_type === "resume_evaluation") {
      if (status === 'done') {
        navigate(`/interview/past/details/${interviewId}`)
      } else if (status === 'accept') {
        navigate(`/resume_interview/instruction/${interviewId}`);
      } else {
        navigate(`/interview/overview`);
      }

    }
  };
  const handleMentoring = (mentoringId, status) => {
    if (status === 'done') {
      navigate(`/mentor/past/details/${mentoringId}`)
    } else if (status === 'accept') {
      navigate(`/mentor/start/${mentoringId}`);
    } else {
      navigate(`/mentor/overview`);
    }
  };
  const handleCoaching = (coachingId, status) => {
    if (status === 'done') {
      navigate(`/coach/past/details/${coachingId}`)
    } else if (status === 'accept') {
      navigate(`/coach/start/${coachingId}`);
    } else {
      navigate(`/coach/overview`);
    }
  };

  const onClick = (event) => {
    if (event.type === "trainings") {
      if (event.status === 'done') {
        navigate(`/completed_trainings`);
      } else if (event.status === 'pending') {
        event?.instance_id ? navigate(`/trainings_in_progress/resume?id=${event.instance_id}`) : navigate(`/training_overview/start?id=${event.id}`);
      } else if (event.status === 'ongoing') {
        navigate(`/trainings_in_progress/resume?id=${event.instance_id}`);
      } else {
        navigate(`/training_overview/trainings`);
      }
    }
    if (event.type === "interview" || event.type === "interviews") {
      let status = event.status;
      handleInterview(event.id, event.interview_type, status);
    }
    if (event.type === "test" || event.type === "tests") {
      let id = event.instance_id;
      let testId = event.id;
      let status = event.status;
      handleTest(id, testId, status);
    }
    if (event.type === "mentoring" || event.type === "mentorings" || event.type === 'mentoring_sessions') {
      let mentoringId = event.id;
      let status = event.status;
      handleMentoring(mentoringId, status);
    }
    if (event.type === "coaching" || event.type === "coachings" || event.type === 'coaching_sessions') {
      let coachingId = event.id;
      let status = event.status;
      handleCoaching(coachingId, status);
    }
    if (event.type === "projects") {
      let id = event.instance_id;
      let projectId = event.id;
      let status = event.status;
      handleProject(id, projectId, status);
    }
    if (event.type === "assignment" || event.type === 'assignments') {
      let id = event.instance_id;
      let assignmentId = event.id;
      let status = event.status;
      handleAssignment(id, assignmentId, status);
    }
  };

  return (
    <div className="calendar-main-container">
      {loading_calendar && <Loader />}
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="calendar-header-container">
            <h1 className="header-1 calendar-header-title">
              Activity Calender
            </h1>
            <div className="calendar-active-date-container">
              <img
                src={previousArrow}
                alt="previousarrow"
                className="calendar-next-arrow calendar-arrow-image"
                onClick={handlePrevious}
              />
              <h1 className="header-2 calendar-active-date-text">
                {activeDate}
              </h1>
              <img
                src={nextArrow}
                alt="nextarrow"
                className="calendar-next-arrow calendar-arrow-image"
                onClick={handleNext}
              />
            </div>
          </div>
          <div className="calendar-wrapper">
            <div className="calendar-wrapper-activity-count-container">
              <ActivityCount
                type="test"
                count={getCount(testCount)}
                title="Test"
              />
              <ActivityCount
                type="trainings"
                count={getCount(trainingCount)}
                title="Training"
              />
              <ActivityCount
                type="interview"
                count={getCount(interviewCount)}
                title="Interview"
              />
              <ActivityCount
                type="coaching"
                count={getCount(coachingCount)}
                title="Coaching Session"
              />
              <ActivityCount
                type="mentoring"
                count={getCount(mentorCount)}
                title="Mentoring Session"
              />
              <ActivityCount
                type="projects"
                count={getCount(projectCount)}
                title="Project"
              />
              <ActivityCount
                type="assignment"
                count={getCount(assignmentCount)}
                title="Assignment"
              />
            </div>
            {events && (
              <div className="calendar-sub-wrapper" style={{ width: `${window.innerWidth - 240}px` }}>
                <div className="calendar-view-selector-container">
                  <div className="home-drop-down-wrapper">
                    <div className="home-drop-down-container">
                      <small className="text-tiny-normal home-drop-down-sort-by">
                        View:{" "}
                        <p className="home-drop-down-entity text-tiny-bold my-surveys-drop-down-text">
                          {view}
                        </p>
                      </small>
                      <img
                        src={dropDown}
                        className="home-drop-down-sort-by-image"
                        alt="dummy"
                      />
                    </div>
                    <div className="home-drop-down-options">
                      <div className="home-drop-down-option">
                        <p
                          className="mont-reg-09"
                          onClick={() => setView("Month")}
                        >
                          Month
                        </p>
                      </div>
                      <div className="home-drop-down-option">
                        <p
                          className="mont-reg-09"
                          onClick={() => setView("Week")}
                        >
                          Week
                        </p>
                      </div>
                      <div className="home-drop-down-option">
                        <p
                          className="mont-reg-09"
                          onClick={() => setView("Day")}
                        >
                          Day
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <Calendar
                  defaultDate={new Date()}
                  localizer={localizer}
                  events={JSON.parse(JSON.stringify(events))}
                  eventPropGetter={eventPropGetter}
                  startAccessor={(event) => {
                    return new Date(event.start);
                  }}
                  endAccessor={(event) => {
                    return new Date(event.end);
                  }}
                  onSelectEvent={(data) => onClick(data)}
                  popup
                  ref={calendarRef}
                  onRangeChange={(data, range) => {
                    if (range) {
                      if (range === "month") {
                        createMonthDate(data);
                      }
                      if (range === "week") {
                        createWeekDate(data);
                      }
                      if (range === "day") {
                        createDayDate(data);
                      }
                    }
                    if (view === "Week") {
                      createWeekDate(data);
                    }
                    if (view === "Month") {
                      createMonthDate(data);
                    }
                    if (view === "Day") {
                      createDayDate(data);
                    }
                  }}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
