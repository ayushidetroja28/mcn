import moment from 'moment';
import React from "react";
import { Col, Row } from "react-bootstrap";
import * as Icon from "react-feather";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import {
  ButtonComponent,
  CardContent,
  TextRounded
} from "../../../components";
import { navPaths } from "../../../constants/paths";


const ExperienceSaveData = ({ data, handleExperienceSubmit }) => {
  const navigate = useNavigate();

  const handleAnotherPosition = () => {
    navigate(navPaths.EXPERIENCE_ADD);
  };

  return (
    <>
      <div className="education-success-div experience-list-div">
        {data?.map((d, i) => {
          return (
            <Row className="mb-3">
              <CardContent key={i}>
                <Col md="11">
                  <h3 className="list-title" id="profile_experience_designation_company_name">
                    {d?.designation}
                    {", "} <span> {d?.company_name}</span>
                  </h3>
                  <p className="city-country-text" id="profile_experience_loaction">
                    <span>{d?.city}</span>, <span>{d?.country}</span> |{" "}
                    <span id="profile_experience_start_end_date">
                      {moment(d?.start_date).format("MMM YYYY")}
                      {" - "}
                      {d?.end_date ? moment(d?.end_date).format("MMM YYYY") : "Current"}
                    </span>
                  </p>
                  <div className="mt-2 project-name-desc">
                    <ul>
                      <li>
                        <span id="profile_experience_project_title">{d?.projects[0].title}</span>
                      </li>
                      <li>
                        <span className="description-css" id="profile_experience_project_desc">{d?.projects[0].desc}</span>
                      </li>
                    </ul>
                  </div>
                  <div className="exp-list">
                    {d?.projects[0].skills?.map((skill, i) => (
                      <TextRounded text={skill.name} key={i} id={`profile_experience_skill_${i}`} />
                    ))}
                  </div>
                </Col>
              </CardContent>
            </Row>
          );
        })}

        {/* <hr /> */}
        {/* <ButtonComponent
          id="profile_experience_add_another_position_btn"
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
                  id="profile_experience_submit_btn"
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
