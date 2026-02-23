import moment from 'moment';
import React from "react";
import { Col, Row } from "react-bootstrap";
import * as Icon from "react-feather";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import {
  ButtonComponent,
  CardContent
} from "../../../components";
import { navPaths } from "../../../constants/paths";


const ExperienceSaveData = ({ data, handleExperienceSubmit }) => {
  const navigate = useNavigate();

  const handleAnotherPosition = () => {
    navigate(navPaths.PROFESSIONAL_EXPERIENCE_ADD);
  };

  return (
    <>
      <div className="education-success-div experience-list-div">
        {data?.map((d, i) => {
          return (
            <Row className="mb-3">
              <CardContent key={i}>
                <Col md="11">
                  <h3 className="list-title">
                    {d?.designation}
                    {", "} <span> {d?.company_name}</span>
                  </h3>
                  <p className="city-country-text">
                    <span>
                      {moment(d?.start_date).format("MMM YYYY")}
                      {" - "}
                      {d?.end_date ? moment(d?.end_date).format("MMM YYYY") : "Current"}
                    </span>
                  </p>
                </Col>
              </CardContent>
            </Row>
          );
        })}

        {/* <hr />
        <ButtonComponent
          type="submit"
          name="ADD ANOTHER POSITION"
          size="md"
          variant="outline-primary"
          className="edit-button"
          iconBack={<AiOutlinePlus />}
          onClick={handleAnotherPosition}
        /> */}
      </div>


      <div className="profile-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <div className="exp-step-form-button">
                <ButtonComponent
                  type="submit"
                  name={"SUBMIT"}
                  iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                  size="md"
                  onClick={handleExperienceSubmit}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExperienceSaveData;
