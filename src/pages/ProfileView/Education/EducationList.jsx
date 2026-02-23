import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { navPaths } from "../../../constants/paths";
import {
  AlertComponent,
  ButtonComponent,
  CardContent,
  PageHeader,
} from "../../../components";
import { AiOutlineEdit, AiOutlinePlus } from "react-icons/ai";
import DeleteModal from "../../../components/Modal/DeleteModal";
import { useDispatch } from "react-redux";
import { deleteProfileAPI } from "../../../services/slices/authSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import { toast } from "react-toastify";
import * as Icon from "react-feather";
import { getCEPActions } from "../../../services/slices/cepSlice";

const EducationList = ({ data, resume }) => {

  const [modal, setModal] = useState(false);
  const [id, setID] = useState();
  const [data1, setData] = useState();
  const navigate = useNavigate();

  const goToEdit = (id) => {
    resume
      ? navigate(`${navPaths.EDUCATION_EDIT_resume}/${id}`)
      : navigate(`${navPaths.EDUCATION_EDIT}/${id}`);
  };

  const goToView = (id) => {
    resume
      ? navigate(`${navPaths.EDUCATION_VIEW_resume}/${id}`)
      : navigate(`${navPaths.EDUCATION_VIEW}/${id}`);
  };

  const handleAnotherPosition = () => {
    resume
      ? navigate(navPaths.EDUCATION_ADD_resume)
      : navigate(navPaths.EDUCATION_ADD);
  };

  const dispatch = useDispatch();

  const onClickDelete = () => {
    dispatch(deleteProfileAPI("?education_id=" + id)).then((res) => {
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
          type={"Education"}
          data={data1}
          onClickDelete={onClickDelete}
        />
      )}
      <PageHeader title="Education" id={`profile_eduction_header`} />

      <div className="experience-list-div">
        {data ? (
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <CardContent>
                  <Row className="images-upload-main">
                    <Col md="8" className="preview-thumbnail-div">
                      <h3 id={`profile_eduction_degree`} className="list-title mb-2">{`${d?.degree}`}</h3>
                      <p className="city-country-text">
                        <span id={`profile_eduction_university`}>{d?.university}</span> | <span id={`profile_eduction_college`}>{d?.college}</span> | <span id={`profile_eduction_completion_year`}>{d?.completion_year}</span> | <span id={`profile_eduction_grade`}>{d?.grade}</span>
                      </p>
                    </Col>
                    <Col md="4">
                      <div className="list-btns gap-3">
                        <ButtonComponent
                          id={`profile_eduction_view_btn`}
                          type="button"
                          name="VIEW"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToView(d?.education_id)}
                        />

                        <ButtonComponent
                          id={`profile_eduction_edit_btn`}
                          type="button"
                          name="EDIT"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToEdit(d?.education_id)}
                        />

                        <ButtonComponent
                          id={`profile_eduction_delete_btn`}
                          type="button"
                          name="DELETE"
                          size="md"
                          variant="outline-primary"
                          onClick={() => {
                            setData(d?.degree);
                            setID(d?.education_id);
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
        name="ADD ANOTHER EDUCATION"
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
              onClick={() => {
                dispatch(getCEPActions()).then((response) => {
                  let status = response.data.response;
                  if (status?.onboarded === "pending") {
                    navigate("/profileview/personalInfo/all");
                  } else if (status?.onboarded === "done") {
                    navigate("/explore/trainings");
                  }
                })
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default EducationList;
