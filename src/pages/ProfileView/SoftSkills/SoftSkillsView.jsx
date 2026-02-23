import React from "react";
import { useNavigate } from "react-router-dom";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import PageHeader from "../../../components/PageHeader";
import TextRounded from "../../../components/TextRounded/TextRounded";
import * as Icon from "react-feather";
import './softSkills.styles.scss';

const SoftSkillsView = ({ data, technicalSkills }) => {
  const navigate = useNavigate();
  const dataArr = data && data?.split(",");

  const goToEdit = () => {
    navigate("/profileview/softSkills/edit");
  };
  return (
    <>
      <CardContent title="Skills" id="profile_soft_skill_subheader">
        <ButtonComponent
          id="profile_soft_skill_edit_btn"
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
        />


        <div className="d-flex flex-column">
          <div className="header-4">
            Technical Skills
          </div>
          <div className="mt-2">
          </div>

          <div className="skills-container mt-2 d-flex flex-wrap gap-2">
            {technicalSkills &&
              technicalSkills?.map((skill, i) => {
                return <div key={i} className="skill-tag" style={{ fontWeight: "600" }}>
                  {skill?.name}
                </div>
              })}
          </div>
          <hr className="my-3" />
          <div className="header-4">
            Soft Skills
          </div>
          <div className="skills-container mt-2 d-flex flex-wrap gap-2">
            {dataArr &&
              dataArr.map((skill, i) => {
                return <div key={i} className="skill-tag" style={{ fontWeight: "600" }}>
                  {skill}
                </div>;
              })}

          </div>
        </div>

      </CardContent>

      <div className="profile-next-bottom">
        <div className="fixed-bottom">
          <div className="sub-div-next-bottom">

            <ButtonComponent
              id={`profile_next_btn`}
              className={`rounded-1 px-3 py-2 enable mt-4`}
              name={"NEXT SECTION"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              onClick={() => navigate("/profileview/experience")}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SoftSkillsView;
