import { useSelector } from "react-redux";
import "./ReportIssue.scss";
import { ButtonPrimary } from "../../components/Buttons/Buttons";
import { useDispatch } from "react-redux";
import { createIssue } from "../../services/slices/reportIssueSlice";
import { useState } from "react";
import ConfirmationModal from "../../components/Modal/ConfirmationModal";
import { useNavigate } from "react-router-dom";

export default function ReportIssue() {
  const { issueImage, issueLocation } = useSelector(
    (state) => state.reportIssue
  );
  const [desc, setDesc] = useState("");
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="report-issue-container">
      {showModal && (
        <ConfirmationModal
          modal={showModal}
          setModal={() => {
            setShowModal(false);
            navigate("/profileview/personalInfo");
          }}
          text="Issue reported successfully"
        />
      )}
      <h1 className="text-1">Location: {issueLocation}</h1>
      <h1 className="text-1">Image:</h1>
      <img src={issueImage} alt="report" className="report-issue-image" />
      <h1 className="text-1 mt-4">Description: </h1>
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="reporting-issue-textarea"
      ></textarea>
      <ButtonPrimary
        title="Report"
        backgroundColor="blue-blue"
        onClick={() => {
          dispatch(
            createIssue({
              issue: desc,
              url: issueLocation,
              image: {
                image1: issueImage,
              },
            })
          ).then(() => setShowModal(true));
        }}
      />
    </div>
  );
}
