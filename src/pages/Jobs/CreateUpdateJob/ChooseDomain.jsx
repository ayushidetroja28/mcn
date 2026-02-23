import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import { Select } from "../../../components";
import "./index.scss";
import { getRoles } from "../../../services/slices/jobSlice";
import SelectData from "../../../components/From/SelectData";
import DegreeBox from "./DegreeBox";

export default function ChooseDomain(props) {

  const { values, handleChange, formik, setFieldValue } = props;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [load, setLoad] = useState(false);
  const { degrees, domains, roles } = useSelector(
    (state) => state.job
  );


  const [allSelectedDomains, setAllSelectedDomains] = useState([]);
  const [allSelectedRoles, setAllSelectedRoles] = useState([]);
  const [allSelectedDegree, setAllSelectedDegrees] = useState([]);
  const [selectedDegree, setSelectedDegree] = useState([]);

  useEffect(() => {
    if (values?.degree?.length > 0) {
      setSelectedDegree(values?.degree);
    }
  }, [values?.degree])


  useEffect(() => {
    if (domains?.length > 0) {
      dispatch(getRoles({ id: domains?.[0]?.id || 0 }))
      const formattedDomains = domains.map((item) => ({
        _id: item.id,
        name: item.name,
      }));
      setAllSelectedDomains(formattedDomains);
    }
  }, [domains])

  useEffect(() => {
    if (roles?.length > 0) {
      const formattedRoles = roles.map((item) => ({
        _id: item.id,
        name: item.name,
        domain_id: item.domain_id,
      }));
      setAllSelectedRoles(formattedRoles);
    }
  }, [roles])

  useEffect(() => {
    if (degrees?.length > 0) {
      const formattedDegree = degrees.map((item) => ({
        id: item.id,
        name: item.name,
      }));
      setAllSelectedDegrees(formattedDegree);
    }
  }, [degrees])

  useEffect(() => {
    dispatch(getRoles({ id: values?.domain?.[0]?.id || 0 }))
  }, [values?.domain]);


  return (
    <>
      <Row>
        <Col sm='12' md='6'>
          <SelectData
            name="domain"
            label="Select Domain"
            values={values?.domain}
            options={allSelectedDomains}
            onChange={handleChange}
            style={{
              background: formik?.Select ? "lightpink" : "white",
            }}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <SelectData
            name="job_role"
            label="Select Job Role"
            values={values?.job_role}
            options={allSelectedRoles}
            onChange={handleChange}
            style={{
              background: formik?.Select ? "lightpink" : "white",
            }}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <DegreeBox availableDegree={allSelectedDegree} setSelectedDegree={setSelectedDegree} selectedDegree={selectedDegree} setFieldValue={setFieldValue} />
        </Col>
      </Row>
    </>
  );
}
