import React, { useState } from "react";
import { FloatingLabel, Form } from "react-bootstrap";
import { ErrorMessage } from "formik";
import { TextError } from "./TextError";

const Input = ({
  label,
  name,
  type,
  onChange,
  values,
  errors,
  touched,
  value,
  disabled,
  min,
  max,
}) => {
  // Handle checkbox type
  if (type === "checkbox") {
    const handleCheckboxChange = (e) => {
      // Create a new event with boolean value
      const booleanEvent = {
        ...e,
        target: {
          ...e.target,
          name,
          value: e.target.checked, // Set value to true/false based on checked state
        },
      };
      onChange(booleanEvent); // Call the original onChange with the modified event
    };
    return (
      <div className="form-react-bootstrap">
        <Form.Check
          style={{ textWrap: "nowrap" }}
          type="checkbox"
          id={name}
          name={name}
          label={label}
          onChange={handleCheckboxChange} // Use custom handler
          checked={values[name] ?? value ?? false} // Ensure checked is boolean
          disabled={disabled}
        // className={
        //   errors[name] && touched[name] ? "error-border" : "valid-border"
        // }
        />
        <ErrorMessage name={name}>
          {(msg) => <TextError id={name}>{msg}</TextError>}
        </ErrorMessage>
      </div>
    );
  }

  // Handle other input types (text, number, etc.)
  return (
    <div className="form-react-bootstrap">
      <FloatingLabel id={label} controlId={name} label={label}>
        <Form.Control
          disabled={disabled}
          type={type || "text"}
          name={name}
          placeholder={label}
          onChange={onChange}
          value={values[name] || value}
          className={
            errors[name] && touched[name] ? "error-border" : "valid-border"
          }
          min={min ? min : ""}
          max={max ? max : ""}
        />
      </FloatingLabel>
      <ErrorMessage name={name}>
        {(msg) => <TextError id={name}>{msg}</TextError>}
      </ErrorMessage>
    </div>
  );
};

export default Input;
