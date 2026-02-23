import { format } from "date-fns";
import React, { useEffect, useState } from "react";
import { Col, Row, Tab, Tabs } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDispatch, useSelector } from "react-redux";
import SkillToggle from "../../../../components/From/SkillToggle";
import { getTimeSlotAPI } from "../../../../services/slices/sessionSlice";

const ChooseDateTime = (props) => {
  const { values, handleChange, errors, isError, setFieldValue, data } = props;
  const [date, setDate] = useState(values.interview_date ? new Date(values.interview_date) : null);
  const [key, setKey] = useState("Morning");
  const [radioMorning, setRadioMorning] = useState([]);
  const [radioAfternoon, setRadioAfternoon] = useState([]);
  const [radioEvening, setRadioEvening] = useState([]);
  const dispatch = useDispatch();
  const { getTimeSlot } = useSelector((store) => store.session);
  const handleDate = (date) => {

    // const [start, end] = date;
    // setStartDate(start);
    // setEndDate(end);

    setDate(date);
    values.requested_time_slots = [];
    values.interview_date = format(date, "yyyy-MM-dd");
    if (values?.interview_type === "ai_interview") {
      values.requested_time_slots = ["08:00 AM : 08:30 AM", "08:30 AM : 09:00 AM", "09:00 AM : 09:30 AM"];
      setFieldValue("requested_time_slots", ["08:00 AM : 08:30 AM", "08:30 AM : 09:00 AM", "09:00 AM : 09:30 AM"])
    }
  };

  const filter = (timeSlots, currentTime) => (
    timeSlots.filter(slot => {
      const [startTime] = slot.split(' - ');
      const [hours, minutes, period] = startTime.split(/:| /);
      let slotTime = new Date();
      slotTime.setHours(period === 'PM' ? parseInt(hours) + 12 : parseInt(hours), parseInt(minutes), 0);
      return slotTime.getHours() >= currentTime;
    })
  )

  useEffect(() => {
    if (getTimeSlot?.length > 0 && date) {
      let slots = { morning: [], afternoon: [], evening: [] };
      getTimeSlot?.map((item) => {
        let hour = Number(format(new Date(item?.start_time), "HH"));
        if (hour >= 8 && hour <= 11) {
          slots.morning.push(String(format(new Date(item?.start_time), "hh:mm a") + " - " + format(new Date(item?.end_time), "hh:mm a")))
        } else if (hour >= 12 && hour <= 15) {
          slots.afternoon.push(String(format(new Date(item?.start_time), "hh:mm a") + " - " + format(new Date(item?.end_time), "hh:mm a")))
        } else if (hour >= 16 && hour <= 18) {
          slots.evening.push(String(format(new Date(item?.start_time), "hh:mm a") + " - " + format(new Date(item?.end_time), "hh:mm a")))
        }
      })
      if (format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")) {
        let hour = Number(format(new Date(), "HH")) + 1;
        if (slots?.morning) {
          let a = [];
          filter(slots?.morning, hour)?.map((item) => a.push({ label: item, value: item }))
          setRadioMorning(a);
        } if (slots?.afternoon) {
          let a = [];
          filter(slots?.afternoon, hour)?.map((item) => a.push({ label: item, value: item }))
          setRadioAfternoon(a);
        } if (slots?.evening) {
          let a = [];
          filter(slots?.evening, hour)?.map((item) => a.push({ label: item, value: item }))
          setRadioEvening(a);
        }
      } else {
        if (slots?.morning) {
          let a = [];
          slots?.morning?.map((item) => a.push({ label: item, value: item }))
          setRadioMorning(a);
        } if (slots?.afternoon) {
          let a = [];
          slots?.afternoon?.map((item) => a.push({ label: item, value: item }))
          setRadioAfternoon(a);
        } if (slots?.evening) {
          let a = [];
          slots?.evening?.map((item) => a.push({ label: item, value: item }))
          setRadioEvening(a);
        }
      }

    } else {
      setRadioMorning([]);
      setRadioAfternoon([]);
      setRadioEvening([]);
    }
  }, [getTimeSlot])

  useEffect(() => {
    if (date) {
      dispatch(getTimeSlotAPI({
        path: "professionals-time-slot", payload: {
          'professionals_id': values.interviewer_id,
          'professional_type': data?.type === "interview" ? 'interviewer' : data?.type,
          'start_date': format(new Date(date), "yyyy-MM-dd"),
          'end_date': format(new Date(date), "yyyy-MM-dd")
        }
      }))
    }
  }, [date])


  return (
    <div className="choose-datetime-div">
      <div className="choosedate-div">
        <Row>
          <Col md="12">
            <DatePicker
              selected={date}
              // selected={startDate}
              // startDate={startDate}
              // endDate={endDate}
              // selectsRange
              autoComplete="off"
              name="interview_date"
              onChange={(date, e) => {
                // console.log("----date-----", date);
                // console.log("-----e----", e);
                // handleDateChange(date);
                handleChange(e);
                handleDate(date);
              }}
              dateFormat="dd/MM/yyyy"
              // dateFormat="yyyy-MM-dd"

              // showMonthYearPicker
              className="form-control"
              placeholderText="Select Date"
              minDate={new Date(new Date().getFullYear(), new Date().getMonth(), (new Date().getDate()))}
            />

            {(date && values?.interview_type !== "ai_interview") && <>
              <h6 className="mt-5 mb-3 choose-time">Choose 3 time slots</h6>

              <Tabs
                id="controlled-tab-example"
                activeKey={key}
                onSelect={(k) => setKey(k)}
                className="mb-3"
              >
                <Tab eventKey="Morning" title="Morning">
                  <div>
                    {radioMorning?.length > 0 ? <SkillToggle
                      data={radioMorning}
                      name="requested_time_slots"
                      value={values.requested_time_slots}
                      isError={isError("requested_time_slots")}
                    /> : <p>No time slot available</p>}
                  </div>
                </Tab>
                <Tab eventKey="Afternoon" title="Afternoon">
                  <div className="d-flex">
                    {radioAfternoon?.length > 0 ? <SkillToggle
                      data={radioAfternoon}
                      name="requested_time_slots"
                      value={values.requested_time_slots}
                      isError={isError("requested_time_slots")}
                    /> : <p>No time slot available</p>}
                  </div>
                </Tab>
                <Tab eventKey="Evening" title="Evening">
                  <div className="d-flex">
                    {radioEvening?.length > 0 ? <SkillToggle
                      data={radioEvening}
                      name="requested_time_slots"
                      value={values.requested_time_slots}
                      isError={isError("requested_time_slots")}
                    /> : <p>No time slot available</p>}
                  </div>
                </Tab>
              </Tabs>

              <div style={{ marginBottom: "120px" }}>
                <h6 className="my-4 select-time">SELECTED TIME SLOTS</h6>
                {values.requested_time_slots?.map((item, index) => <div className="seleted-time me-2">{item}
                  {/* <span onClick={() => remove(index)}><AiFillCloseCircle /></span> */}
                </div>)}
                {/* {<div className="seleted-time">Time Slot 2</div>}

              <div className="seleted-time">Time Slot 2</div>
              <div className="seleted-time">Time Slot 3</div> */}
              </div>
            </>}
          </Col>
        </Row>
      </div>

    </div>
  );
};

export default ChooseDateTime;
