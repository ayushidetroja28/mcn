import { useEffect, useState } from "react";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import editImage from "../../assets/images/survey/edit.png";
import trashImage from "../../assets/images/survey/trash@3x.png";
import "./TrainingNotes.css";
import { useDispatch } from "react-redux";
import { addTrainingNotesAPI, deleteTrainingNotesAPI, getTrainingNotesAPI, updateTrainingNotesAPI } from "../../services/slices/trainingSlice";
import { useSelector } from "react-redux";
import moment from "moment";

export default function TrainingNotes({ training_id, training_instance_id, section_id, subsection_id }) {
  const dispatch = useDispatch();
  const [value, setValue] = useState("");
  const [noteID, setNoteID] = useState();

  const { getTrainingNotesData } = useSelector((state) => state.training);

  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = '';
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0])
          .map((result) => result.transcript)
          .join('');
        // const amplitude = transcript?.length;
        setValue(transcript);
      };
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);

      if (isListening) {
        recognition.start();
      } else {
        recognition.stop();
      }

      return () => {
        recognition.stop();
      };
    }
  }, [isListening]);

  useEffect(() => {
    dispatch(getTrainingNotesAPI(training_instance_id))
  }, [])

  const saveNote = () => {
    setIsListening(false);
    if (noteID) {
      dispatch(updateTrainingNotesAPI({
        "note_id": noteID,
        "content": value
      })).then((res) => {
        if (res?.data?.status === 200) {
          setValue("");
          setNoteID();
          dispatch(getTrainingNotesAPI(training_instance_id))
        }
      })
    } else {
      dispatch(addTrainingNotesAPI({
        "training_instance_id": training_instance_id,
        "training_id": Number(training_id),
        "section_id": section_id,
        "subsection_id": subsection_id,
        "text": value
      })).then((res) => {
        if (res?.data?.status === 200) {
          setValue("");
          dispatch(getTrainingNotesAPI(training_instance_id))
        }
      })
    }
  }

  const deleteNote = (note_id) => {
    dispatch(deleteTrainingNotesAPI(note_id)).then((res) => {
      if (res?.data?.status === 200) {
        dispatch(getTrainingNotesAPI(training_instance_id))
      }
    })
  }

  return (
    <div className="training-notes-container">
      <div className="d-flex justify-content-end">
        <ButtonPrimary
          // disabled={!value}
          title={isListening ? 'Stop Listening' : 'Start Listening'}
          backgroundColor="blue-blue"
          onClick={() => setIsListening((prev) => !prev)}
        />
      </div>
      <textarea
        value={value}
        type="text"
        className="training-notes-input text-2b mt-2"
        onChange={(e) => setValue(e.target.value)}
      ></textarea>
      <div className="training-notes-save-button-container">
        <ButtonPrimary
          disabled={!value}
          title="Save note"
          backgroundColor="blue-blue"
          onClick={() => saveNote()}
        />
      </div>
      <div className="training-notes-list-container">
        {(getTrainingNotesData || [])?.map((note, index) => {
          return (
            <div className="training-notes-list-item">
              <h1 className="text-2b training-notes-text">{note?.content || ""}</h1>
              <div className="training-notes-date-button-container">
                <h1 className="text-tiny-normal">{moment.utc(note?.timestamp).local().format("DD MMM YYYY hh:mm a")}</h1>
                <div className="training-notes-button-container">
                  <ButtonPrimaryOutlined
                    backgroundColor="blue-blue"
                    title="Delete"
                    backImageLarge={trashImage}
                    onClick={() => { deleteNote(note?.note_id) }}
                  />
                  <ButtonPrimaryOutlined
                    backgroundColor="blue-blue"
                    title="Edit"
                    backImageLarge={editImage}
                    onClick={() => { setNoteID(note?.note_id); setValue(note?.content) }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
