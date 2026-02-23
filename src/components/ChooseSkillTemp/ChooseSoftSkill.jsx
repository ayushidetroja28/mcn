import "./index.scss";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Loader from "../Loader";
import { setSkillsFetched } from "../../services/slices/testSlice";
import SurveyFooter from "../SurveyFooter/SurveyFooter";
import dropDown from "../../assets/images/survey/clip-1346-copy-3@3x.png";
import { useSelector } from "react-redux";
import "./ChooseSkill.css";
import { AiFillCloseCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { getSoftSkills, setSoftSkills } from "../../services/slices/jobSlice";

export default function ChooseSoftSkills(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [load, setLoad] = useState(false);
  const { softSkills, loading, softskill, updatePointer, jobDetail } =
    useSelector((state) => state.job);
  const [selectedSoftSkills, setSelectedSoftSkills] = useState(
    softSkills ? softSkills[0]?.name : null
  );
  const [allSelectedSoftSkills, setAllSelectedSoftSkills] = useState(
    softskill ? softskill : []
  );

  useEffect(() => {
    dispatch(getSoftSkills()).then(() => setLoad(true));
    if (updatePointer) {
      setAllSelectedSoftSkills(softskill ? softskill : jobDetail.softskills);
    }
  }, []);

  useEffect(() => {
    if (softSkills) {
      setSelectedSoftSkills(softSkills[0]?.name);
    }
  }, [softSkills]);

  const insertSelectedSoftSkill = (domain) => {
    setAllSelectedSoftSkills((p) => {
      let temp = [...p];
      let check = [];
      temp.forEach((data) => {
        if (data.id === domain.id) {
          check.push(data);
        }
      });
      if (check.length === 0) {
        temp.push(domain);
      }
      check = [];
      return temp;
    });
  };

  const removeSoftSkill = (id) => {
    setAllSelectedSoftSkills((p) => {
      let tmp = [...p];
      let result = tmp.filter((domain) => domain.id !== id);
      return result;
    });
  };

  return (
    <>
      {load ? (
        <div className="choose-domain-container">
          <div className="create-survey-container">
            <div className="upper-create-suvey-container">
              <h2 className="header-1 create-survey-header">
                Choose Soft Skills
              </h2>
              <div className="choose-domain-wrapper">
                <div className="choose-domain-drop-down-selector-wrapper">
                  <div className="home-drop-down-wrapper job-experience-drop-down-wrapper choose-domain-drop-down-selector-container">
                    <p className="create-survey-name-label label-1 create-survey-label create-job-input-label">
                      Soft Skills
                    </p>
                    <div className="home-drop-down-container job-title-drop-down-container">
                      <small className="text-tiny-normal">
                        <p className="home-drop-down-entity recommended-jobs-drop-down-entity title-3">
                          {selectedSoftSkills ? selectedSoftSkills : ""}
                        </p>
                      </small>
                      <img
                        src={dropDown}
                        className="home-drop-down-sort-by-image"
                        alt="dropdown"
                      />
                    </div>
                    <div className="home-drop-down-options job-drop-down-options">
                      {softSkills?.map((skill, index) => {
                        return (
                          <div className="home-drop-down-option" key={index}>
                            <p
                              className="mont-reg-09"
                              onClick={() => {
                                setSelectedSoftSkills(softSkills[index].name);
                                insertSelectedSoftSkill(softSkills[index]);
                              }}
                            >
                              {skill.name}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div
                  className="selected-skills-div choose-domain-selected-domains-list"
                  id="myDiv"
                >
                  <div className="title">SELECTED SOFT SKILLS</div>
                  <div className="selected-skill my-3">
                    {allSelectedSoftSkills.map((e, index) => {
                      return (
                        <div
                          className="skill-name edit-skill-name d-flex justify-content-between"
                          key={index}
                        >
                          <div>{e?.name}</div>
                          <span className="my-auto">
                            <AiFillCloseCircle
                              onClick={() => removeSoftSkill(e.id)}
                            />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <SurveyFooter
              goBack
              disabled={allSelectedSoftSkills.length === 0}
              backTo="/create_job/set_role"
              title="next"
              backgroundColor="blue-blue"
              onClick={() => {
                dispatch(setSoftSkills(allSelectedSoftSkills));
                navigate(props.to);
              }}
            />
          </div>
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
}
