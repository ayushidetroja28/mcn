import React from "react";
import CardContent from "../../../components/CardContent";
import TextRounded from "../../../components/TextRounded/TextRounded";

const TechnicalSkillsView = ({ data }) => {
  let skill = data?.skill;
  let skill_experience = data?.skill_experience;

  return (
    <>
      <CardContent title="Technical Skill Expertise" id={'profile_techskill_subheader'}>
        {skill?.map((skill, i) => {
          return (
            <TextRounded key={i} text={skill.name} subText={`${"Level : " + (skill.level)}, ${skill_experience?.[i]?.experence} years`} id={`profile_techskill_${i}`} />
          );
        })}

      </CardContent>
    </>
  );
};

export default TechnicalSkillsView;
