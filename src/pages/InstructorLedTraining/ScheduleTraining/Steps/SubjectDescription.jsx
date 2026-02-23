import { format } from "date-fns";
import { useState } from "react";
import { Col, Row } from "react-bootstrap";
// import { DatePicker } from "rsuite";
import { Input } from "../../../../components";
import closeIcon from "../../../../assets/images/survey/mask@3x.png";
import { Button } from "reactstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const SubjectDescription = (props) => {
  const { values, handleChange, modal, setModal, setFieldValue } = props;
  const [startDate, setDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [allData, setAllData] = useState(values?.participants || []);

  const handleDate = (date) => {
    setDate(date);
    values.scheduled_time = format(date, "yyyy-MM-dd");
    findDuration({ start_date: date, start_time: startTime, end_time: endTime, end_date: endDate })
  };

  const handleEndDate = (date) => {
    setEndDate(date);
    findDuration({ start_date: startDate, start_time: startTime, end_time: endTime, end_date: date })
  };
  const handleStartTime = (date) => {
    setStartTime(date);
    values.start_time = format(date, "hh:mm:ss");

    findDuration({ start_date: startDate, start_time: date, end_time: endTime, end_date: endDate })
  };
  const handleEndTime = (date) => {
    setEndTime(date);
    findDuration({ start_date: startDate, start_time: startTime, end_time: date, end_date: endDate })
  };

  const findDuration = ({ start_date, start_time, end_time, end_date }) => {
    if (start_date && start_time && end_time && end_date) {
      const startDateTime = new Date(
        start_date.getFullYear(),
        start_date.getMonth(),
        start_date.getDate(),
        start_time.getHours(),
        start_time.getMinutes(),
        start_time.getSeconds()
      );
      const endDateTime = new Date(
        end_date.getFullYear(),
        end_date.getMonth(),
        end_date.getDate(),
        end_time.getHours(),
        end_time.getMinutes(),
        end_time.getSeconds()
      );
      const diffInMs = endDateTime - startDateTime;

      const durationInMinutes = Math.floor(diffInMs / (1000 * 60));

      // console.log(durationInMinutes);
      setFieldValue("duration", durationInMinutes)
    }
  }

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }
  const handleKeyDown = () => {
    if (isValidEmail(values.guest)) {
      let a = [...allData];
      a.push(values.guest);
      setAllData(a);
      setFieldValue("participants", a);
      setFieldValue("guest", "");
    }
  };

  const removeParticipants = (index) => {
    let a = [...allData];
    a.splice(index, 1);
    setAllData(a);
    setFieldValue("participants", a);
  }


  return (
    <div className=" ">
      <div className="py-2 new-date-picker exp-addedit-div interview-subject-div">
        <Row>
          <Col md="4">
            <Input
              control="input"
              type="text"
              name="topic"
              label={`Meeting Subject*`}
              value={values.topic}
              onChange={handleChange}
              {...props}
            />
          </Col>
          <Col md="4">
            <Input
              control="input"
              type="text"
              name="email"
              label={`Admin Email*`}
              value={values.email}
              onChange={handleChange}
              {...props}
            />
          </Col>


        </Row>
        <Row>
          <Col md="9" className="d-flex gap-2">
            <DatePicker
              selected={startDate}
              autoComplete="off"
              name="scheduled_time"
              onChange={(date, e) => {
                handleChange(e);
                handleDate(date);
              }}
              dateFormat="dd/MM/yyyy"
              className="form-control"
              placeholderText="Select Start Date"
              minDate={new Date(new Date().getFullYear(), new Date().getMonth(), (new Date().getDate()))}
            />
            <DatePicker
              selected={startTime}
              autoComplete="off"
              name="start_time"
              onChange={(date, e) => {
                // handleChange(date);
                handleStartTime(date);
              }}
              className="form-control"
              placeholderText="Select Start Time"
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={15}
              timeFormat="hh:mm aa"
              dateFormat="hh:mm aa"
              minDate={new Date(new Date().getFullYear(), new Date().getMonth(), (new Date().getDate()))}
            />
            <p className="mt-2 mx-3">to</p>
            <DatePicker
              selected={endTime}
              autoComplete="off"
              // name="scheduled_time"
              onChange={(date, e) => {
                // handleChange(date);
                handleEndTime(date);
              }}
              className="form-control"
              placeholderText="Select End Time"
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={30}
              timeFormat="hh:mm aa"
              dateFormat="hh:mm aa"
              minDate={new Date(new Date().getFullYear(), new Date().getMonth(), (new Date().getDate()))}
            />
            <DatePicker
              selected={endDate}
              autoComplete="off"
              // name="scheduled_time"
              onChange={(date, e) => {
                handleChange(e);
                handleEndDate(date);
              }}
              dateFormat="dd/MM/yyyy"
              className="form-control"
              placeholderText="Select End Date"
              minDate={new Date(new Date().getFullYear(), new Date().getMonth(), (new Date().getDate()))}
            />
          </Col>

          <Col md="3">
            <Input
              disabled
              control="input"
              type="number"
              name="duration"
              label={`Duration in minutes*`}
              value={values.duration}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </Row>
        <Row>
          <Col md="4" className="d-flex gap-2 mt-4">
            <div className="d-flex flex-column w-100">
              <label className="mb-1" style={{ color: "#8f8d8d" }}>Participants*</label>
              <input
                style={{ color: "#212529", fontWeight: "400", border: "1px solid #f4c92f" }}
                className="p-3 "
                control="input"
                type="email"
                name="guest"
                placeholder={`Add participants`}
                value={values.guest}
                onChange={handleChange}
                // onKeyDown={handleKeyDown}
                {...props}
              />

            </div>
            <div className="my-auto">
              <Button disabled={!isValidEmail(values.guest)} size='sm' color='primary' id='profile_photo_take_photo' onClick={() => handleKeyDown()}>ADD</Button>
            </div>
          </Col>
        </Row>

        {values?.participants?.length > 0 && <div className="border border-1 rounded rounded-3 p-3 mt-3">
          <h4 className="header-4">Selected Participants:</h4>
          <hr />
          <Row className="pb-3 px-3 match-height candidate-list-wrapper-container">
            {values?.participants?.map((item, index) => <>
              <Col key={index} sm='6' md="4" lg="3" xl="2" className="mt-2 position-relative">
                <div className="bg-white rounded-2 shadow-sm select-connection">
                  <span className="name single-line-css py-1 px-2 fw-medium">
                    {item}
                  </span>
                  {/* <div className="p-2">
                    <div className="d-flex flex-column justify-content-center align-items-center">
                    </div>
                  </div> */}
                </div>
                <div className="position-absolute cursor-pointer" style={{ right: "6px", top: "-9px" }}>
                  <img
                    className="question-list-close-icon"
                    src={closeIcon}
                    alt="close icon"
                    onClick={() => {
                      removeParticipants(index);
                    }}
                  />

                </div>
              </Col>
            </>)}

          </Row>
        </div>}
      </div>

    </div>
  );
};

export default SubjectDescription;
