import { ErrorMessage, Field } from "formik";
import { Row, Col } from "react-bootstrap";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./FormComponent.styles.scss";
import { TextError } from "./TextError";

const SkillToggle = ({ data = [], value, name, isError, label }) => {
  return (
    <>
      <div className="radio-taoggle-main d-flex w-100 row">
        {label && <label className="label-heading" id={label}>{label}</label>}
        <div className="">
          {data &&
            data.map((d, i) => {
              return (
                <div className="radio-toggle-div mt-3" key={i}>
                  <label
                    id={name + "_label_" + d.value}
                    className={`skill ${d.icon ? "icon-label" : "label"} ${(value?.includes(String(d.value)) || value?.includes(d.value)) && "select-label"} ${isError}`}
                  >
                    <Field type="checkbox" name={name} value={d.value} hidden id={name + "_input_" + d.value} />
                    {(value?.includes(String(d.value)) || value?.includes(d.value)) && (
                      <FaCheckCircle className="radio-check" id={name + "_check_" + d.value} />
                    )}
                    {d?.icon}
                    <p id={name + "_p_" + d.value}>{d?.label}</p>
                  </label>
                </div>
              );
            })}
        </div>
      </div>
      <Row className="mt-2">
        <Col md="6">
          <ErrorMessage component={TextError} name={name} />
        </Col>
      </Row>
    </>

  );
};

export default SkillToggle;
