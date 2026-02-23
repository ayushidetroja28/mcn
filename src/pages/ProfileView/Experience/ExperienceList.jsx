import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiOutlineEdit, AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

import moment from "moment";
import { navPaths } from "../../../constants/paths";

import {
  AlertComponent,
  ButtonComponent,
  CardContent,
  PageHeader,
  TextRounded,
} from "../../../components";
import DeleteModal from "../../../components/Modal/DeleteModal";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteProfileAPI } from "../../../services/slices/authSlice";
import { toast } from "react-toastify";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import * as Icon from "react-feather";

const ExperienceList = ({ data, resume }) => {
  const [modal, setModal] = useState(false);
  const [id, setID] = useState();
  const [data1, setData] = useState();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const goToEdit = (id) => {
    resume
      ? navigate(`${navPaths.EXPERIENCE_EDIT_resume}/${id}`)
      : navigate(`${navPaths.EXPERIENCE_EDIT}/${id}`);
  };

  const goToView = (id) => {
    resume
      ? navigate(`${navPaths.EXPERIENCE_VIEW_resume}/${id}`)
      : navigate(`${navPaths.EXPERIENCE_VIEW}/${id}`);
  };

  const handleAnotherPosition = () => {
    resume
      ? navigate(navPaths.EXPERIENCE_ADD_resume)
      : navigate(navPaths.EXPERIENCE_ADD);
  };

  const onClickDelete = () => {
    dispatch(deleteProfileAPI("?exp_id=" + id)).then((res) => {
      console.log("----res-------", res);
      if (res?.data?.status === 200) {
        setModal(false);
        toast.success(res?.data?.response);
        dispatch(postPersonalInfo());
      }
    });
  };

  return (
    <>
      {modal && (
        <DeleteModal
          modal={modal}
          setModal={setModal}
          type={"Experience"}
          data={data1}
          onClickDelete={onClickDelete}
        />
      )}
      <PageHeader title="Experience" id="profile_experience_header" />

      <div className="experience-list-div">
        {data ? (
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <CardContent>
                  <Row>
                    <Col md="11" className="ps-3">
                      <h3 className="list-title" id="profile_experience_designation_company_name">
                        {d?.designation}
                        {d?.designation && ", "} <span> {d?.company_name}</span>
                      </h3>
                      <p className="city-country-text" id="profile_experience_loaction">
                        <span className="me-1">{d?.city || ""},</span>
                        <span id="profile_experience_start_end_date">
                          {moment(d?.start_date).format("MMM YYYY")}
                          {" - "}
                          {d?.end_date
                            ? moment(d?.end_date).format("MMM YYYY")
                            : "Current"}
                        </span>
                      </p>
                      {/* {(d?.projects?.length > 0) && <div className="mt-2 project-name-desc" id="profile_experience_project">
                        {(d?.projects?.[0]?.title || d?.projects?.[0]?.desc) && <ul>
                          {d?.projects?.[0]?.title && <li>
                            <span id="profile_experience_project_title">{d?.projects?.[0]?.title}</span>
                          </li>}
                          {d?.projects?.[0]?.desc && <li>
                            <span className="description-css" id="profile_experience_project_desc">
                              {d?.projects?.[0]?.desc}
                            </span>
                          </li>}
                        </ul>}
                      </div>} */}
                      {/* <div className="exp-list">
                        {d?.projects?.[0]?.skills?.map((skill, i) => (
                          <TextRounded text={skill?.name} key={i} id={`profile_experience_skill_${i}`} />
                        ))}
                      </div> */}
                    </Col>
                    <Col md="1" className="pe-3">
                      <div className="list-btns gap-3">
                        <ButtonComponent
                          id="profile_experience_view_btn"
                          type="button"
                          name="VIEW"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToView(d?.exp_id)}
                        />

                        <ButtonComponent
                          id="profile_experience_edit_btn"
                          type="button"
                          name="EDIT"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToEdit(d?.exp_id)}
                        />

                        <ButtonComponent
                          id="profile_experience_delete_btn"
                          type="button"
                          name="DELETE"
                          size="md"
                          variant="outline-primary"
                          onClick={() => {
                            setData("this");
                            setID(d?.exp_id);
                            setModal(true);
                          }}
                        />
                      </div>
                    </Col>
                  </Row>
                </CardContent>
              </div>
            );
          })
        ) : (
          <></>
        )}

      </div>

      <hr />
      <ButtonComponent
        id={`profile_patent_add_another_patents`}
        type="button"
        name="ADD ANOTHER EXPERIENCE"
        size="md"
        variant="primary"
        iconBack={<AiOutlinePlus />}
        onClick={handleAnotherPosition}
      />

      <div className="profile-next-bottom">
        <div className="fixed-bottom">
          <div className="sub-div-next-bottom">
            <ButtonComponent
              id={`profile_next_btn`}
              className={`rounded-1 px-3 py-2 enable mt-4`}
              name={"NEXT SECTION"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              onClick={() => navigate("/profileview/education")}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ExperienceList;
