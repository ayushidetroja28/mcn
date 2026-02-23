import React from "react";
import { useNavigate } from "react-router-dom";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import PageHeader from "../../../components/PageHeader";
import TextRounded from "../../../components/TextRounded/TextRounded";
import { navPaths } from "../../../constants/paths";

const TechnicalSkillsView = ({ data }) => {
  const navigate = useNavigate();
  const goToEdit = () => {
    navigate(navPaths.PROFESSIONAL_TECHNICAL_SKILLS_EDIT);
  };

  const displayLevel = (e) => {
    return e === "1" ? "Beginner" : e === "3" ? "Intermediate" : e === "5" ? "Expert" : "";
  }

  return (
    <>
      <PageHeader title="Technical Skills" />
      <CardContent title="Technical Skill Expertise">
        <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
        />

        {(data?.technical_skills || [])?.map((skill, i) => {
          return (
            <TextRounded key={i} text={skill?.name} subText={`${"Level : " + (skill?.level)}`} />
          );
        })}
      </CardContent>
    </>
  );
};

export default TechnicalSkillsView;
