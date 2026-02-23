import { ErrorMessage, Field } from "formik";
import { Row, Col } from "react-bootstrap";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./FormComponent.styles.scss";
import { TextError } from "./TextError";

const RadioToggle = ({ data = [], value, name, isError, label }) => {
  return (
    <div className="radio-taoggle-main">
      {label && <label className="label-heading">{label}</label>}
      <div className="">
        {data &&
          data.map((d, i) => {
            return (
              <div className="radio-toggle-div mt-3" key={i}>
                <label
                  className={`skill ${d.icon ? "icon-label" : "label"} ${d.value === value && "select-label"} ${isError}`}
                  id={name + "_label_" + d.value}
                >
                  <Field type="radio" name={name} value={d.value} id={name + "_input_" + d.value} />
                  {d.value == value && (
                    <FaCheckCircle className="radio-check" id={name + "_check_" + d.value} />
                  )}
                  {d?.icon}
                  <p id={name + "_p_" + d.value}>{d?.label}</p>
                </label>
              </div>
            );
          })}
      </div>
      <Row>
        <Col md="6">
          <ErrorMessage component={TextError} name={name} />
        </Col>
      </Row>
    </div>
  );
};

export default RadioToggle;
