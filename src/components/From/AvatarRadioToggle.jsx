import { ErrorMessage, Field } from "formik";
import { Row, Col } from "react-bootstrap";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./FormComponent.styles.scss";
import { TextError } from "./TextError";

const AvatarRadioToggle = ({ data = [], setSelected, value, name, isError, label }) => {
  return (
    <div className="radio-taoggle-main">
      {label && <label className="label-heading">{label}</label>}
      <Row className="d-flex justify-content-start">
        {data &&
          data.map((d, i) => {
            return (
              <Col md="4" lg="3" sm='6' xl='2'>
                <div className="radio-avatar-toggle-div mt-3" key={i}>
                  <label
                    className={`skill ${d.icon ? "icon-label" : "label"} ${d.value === value ? "select-label" : ''} ${isError}`}
                  >
                    <input type="radio" name={name} value={d.value} onChange={(e) => setSelected(d.value)} />
                    {/* {d.value == value && (
                      <FaCheckCircle className="radio-check" />
                    )} */}
                    <img src={d?.icon} height={130} width={130} style={{ objectFit: "cover", borderRadius: "4px" }} />
                    <p className="text-center">{d?.label}</p>
                  </label>
                </div>
              </Col>
            );
          })}
      </Row>
      <Row>
        <Col md="6">
          {/* <ErrorMessage component={TextError} name={name} /> */}
        </Col>
      </Row>
    </div>
  );
};

export default AvatarRadioToggle;
