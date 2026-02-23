import React, { useRef, useEffect, useState } from 'react';

const styles = {
  videoContainer: {
    width: '300px',
    height: '300px'
  },
  videoElement: {
    width: '100%',
    height: '100%'
  }
};

const CallVideo = ({ stream }) => {
  const videoRef = useRef();
  const [dummyStream, setDummyStrem] = useState(null);
  useEffect(() => {
    if (dummyStream === null) {
      if (videoRef.current && stream) {
        setDummyStrem(stream);
        const remoteGroupCallVideo = videoRef.current;
        try {
          remoteGroupCallVideo.srcObject = stream;
        } catch (error) {
          remoteGroupCallVideo.src = window.URL.createObjectURL(stream);
        }

        remoteGroupCallVideo.onloadedmetadata = () => {
          remoteGroupCallVideo.play().catch(error => {
          });
        };
        remoteGroupCallVideo.oncanplay = () => {
          remoteGroupCallVideo.play().catch(error => {
          });
        };
      }
    }
  }, [stream]);

  return (
    // <div>
    <video ref={videoRef} playsInline muted style={styles.videoElement} />
    // </div>
  );
};

export default CallVideo;
