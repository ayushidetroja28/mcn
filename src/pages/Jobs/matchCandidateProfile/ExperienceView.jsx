import moment from "moment";
import React from "react";
import { Col, Row } from "reactstrap";
import {
  CardContent,
  TextRounded
} from "../../../components";

const ExperienceView = ({ data }) => {
  let experience = data || [];
  return (
    <>
      <CardContent title="Experience" id="profile_experience_subheader">
        <div className="experience-list-div">
          {(
            experience?.map((d, i) => {
              return (
                <div key={i} className="mb-4">
                  <Row>
                    <Col md="11" className="ps-3">
                      <h3 className="list-title" id="profile_experience_designation_company_name">
                        {d?.designation}
                        {d?.designation && ", "} <span> {d?.company_name}</span>
                      </h3>
                      <p className="city-country-text" id="profile_experience_loaction">
                        <span>{d?.city || ""}</span>{d?.city && ", "} <span>{d?.country || ""}</span> |{" "}
                        <span id="profile_experience_start_end_date">
                          {moment(d?.start_date).format("MMM YYYY")}
                          {" - "}
                          {d?.end_date
                            ? moment(d?.end_date).format("MMM YYYY")
                            : "Current"}
                        </span>
                      </p>
                      {(d?.projects?.length > 0) && <div className="mt-2 project-name-desc" id="profile_experience_project">
                        {(d?.projects?.[0]?.title || d?.projects?.[0]?.desc) && <ul>
                          {d?.projects?.[0]?.title && <li>
                            <span id="profile_experience_project_title">{d?.projects?.[0]?.title}</span>
                          </li>}
                          {d?.projects?.[0]?.desc && <li>
                            <span className="description-css" id="profile_experience_project_desc">
                              {d?.projects?.[0]?.desc}
                            </span>
                          </li>}
                        </ul>}
                      </div>}
                      <div className="exp-list">
                        {d?.projects?.[0]?.skills?.map((skill, i) => (
                          <TextRounded text={skill?.name} key={i} id={`profile_experience_skill_${i}`} />
                        ))}
                      </div>
                    </Col>

                  </Row>
                  <hr />
                </div>
              );
            })
          )}


        </div>
      </CardContent>
    </>
  );
};

export default ExperienceView;
