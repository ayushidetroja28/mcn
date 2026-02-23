import React, { useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import {
  IconContent,
  TextRounded
} from "../../components";
import { firstCap } from "../../utils/utils";
import { getUserProfileAPI } from "../../services/slices/sessionSlice";

const UserProfileDetailsModal = (props) => {

  const dispatch = useDispatch();

  const [userProfile, setUserProfile] = useState(null);
  const [skill, setSkill] = useState([]);
  useEffect(() => {
    dispatch(getUserProfileAPI({ candidate_ids: [props.id] })).then((res) => {
      if (res?.data?.response?.length > 0) {
        setUserProfile(res?.data?.response?.[0]);
        setSkill(JSON.parse(res?.data?.response?.[0]?.skill));
      }
    })
  }, [])

  return (
    <Modal {...props} className="interviewer-modal" centered size="lg">
      <Modal.Title id="contained-modal-title-vcenter">
        User Profile
      </Modal.Title>
      <div className="px-2">
        <hr />
        <div title="Product Designer" className="clearfix">
          <div className="modal-sec-title">
            {userProfile?.current_designation || ""}
          </div>

          <div>
            <div className="d-flex py-3 ">
              <div className="">
                <IconContent title="Name" name={(userProfile?.first_name || "-") + " " + (userProfile?.last_name || "")} />
              </div>
              <div className="ms-4">
                <IconContent title="Mobile" name={userProfile?.mobile || "-"} />
              </div>
              <div className="ms-4">
                <IconContent title="Company" name={userProfile?.current_company_name || "-"} />
              </div>
              <div className="ms-4">
                <IconContent title="Experience" name={(userProfile?.relevant_experience || "-") + " years"} />
              </div>
              {/* <div className="ms-4">
                <IconContent title={`No. of ${props?.data?.session}`} name="0" />
              </div> */}
            </div>
            <div className="schedule-skill-list">
              <p className="mb-1">Skills</p>
              {skill?.map((item) => <TextRounded text={item.name} />)}
            </div>
          </div>
          <br />
          <br />
          <div className="clearfix" style={{ clear: "both" }}>
            <hr />
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-end">
        <Button
          className="btn"
          variant="primary"
          onClick={props.onHide}
        >
          CLOSE
        </Button>
      </div>

    </Modal>
  );
};

export default UserProfileDetailsModal;
