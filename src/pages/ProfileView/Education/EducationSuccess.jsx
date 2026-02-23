import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import {
  ButtonComponent,
  CardContent
} from "../../../components";

const EducationSuccess = ({ data }) => {
  const navigate = useNavigate();
  const goToEdit = () => {
    navigate("/profileview/education/edit");
  };

  const goToAdd = () => {
    navigate("/profileview/education/add");
  };
  return (
    <>
      <div className="education-success-div">
        <CardContent>
          <Row>
            <Col md="8">
              <h3>{data.degree}</h3>
              <p>
                <span>{data.university}</span> | <span>{data.college}</span> |{" "}
                <span>{data.completion_year}</span>
                {/* <span> | {data.grade}</span> */}
              </p>
            </Col>
            <Col md="4" className="text-end">
              <ButtonComponent
                type="button"
                name="EDIT"
                size="sm"
                variant="outline-primary"
                className="edit-button"
                onClick={goToEdit}
              />
              <ButtonComponent
                type="button"
                name="DELETE"
                size="sm"
                variant="outline-primary"
                className="delete-button"
              />
            </Col>
          </Row>
        </CardContent>
        <hr />
        <ButtonComponent
          type="button"
          name="ADD ANOTHER DEGREE"
          size="md"
          variant="outline-primary"
          className="edit-button"
          iconBack={<AiOutlinePlus />}
          onClick={goToAdd}
        />
      </div>
    </>
  );
};

export default EducationSuccess;
