import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from "face-api.js";
import html2canvas from "html2canvas";
import { useDispatch } from 'react-redux';
import { getFileUploadURL } from '../../services/slices/projectSlice';
import { Button, Modal, ModalBody } from 'reactstrap';
import { addProctoringAPI } from '../../services/slices/proctoringSlice';
import moment from 'moment';
import Loader from '../Loader';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const WindowEventHandler = ({ id, type, setStatus }) => {
  const [windowStatus, setWindowStatus] = useState('focused');
  const [keyLogs, setKeyLogs] = useState([]);
  const videoRef = useRef();
  const canvasRef = useRef(null);
  const canvas2Ref = useRef(null);
  const [faceCount, setFaceCount] = useState(null);
  const [modal, setModal] = useState(false);
  const countHistoryRef = useRef([]); // Store recent detection counts
  const lastFacePositionRef = useRef(null); // Track last face position for continuity
  const dispatch = useDispatch();
  const firstTime = useRef(0);
  const photoIntervalId = useRef(null);
  const instanceID = useRef(null);
  const recvideoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const streamRef = useRef(null); // Store stream reference for cleanup
  const navigate = useNavigate();
  const [cameraPermissionDenied, setCameraPermissionDenied] = useState(false);
  const cheatingFrames = useRef(0);


  const startScreenRecording = async () => {
    try {
      if (!recvideoRef.current) {
        console.error('recvideoRef is not initialized');
        return;
      }
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'monitor' },
      });
      streamRef.current = stream; // Store stream for cleanup
      recvideoRef.current.srcObject = stream;
      console.log('Stream assigned to recvideoRef:', recvideoRef.current.srcObject);

      // Initialize MediaRecorder
      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: 'video/webm',
      });

      // Collect recorded data
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      // Save recording on stop
      mediaRecorderRef.current.onstop = () => {
        console.log('Screen recording stopped');
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        recordedChunksRef.current = [];
        // Optionally save or process the blob here
      };

      // Start recording
      mediaRecorderRef.current.start();
      console.log('Screen recording started');
      console.log("------- mediaRecorderRef.current.state----------", mediaRecorderRef.current.state);
      console.log("------- recvideoRef.current.srcObject----------", recvideoRef.current.srcObject);

      // Stop recording when stream ends
      stream.getVideoTracks()[0].onended = () => {
        console.log('Screen sharing stopped by user');
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
      };
    } catch (err) {
      console.error('Error starting screen recording:', err);
    }
  };

  const stopScreenRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
        console.log('Stopped screen recording track:', track.kind);
      });
      streamRef.current = null;
    }
    if (recvideoRef.current) {
      recvideoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (id) {
      instanceID.current = id;
    }
  }, [id])

  // Load models and start webcam
  useEffect(() => {
    const loadModelsAndStartWebcam = async () => {
      try {
        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri('/models'),
          faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
        ]);
        console.log('Models loaded successfully');
        await requestCameraPermission();
      } catch (err) {
        console.error('Error loading models:', err);
      }
    };


    const requestCameraPermission = async () => {
      try {
        const permissionStatus = await navigator.permissions.query({ name: 'camera' });
        if (permissionStatus.state === 'denied') {
          setCameraPermissionDenied(true);
          toast.error("Please grant camera permission to proceed!");
          navigate(-1); // Go back if permission is denied
          return;
        }

        if (permissionStatus.state === 'prompt' || permissionStatus.state === 'granted') {
          startWebcam();
          startScreenRecording();
        }

        // Listen for permission changes
        permissionStatus.onchange = () => {
          if (permissionStatus.state === 'denied') {
            setCameraPermissionDenied(true);
            toast.error("Please grant camera permission to proceed!");
            navigate(-1); // Go back if permission is denied
          } else if (permissionStatus.state === 'granted') {
            setCameraPermissionDenied(false);
            startWebcam();
            startScreenRecording();
          }
        };
      } catch (err) {
        console.error('Error checking camera permission:', err);
        setCameraPermissionDenied(true);
        toast.error("Please grant camera permission to proceed!");
        navigate(-1); // Go back if permission check fails
      }
    };

    const startWebcam = () => {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            console.log('Webcam started');
          }
        })
        .catch((err) => {
          console.error('Error accessing webcam:', err);
          setCameraPermissionDenied(true);
          toast.error("Please grant camera permission to proceed!");
          navigate(-1);
        });
    };

    loadModelsAndStartWebcam();
  }, []);

  useEffect(() => {
    let intervalId = null; // Store interval ID
    let isMounted = true; // Flag to track component mount state

    const detectFaces = async () => {
      if (!isMounted) return; // Skip if component is unmounted
      if (videoRef.current && videoRef.current.srcObject && !videoRef.current.paused && videoRef.current.readyState >= 2) {
        try {
          const detections = await faceapi
            .detectAllFaces(videoRef.current)
            .withFaceLandmarks();

          const currentCount = detections.length;

          // Add to history (keep last 10 frames for robust smoothing)
          countHistoryRef.current.push(currentCount);
          if (countHistoryRef.current.length > 10) {
            countHistoryRef.current.shift();
          }

          // Check face continuity using bounding box position
          let isFaceContinuous = false;
          if (detections.length > 0 && lastFacePositionRef.current) {
            const { x, y } = detections[0].detection.box;
            const { x: lastX, y: lastY } = lastFacePositionRef.current;
            isFaceContinuous = Math.abs(x - lastX) < 50 && Math.abs(y - lastY) < 50;
          }
          if (detections.length > 0) {
            lastFacePositionRef.current = detections[0]?.detection.box || null;
          }

          // Only set count to 0 if no faces detected for all recent frames
          const recentCounts = countHistoryRef.current;
          const allZero = recentCounts.every((count) => count === 0);
          const newCount = allZero && !isFaceContinuous ? 0 : Math.max(1, currentCount);
          if (newCount === 0 && modal === false && firstTime.current === 0) {
            setModal(true);
          }
          if (newCount >= 1) {
            if (detections) {
              const landmarks = detections?.[0]?.landmarks;

              const nose = landmarks.getNose();
              const leftEye = landmarks.getLeftEye();
              const rightEye = landmarks.getRightEye();
              const jaw = landmarks.getJawOutline();

              const noseX = nose[3].x;
              const leftEyeX = leftEye[0].x;
              const rightEyeX = rightEye[3].x;

              const chinY = jaw[8].y;
              const eyeAvgY = (leftEye[1].y + rightEye[1].y) / 2;

              const jawTopY = jaw[0].y;
              const jawBottomY = jaw[8].y;
              const faceHeight = jawBottomY - jawTopY;

              let headDirection = "forward";

              // Dynamic thresholding
              if (noseX < leftEyeX - 10) {
                headDirection = "right";
              } else if (noseX > rightEyeX + 10) {
                headDirection = "left";
              } else if ((chinY - eyeAvgY) < faceHeight * 0.55) {
                headDirection = "down";
              }

              if (["left", "right", "down"].includes(headDirection)) {
                cheatingFrames.current += 1;
              } else {
                cheatingFrames.current = 0;
              }

              if (cheatingFrames.current >= 5) {  // adjust threshold for 1+ sec
                cheatingFrames.current = 0;
                console.log("================", `looking_${headDirection}`);

                // capturePhoto({ violation: `looking_${headDirection}` });
              }
            }
            setStatus && setStatus('Started');
            setModal(false);
          }
          firstTime.current = firstTime.current + 1;
          setFaceCount(newCount);
        } catch (err) {
          console.error('Error during face detection:', err.message, err.stack);
        }
      } else {
        console.warn('Video element or stream is invalid, skipping detection');
      }
    };

    // Start detection when video is ready
    const video = videoRef.current;
    if (video) {
      const startDetection = () => {
        if (isMounted) {
          console.log('Starting face detection interval');
          intervalId = setInterval(detectFaces, 200);
        }
      };
      video.addEventListener('play', startDetection);
    }

    // Cleanup on unmount
    return () => {
      console.log('Cleaning up face detection useEffect');
      isMounted = false; // Mark component as unmounted
      if (intervalId) {
        console.log('Clearing interval:', intervalId);
        clearInterval(intervalId);
        intervalId = null;
      }
      if (video && video.srcObject) {
        console.log('Stopping webcam stream');
        const stream = video.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach((track) => {
          track.stop();
          console.log('Stopped track:', track.kind);
        });
        video.srcObject = null;
      }
      if (video) {
        video.removeEventListener('play', detectFaces);
      }
    };
  }, []);

  // Handle window blur and focus events
  useEffect(() => {
    const handleBlur = () => {
      setWindowStatus('blurred');
      if (mediaRecorderRef.current) {
        setTimeout(() => {
          if (instanceID.current) {
            TakeScreenShotUpload({ violation: "tab_focus_lost" });
          }
        }, 1000)
      }
      // console.log('Window lost focus');
    };

    const handleFocus = () => {
      setWindowStatus('focused');
      // console.log('Window gained focus');
    };

    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      console.log("-----mediaRecorderRef.current--------", mediaRecorderRef.current);

      stopScreenRecording();
    };
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      const isCtrlOrCmd = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();

      if (isCtrlOrCmd) {
        setKeyLogs((prev) => [...prev, `Blocked: ${key} at ${new Date().toLocaleTimeString()}`]);
      }
      if (key === 'alt') {
        setKeyLogs((prev) => [...prev, `Blocked: ${key} at ${new Date().toLocaleTimeString()}`]);
      }
      if (key === 'tab') {
        setKeyLogs((prev) => [...prev, `Blocked: ${key} at ${new Date().toLocaleTimeString()}`]);
      }
      // Detect specific shortcuts
      if (isCtrlOrCmd && ['t', 'n'].includes(key)) {
        event.preventDefault();
        const shortcut = `${event.ctrlKey ? 'Ctrl' : 'Cmd'}+${key.toUpperCase()}`;
        setKeyLogs((prev) => [...prev, `Blocked: ${shortcut} at ${new Date().toLocaleTimeString()}`]);
        console.log(`Blocked shortcut: ${shortcut}`);
      }

      // Detect Ctrl+Tab or Cmd+Tab
      if (isCtrlOrCmd && (key === 'tab')) {
        event.preventDefault();
        const shortcut = `${event.ctrlKey ? 'Ctrl' : 'Cmd'}+Tab`;
        setKeyLogs((prev) => [...prev, `Blocked: ${shortcut} at ${new Date().toLocaleTimeString()}`]);
        console.log(`Blocked shortcut: ${shortcut}`);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const startInterval = ({ violation }) => {
    // console.log("----------start---------", faceCount);
    photoIntervalId.current = setInterval(() => {
      if (instanceID.current) {
        capturePhoto({ violation: violation })
      }
    }, 5000);
  };

  const stopInterval = () => {
    // console.log("----------stop---------", faceCount);
    if (photoIntervalId.current) {
      clearInterval(photoIntervalId.current);
      photoIntervalId.current = null;
    }
  };

  useEffect(() => {
    if (modal === false) {
      if (faceCount === 0) {
        startInterval({ violation: "no_face_detected" });
      } else if (faceCount > 1) {
        startInterval({ violation: "multiple_faces_detected" });
      } else if (faceCount === 1) {
        stopInterval();
      }
    }
    return () => {
      stopInterval();
    };


  }, [faceCount])

  const TakeScreenShotUpload = ({ violation }) => {
    const video = recvideoRef.current;
    const canvas = canvas2Ref.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      // Set canvas size to match video
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Draw the current video frame onto the canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      // Get the image as a data URL
      const dataUrl = canvas.toDataURL('image/jpeg').split("base64,")[1];
      canvas.width = "0";
      canvas.height = '0';
      dispatch(getFileUploadURL({
        uploads: [{
          content: dataUrl,
          filename: `${violation}.jpg`,
          tag: "projects",
          type: "image",
        }],
      })).then((response) => {
        if (response) {
          dispatch(addProctoringAPI({
            "session_id": String(instanceID.current),
            "type": type,
            "violation": violation,
            "datetime": Date.parse(moment(new Date()).format('YYYY-MM-DDTHH:mm:ss')),
            "image_proof": response?.data?.payload[0]
          }))
        }
        console.log("----ssss-------", response?.data?.payload[0]);
      });
    }
  }

  const capturePhoto = ({ violation }) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      // Set canvas size to match video
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Draw the current video frame onto the canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      // Get the image as a data URL
      const dataUrl = canvas.toDataURL('image/jpeg').split("base64,")[1];
      canvas.width = "0";
      canvas.height = '0';
      dispatch(getFileUploadURL({
        uploads: [{
          content: dataUrl,
          filename: `${violation}.jpg`,
          tag: "projects",
          type: "image",
        }],
      })).then((response) => {
        if (response) {
          dispatch(addProctoringAPI({
            "session_id": String(instanceID.current),
            "type": type,
            "violation": violation,
            "datetime": Date.parse(moment(new Date()).format('YYYY-MM-DDTHH:mm:ss')),
            "image_proof": response?.data?.payload[0]
          }))
        }
        console.log("----ssss-------", response?.data?.payload[0]);
      });
    }
  };

  const CantSeeFaceModal = () => {
    const videoRef2 = useRef();

    useEffect(() => {
      let stream = null;

      const startWebcam = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef2.current) {
            videoRef2.current.srcObject = stream;
            console.log('Webcam started for CantSeeFaceModal');
          }
        } catch (err) {
          console.error('Error accessing webcam in CantSeeFaceModal:', err);
        }
      };

      startWebcam();

      return () => {
        console.log('Cleaning up CantSeeFaceModal webcam');
        if (stream) {
          const tracks = stream.getTracks();
          tracks.forEach((track) => {
            track.stop();
            console.log('Stopped modal track:', track.kind);
          });
          stream = null;
        }
        if (videoRef2.current) {
          videoRef2.current.srcObject = null;
        }
      };
    }, []);

    return (
      <Modal
        isOpen={modal}
        backdrop="static"
        className="modal-dialog-centered modal-90w confirmation-modal loader-modal-wrapper"
      >
        <ModalBody className="">
          <div className="loader-modal-wrapper d-flex flex-column justify-content-center align-items-center">
            <h1 className="loader-modal-text header-3">{`Our AI Can't Detect Your Face`}</h1>
            <video ref={videoRef2} autoPlay muted width="380" height="300" className='my-3' />
            <div className='text-3'>You should see your camera feed here. If you see a Black screen, it is mostly camera error. Check your device's camera.</div>
          </div>
        </ModalBody>
      </Modal>
    )
  }

  return (
    <>
      {modal && <CantSeeFaceModal />}
      <video ref={videoRef} autoPlay muted width="0" height="0" style={{ visibility: 'hidden' }} />
      <video ref={recvideoRef} autoPlay muted width="0" height="0" style={{ visibility: 'hidden' }} />
      <canvas ref={canvasRef} width="0" height="0" style={{ visibility: 'hidden' }} />
      <canvas ref={canvas2Ref} width="0" height="0" style={{ visibility: 'hidden' }} />
    </>
  );
};

export default WindowEventHandler;