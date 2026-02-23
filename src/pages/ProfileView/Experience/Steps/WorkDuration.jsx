import React, { useEffect, useState } from "react";
import { Col, Row, Form } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

const WorkDuration = (props) => {
  const { values, handleChange, errors, isError, touched, index } = props;

  const [start_date, setStartDate] = useState(null);
  const [end_date, setEndDate] = useState(null);

  const handleStartDate = (date) => {
    setStartDate(date);
    values.experience[index].start_date = date ? format(date, "yyyy/MM/dd") : '';
  };

  const handleEndDate = (date) => {
    setEndDate(date);
    values.experience[index].end_date = date ? format(date, "yyyy/MM/dd") : '';
  };

  const today = end_date || new Date();
  const past = (start_date);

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
    if (values?.experience?.[index]?.is_current_company) {
      setEndDate(null);
      values.experience[index].end_date = "";
    }
  }, [values?.experience?.[index]?.is_current_company]);

  useEffect(() => {
    values?.experience?.[index]?.start_date && setStartDate(new Date(values.experience[index].start_date));
    values?.experience?.[index]?.end_date && setEndDate(new Date(values.experience[index].end_date));
  }, []);

  return (
    <div className="work-duration-div d-flex flex-column justify-content-center align-items-center">

      <div className="d-flex flex-column form-react-bootstrap">
        <label style={{ fontSize: "14px", color: "#8f8d8d" }}>Start Date*</label>
        <DatePicker
          id="start_date"
          name={`experience[${index}].start_date`}
          selected={start_date}
          onChange={(date, e) => {
            handleChange(e);
            handleStartDate(date);
          }}
          dateFormat="MMM yyyy"
          showMonthYearPicker
          className={`form-control date-control ${isError("start_date")}`}
          placeholderText="Select start date"
          maxDate={new Date()}
        />
        {touched?.experience?.[index]?.["start_date"] && errors?.experience?.[index]?.["start_date"] && (
          <div className="error" id="start_date_error">{errors?.experience?.[index]?.["start_date"]}</div>
        )}
      </div>
      <div className="d-flex flex-column form-react-bootstrap">
        <label style={{ fontSize: "14px", color: "#8f8d8d" }}>End Date</label>
        <DatePicker
          id="end_date"
          name={`experience[${index}].end_date`}
          selected={end_date}
          onChange={(date, e) => {
            handleChange(e);
            handleEndDate(date);
          }}
          dateFormat="MMM yyyy"
          showMonthYearPicker
          className={`form-control date-control ${isError("end_date")}`}
          placeholderText="Select end date"
          disabled={values?.experience?.[index]?.is_current_company}
          minDate={start_date}
          maxDate={new Date()}
        />
        {touched?.experience?.[index]?.["end_date"] && errors?.experience?.[index]?.["end_date"] && (
          <div id="end_date_error" className="error">{errors?.experience?.[index]?.["end_date"]}</div>
        )}
        <Form.Check
          name={`experience[${index}].is_current_company`}
          label="I am currently working here"
          onChange={handleChange}
          id="validationFormik0"
          className="mt-3"
          checked={values?.experience?.[index]?.is_current_company}
        />
        <span id="current_company_text" style={{ maxWidth: "500px" }}>
          {past && (values?.experience?.[index]?.is_current_company === true ? "You have been working with this organisation for " + calcDate(today, past) : "You worked in this organisation for " + calcDate(today, past))}
        </span>


      </div>

    </div>
  );
};

export default WorkDuration;
