import {
  ContentState,
  convertFromHTML,
  convertFromRaw,
  convertToRaw,
  EditorState,
} from "draft-js";
import { useEffect, useState } from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import draftToHtml from "draftjs-to-html";
// import "./TextEditor.css";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import htmlToDraft from "html-to-draftjs";
import SurveyFooter from "../../components/SurveyFooter/SurveyFooter";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setJobDescription } from "../../services/slices/jobSlice";

export default function TextEditor(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { job_description, jobDetail, updatePointer } = useSelector(
    (state) => state.job
  );
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const [contentState, setContentState] = useState("");
  const [text, setText] = useState(
    updatePointer
      ? job_description
        ? job_description
        : jobDetail.job_description
      : job_description
        ? job_description
        : ""
  );
  const [disabled, setDisabled] = useState(false);

  function handleNext() {
    dispatch(setJobDescription(text)).then(() => {
      navigate("/create_job/job_details");
    });
  }

  const onEditorStateChange = function (editorState) {
    setEditorState(editorState);
    setDisabled(
      editorState.getCurrentContent().getPlainText("\u0001").length !== 0
    );
    let text = draftToHtml(
      convertToRaw(editorState.getCurrentContent())
    ).toString();
    setText(text);
  };

  useEffect(() => {
    let data = updatePointer
      ? job_description
        ? job_description
        : jobDetail.job_description
      : job_description
        ? job_description
        : "";
    if (job_description || updatePointer) {
      const contentBlocks = htmlToDraft(data);
      const contentState = ContentState.createFromBlockArray(contentBlocks);
      const rawHtml = convertToRaw(contentState);
      setContentState(rawHtml);
    } else {
      setEditorState(EditorState.createEmpty());
    }
  }, [job_description]);

  return (
    <>
      <div className="job-description-container">
        <div className="create-job-description-container">
          <div className="job-description-wrapper">
            <div className="upper-create-suvey-container">
              <h2 className="header-1 create-survey-header create-job-description-header">
                Job Description
              </h2>
            </div>
            <Editor
              contentState={contentState}
              editorState={editorState}
              toolbarClassName="toolbarClassName"
              wrapperClassName="wrapperClassName"
              editorClassName="editorClassName"
              onEditorStateChange={onEditorStateChange}
            />
          </div>
          <SurveyFooter
            goBack
            disabled={!disabled}
            backTo={props.backTo}
            title="next"
            backgroundColor="blue-blue"
            onClick={handleNext}
          />
        </div>
      </div>
    </>
  );
}
