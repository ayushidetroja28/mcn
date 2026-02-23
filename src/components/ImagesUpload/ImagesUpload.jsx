import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { AiFillCloseCircle, AiOutlinePlus } from "react-icons/ai";
import "./ImagesUpload.styles.scss";
import { useEffect } from "react";

const ImagesUpload = (props) => {
  const { name, values, isMultiple, isError, errors, touched, accept, setImage, handleCertificate, setCreatingModal } = props;
  const [imagePreviewUrls, setImagePreviewUrls] = useState(values[name]);
  const [singleimagePreview, setSingleimagePreview] = useState(values[name]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (values[name]) {
      if (isMultiple) {
        let a = [];
        values[name]?.map((item) => {
          if (typeof item === "string") {
            a.push(item)
          } else {
            if (item.type?.includes(accept.replaceAll("/*", ""))) {
              a.push(item)
            }
          }
        })
        setImagePreviewUrls(a);
      } else {
        setSingleimagePreview(values[name]);
      }
    }
  }, [values[name]])

  const handleFileUpload = (e) => {
    setError("");
    const maxSizeInBytes = 1024 * 1024;
    if (isMultiple) {
      if (accept) {
        const files = e.target.files;
        for (let i = 0; i < files.length && i < 3; i++) {
          if (files[i].size > maxSizeInBytes) {
            setError("File size should not be more than 1 MB");
          } else {
            if (!files[i].type?.includes(accept.replaceAll("/*", ""))) {
              setError("Please upload only png, jpg or jpeg file");
            } else {
              const previewUrls = imagePreviewUrls?.length > 0 ? [...imagePreviewUrls] : [];
              const file = files[i];
              previewUrls.push(file);
              setImagePreviewUrls(previewUrls);
              values[name] = previewUrls;
            }
          }

        }
      } else {

        const files = e.target.files;
        const previewUrls = imagePreviewUrls?.length > 0 ? [...imagePreviewUrls] : [];
        for (let i = 0; i < files.length && i < 3; i++) {
          if (files[i].size > maxSizeInBytes) {
            setError("File size should not be more than 1 MB");
          } else {
            const file = files[i];
            previewUrls.push(file);
          }
        }
        setImagePreviewUrls(previewUrls);
        values[name] = previewUrls;
      }
    } else {

      if (e.target.files[0].size > maxSizeInBytes) {
        setError("File size should not be more than 1 MB");
      } else {
        if (accept) {
          if (e.target.files[0].type?.includes(accept.replaceAll("/*", ""))) {
            const file = e.target.files[0];
            setSingleimagePreview(file);
            setImage && setImage(file);
            handleCertificate && handleCertificate(file);
            setCreatingModal && setCreatingModal(true);
            values[name] = file;
          } else {
            setSingleimagePreview();
            setImage && setImage();
            values[name] = null;
            setError("Please upload only png, jpg or jpeg file");
          }
        } else {
          const file = e.target.files[0];
          setSingleimagePreview(file);
          setImage && setImage(file);
          values[name] = file;
        }
      }


    }
    if (errors[name]) {
      errors[name] = "";
    }
  };

  const handleRemoveImg = (imageUrl) => {
    if (isMultiple) {
      const newArray = imagePreviewUrls?.filter((item) => item !== imageUrl);
      setImagePreviewUrls(newArray);
      values[name] = newArray;
    } else {
      setSingleimagePreview("");
      setImage && setImage("");
      values[name] = "";
    }
  };

  return (
    <Row className="images-upload-main">
      <div>
        <Row>
          <div className="col-md-2">
            <div className="upload-btn-wrapper-img ">
              <button type="button" className={`btn  ${isError(name)}`} id={`btn_${name}`}>
                <AiOutlinePlus />
              </button>

              <input
                id={`input_${name}`}
                accept={accept ? accept : ""}
                type="file"
                multiple={isMultiple ? true : false}
                onChange={handleFileUpload}
              />
            </div>
          </div>

          <div className="preview-thumbnail-div col-md-9 ms-3">
            {isMultiple
              ? imagePreviewUrls?.length > 0 &&
              imagePreviewUrls?.map((imageUrl, index) => {
                return (
                  <div className="thumbnail-img" key={index}>
                    <>
                      <AiFillCloseCircle
                        id={`colse_btn_${name}_${index}`}
                        onClick={() => {
                          handleRemoveImg(imageUrl);
                        }}
                      />
                      <img
                        id={`image_${name}_${index}`}
                        key={index}
                        src={typeof imageUrl === "object" ? URL.createObjectURL(imageUrl) : imageUrl}
                        alt={`Preview ${index + 1}`}
                      />
                      <p id={`p_${name}_${index}`}>{`Screenshot ${index + 1}`}</p>
                    </>
                  </div>
                );
              })
              : singleimagePreview && (
                <div className="thumbnail-img">
                  <>
                    <AiFillCloseCircle id={`colse_btn_${name}`} onClick={handleRemoveImg} />
                    <img id={`image_${name}`} src={typeof singleimagePreview === "object" ? URL.createObjectURL(singleimagePreview) : singleimagePreview} alt="" />
                  </>
                </div>
              )}
          </div>
        </Row>
        <Row>
          <Col md="6">
            {error && (
              <div id={`error_${name}`} className="error">{error}</div>
            )}
            {touched[name] && errors[name] && (
              <div id={`error_${name}`} className="error">{errors[name]}</div>
            )}
          </Col>
        </Row>
      </div>
    </Row>
  );
};

export default ImagesUpload;
