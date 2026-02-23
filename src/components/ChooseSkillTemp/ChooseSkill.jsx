import "./index.scss";
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import SkillTree from "../SkillTree/SkillTree";
import Loader from "../Loader";
import { setSkillsFetched } from "../../services/slices/testSlice";
import _ from "lodash";
import { useSelector } from "react-redux";

export default function ChooseSkill(props) {
  const dispatch = useDispatch();
  const [load, setLoad] = useState(true);
  const [skillTree, setSkillTree] = useState(null);
  const [allSubSkills, setAllSubSkills] = useState(null);
  const [done, setDone] = useState(false);
  const [filtered, setFiltered] = useState(null);
  const { candidateProfileData } = useSelector((state) => state.auth);
  const token = localStorage.getItem("token");
  const headers = {
    headers: { Authorization: `Bearer ${token}` },
  };

  useEffect(() => {
    let checkedArr = [];
    axios
      .get(
        `${process.env.REACT_APP_MAIN_API}/skill?page=1&count=50${candidateProfileData?.domain ? `&id=${candidateProfileData?.domain}` : ""}`,
        headers
      )
      .then((res1) => {
        let newSkillTree = [];
        res1.data.response?.forEach((parentSkill) => {
          axios
            .get(
              `${process.env.REACT_APP_MAIN_API}/subskill?page=1&count=50&parent=${parentSkill.id}`,
              headers
            )
            .then((res) => {
              let subSkillObj = {
                value: parentSkill.skill + "_" + parentSkill.id,
                label: parentSkill.skill,
                children: [],
              };
              res.data.response?.forEach((subSkill) => {
                axios
                  .get(
                    `${process.env.REACT_APP_MAIN_API}/sub-subskill?page=1&count=50&parent=${subSkill.id}`,
                    headers
                  )
                  .then((res) => {
                    const subSubSkillArray = res.data.response?.map(
                      (subSubSkill) => {
                        checkedArr.push({
                          value:
                            subSubSkill.sub_subskill + "_" + subSubSkill.id,
                          label: subSubSkill.sub_subskill,
                        });
                        return {
                          value:
                            subSubSkill.sub_subskill + "_" + subSubSkill.id,
                          label: subSubSkill.sub_subskill,
                        };
                      }
                    );
                    subSkillObj = JSON.parse(JSON.stringify(subSkillObj));
                    let children_tmp = subSubSkillArray
                      ? JSON.parse(JSON.stringify(subSubSkillArray))
                      : [];
                    subSkillObj.children.push({
                      value: subSkill.subskill + "_" + subSkill.id,
                      label: subSkill.subskill,
                      children: children_tmp,
                    });
                  })
                  .then(() => {
                    newSkillTree.push(JSON.parse(JSON.stringify(subSkillObj)));
                    setSkillTree([...JSON.parse(JSON.stringify(newSkillTree))]);
                    load === false &&
                      res1.data.response?.length === newSkillTree.length &&
                      setLoad(true);
                  });
              });
            });
        });
      })
      .then(() => {
        setDone(true);
      })
      .catch((error) => {
        console.error(error);
      });
    setAllSubSkills(checkedArr);
  }, []);

  useEffect(() => {
    if (skillTree) {
      let skills = JSON.parse(JSON.stringify(skillTree));
      let rev = skills.reverse();
      let data = _.uniqBy(rev, function (e) {
        return e.value;
      });
      setFiltered(data);
      dispatch(setSkillsFetched(skillTree));
      setLoad(false);
    }
  }, [skillTree]);

  return (
    <>
      {!load && filtered && done ? (
        <div className="choose-skill-wrapper-container">
          <SkillTree
            allSubSkills={allSubSkills}
            steps={props.steps}
            jobs={props.job}
            showDefaults
            goBack={props.job}
            backTo="/create_job/salary_expectations"
            nextTo={props.to}
            to={props.job ? props.to : "/test/test_list"}
            nodes={filtered}
          />
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
}
