import { useEffect } from "react";
import CEPNotesItem from "../CEPNotesItem/CEPNotesItem";
import "./CEPNotes.css";

export default function CEPNotes(props) {

  return (
    <div className="cep-notes-container">
      <div className="results-candidate-details-item">
        <div className="results-candidate-details-image-wrapper">
          <h1 className="header-2 results-candidate-text">Notes</h1>
        </div>
      </div>
      <div className="results-candidate-details-divider"></div>
      {props.notes ? (
        <>
          <CEPNotesItem
            note="Section where I can continue with my CEP. It will be system recommended
        and will be in the form of training, test, mentor session, interview.
        Connect with CoacSchedule / Calendar Overall progress of candidate"
            date={"Thu Sep 21 2023 16:06:04"}
          />
          <CEPNotesItem
            note="Section where I can continue with my CEP. It will be system recommended and will be in the form of training, test, mentor session, interview. Connect with CoacSchedule / Calendar Overall progress of candidate will be in the form of training, test, mentor session, interview. Connect with CoacSchedule / Calendar Overall progress of candidate will be in the form of training, test, mentor"
            date={"Thu Sep 21 2023 16:06:04"}
          />
        </>
      ) : (
        <CEPNotesItem note="No Notes at this moment." />
      )}
    </div>
  );
}
