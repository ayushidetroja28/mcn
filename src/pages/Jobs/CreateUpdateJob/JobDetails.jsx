import { useEffect, useState } from "react";
// import "./createSurvey.css";
import { format } from "date-fns";
import { Col, Row } from "reactstrap";
import { Input, Select } from '../../../components';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import LocationBox from "./LocationBox";

export default function JobDetails(props) {
  const { values, handleChange, formik, touched, errors, isError, setFieldValue } = props;


  const [selectedLocation, setSelectedLocation] = useState(values?.location || []);

  useEffect(() => {
    if (values?.location?.length > 0) {
      setSelectedLocation(values?.location);
    }
  }, [values?.location])

  const [expiry_date, setExpiryDate] = useState(null);

  const handleStartDate = (date) => {
    setExpiryDate(date);
    values.expiry_date = date ? format(date, "yyyy-MM-dd") : '';
  };

  useEffect(() => {
    values?.expiry_date && setExpiryDate(new Date(values.expiry_date));
  }, [values.expiry_date]);

  return (
    <div style={{ marginBottom: "0rem" }} className='rounded rounded-3 border border-2 p-4 mt-3'>
      <div className='pb-4'>
        <div className='header-2 border-bottom border-bottom-4'>
          Company and Job Position Details
        </div>
      </div>

      <Row className="mt-2">
        <Col sm='12' md='6'>
          <Select
            name="job_type"
            label="Job Type"
            values={values?.job_type}
            options={[
              { _id: 0, optValue: "on-site", name: "on-site" },
              { _id: 1, optValue: "hybrid", name: "hybrid" },
              { _id: 2, optValue: "remote", name: "remote" },
            ]}
            onChange={handleChange}
            style={{
              background: formik?.Select ? "lightpink" : "white",
            }}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Input
            type="number"
            name="positions"
            label="No of Positions*"
            value={values.positions}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Select
            name="employment_type"
            label="Employment Type"
            values={values?.employment_type}
            options={[
              { _id: 0, optValue: "Full Time", name: "Full Time" },
            ]}
            onChange={handleChange}
            style={{
              background: formik?.Select ? "lightpink" : "white",
            }}
            {...props}
          />
        </Col>

        <Col sm='12' md='6'>
          <Input
            type="number"
            name="notice_period"
            label="Candidate Notice Period(days)*"
            value={values.notice_period}
            onChange={handleChange}
            {...props}
          />
        </Col>

        <Col sm='12' md='6'>
          <div className="d-flex flex-column new-date-picker">
            <label style={{ fontSize: "14px", color: "#8f8d8d", marginTop: "-18px" }}>Job Post Valid Till*</label>
            <DatePicker
              id="expiry_date"
              autoComplete="off"
              name={`expiry_date`}
              selected={expiry_date}
              onChange={(date, e) => {
                handleChange(e);
                handleStartDate(date);
              }}
              dateFormat="dd-MM-yyyy"
              // showMonthYearPicker
              className={`form-control date-control ${isError("expiry_date")}`}
              placeholderText="Select Date"
              minDate={new Date()}
            />
            {touched?.["expiry_date"] && errors?.["expiry_date"] && (
              <div className="error" id="start_date_error">{errors?.["expiry_date"]}</div>
            )}
          </div>
        </Col>
        <Row className="mt-4">
          <Col sm='12' md='6'>
            <LocationBox availableLocation={["Mumbai", "Pune", "Ahmedabad", "Surat", "Bangalore", "Hyderabad", "Chennai", "Noida", "Delhi"]} setSelectedLocation={setSelectedLocation} selectedLocation={selectedLocation} setFieldValue={setFieldValue} />

          </Col>

        </Row>

      </Row>

    </div>
  );
}
