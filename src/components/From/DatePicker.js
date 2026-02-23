import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

const DatepickerComponent = (props) => {
  const {
    name,
    values,
    handleChange,
    isError,
    dateFormat,
    label,
    touched,
    errors,
    maxDate,
    minDate,
  } = props;
  const [selectedDate, setSelectedDate] = useState(null);

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    values[name] = format(date, "yyyy/MM/dd");
    if (errors[name]) {
      errors[name] = "";
    }
  };

  const handleKeyDown = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (values[name]) {
      setSelectedDate(new Date(values[name]));
    } else {
      setSelectedDate(null);
    }
  }, [values[name]]);

  return (
    <div className="date-picker-main">
      <div className="form-group">
        {values[name] && <label className="datepicker-label">{label}</label>}
        <DatePicker
          autoComplete="off"
          name={name}
          selected={selectedDate}
          onChange={(date, e) => {
            handleChange(e);
            handleSelectDate(date);
          }}
          dateFormat={dateFormat}
          showMonthYearPicker
          className={`form-control date-control ${isError(name)}`}
          placeholderText={label}
          maxDate={maxDate}
          minDate={minDate}
          onKeyDown={handleKeyDown}
        />
        {touched[name] && errors[name] && (
          <div className="error">{errors[name]}</div>
        )}
      </div>
    </div>
  );
};

export default DatepickerComponent;
