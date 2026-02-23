import React from "react";
import { ErrorMessage, Field } from "formik";
import { TextError } from "./TextError";

const SelectData = ({ name, label, options, values, value, errors, touched, disabled, onChange, multiple }) => {

  return (
    <div className="form-react-bootstrap">
      <div className="form-floating">
        <Field
          disabled={disabled}
          as="select"
          name={name}
          id={name}
          value={values[name]?.[0]?.id || ""}
          className={`form-select ${errors[name] && touched[name] ? "error-border" : "valid-border"
            }`}
          multiple={multiple ? multiple : false}
          onChange={(e) => {
            const selectedOption = options.find(
              (option) => option._id == e.target.value
            );
            // Update Formik values with both id and name
            onChange({
              target: {
                name,
                value: selectedOption
                  ? selectedOption?.domain_id ? [{ id: selectedOption._id, name: selectedOption.name, domain_id: selectedOption?.domain_id }] : [{ id: selectedOption._id, name: selectedOption.name }]
                  : { id: "", name: "" },
              },
            });
          }}
        >
          <option value="" id="select">Select</option>
          {options.map((option) => (
            <option key={option._id || option.id} id={`${name}_` + option._id || option.id || 0} value={option._id || option.id}
            >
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

export default SelectData;
