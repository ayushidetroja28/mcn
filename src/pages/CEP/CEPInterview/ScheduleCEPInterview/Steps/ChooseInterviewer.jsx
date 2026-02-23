import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import InterviewerCard from "../../../../../components/InterviewerCard/InterviewerCard";
import DetailsModal from "./Modal/DetailsModal";
import { useDispatch } from "react-redux";
import { interviewerListAPI } from "../../../../../services/slices/sessionSlice";
import { Loader } from "../../../../../components";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const ChooseInterviewer = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { values, techSkill } = props;
  const [modalShow, setModalShow] = useState(false);
  const [selectedData, setSelectedData] = useState();
  const [selectedID, setSelectedID] = useState();

  useEffect(() => {
    if (techSkill?.length > 0) {
      dispatch(interviewerListAPI({
        path: "/interviewers", skill: { "skill": techSkill }
      }))
    } else {
      toast.error("Please add technical skills from profile!")
    }
  }, [techSkill])

  const { interviewerListData, loading } = useSelector((state) => state.session);


  const clickInterviewer = (e) => {
    values.interviewer_id = e.user_id;
    setSelectedID(e.user_id);
    values.time_slots = JSON.parse(e.time_slot);
    values.token = e.tokens_required;
    values.designation = e.designation;
    // navigate("/interview/interviewerdetails");
  };
  const clickToView = (e) => {
    setSelectedData(e);
    setModalShow(true);
  };


  return (
    <div className="choose-skill-div">
      {loading && <Loader />}
      <div className="rec-row row">

        {(interviewerListData || []).map((radio, idx) => (
          <div className="col-sm-4 mt-2" key={idx}>
            <InterviewerCard
              name={radio?.first_name ? `${radio?.first_name + " " + radio?.last_name}` : ''}
              title={radio?.designation}
              rating={4.5}
              companyName={radio?.current_company}
              experience={radio?.total_experience + " years"}
              coins={radio?.tokens_required || 0}
              btn_name={`${selectedID === radio.user_id ? 'SELECTED' : 'SELECT'}`}
              btn2_name={"VIEW"}
              onClick={() => clickInterviewer(radio)}
              onClickBtn2={() => clickToView(radio)} />
          </div>
        ))}
      </div>

      <DetailsModal
        selectedData={selectedData}
        show={modalShow}
        onHide={() => setModalShow(false)}
      />
    </div>
  );
};

export default ChooseInterviewer;
