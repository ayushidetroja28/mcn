import React, { useEffect, useRef, useState } from 'react';
import { useAudioRecorder } from "react-audio-voice-recorder";
import { ButtonPrimary } from '../Buttons/Buttons';
import './video-recorder.scss';

const TestVideoRecoder = () => {
    const [recording, setRecording] = useState(false);
    const [videoBlob, setVideoBlob] = useState(null);
    const [videoUrl, setVideoUrl] = useState(null);
    const mediaRecorderRef = useRef(null);
    const videoRef = useRef(null);
    const streamRef = useRef(null);

    const handleStart = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        videoRef.current.srcObject = stream;
        videoRef.current.play();

        mediaRecorderRef.current = new MediaRecorder(stream);
        const chunks = [];

        mediaRecorderRef.current.ondataavailable = (event) => {
            if (event.data.size > 0) {
                chunks.push(event.data);
            }
        };

        mediaRecorderRef.current.onstop = () => {
            const blob = new Blob(chunks, { type: 'video/webm' });
            setVideoBlob(blob);
            const videoURL = URL.createObjectURL(blob);
            setVideoUrl(videoURL);
            videoRef.current.srcObject = null;
            videoRef.current.src = videoURL;
            // videoRef.current.play();
        };

        mediaRecorderRef.current.start();
        setRecording(true);
    };

    const handleStop = () => {
        mediaRecorderRef.current.stop();
        streamRef.current.getTracks().forEach(track => track.stop());
        setRecording(false);
    };

    const handleRerecord = () => {
        setVideoBlob(null);
        setVideoUrl(null);
        videoRef.current.src = null;
    };

    return (
        <div className='video-container'>
            <video ref={videoRef} width="400" height="300" controls></video>

            <div className='button-container'>
                {!recording && !videoBlob && (
                    <ButtonPrimary onClick={handleStart} title='Start Recording' />
                )}
                {recording && (
                    <ButtonPrimary onClick={handleStop} title='Stop Recording' />
                )}
                {!recording && videoBlob && (
                    <>
                        <ButtonPrimary onClick={handleStart} title='Re-record' />
                        {/* <video src={videoUrl} width="400" height="300" controls></video> */}
                    </>
                )}
            </div>
        </div>
    )
}

export default TestVideoRecoder