import React from "react";
import { useNavigate } from "react-router-dom";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import PageHeader from "../../../components/PageHeader";
import TextRounded from "../../../components/TextRounded/TextRounded";
import * as Icon from "react-feather";

const TechnicalSkillsView = ({ data, user_skills }) => {
  const navigate = useNavigate();
  const goToEdit = () => {
    navigate("/profileview/technicalSkills/edit");
  };

  const displayLevel = (e) => {
    return e === "1" ? "Beginner" : e === "3" ? "Intermediate" : e === "5" ? "Expert" : "";
  }

  return (
    <>
      <PageHeader title="Technical Skills" id={'profile_techskill_header'} />
      <CardContent title="Technical Skill Expertise" id={'profile_techskill_subheader'}>
        <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
          id={'profile_techskill_edit_btn'}
        />

        {data?.skill?.map((skill, i) => {
          return (
            <TextRounded key={i} text={skill.name} subText={`${"Level : " + (skill.level)}, ${data?.skill_experience?.[i]?.experence} years`} id={`profile_techskill_${i}`} />
          );
        })}
        {user_skills?.map((skill, i) => {
          return (
            skill.level && <TextRounded key={i} text={skill.name} subText={`${skill.level ? `${"Level : " + (skill.level)}, ${skill?.experence} years` : ''}`} id={`profile_techskill_${i}`} />
          );
        })}
        <br />
        <div>
          {user_skills?.map((skill, i) => {
            return (
              !skill.level && <TextRounded key={i} text={skill.name} subText={`${skill.level ? `${"Level : " + (skill.level)}, ${skill?.experence} years` : ''}`} id={`profile_techskill_${i}`} />
            );
          })}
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

export default TechnicalSkillsView;
