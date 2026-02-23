import React, { useEffect, useRef, useState } from "react";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import * as faceapi from "face-api.js";

const TakePhotoModal = ({
    modal,
    toggleModal,
    setLogoUrl,
    setModal
}) => {
    const videoRef = useRef();
    const videoStream = useRef();
    const [face, setFace] = useState([]);

    const capturePhoto = () => {
        const video = videoRef.current;
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Convert the canvas to a data URL
        const dataURL = canvas.toDataURL('image/jpeg');

        // Display the captured photo
        setLogoUrl(dataURL);
        stopVideo();
        toggleModal(!modal);
        setModal(true);
        // Clean up
        canvas.remove();
    };


    useEffect(() => {
        startVideo();
        videoRef && loadModels();
        return () => {
            stopVideo();
        };
    }, []);

    const loadModels = () => {
        Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
            faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
            faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
            faceapi.nets.faceExpressionNet.loadFromUri('/models'),
        ]).then(() => {
            faceDetection();
        })
    };

    const startVideo = () => {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then((currentStream) => {
                videoStream.current = currentStream;
                videoRef.current.srcObject = currentStream;
            })
            .catch((err) => {
                console.error(err)
            });
    }

    const stopVideo = () => {
        if (videoStream.current) {
            videoStream.current.getTracks().forEach(track => {
                track?.stop();
            });
            // stop only audio
            videoStream.current.getAudioTracks()?.[0]?.stop();
            // stop only video
            videoStream.current.getVideoTracks()?.[0]?.stop();
        }
    }

    const faceDetection = async () => {
        setInterval(async () => {
            if (videoRef.current) {
                const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceExpressions();
                setFace(detections);
            }
        }, 1000)
    }

    return (
        <div className={`theme-modal-primary primary`}>
            <Modal
                isOpen={modal}
                toggle={() => toggleModal(!modal)}
                className="modal-dialog-centered"
            >
                <ModalHeader toggle={() => toggleModal(!modal)} id='profile_photo_detect_face_header'>Take Photo</ModalHeader>
                <ModalBody>
                    <div
                        className="img-set"
                        style={{ minHeight: "300px", minWidth: "400px" }}
                    >
                        <video id='profile_photo_detect_face_video' style={{ width: "465px" }} crossOrigin='anonymous' ref={videoRef} autoPlay ></video>
                    </div>
                </ModalBody>
                {face?.length === 0 && <p id='profile_photo_detect_face_error' className="text-center text-danger">Ensure you face is positioned properly in center of camera</p>}
                <ModalFooter>
                    <Button id='profile_photo_detect_face_submit_btn' disabled={face?.length === 0} color="primary" onClick={() => capturePhoto()}>
                        Submit
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
};

export default TakePhotoModal;