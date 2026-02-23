import React, { useEffect, useState } from 'react'
import { MdEdit } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";
import moment from 'moment';
import { Button } from "reactstrap";
import { NoNotes } from "../../../assets";
import { useDispatch, useSelector } from 'react-redux';
import { addSessionNotesAPI, deleteSessionNotesAPI, getSessionNotesAPI, updateSessionNotesAPI } from '../../../services/slices/sessionSlice';

const NotesComponent = ({ data, id, interviewer_id }) => {
    const [value, setValue] = useState("");
    const [noteID, setNoteID] = useState();
    const dispatch = useDispatch();

    const { getSessionNotesData } = useSelector((state) => state.session);

    useEffect(() => {
        dispatch(getSessionNotesAPI({ path: `${data.notes_route}?${data.instance_id}=${id}` }))
    }, [])

    const saveNote = () => {
        if (noteID) {
            dispatch(updateSessionNotesAPI({
                path: `${data.notes_route}`, data: {
                    "note_id": noteID,
                    "content": value
                }
            })).then((res) => {
                if (res?.data?.statusCode === 200) {
                    setValue("");
                    setNoteID();
                    dispatch(getSessionNotesAPI({ path: `${data.notes_route}?${data.instance_id}=${id}` }))
                }
            })
        } else {
            let a = data.type === "interview" ? {
                path: `${data.notes_route}`, data: {
                    "interview_instance_id": id,
                    "interviewer_id": interviewer_id,
                    "content": value
                }
            } : data.type === "mentor" ? {
                path: `${data.notes_route}`, data: {
                    "mentoring_instance_id": id,
                    "mentor_id": interviewer_id,
                    "content": value
                }
            } : {
                path: `${data.notes_route}`, data: {
                    "coaching_instance_id": id,
                    "coach_id": interviewer_id,
                    "content": value
                }
            };
            dispatch(addSessionNotesAPI(a)).then((res) => {
                if (res?.data?.statusCode === 200) {
                    setValue("");
                    dispatch(getSessionNotesAPI({ path: `${data.notes_route}?${data.instance_id}=${id}` }))
                }
            })
        }
    }

    const deleteNote = (note_id) => {
        dispatch(deleteSessionNotesAPI({ path: `${data.notes_route}?note_id=${note_id}` })).then((res) => {
            if (res?.data?.statusCode === 200) {
                dispatch(getSessionNotesAPI({ path: `${data.notes_route}?${data.instance_id}=${id}` }))
            }
        })
    }

    return (
        <div className="py-3 notes-view d-flex flex-column justify-content-between">
            <div className="note-list">
                {getSessionNotesData === "Interview notes not found" && <div className="d-flex justify-content-center flex-column py-5">
                    <img src={NoNotes} height={100} />
                    <div className="take-note-empty text-center mt-2">Take notes while during {data?.name}</div>
                </div>}

                {typeof getSessionNotesData !== "string" && (getSessionNotesData || [])?.map((item) => <div key={item?.note_id} className="note-box mt-2 p-2">
                    <div className="note-text">
                        {item?.content}
                    </div>
                    <div className="d-flex justify-content-between mt-3">
                        <div className="my-auto note-date">
                            {moment.utc(item?.timestamp).local().format("DD MMM YYYY hh:mm a")}
                        </div>
                        <div className="d-flex">
                            <div className="note-btn" onClick={() => { deleteNote(item?.note_id) }}>
                                <AiFillDelete color="blue" size={16} className="my-auto" /><div className="ms-2">DELETE</div>
                            </div>
                            <div className="note-btn ms-3" onClick={() => { setNoteID(item?.note_id); setValue(item?.content) }}>
                                <MdEdit color="blue" size={16} className="my-auto" /><div className="ms-2">EDIT</div>
                            </div>
                        </div>
                    </div>
                </div>)}
            </div>
            <div>
                <textarea value={value} placeholder="Add a note…" key="random1" name="displayName" className="add-note-input mt-2" onChange={(e) => setValue(e.target.value)} />
                <Button color='primary' onClick={() => saveNote()} className="w-100 mt-2" disabled={!value}>SAVE NOTE</Button>
            </div>

        </div>
    )
}

export default NotesComponent