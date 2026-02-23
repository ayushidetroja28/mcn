import React, { useEffect, useState } from "react";
import { Col, Row, Form } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

const WorkDuration = (props) => {
  const { values, handleChange, errors, isError, touched } = props;

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleStartDate = (date) => {
    setStartDate(date);
    values.startDate = format(date, "yyyy/MM/dd");
  };

  const handleEndDate = (date) => {
    setEndDate(date);
    values.endDate = format(date, "yyyy/MM/dd");
  };


  const today = endDate || new Date();
  const past = (startDate);

  function calcDate(date1, date2) {
    var diff = Math.floor(date1.getTime() - date2.getTime());
    var day = 1000 * 60 * 60 * 24;

    var days = Math.floor(diff / day);
    var months = Math.floor(days / 31);
    var years = Math.floor(months / 12);

    var message = date2.toDateString();
    message += " was "
    message += days + " days "
    message += months + " months "
    message += years + " years ago \n"
    return (Math.floor(months / 12) > 0 ? Math.floor(months / 12) + " year " : "") + ((months % 12).toFixed(0) > 0 ? (months % 12).toFixed(0) + " months" : "") + "."
  }

  useEffect(() => {
    if (values.isCurrentCompany) {
      setEndDate(null);
      values.endDate = "";
    }
  }, [values.isCurrentCompany]);

  useEffect(() => {
    values?.startDate && setStartDate(new Date(values.startDate));
    values?.endDate && setEndDate(new Date(values.endDate));
  }, []);

  return (
    <div className="work-duration-div py-4">
      <Row>
        <Col>
          <DatePicker
            name="startDate"
            selected={startDate}
            onChange={(date, e) => {
              handleChange(e);
              handleStartDate(date);
            }}
            dateFormat="MMM yyyy"
            showMonthYearPicker
            className={`form-control date-control ${isError("startDate")}`}
            placeholderText="Select start date"
            maxDate={new Date()}
          />
          {touched["startDate"] && errors["startDate"] && (
            <div className="error">{errors["startDate"]}</div>
          )}
        </Col>
        <Col>
          <DatePicker
            name="endDate"
            selected={endDate}
            onChange={(date, e) => {
              handleChange(e);
              handleEndDate(date);
            }}
            dateFormat="MMM yyyy"
            showMonthYearPicker
            className={`form-control date-control ${isError("endDate")}`}
            placeholderText="Select end date"
            disabled={values.isCurrentCompany}
            minDate={startDate}
            maxDate={new Date()}
          />
          {touched["endDate"] && errors["endDate"] && (
            <div className="error">{errors["endDate"]}</div>
          )}
          <Form.Check
            name="isCurrentCompany"
            label="I am currently working here"
            onChange={handleChange}
            id="validationFormik0"
            className="mt-3"
            checked={values.isCurrentCompany}
          />
        </Col>
      </Row>

      <span>
        {past && (values.isCurrentCompany === true ? "You have been working with this organisation for " + calcDate(today, past) : "You worked in this organisation for " + calcDate(today, past))}
      </span>
    </div>
  );
};

export default WorkDuration;
