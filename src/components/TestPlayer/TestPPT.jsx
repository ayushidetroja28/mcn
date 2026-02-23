import axios from "axios";
import React, { useState } from "react";
import ButtonComponent from "../Button";
import './index.scss';
import { HEYGEN_X_API_KEY } from "../../utils/utils";

export default function TestPPT() {


  const linkToPPTFile = "https://s3mcnfiles.s3.ap-south-1.amazonaws.com/candidate/documents/Implementing+Decoder+Operations.pptx";
  const pdfUrl = "https://s3mcnfiles.s3.ap-south-1.amazonaws.com/candidate/documents/Implementing+Decoder+Operations.pdf";

  const [videoID, setVideoID] = useState("caf0a8bd9924423395c500ec6948e65a");

  const payload = {
    "video_inputs": [
      {
        "character": {
          "type": "avatar",
          "avatar_id": "Daisy-inskirt-20220818",
          "avatar_style": "normal"
        },
        "voice": {
          "type": "text",
          "input_text": "Welcome to the HeyGen API!",
          "voice_id": "2d5b0e6cf36f460aa7fc47e3eee4ba54"
        },
        "background": {
          "type": "color",
          "value": "#FAFAFA"
        }
      }
    ],
    "dimension": {
      "width": 1280,
      "height": 720
    },
    "aspect_ratio": "16:9",
    "test": true
  };

  const generateToken = () => {
    axios.post("https://api.heygen.com/v1/streaming.create_token", payload, { headers: { "Content-Type": "application/json", "X-Api-Key": HEYGEN_X_API_KEY } }).then((res) => {
      console.log("-----ewss------", res);
      if (res?.status === 200) {
        setVideoID(res?.data?.data?.video_id || "")
      }
    }).catch(error => {
      console.error('Error uploading file to S3:', error);
    });
  }

  const createVideo = () => {
    axios.post("https://api.heygen.com/v2/video/generate", payload, { headers: { "Content-Type": "application/json", "X-Api-Key": HEYGEN_X_API_KEY } }).then((res) => {
      console.log("-----ewss------", res);
      if (res?.status === 200) {
        setVideoID(res?.data?.data?.video_id || "")
      }
    }).catch(error => {
      console.error('Error uploading file to S3:', error);
    });
  }
  const getVideo = () => {
    axios.get(`https://api.heygen.com/v1/video_status.get?video_id=${videoID}`, { headers: { "Content-Type": "application/json", "X-Api-Key": HEYGEN_X_API_KEY } }).then((res) => {
      if (res?.data?.data?.status === "completed") {
        console.log("-----ewss---get---", res?.data?.data?.video_url);

      }

    }).catch(error => {
      console.error('Error uploading file to S3:', error);
    });
  }



  return (
    <div>


      <ButtonComponent name='CREATE VIDEO' onClick={() => createVideo()} />
      <ButtonComponent name='GENERATE TOKEN' onClick={() => generateToken()} />
      <ButtonComponent disabled={!videoID} name='GET VIDEO' onClick={() => getVideo()} />

      {/* <iframe src={pdfUrl} width="600"
        height="800" /> */}
    </div>
  );
}
