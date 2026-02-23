import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import { Input } from "../../../components";

export default function SalaryExpectations(props) {
  const { values, handleChange, formik, setName } = props;

  const [minSalary, setMinSalary] = useState(values?.min_salary);
  const [maxSalary, setMaxSalary] = useState(values?.max_salary);
  const [salaried, setSalaried] = useState(values?.salary_type || true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleNext() {
    // dispatch(
    //   setSalaryExpectaions({
    //     salary_type: salaried,
    //     values.min_salary: salaried ? minSalary : null,
    //     values.max_salary: salaried ? maxSalary : null,
    //   })
    // ).then(() => {
    //   navigate("/create_job/set_skill");
    // });
  }

  useEffect(() => {

    setMinSalary(values?.min_salary);
    setMaxSalary(values?.max_salary);
    setSalaried(values?.salary_type);
  }, [values]);

  return (
    <div className="">

      <Input
        type="checkbox"
        name="salary_type"
        label="Disclose Salary?*"
        value={values.salary_type}
        onChange={handleChange}
        {...props}
      />
      {salaried && (
        <Row>
          <Col sm='12' md='6'>
            <Input
              type="number"
              name="min_salary"
              label="Min Salary PA*"
              value={values.min_salary}
              onChange={handleChange}
              {...props}
            />
          </Col>
          <Col sm='12' md='6'>
            <Input
              type="number"
              name="max_salary"
              label="Max Salary PA*"
              value={values.max_salary}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </Row>
      )}
    </div>
  );
}
