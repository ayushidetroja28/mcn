import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Field } from "formik";
import { Col, Row } from "react-bootstrap";
import { Input, Select } from "../../../../components";
import { FaCheckCircle } from "react-icons/fa";

import { getRoles } from "../../../../services/slices/getListSlice";
import NoData from "../../../../components/NoData/NoData";

const WorkExperience = (props) => {
  const { values, handleChange, isError } = props;

  const dispatch = useDispatch();
  const { response: roleOptions } = useSelector(
    (state) => state?.getList?.roles
  );

  const { candidateProfileData } = useSelector(
    (state) => state.auth
  );

  // Sort the array by id in ascending order
  const sortedData =
    // roleOptions && [...roleOptions]?.sort((a, b) => a.id - b.id);
    roleOptions ? [...roleOptions]?.sort((a, b) => a.id - b.id) : [];

  // Split the sorted array into two separate arrays
  const firstThree = sortedData?.slice(0, 4);
  const remaining = sortedData?.slice(4);

  useEffect(() => {
    dispatch(getRoles({ id: candidateProfileData?.domain || 9 }));
  }, []);

  useEffect(() => {
    if (roleOptions?.length === 0) {
      values.role = "";
    }
  }, [roleOptions])

  return (
    <div className="py-4">
      <Row>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="companyName"
            label="Company Name*"
            value={values.companyName}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="designation"
            label="Designation*"
            value={values.designation}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>

      <Row>
        <label className="label-heading ms-2" id="profile_experience_choose_role">Choose Role</label>
        <br />
        {roleOptions?.length === 0 ? <>
          <NoData message="No Roles available for selected domain" id="no_data_for_domain" />
        </> : <>
          <Row className="d-flex justify-content-between">
            {firstThree.map((d, i) => {
              return (
                <Col className="profile-text-icon mt-2" key={i} style={{ height: "100px", marginRight: "0px" }}>
                  <label id={"role_label_" + d.name} className={`px-4 ${d.name === values.role && "select-lebel"} ${isError("role")}`}>
                    <Field type="radio" name="role" value={d.name} id={"role_input_" + d.name} />
                    {d.name === values.role && (
                      <FaCheckCircle className="radio-check" id={"role_check_" + d.name} />
                    )}
                    {d.name}
                  </label>
                </Col>
              );
            })}

          </Row>
          <Col className="mt-5" style={{ height: "100px", maxWidth: "350px" }}>
            <Select
              name="role"
              label="Other Roles"
              values={values.role}
              options={remaining ? remaining : []}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </>}

      </Row>

      {/* <Row>
        <label className="label-heading">Choose Role</label>
        <br />
        <Row>
          {firstThree?.map((d, i) => {
            return (
              <Col className="profile-text-icon" key={i}>
                <label className={isError("role")}>
                  <Field type="radio" name="role" value={d.name} />
                  {d.name === values.role && (
                    <FaCheckCircle className="radio-check" />
                  )}
                  {d.name}
                </label>
              </Col>
            );
          })}

          <Col>
            <Select
              name="role"
              label="Other Roles"
              values={values.role}
              options={remaining ? remaining : []}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </Row>
      </Row> */}
    </div>
  );
};

export default WorkExperience;
