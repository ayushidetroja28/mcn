import React from "react";
import { ErrorMessage, Field } from "formik";
import { TextError } from "./TextError";

const Select = ({ name, label, options, values, value, errors, touched, disabled }) => {

  return (
    <div className="form-react-bootstrap">
      <div className="form-floating">
        <Field
          disabled={disabled}
          as="select"
          name={name}
          id={name}
          value={values[name] || value}
          className={`form-select ${errors[name] && touched[name] ? "error-border" : "valid-border"
            }`}
        >
          <option value="" id="select">Select</option>
          {options.map((option) => (
            <option key={option._id || option.id} id={`${name}_` + option._id || option.id || 0} value={option.name}>
              {option.name}
            </option>
          ))}
        </Field>
        <label className="label-heading" id={name} htmlFor={name}>
          {label}
        </label>
      </div>
      <ErrorMessage name={name}>
        {msg => <TextError id={name}>{msg}</TextError>}
      </ErrorMessage>
    </div >
  );
};

export default Select;
