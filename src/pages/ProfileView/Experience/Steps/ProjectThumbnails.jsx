import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import { AiFillCloseCircle, AiOutlinePlus } from "react-icons/ai";
import { ImagesUpload } from "../../../../components";

const ProjectThumbnails = (props) => {
  const { values } = props;
  const [imagePreviewUrls, setImagePreviewUrls] = useState([]);

  const handleFileUpload = (e) => {
    const files = e.target.files;
    const previewUrls = [...imagePreviewUrls];

    for (let i = 0; i < files.length && i < 3; i++) {
      const file = files[i];
      // const imageUrl = URL.createObjectURL(file);
      previewUrls.push(file);
    }

    setImagePreviewUrls(previewUrls);
    values.thumbnail = previewUrls;
  };

  const handleRemoveImg = (imageUrl) => {
    const newArray = imagePreviewUrls.filter((item) => item !== imageUrl);
    setImagePreviewUrls(newArray);
    values.thumbnail = newArray;
  };

  // useEffect(() => {
  //   setImagePreviewUrls(values.thumbnail);
  // }, []);

  return (
    <div className="py-4">

      <Row>

      <ImagesUpload accept="image/*" isMultiple={true} name="thumbnail" {...props} />
        {/* <div>
          <div className="upload-btn-wrapper">
            <button type="button" className="btn">
              <AiOutlinePlus />
            </button>
            <input type="file" accept="image/*" multiple onChange={handleFileUpload} />
          </div>
          <div className="preview-thumbnail-div mt-3">
            {imagePreviewUrls?.map((imageUrl, index) => {
              return (
                <div className="thumbnail-img" key={index}>
                  <>
                    <AiFillCloseCircle
                      onClick={() => {
                        handleRemoveImg(imageUrl);
                      }}
                    />
                    <img key={index} src={typeof imageUrl === "object" ? URL.createObjectURL(imageUrl) : imageUrl} alt={`Preview ${index + 1}`} />
                    <p>{`Screenshot ${index + 1}`}</p>
                  </>
                </div>
              );
            })}
          </div>
        </div> */}
      </Row>
    </div>
  );
};

export default ProjectThumbnails;
