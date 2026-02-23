import React, { useState } from "react";
import { FloatingLabel, Form } from "react-bootstrap";
import { ErrorMessage } from "formik";
import { TextError } from "./TextError";

const InputTextArea = ({
  label,
  name,
  type,
  onChange,
  values,
  errors,
  touched,
  value,
  placeholder,
  height
}) => {
  return (
    <div className="form-react-bootstrap">
      <FloatingLabel controlId={name} label={label}>
        <Form.Control
          style={{ height: height ? height : "100px", paddingTop: "12px", paddingBottom: "12px" }}
          as="textarea"
          type={type || "text"}
          name={name}
          placeholder={placeholder || label}
          onChange={onChange}
          value={values?.[name] || value}
          className={
            "py-2 " + errors[name] && touched[name] ? "error-border" : "valid-border"
          }
        />
      </FloatingLabel>

      <ErrorMessage name={name}>
        {msg => <TextError id={name}>{msg}</TextError>}
      </ErrorMessage>
    </div>
  );
};

export default InputTextArea;
