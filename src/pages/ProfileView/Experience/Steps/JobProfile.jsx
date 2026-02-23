import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Select } from "../../../../components";
import { Input } from "../../../../components";
import { FaCheckCircle } from "react-icons/fa";
import { Field } from "formik";
import { useDispatch, useSelector } from "react-redux";

const JobProfile = (props) => {
  const { values, handleChange, isError } = props;

  const dispatch = useDispatch();
  const { response: roleOptions } = useSelector(
    (state) => state?.getList?.roles
  );

  // Sort the array by id in ascending order
  const sortedData =
    // roleOptions && [...roleOptions]?.sort((a, b) => a.id - b.id);
    roleOptions ? [...roleOptions]?.sort((a, b) => a.id - b.id) : [];

  // Split the sorted array into two separate arrays
  const firstThree = sortedData?.slice(0, 4);
  const remaining = sortedData?.slice(4);

  return (
    <div className="py-4">

      <Row>
        <label className="label-heading ms-2" id="profile_experience_choose_role">Choose Role</label>
        <br />
        <Row className="match-height d-flex justify-content-between">
          {firstThree?.map((d, i) => {
            return (
              <Col className="profile-text-icon mt-2" key={i} style={{ height: "100px", marginRight: "0px" }}>
                <label id={`profile_experience_label_role_${i}`} className={`px-5 ${d.name === values.projectRole && "select-lebel"} ${isError("projectRole")}`}>
                  <Field id={`profile_experience_input_role_${i}`} type="radio" name="projectRole" value={d.name} />
                  {d.name === values.projectRole && (
                    <FaCheckCircle className="radio-check" id={`profile_experience_check_role_${i}`} />
                  )}
                  {d.name}
                </label>
              </Col>
            );
          })}


        </Row>
        <Col className="mt-5" style={{ height: "100px", maxWidth: "350px" }}>
          <Select
            name="projectRole"
            label="Other Roles"
            values={values.projectRole}
            options={remaining ? remaining : []}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>
    </div>
  );
};

export default JobProfile;
