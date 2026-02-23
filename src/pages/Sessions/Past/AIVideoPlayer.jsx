import React, { useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import ReactPlayer from "react-player";
import { Card, CardBody, Col, Row } from "reactstrap";
import VideoThumbnail from 'react-video-thumbnail';
import { CardContent } from "../../../components";
import { VIDEO_THUMB } from "../../../assets";

const AIVideoPlayer = (props) => {

  // const VideoThumbnail = ({ videoUrl }) => {
  //   const playerRef = useRef(null);
  //   const canvasRef = useRef(null);
  //   const [thumbnail, setThumbnail] = useState(null);
  //   const [blobUrl, setBlobUrl] = useState(null);

  //   useEffect(() => {
  //     const fetchVideo = async () => {
  //       try {
  //         const response = await fetch(videoUrl);
  //         const blob = await response.blob();
  //         const url = URL.createObjectURL(blob);
  //         setBlobUrl(url);
  //       } catch (error) {
  //         console.error('Error fetching video:', error);
  //       }
  //     };

  //     fetchVideo();
  //   }, [videoUrl]);

  //   const captureThumbnail = () => {
  //     const player = playerRef.current.getInternalPlayer();
  //     const canvas = canvasRef.current;

  //     if (player && canvas) {
  //       const context = canvas.getContext('2d');
  //       context.drawImage(player, 0, 0, canvas.width, canvas.height);
  //       setThumbnail(canvas.toDataURL('image/png'));
  //     }
  //   };
  //   return (
  //     <div>
  //       {blobUrl && (
  //         <ReactPlayer
  //           ref={playerRef}
  //           url={blobUrl}
  //           width="320px"
  //           height="240px"
  //           playing={false}
  //           onReady={captureThumbnail}
  //           style={{ display: 'none' }}
  //         />
  //       )}
  //       <canvas ref={canvasRef} width="120" height="80" style={{ display: 'none' }} />
  //       {thumbnail && <img src={thumbnail} alt="Video Thumbnail" />}
  //     </div>
  //   );
  // };
  const [playing, setPlaying] = useState(true);
  const [urls, setUrls] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (props?.videoData?.length > 0) {
      let a = [];
      props?.videoData?.map((item, index) => {
        a.push({ text: `Question ${index + 1}`, url: item?.question_thumbnail, main_url: item?.question_url });
        a.push({ text: `Answer ${index + 1}`, url: item?.answer_thumbnail, main_url: item?.answer });
      })
      setUrls(a);
    }
  }, [props.videoData])

  const onVideoEnd = () => {
    if (current === urls?.length - 1) {
      props.setAIVideoModalShow(false);
    } else {
      setCurrent(current + 1);
    }
  }
  const onVideoSelect = (item, index) => {
    setCurrent(index);
  }

  return (
    <>
      <Modal {...props} className="notes-modal" centered size="lg">
        <Modal.Header>
          <div className="d-flex justify-content-between">

            <Modal.Title id="contained-modal-title-vcenter">
              AI Interview Recordings
            </Modal.Title>
            <div className="mt-auto">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={props.onHide}
              ></button>
            </div>
          </div>
        </Modal.Header>

        <div>
          <div className="match-height d-flex">
            <div className="border-2 border-dark border-primary rounded-1">

              <Card>
                {/* <CardContent className="clearfix"> */}
                <div style={{ height: "360px", width: "150px", overflowY: "scroll", overflowX: "hidden" }}>
                  {urls?.map((item, index) => <div className="cursor-pointer mt-1 d-flex justify-content-center align-items-center flex-column" onClick={() => onVideoSelect(item, index)}>
                    <div className={` ${current === index ? "border border-1 border-primary rounded-1" : ""}`}>
                      <div className={`p-1 text-start ${current === index ? "text-primary fw-bold" : ""}`}>{item?.text}</div>
                      <img
                        src={item?.url || VIDEO_THUMB}
                        // thumbnailHandler={(thumbnail) => console.log(thumbnail)}
                        width={120}
                        height={80}
                      />
                    </div>
                    <hr className="w-100 " />
                  </div>)}
                </div>
                {/* </CardContent> */}

              </Card>
            </div>
            <div>
              <p className="text-start mx-2">
                <ReactPlayer
                  url={urls?.[current]?.main_url}
                  playing={playing}
                  width="100%"
                  onEnded={(e) => onVideoEnd()}
                  on
                  controls={true}
                />

              </p>
            </div>
          </div>

        </div>

      </Modal>
    </>
  );
};

export default AIVideoPlayer;
