import React from "react";
import Select from "react-select";
import "./CustomSelect.styles.scss";

export const CustomSelect = ({
  placeholder,
  field,
  form,
  options,
  isMulti = false,
  name,
  values,
  errors,
  touched,
}) => {
  const onChange = (option) => {
    form.setFieldValue(
      field.name,
      isMulti ? option.map((item) => item.value) : option.value
    );
  };

  const getValue = () => {
    if (options) {
      return isMulti
        ? options.filter((option) => field.value.indexOf(option.value) >= 0)
        : options.find((option) => option.value === field.value);
    } else {
      return isMulti ? [] : "";
    }
  };

  return (
    <Select
      name={field.name}
      value={getValue()}
      onChange={onChange}
      placeholder={placeholder}
      options={options}
      isMulti={isMulti}
      className={`custom-select ${
        errors[name] && touched[name] ? "error-border" : "valid-border"
      }`}
    />
  );
};

export default CustomSelect;
