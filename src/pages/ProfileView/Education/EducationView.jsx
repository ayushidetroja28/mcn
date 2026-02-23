import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import college from "../../../assets/images/icons/company.png";
import degree from "../../../assets/images/icons/patent@2x.png";
import percentage from "../../../assets/images/icons/percentage.png";
import course from "../../../assets/images/icons/report.png";
import date from "../../../assets/images/icons/shape-copy-14@2x.png";
import star from "../../../assets/images/icons/star@2x.png";
import university from "../../../assets/images/icons/university@2x.png";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import IconContent from "../../../components/IconContent";
import PageHeader from "../../../components/PageHeader";

const EducationView = ({ data, resume }) => {
  let { id: idparams } = useParams();
  const [educationData, setEducationData] = useState();
  useEffect(() => {
    data?.map((item) => {
      if (item?.education_id === idparams) {
        setEducationData(item);
      }
    })
  }, [data])

  const navigate = useNavigate();

  const goToEdit = () => {
    navigate("/profileview/education/edit/" + idparams);
  };
  return (
    <>
      <PageHeader title="Education" id={`profile_eduction_header`} />
      <CardContent title="Graduation Details" id={`profile_eduction_details`}>
        {/* <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
        /> */}
        <div className="d-flex justify-content-start py-3">
          <IconContent
            title="Degree"
            name={educationData?.degree}
            imgUrl={degree}
            bgColor="#75cddb"
            id={`profile_eduction_degree`}
          />
          <IconContent
            title="University"
            name={educationData?.university}
            imgUrl={university}
            bgColor="#75cddb"
            id={`profile_eduction_university`}
          />
        </div>
        <hr />
        {educationData?.college && <>
          <div className="d-flex justify-content-start py-3">
            <IconContent
              title="College"
              name={educationData?.college}
              imgUrl={college}
              bgColor="#f4b36d"
              id={`profile_eduction_college`}
            />
          </div>
          <hr />
        </>}
        {educationData?.major && <>
          <div className="d-flex justify-content-start py-3">
            <IconContent
              title="Course"
              name={educationData?.major}
              imgUrl={course}
              bgColor="#f4b36d"
              id={`profile_eduction_major`}
            />
          </div>
          <hr />
        </>}
        <div className="d-flex justify-content-start py-3">
          <IconContent
            title="Completion Year"
            name={educationData?.completion_year}
            imgUrl={date}
            bgColor="#e45756"
            id={`profile_eduction_completion_year`}
          />
          {educationData?.result_type !== "Not Applicable" && <IconContent
            title={educationData?.result_type === "Percentage" ? "Percentage" : "CGPA"}
            name={
              educationData?.result_type === "Percentage"
                ? educationData?.percentage
                : educationData?.gpa
            }
            imgUrl={percentage}
            bgColor="#e45756"
            id={`profile_eduction_result_type`}
          />}
          {educationData?.grade && <IconContent
            title="Grade"
            name={educationData?.grade}
            imgUrl={star}
            bgColor="#e45756"
            id={`profile_eduction_grade`}
          />}
        </div>
      </CardContent>
    </>
  );
};

export default EducationView;
