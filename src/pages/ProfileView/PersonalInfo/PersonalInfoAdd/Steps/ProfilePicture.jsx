import React, { useEffect, useState } from 'react';
import Card from "react-bootstrap/Card";
import * as Icon from "react-feather";
import {
    Button,
    Input, Label
} from "reactstrap";
import { Upload } from '../../../../../assets';
import EasyCropperModal from "../../../../../components/EasyCropperModal/EasyCropperModal";
import TakePhotoModal from '../../../../../components/TakePhotoModal/TakePhotoModal';
import * as faceapi from "face-api.js";
import { Loader } from '../../../../../components';
import axios from 'axios';

const ProfilePicture = (props) => {
    const { errors, values, setFieldValue } = props;

    const [profile, setProfile] = useState(values?.profilePic || Upload);

    const [modal, setModal] = useState(null);
    const [modalVideo, setModalVideo] = useState(null);

    const [logoUrl, setLogoUrl] = useState(null);
    const [imgUrl, setImgUrl] = useState(null);
    const [loader, setLoader] = useState(false);
    const [error, setError] = useState("");

    const logoChange = async (files) => {
        // uploadKnowledgeFile(files?.[0])
        const maxSizeInBytes = 1024 * 1024;
        if (files[0]?.size > maxSizeInBytes) {
            // errors.profilePic = "File size should not be more than 1 MB";
            setError("File size should not be more than 1 MB");
        } else {
            // errors.profilePic = "";
            setError("");
            setLoader(true);
            checkValidImage(files[0])
        }
    };

    const toggleModal = (id) => {
        if (modal !== id) {
            setModal(id);
        } else {
            setModal(null);
        }
    };
    const toggleModal2 = (id) => {
        if (modalVideo !== id) {
            setModalVideo(id);
        } else {
            setModalVideo(null);
        }
    };

    useEffect(() => {
        setLoader(true);
        loadModels();
    }, []);

    const loadModels = () => {
        Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
            faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
            faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
            faceapi.nets.faceExpressionNet.loadFromUri('/models'),
        ]).then(() => {
            setLoader(false);
        })
    };

    const checkValidImage = (file) => {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);

        img.onload = async () => {
            const detections = await faceapi.detectAllFaces(img, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceExpressions();
            if (detections.length === 0) {
                setLoader(false);
                // errors.profilePic = "No faces detected in the uploaded image.";
                setError("We couldn't detect a clear face in the uploaded image. Please upload a new photo with a clear and centered face.");
            } else {
                // errors.profilePic = "";
                setError("");
                setLogoUrl(URL.createObjectURL(file));
                setModal(true);
                setLoader(false);
                console.log("----detections------", detections);
            }
        };
    }

    return (
        <div>
            {loader && <Loader />}
            <div className='d-flex justify-content-center align-items-center flex-column'>
                <label className='text-secondary'><b>Your Photo</b></label>
                <div className='new-profile-pic mt-1'>
                    <div className="user-avatar-new-profile d-flex justify-content-center">
                        {values?.profilePic ? <>{
                            typeof values?.profilePic === "string" ? <>
                                <Card.Img id='profile_photo' variant="top" src={profile} className="avatar" />
                            </> : <Card.Img id='profile_photo' variant="top" src={URL.createObjectURL(values?.profilePic)} className="avatar" />
                        }</> : <>
                            <div className="photo-container" id="photoPlaceholder">
                                <img id="preview" src="#" alt="Preview" />
                                <span id="placeholderText">No photo selected</span>
                            </div>
                        </>}

                    </div>

                    <div className='d-flex justify-content-center align-items-center gap-3 mt-3'>
                        <label
                            htmlFor="profilePic"
                            style={{
                                margin: '5px',
                                display: 'inline-block',
                                padding: '4px 8px',
                                backgroundColor: '#1F6BD9', // Adjust to match your primary color
                                color: '#fff',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px', // Adjust for size="sm"
                                textAlign: 'center',
                            }}
                            id="profile_photo_take_photo"
                        >
                            Upload Photo
                        </label>
                        <Input
                            hidden
                            type="file"
                            name="profilePic"
                            id="profilePic"
                            accept="image/*"
                            onChange={(e) => {
                                logoChange(e.target.files);
                            }}
                        />
                        <Button size='sm' color='primary' id='profile_photo_take_photo' onClick={() => setModalVideo(true)}>Take Photo</Button>
                    </div>

                </div>

            </div>
            {error && <div className='error' id='profile_photo_error'>{error}</div>}

            {modal && (
                <EasyCropperModal
                    setFieldValue={setFieldValue}
                    name="profilePic"
                    modal={modal}
                    toggleModal={toggleModal}
                    setImgUrl={setImgUrl}
                    logoUrl={logoUrl}
                />
            )}
            {modalVideo && (
                <TakePhotoModal
                    modal={modalVideo}
                    toggleModal={toggleModal2}
                    setLogoUrl={setLogoUrl}
                    setModal={setModal}
                />
            )}

        </div>
    )
}

export default ProfilePicture