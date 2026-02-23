import { format } from "date-fns";
import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ChooseDate = (props) => {
  const { values, handleChange, errors, isError, setFieldValue } = props;
  const [date, setDate] = useState(null);

  const handleDate = (date) => {
    setDate(date);
    values.requested_time_slots = [];
    values.interview_date = format(date, "yyyy-MM-dd");
    values.requested_time_slots = ["08:00 AM : 08:30 AM", "08:30 AM : 09:00 AM", "09:00 AM : 09:30 AM"];
    setFieldValue("requested_time_slots", ["08:00 AM : 08:30 AM", "08:30 AM : 09:00 AM", "09:00 AM : 09:30 AM"])
  };


  return (
    <div className="choose-datetime-div">
      <div className="choosedate-div">
        <Row>
          <Col md="12">
            <DatePicker
              autoComplete="off"
              name="interview_date"
              selected={date}
              onChange={(date, e) => {
                handleChange(e);
                handleDate(date);
              }}
              dateFormat="dd/MM/yyyy"
              // showMonthYearPicker
              className="form-control"
              placeholderText="Select Date"
              minDate={new Date(new Date().getFullYear(), new Date().getMonth(), (new Date().getDate()))}
            />

          </Col>
        </Row>
      </div>

    </div>
  );
};

export default ChooseDate
;
