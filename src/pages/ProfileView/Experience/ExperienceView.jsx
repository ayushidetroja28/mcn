import React, { useEffect, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { ImProfile } from "react-icons/im";
import company from "../../../assets/images/icons/company.png";
import date from "../../../assets/images/icons/date.png";
import iconlocation from "../../../assets/images/icons/location.png";
import name from "../../../assets/images/icons/name.png";
import skillused from "../../../assets/images/icons/settings-1.png";
import jobprofile from "../../../assets/images/icons/jobchange.png";
import iconname from "../../../assets/images/icons/name-2@2x.png";
import {
  ButtonComponent,
  CardContent,
  IconContent,
  PageHeader,
  TextRounded
} from "../../../components";
import { useNavigate, useParams } from "react-router-dom";

const ExperienceView = ({ data }) => {
  let { id: idparams } = useParams();
  const [expData, setExpData] = useState();
  useEffect(() => {
    data?.map((item) => {
      if (item?.exp_id === idparams) {
        setExpData(item);
      }
    })
  }, [data])


  return (
    <>
      <PageHeader title="Experience - View" id="profile_experience_header" />
      <>
        <CardContent
          title={`Company Details - ${expData?.company_name}`}
          id="profile_experience_company_details"
        >
          <div className="d-flex justify-content-start py-3">
            <IconContent
              title="Company"
              name={expData?.company_name}
              imgUrl={company}
              bgColor="#76cedc"
              id="profile_experience_company_name"
            />
            <IconContent
              title="Designation"
              name={expData?.designation}
              imgUrl={name}
              bgColor="#76cedc"
              id="profile_experience_designation"
            />

          </div>
          {expData?.city && <>
            <hr />
            <div className="d-flex justify-content-start py-3">
              <IconContent
                title="Location"
                name={
                  expData?.city
                }
                imgUrl={iconlocation}
                bgColor="#8a47e5"
                id="profile_experience_location"
              />
            </div>
          </>}
          <hr />
          <div className="d-flex justify-content-start py-3">
            <IconContent
              title="Joining Date"
              name="Mar 2019"
              imgUrl={date}
              bgColor="#e55756"
              id="profile_experience_join_date"
            />
            <IconContent
              title="End Date"
              name={expData?.end_date ? expData?.end_date : "Currently working here"}
              imgUrl={date}
              bgColor="#e55756"
              id="profile_experience_end_date"
            />
          </div>
        </CardContent>
        {/* <CardContent title="Project Details">
              <Accordion defaultActiveKey="0">
                {c?.projects?.map((p, i) => {
                  return (
                    <Accordion.Item eventKey={i} key={i}>
                      <Accordion.Header id="profile_experience_ptoject_title">
                        Project {i + 1} : {p?.title}
                      </Accordion.Header>
                      <Accordion.Body>
                        <p className="para" id="profile_experience_project_summary">{p?.summary || "-"}</p>
                        {p?.skills && <IconContent
                          imgUrl={skillused}
                          bgColor="#FFBA33"
                          title="Skills Used"
                          name={
                            <div className="clearfix">
                              {p?.skills?.map((skill, i) => (
                                <TextRounded text={skill?.name} key={i} id={`profile_experience_project_skill_${i}`} />
                              ))}
                            </div>
                          }
                          id={`profile_experience_project_skill_${i}`}
                        />}

                        <div className=" d-flex justify-content-start py-3">
                          {p?.project_url?.[0] && <>
                            <br />
                            <IconContent
                              title="Project URL"
                              imgUrl={jobprofile}
                              name={p?.project_url?.[0]}
                              icon={<ImProfile />}
                              bgColor="#76cedc"
                              id="profile_experience_project_url"
                            />
                          </>}
                          {p?.role && <>
                            <IconContent
                              imgUrl={iconname}
                              title="Your Role"
                              name={p?.role}
                              icon={<ImProfile />}
                              bgColor="#76cedc"
                              id="profile_experience_project_role"
                            />
                            <br />
                          </>}
                        </div>
                        <div className="d-flex justify-content-start py-3">
                          <IconContent
                            imgUrl={iconname}
                            title="Description"
                            name={p?.desc}
                            icon={<ImProfile />}
                            bgColor="#e55756"
                            id="profile_experience_project_desc"
                          />
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                  );
                })}
              </Accordion>
            </CardContent> */}
      </>

    </>
  );
};

export default ExperienceView;
