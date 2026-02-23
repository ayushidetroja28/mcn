import photo from "../../assets/images/survey/photo@3x.png";
import play from "../../assets/images/survey/play-button-2@3x.png";
import link from "../../assets/images/survey/link-1@3x.png";
import zip from "../../assets/images/survey/zip-icon.png";
import code from "../../assets/images/survey/code-image-yellow.png";
import "./ProjectUploadButton.css";
import { useRef, useState } from "react";
import ErrorModal from "../Modal/ErrorModal";

export default function ProjectUploadButton(props) {
  const ref = useRef();
  const [errorModal, setErrorModal] = useState(false);
  const errorText = [
    "You can only upload jpg, jpeg or png file",
    "You can only upload mp4 file",
    "You can only upload ppt",
    "You can only upload zip file",
  ];

  const checkValidFile = (name, type) => {
    let split = name.split(".");
    let extention = split[split.length - 1];
    if (type === "image" && extention === "jpg") {
      return true;
    }
    if (type === "image" && extention === "jpeg") {
      return true;
    }
    if (type === "image" && extention === "png") {
      return true;
    }
    if (type === "video" && extention === "mp4") {
      return true;
    }
    if (type === "ppt" && extention === "ppt") {
      return true;
    }
    if (type === "ppt" && extention === "pptx") {
      return true;
    }
    if ((type === "zip" || type === "zip2") && extention === "zip") {
      return true;
    }
    return false;
  };

  function handleChange(e) {
    let files = e.target.files;
    let allFiles = [];
    if (
      files[0].type.match("image.*") ||
      files[0].type.match("video.*") ||
      files[0].type.match("audio.*") ||
      files[0].type.match("ppt.*") ||
      files[0].type.match("application.*")
    ) {
      for (let i = 0; i < files.length; i++) {
        let file = files[i];
        if (checkValidFile(file.name, props.type)) {
          let reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => {
            let fileInfo = {
              name: file.name,
              type: file.type,
              size: Math.round(file.size / 1000) + " kB",
              base64: reader.result,
              base64upload: reader.result.split("base64,")[1],
            };
            allFiles.push(fileInfo);
            if (allFiles.length === files.length) {
              props.onUpload(allFiles);
            }
          };
        } else {
          setErrorModal(true);
        }
      }
    } else {
      let file = e.target.files[0];
      if (checkValidFile(file.name, props.type)) {
        props.onUpload(file);
      } else {
        setErrorModal(true);
      }
    }
  }

  function uploadFile() {
    return ref.current.click();
  }

  const getImage = (type) => {
    if (type === "image") {
      return photo;
    }
    if (type === "video") {
      return play;
    }
    if (type === "link") {
      return link;
    }
    if (type === "zip") {
      return zip;
    }
    if (type === "ppt") {
      return zip;
    }
    if (type === "zip2") {
      return code;
    }
    if (type === "code") {
      return code;
    }
    if (type === "drawio") {
      return code;
    }
    if (type === "quill_document") {
      return code;
    }
  };

  const getText = (type) => {
    if (type === "image") {
      return "Upload Image (jpg/png/jpeg)";
    }
    if (type === "video") {
      return "Upload Video (mp4)";
    }
    if (type === "link") {
      return "Link";
    }
    if (type === "zip") {
      return "Upload Documents (zip)";
    }
    if (type === "ppt") {
      return "Upload PPT";
    }
    if (type === "zip2") {
      return "Upload Code (zip)";
    }
    if (type === "code") {
      return "Code Online";
    }
    if (type === "drawio") {
      return "Draw Diagram";
    }
    if (type === "quill_document") {
      return "Create Document";
    }
  };

  return (
    <div className="project-upload-button-container">
      {errorModal && (
        <ErrorModal
          modal={errorModal}
          setModal={setErrorModal}
          text={
            props.type === "image"
              ? errorText[0]
              : props.type === "video"
                ? errorText[1]
                : props.type === "ppt"
                  ? errorText[2]
                  : errorText[3]
          }
        />
      )}
      <div
        className="project-upload-button-wrapper"
        onClick={() => {
          if (
            props.type === "image" ||
            props.type === "video" ||
            props.type === "zip" ||
            props.type === "ppt" ||
            props.type === "zip2"
          ) {
            uploadFile();
          } else {
            props.onClick();
          }
        }}
      >
        <input
          id='file'
          type="file"
          ref={ref}
          hidden
          onChange={handleChange}
          onClick={(e) => (e.target.value = "")}
          multiple
          accept={`${props.type === "zip" ? ".zip" : props.type + "/*"}`}
        />
        <img
          id={getImage(props.type)}
          src={getImage(props.type)}
          alt="file-icon"
          className={`project-upload-image ${props.type === "zip" ? "project-upload-zip-icon" : ""
            }`}
        />
        <h1 id={getText(props.type)} className="text-3 project-upload-button-text">
          {getText(props.type)}
        </h1>
      </div>
    </div>
  );
}
