import React from "react";
import { useNavigate } from "react-router-dom";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import PageHeader from "../../../components/PageHeader";
import TextRounded from "../../../components/TextRounded/TextRounded";

const SoftSkillsView = ({ data }) => {
  const dataArr = data && data?.split(",");

  return (
    <>
      <CardContent title="Soft Skills Expertise" id="profile_soft_skill_subheader">
        {dataArr &&
          dataArr.map((skill, i) => {
            return <TextRounded text={skill} key={i} id={`profile_softskill_${i}`} />;
          })}
      </CardContent>
    </>
  );
};

export default SoftSkillsView;
