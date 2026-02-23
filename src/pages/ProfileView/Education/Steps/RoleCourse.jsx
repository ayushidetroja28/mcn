import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Input, RadioToggle, Select } from "../../../../components";
import { useDispatch } from "react-redux";
import { courseAPI, degreeAPI, majorAPI } from "../../../../services/slices/authSlice";
import { useSelector } from "react-redux";


const RoleCourse = (props) => {
  const { values, handleChange, isError, index } = props;

  const dispatch = useDispatch();
  const [radios, setRadios] = useState([]);
  const [option, setOption] = useState([]);
  const [option2, setOption2] = useState([]);

  useEffect(() => {
    dispatch(majorAPI());
    dispatch(degreeAPI({ name: "" }));
    dispatch(courseAPI({ name: "" }));
  }, [])

  const { majorData, degreeData, courseData } = useSelector((state) => state?.auth);

  useEffect(() => {
    if (majorData?.length > 0) {
      let a = []
      majorData?.map((item) => a.push({
        _id: item?.name,
        optValue: item?.name,
        name: item?.name,
      }))
      setRadios(a);
    }
  }, [majorData])

  useEffect(() => {
    if (degreeData?.length > 0) {
      let a = []
      degreeData?.map((item) => a.push({
        _id: item?.id,
        optValue: item?.id,
        name: item?.name,
      }))
      setOption(a);
    }
  }, [degreeData])

  useEffect(() => {
    if (courseData?.length > 0) {
      let a = []
      courseData?.map((item) => a.push({
        _id: item?.id,
        optValue: item?.id,
        name: item?.name,
      }))
      setOption2(a);
    }
  }, [courseData])

  return (
    <div className="role-course-div d-flex flex-column justify-content-center align-items-center" >
      <Select
        name={`education[${index}].major`}
        label="Qualification*"
        value={values?.education?.[index]?.major}
        options={radios}
        onChange={handleChange}
        {...props}
      />
      <Input
        control="input"
        type="text"
        name={`education[${index}].degree`}
        label="Degree Name*"
        value={values?.education?.[index]?.degree}
        onChange={handleChange}
        {...props}
      />
      <Select
        name={`education[${index}].course`}
        label="Specialization/Stream*"
        value={values?.education?.[index]?.course}
        options={option2}
        onChange={handleChange}
        {...props}
      />
      {/* <Row>
        <Col md="12" >
        </Col>
        <Col md="12" >
        </Col>
        <Col md="12">
        </Col>
      </Row> */}
    </div >
  );
};

export default RoleCourse;
