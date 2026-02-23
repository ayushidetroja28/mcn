import React from "react";
import { useNavigate } from "react-router-dom";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import PageHeader from "../../../components/PageHeader";
import TextRounded from "../../../components/TextRounded/TextRounded";
import { navPaths } from "../../../constants/paths";

const SoftSkillsView = ({ data }) => {
  const navigate = useNavigate();
  const dataArr = data && data;

  const goToEdit = () => {
    navigate(navPaths.PROFESSIONAL_SOFT_SKILLS_EDIT);
  };
  return (
    <>
      <PageHeader title="Soft Skills" />
      <CardContent title="Soft Skills Expertise">
        <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
        />
        {dataArr &&
          (dataArr || [])?.map((skill, i) => {
            return <TextRounded text={skill} key={i} />;
          })}
      </CardContent>
    </>
  );
};

export default SoftSkillsView;
