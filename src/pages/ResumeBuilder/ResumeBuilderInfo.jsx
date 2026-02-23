import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import info from "../../assets/images/survey/fill-info.png";
import image from "../../assets/images/survey/res-builder-1.png";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import share from "../../assets/images/survey/share-5@3x.png";
import template from "../../assets/images/survey/tex-template-white.png";
import { Loader } from "../../components";
import { ButtonPrimary } from "../../components/Buttons/Buttons";
import { navPaths } from "../../constants/paths";
import { postPersonalInfo } from "../../services/slices/personalInfoSlice";
import "./ResumeBuilder.scss";

export default function ResumeBuilderInfo() {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const onClickBTN = () => {
    dispatch(postPersonalInfo()).then((res) => {
      setIsLoading(false);
      let data = res?.payload?.response;
      if (data?.personal_details?.first_name === "") {
        toast.warning("First complete personal info!")
        navigate(navPaths.PERSONAL_INFO_EDIT);
      } else {
        if (data?.softskills?.softskills === null) {
          toast.warning("Please add soft skills!")
          navigate("/profileview/softSkills/edit");
        } else {
          if (data?.technical_skills?.skill === null) {
            toast.warning("Please add technical skills!")
            navigate("/profileview/technicalSkills/edit");
          } else {
            navigate("/resume_builder/temp_list")
          }
        }
      }
    });
  }
  return (

    <>
      {/* <ResumeTemplate8 /> */}
      {isLoading && <Loader />}
      <div className="resume-builder-container">
        <div className="resume-builder-left-container">
          <div>
            <h1 className="header-1 resume-builder-header">Steps to build a</h1>
            <h1 className="header-1 resume-builder-header-2">perfect resume</h1>
          </div>
          <div className="resume-builder-steps-container">
            <div className="resume-builder-sub-container">
              <div className="resume-builder-img-wrapper">
                <img
                  src={info}
                  alt="info"
                  className="resume-builder-step-image"
                />
              </div>
              <h1 className="text-2b resume-builder-step-text">
                Fill Relevant info
              </h1>
            </div>
            <div className="resume-builder-sub-container">
              <div className="resume-builder-img-wrapper">

                <img
                  src={template}
                  alt="template"
                  className="resume-builder-step-image"
                />
              </div>
              <h1 className="text-2b resume-builder-step-text">
                Choose Template
              </h1>
              <div className="resume-builder-connector-container"></div>
            </div>
            <div className="resume-builder-sub-container">
              <div className="resume-builder-img-wrapper">
                <img
                  src={share}
                  alt="share"
                  className="resume-builder-step-image"
                />
              </div>
              <h1 className="text-2b resume-builder-step-text">
                Share your resume
              </h1>
            </div>
          </div>
        </div>
        <div className="resume-builder-right-container">
          <img src={image} alt="image" className="resume-builder-image" />
          <ButtonPrimary
            title="CREATE MY RESUME"
            backgroundColor="blue-blue"
            frontImage={rightArrow}
            onClick={() => { setIsLoading(true); onClickBTN() }}
          />
        </div>
      </div>
    </>

  );
}
