import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";

import { Input, Select } from "../../../../components";
import { collegeAPI, universityAPI } from "../../../../services/slices/authSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { allCountryList } from "../../../../utils/utils";
import DatepickerComponent from "../../../../components/From/DatePicker";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const UniversityCollege = (props) => {
  const { values, handleChange, errors, isError, touched, setFieldValue, index } = props;

  const [option, setOption] = useState([]);
  const [option1, setOption1] = useState([]);
  const [country, setCountry] = useState([]);

  const { candidateProfileData } = useSelector((state) => state.auth);
  const country_code = candidateProfileData?.country_code || localStorage.getItem("country_code") || "in";

  useEffect(() => {
    try {
      var getCountryNames = new Intl.DisplayNames(['en'], { type: 'region' });
      !values.country && setFieldValue("country", getCountryNames.of(country_code?.toUpperCase()));
    } catch (error) {
      console.error("Intl.DisplayNames is not supported", error);
    }
    allCountryList(setCountry)
  }, [])

  const [startDate, setStartDate] = useState(values?.education?.[index]?.completion_year ? new Date(values?.education?.[index]?.completion_year) : null);

  const handleStartDate = (date) => {
    setStartDate(date);
    values.education[index].completion_year = date ? format(date, "yyyy") : '';
  };


  return (
    <div className="role-course-div edu-flot-label d-flex flex-column justify-content-center align-items-center">
      <Select
        // disabled={values.choose_location === "India" ? true : false}
        name={`education[${index}].country`}
        label="Country of Study*"
        value={values?.education?.[index]?.country}
        options={country}
        onChange={handleChange}
        {...props}
      />
      <Input
        control="input"
        type="text"
        name={`education[${index}].university`}
        label="University Name*"
        value={values?.education?.[index]?.university}
        onChange={handleChange}
        {...props}
      />
      <Input
        control="input"
        type="text"
        name={`education[${index}].college`}
        label="College/Institution Name*"
        value={values?.education?.[index]?.college}
        onChange={handleChange}
        {...props}
      />
      <div style={{ marginTop: "-30px" }} className="w-100 d-flex justify-content-center align-items-center">
        <div className="d-flex flex-column form-react-bootstrap w-100">
          <label className="edu-label" id="university" for="university">Completion Year*</label>
          <DatePicker
            id={`profile_eduction_completion_year`}
            name="completion_year"
            label="Completion Year*"
            selected={startDate}
            onChange={(date, e) => {
              handleChange(e);
              handleStartDate(date);
            }}
            dateFormat="yyyy"
            showYearPicker
            className={`form-control date-control ${isError("startDate")}`}
            placeholderText="Select Completion Year"
          // maxDate={new Date()}
          />
          {touched?.education?.[index]?.["completion_year"] && errors?.education?.[index]?.["completion_year"] && (
            <div className="error" id="completionYear_error">{errors?.education?.[index]?.["completion_year"]}</div>
          )}

        </div>
      </div>

    </div>
  );
};

export default UniversityCollege;
