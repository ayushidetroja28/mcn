import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import close from "../../assets/images/survey/mask@3x.png";
import rightArrow from "../../assets/images/survey/next-arrow.png";
import leftArrow from "../../assets/images/survey/previous-arrow.png";
import {
  setUploadTab
} from "../../services/slices/projectSlice";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import "./UploadedProjectFiles.css";
import { AiFillEdit } from "react-icons/ai";
import * as Icon from "react-feather";

export default function UploadedProjectFiles({
  header,
  images,
  videos,
  links,
  zip,
  ppt,
  code_zip,
  code_online,
  removeItem,
  editItem,
  pastSubmitted,
  showClose,
  assignment,
  diagram,
  quill_document,
  downLoad
}) {
  const dispatch = useDispatch();
  const { projectSaved, uploadtab } = useSelector((state) => state.project);
  const [selected, setSelected] = useState("images");

  useEffect(() => {
    setSelected(uploadtab);
  }, [uploadtab]);

  const handleArrowClick = (direction) => {
    if (selected === "images" && direction === "next") {
      dispatch(setUploadTab("videos")).then(() => {
        setSelected("videos");
      });
    }
    if (selected === "videos" && direction === "next") {
      dispatch(setUploadTab("links")).then(() => {
        setSelected("links");
      });
    }
    if (selected === "links" && direction === "next") {
      dispatch(setUploadTab("documents")).then(() => {
        setSelected("documents");
      });
    }
    if (selected === "documents" && direction === "previous") {
      dispatch(setUploadTab("links")).then(() => {
        setSelected("links");
      });
    }
    if (selected === "links" && direction === "previous") {
      dispatch(setUploadTab("videos")).then(() => {
        setSelected("videos");
      });
    }
    if (selected === "videos" && direction === "previous") {
      dispatch(setUploadTab("images")).then(() => {
        setSelected("images");
      });
    }
  };

  const getNameOfFile = (name) => {
    let res = name?.split("/");
    let data = res[res?.length - 1]?.split("-");
    return data[data?.length - 1];
  };

  const getCount = () => {
    let count = 0;
    if (code_zip?.length) {
      count++;
    }
    if (code_online) {
      count++;
    }
    return count;
  };

  const clickOnDownload = async (file) => {
    try {
      const response = await fetch(file);
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = getNameOfFile(file); // Rename it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href); // Clean up
    } catch (error) {
      console.error('Download failed:', error);
    }

  }

  return (
    <div className="uploaded-project-files-container">
      <div className="submit-project-uploaded-container">
        <h1 className="header-4" id={`header_${header}`}>{header}</h1>
        <div className="requested-survey-filter-button-container uploaded-project-files-filter-button-container">
          <div className="requested-survey-filter-button-wrapper-1">
            {selected === "images" ? (
              <ButtonPrimary
                id={`images_(${images ? images?.length : 0})`}
                rounded
                backgroundColor="blue-blue"
                title={`Images(${images ? images?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("images")).then(() => {
                    setSelected("images");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`images_(${images ? images?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Images(${images ? images?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("images")).then(() => {
                    setSelected("images");
                  });
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "videos" ? (
              <ButtonPrimary
                rounded
                id={`videos_(${videos ? videos?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Videos(${videos ? videos?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("videos")).then(() => {
                    setSelected("videos");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`videos_(${videos ? videos?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Videos(${videos ? videos?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("videos")).then(() => {
                    setSelected("videos");
                  });
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "links" ? (
              <ButtonPrimary
                rounded
                id={`links_(${links ? links?.length : 0})`}
                backgroundColor="blue-blue"
                title={`links(${links ? links?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("links")).then(() => {
                    setSelected("links");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`links_(${links ? links?.length : 0})`}
                backgroundColor="blue-blue"
                title={`links(${links ? links?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("links")).then(() => {
                    setSelected("links");
                  });
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "documents" ? (
              <ButtonPrimary
                rounded
                id={`documents_(${zip ? zip?.length : 0})`}
                backgroundColor="blue-blue"
                title={`documents(${zip ? zip?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("documents")).then(() => {
                    setSelected("documents");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`images_(${zip ? zip?.length : 0})`}
                backgroundColor="blue-blue"
                title={`documents(${zip ? zip?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("documents")).then(() => {
                    setSelected("documents");
                  });
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "ppt" ? (
              <ButtonPrimary
                rounded
                id={`ppt_(${ppt ? ppt?.length : 0})`}
                backgroundColor="blue-blue"
                title={`PPT(${ppt ? ppt?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("ppt")).then(() => {
                    setSelected("ppt");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`images_(${ppt ? ppt?.length : 0})`}
                backgroundColor="blue-blue"
                title={`PPT(${ppt ? ppt?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("ppt")).then(() => {
                    setSelected("ppt");
                  });
                }}
              />
            )}
          </div>

          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "code" ? (
              <ButtonPrimary
                rounded
                id={`code_(${getCount()})`}
                backgroundColor="blue-blue"
                title={`Code(${getCount()})`}
                onClick={() => {
                  dispatch(setUploadTab("code")).then(() => {
                    setSelected("code");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`code_(${getCount()})`}
                backgroundColor="blue-blue"
                title={`Code(${getCount()})`}
                onClick={() => {
                  dispatch(setUploadTab("code")).then(() => {
                    setSelected("code");
                  });
                }}
              />
            )}
          </div>

          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "drawio" ? (
              <ButtonPrimary
                rounded
                id={`drawio_(${diagram ? diagram?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Diagram(${diagram ? diagram?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("drawio")).then(() => {
                    setSelected("drawio");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`drawio_(${diagram ? diagram?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Diagram(${diagram ? diagram?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("drawio")).then(() => {
                    setSelected("drawio");
                  });
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "quill_document" ? (
              <ButtonPrimary
                className="text-nowrap"
                rounded
                id={`drawio_(${quill_document ? quill_document?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Quill Document(${quill_document ? quill_document?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("quill_document")).then(() => {
                    setSelected("quill_document");
                  });
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                id={`drawio_(${quill_document ? quill_document?.length : 0})`}
                backgroundColor="blue-blue"
                title={`Quill Document(${quill_document ? quill_document?.length : 0})`}
                onClick={() => {
                  dispatch(setUploadTab("quill_document")).then(() => {
                    setSelected("quill_document");
                  });
                }}
              />
            )}
          </div>
        </div>
        <div className="requested-surveys-navigate-container uploaded-project-files-navigate-container">
          <img
            id='left_arrow'
            src={leftArrow}
            alt="arrow"
            className="rquested-survey-left-arrow requested-survey-arrow"
            onClick={() => handleArrowClick("previous")}
          />
          {selected === "images" ? (
            <ButtonPrimary
              id={`image_(${images ? images?.length : 0})`}
              rounded
              backgroundColor="blue-blue"
              title={`Images (${images ? images?.length : 0})`}
            // onClick={() => filterSurvey("all")}
            />
          ) : selected === "videos" ? (
            <ButtonPrimary
              id={`video_(${videos ? videos?.length : 0})`}
              rounded
              backgroundColor="blue-blue"
              title={`Videos (${videos ? videos?.length : 0})`}
            // onClick={() => filterSurvey("pending")}
            />
          ) : selected === "links" ? (
            <ButtonPrimary
              id={`link_(${links ? links?.length : 0})`}
              rounded
              backgroundColor="blue-blue"
              title={`links (${links ? links?.length : 0})`}
            // onClick={() => filterSurvey("completed")}
            />
          ) : selected === "documents" ? (
            <ButtonPrimary
              id={`documents_(${zip ? zip?.length : 0})`}
              rounded
              backgroundColor="blue-blue"
              title={`documents (${zip ? zip?.length : 0})`}
            // onClick={() => filterSurvey("completed")}
            />
          ) : selected === "ppt" ? (
            <ButtonPrimary
              id={`documents_(${ppt ? ppt?.length : 0})`}
              rounded
              backgroundColor="blue-blue"
              title={`ppt (${ppt ? ppt?.length : 0})`}
            // onClick={() => filterSurvey("completed")}
            />
          ) : selected === "code" ? (
            <ButtonPrimary
              id={`code`}
              rounded
              backgroundColor="blue-blue"
              title={`code`}
            // onClick={() => filterSurvey("completed")}
            />
          ) : selected === "drawio" ? (
            <ButtonPrimary
              id={`drawio`}
              rounded
              backgroundColor="blue-blue"
              title={`d`}
            // onClick={() => filterSurvey("completed")}
            />
          ) : selected === 'quill_document' ? (
            <ButtonPrimary
              id="quill_document"
              rounded
              backgroundColor="blue-blue"
              title={`q_d`}
            />
          ) : (
            <ButtonPrimary
              id={`documents_(${zip ? zip?.length : 0})`}
              rounded
              backgroundColor="blue-blue"
              title={`documents (${zip ? zip?.length : 0})`}
            // onClick={() => filterSurvey("completed")}
            />
          )}
          <img
            id='left_arrow'
            src={rightArrow}
            alt="arrow"
            className="rquested-survey-right-arrow requested-survey-arrow"
            onClick={() => handleArrowClick("next")}
          />
        </div>
        {/* images */}
        {selected === "images" && (
          <div className="submit-project-preview-images-container">
            {images?.map((image, index) => {
              return (
                <div
                  className="submit-project-single-preview-image"
                  key={index}
                >
                  <img
                    id={`image_${index}`}
                    src={
                      pastSubmitted
                        ? image
                        : typeof image === "string" && image.includes("https")
                          ? image
                          : image.base64
                    }
                    alt="preview"
                    className="submit-project-preview-image"
                  />
                  {showClose && (
                    <img
                      id={`close_${index}`}
                      src={close}
                      alt="close"
                      className="submit-project-preview-image-remove-icon"
                      onClick={() => removeItem("images", index)}
                    />
                  )}
                  <h1 id={`name_${image.name}`} className="text-tiny-normal submit-project-preview-image-name">
                    {image.name}
                  </h1>
                  {downLoad && (
                    <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(image)} />
                  )}
                </div>
              );
            })}
          </div>
        )}
        {selected === "videos" && (
          <div className="submit-project-videos-name-container">
            {videos?.map((video, index) => {
              return (
                <div className="submit-project-video-list-item" key={index}>
                  <div
                    className="question-list-item submit-project-video-list-item-item"
                    key={Math.random()}
                  >
                    <p id={`p_${index}`} className="question-list-item-text text-3">
                      {pastSubmitted
                        ? video
                        : typeof video === "string" && video.includes("https")
                          ? getNameOfFile(video)
                          : video.name}
                    </p>
                    {showClose && (
                      <img
                        id={`image_${index}`}
                        className="question-list-close-icon"
                        src={close}
                        alt="dummy"
                        onClick={() => {
                          removeItem("videos", index);
                        }}
                      />
                    )}
                    {downLoad && (
                      <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(video)} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {selected === "links" && (
          <div className="submit-project-videos-name-container">
            {links?.map((link, index) => {
              return (
                <div className="submit-project-video-list-item" key={index}>
                  <div
                    id={`link_${index}`}
                    className="question-list-item submit-project-video-list-item-item"
                    key={Math.random()}
                  >
                    <p id={`p_link_${index}`} className="question-list-item-text text-3">{link}</p>
                    {showClose && (
                      <img
                        id={`close_${index}`}
                        className="question-list-close-icon"
                        src={close}
                        alt="dummy"
                        onClick={() => {
                          removeItem("links", index);
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {selected === "documents" && (
          <div className="submit-project-skills-name-container">
            {zip?.map((zipFile, index) => {
              return (
                <div className="submit-project-video-list-item" key={index}>
                  <div
                    className="question-list-item submit-project-video-list-item-item"
                    key={Math.random()}
                  >
                    <p id={`p_${index}`} className="question-list-item-text text-3">
                      {pastSubmitted
                        ? zipFile
                        : typeof zipFile === "string" &&
                          zipFile.includes("https")
                          ? getNameOfFile(zipFile)
                          : zipFile.name}
                    </p>
                    {showClose && (
                      <img
                        id={`close_${index}`}
                        className="question-list-close-icon"
                        src={close}
                        alt="dummy"
                        onClick={() => {
                          removeItem("zip", index);
                        }}
                      />
                    )}
                    {downLoad && (
                      <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(zipFile)} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {selected === "ppt" && (
          <div className="submit-project-skills-name-container">
            {ppt?.map((pptfile, index) => {
              return (
                <div className="submit-project-video-list-item" key={index}>
                  <div
                    className="question-list-item submit-project-video-list-item-item"
                    key={Math.random()}
                  >
                    <p id={`p_${index}`} className="question-list-item-text text-3">
                      {pastSubmitted
                        ? pptfile
                        : typeof pptfile === "string" &&
                          pptfile.includes("https")
                          ? getNameOfFile(pptfile)
                          : pptfile.name}
                    </p>
                    {showClose && (
                      <img
                        id={`close_${index}`}
                        className="question-list-close-icon"
                        src={close}
                        alt="dummy"
                        onClick={() => {
                          removeItem("ppt", index);
                        }}
                      />
                    )}
                    {downLoad && (
                      <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(pptfile)} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {selected === "code" && (
          <div className="submit-project-skills-name-container">
            <div className="submit-project-video-list-item">
              {code_zip && code_zip?.length !== 0 && (
                <div className="question-list-item submit-project-video-list-item-item">
                  <p id={`p_code_zip`} className="question-list-item-text text-3">
                    {pastSubmitted
                      ? code_zip
                      : typeof code_zip === "string" &&
                        code_zip.includes("https")
                        ? getNameOfFile(code_zip)
                        : code_zip?.[0].name}
                  </p>
                  {showClose && (
                    <img
                      id={`close`}
                      className="question-list-close-icon"
                      src={close}
                      alt="dummy"
                      onClick={() => {
                        removeItem("zip2");
                      }}
                    />
                  )}
                  {downLoad && (
                    <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(code_zip)} />
                  )}
                </div>
              )}
              {code_online && (
                <p id={`code_saved_online`} className="code-online-text text-3">Code Saved Online</p>
              )}
            </div>
          </div>
        )}
        {selected === "drawio" && (
          <div className="submit-project-skills-name-container">
            {diagram?.map((dia, index) => {
              return (
                <div className="submit-project-video-list-item" key={index}>
                  <div
                    className="question-list-item submit-project-video-list-item-item"
                    key={Math.random()}
                  >
                    <p id={`p_${index}`} className="question-list-item-text text-3">
                      {pastSubmitted
                        ? dia
                        : typeof dia === "string" &&
                          dia.includes("https")
                          ? getNameOfFile(dia)
                          : dia.name}
                    </p>
                    {showClose && (
                      <div className="d-flex  gap-2" style={{ color: "#f5cf4a" }}>
                        <AiFillEdit id={`edit_${index}`} className="cursor-pointer" onClick={() => {
                          editItem(dia, index);
                        }} />
                        <img
                          id={`close_${index}`}
                          className="question-list-close-icon ms-2"
                          src={close}
                          alt="dummy"
                          onClick={() => {
                            removeItem("drawio", index);
                          }}
                        />
                      </div>
                    )}
                    {downLoad && (
                      <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(dia)} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {selected === "quill_document" && (
          <div className="submit-project-skills-name-container">
            {quill_document?.map((dia, index) => {
              return (
                <div className="submit-project-video-list-item" key={index}>
                  <div
                    className="question-list-item submit-project-video-list-item-item"
                    key={Math.random()}
                  >
                    <p id={`p_${index}`} className="question-list-item-text text-3">
                      {pastSubmitted
                        ? dia
                        : typeof dia === "string" &&
                          dia.includes("https")
                          ? getNameOfFile(dia)
                          : dia.name}
                    </p>
                    {showClose && (
                      <div className="d-flex  gap-2" style={{ color: "#f5cf4a" }}>
                        <AiFillEdit id={`edit_${index}`} className="cursor-pointer" onClick={() => {
                          editItem(dia, index);
                        }} />
                        <img
                          id={`close_${index}`}
                          className="question-list-close-icon ms-2"
                          src={close}
                          alt="dummy"
                          onClick={() => {
                            removeItem("quill_document", index);
                          }}
                        />
                      </div>
                    )}
                    {downLoad && (
                      <Icon.Download className="ficon me-2 cursor-pointer" size={16} color="#f4c92e" onClick={() => clickOnDownload(dia)} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {/* {selected === "drawio" && (
          <div className="submit-project-skills-name-container">
            <div className="submit-project-video-list-item">
              {diagram && (
                <p id={`code_saved_online`} className="code-online-text text-3">Diagram Saved Online</p>
              )}
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
}
