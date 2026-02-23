import { useEffect, useState } from "react";
import { Badge, Nav, NavItem, NavLink } from "reactstrap";
import './index.scss';
import InternalCandidateList from "./MatchCandiateList/InternalCandidateList";
import ExternalCandidateList from "./MatchCandiateList/ExternalCandidateList";
import { useSelector } from "react-redux";
import { firstCap } from "../../utils/utils";


export default function MatchCandidate() {

  const [active, setActive] = useState("1");
  const { getMatchCandidatesData } = useSelector((state) => state.job);
  const [job_data, setJOBData] = useState(null);
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  useEffect(() => {
    if (getMatchCandidatesData?.job?.id) {
      setJOBData({
        "id": getMatchCandidatesData?.job?.id,
        "title": getMatchCandidatesData?.job?.title,
        "description": getMatchCandidatesData?.job?.description,
        "required_skills": getMatchCandidatesData?.job?.required_skills, "preferred_skills": getMatchCandidatesData?.job?.preferred_skills,
        "experience_required_years": getMatchCandidatesData?.job?.experience_required_years,
        "job_type": getMatchCandidatesData?.job?.job_type,
        "location": getMatchCandidatesData?.job?.location,
        "education": getMatchCandidatesData?.job?.education,
        "activity": getMatchCandidatesData?.job?.activities || []
      })
    }
  }, [getMatchCandidatesData])

  return (
    <div className="create-jobs-container mt-4">

      <div className="pb-1 pt-2 px-3 ">
        <div className="bg-white rounded-2 shadow-sm match-candidate h-100  my-auto" >
          <div className="p-3 my-auto h-100 ">
            <div className="fs-20">{firstCap(job_data?.title)}</div>
            {/* <span className="designation-head">{job_data?.description}</span> */}

            <div className="skills-container">
              {job_data?.location?.map((item, index) => (
                <div key={index} className="skill-tag">
                  {item}
                </div>
              ))}
              <div className="skill-tag">{job_data?.experience_required_years || 0} years</div>
              <div className="skill-tag">{job_data?.job_type || ""}</div>
            </div>


            <hr className="" />
            <div className="mt-4">
              <span className="designation-head">Required skills</span>
              <div className="skills-container">
                {job_data?.required_skills?.map((skill, i) => <div key={i} className="skill-tag">{skill?.name}</div>)}
              </div>
            </div>
            <div className="mt-4">
              <span className="designation-head">Education</span>
              <div className="skills-container">
                {job_data?.education?.map((e, i) => <div key={i} className="skill-tag">{e?.name}</div>)}
              </div>
            </div>
            {job_data?.activity?.length > 0 && <div className="mt-4">
              <span className="designation-head">Activity</span>
              <div className="skills-container">
                {job_data?.activity?.map((e, i) => <div key={i} className="skill-tag">{firstCap(e?.type) + ": " + e?.name}</div>)}
              </div>
            </div>}
          </div>
        </div>

      </div>

      <div className="matching-explanation mx-3 mt-4">
        <h3>How We Match Candidates</h3>
        <p>We evaluate candidates based on four key criteria: Education, Experience, Location, and Skills. Each criterion is scored from 0-100, and the final Relevance Score is calculated as a weighted average of these individual scores. Candidates with a Relevance Score of 80+ are considered excellent matches for this position.</p>
      </div>

      <div className="mx-3 mt-4">
        <Nav className="mb-0 cursor-pointer rec-nav">
          <NavItem>
            <NavLink
              active={active === "1"}
              onClick={() => {
                toggle("1");
              }}
              className={`py-3 ${active === "1"
                ? "text-primary rec-nav-active"
                : "text-secondary"
                }`}
            >
              <span className="ms-2">Internal Candidate</span>
            </NavLink>
          </NavItem>

          <NavItem className="ms-3">
            <NavLink
              active={active === "2"}
              onClick={() => {
                toggle("2");
              }}
              className={`py-3 ${active === "2"
                ? "text-primary rec-nav-active"
                : "text-secondary"
                }`}
            >
              <span className="ms-2">External Candidate</span>
            </NavLink>
          </NavItem>
        </Nav>
        <div className="low-hr" />

        <div className="mt-3">
          {active === "1" ? <InternalCandidateList /> : <ExternalCandidateList />}

        </div>

      </div>
    </div>
  );
}
