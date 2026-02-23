import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

import { navPaths } from "../../../constants/paths";
import * as Icon from "react-feather";
import {
  AlertComponent,
  ButtonComponent,
  CardContent,
  PageHeader
} from "../../../components";
import DeleteModal from "../../../components/Modal/DeleteModal";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteProfileAPI } from "../../../services/slices/authSlice";
import { toast } from "react-toastify";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";

const AwardsList = ({ data }) => {
  const [modal, setModal] = useState(false);
  const [id, setID] = useState();
  const [data1, setData] = useState();
  const navigate = useNavigate();

  const goToEdit = (id) => {
    navigate(`${navPaths.AWARDS_EDIT}/${id}`);
  };

  const goToView = (id) => {
    navigate(`${navPaths.AWARDS_VIEW}/${id}`);
  };

  const handleAnotherPosition = () => {
    navigate(navPaths.AWARDS_ADD);
  };

  const dispatch = useDispatch();

  const onClickDelete = () => {
    dispatch(deleteProfileAPI("?award_id=" + id)).then((res) => {
      console.log("----res-------", res);
      if (res?.data?.status === 200) {
        setModal(false);
        toast.success(res?.data?.response);
        dispatch(postPersonalInfo());
      }
    })
  }

  return (
    <>
      {modal && <DeleteModal modal={modal} setModal={setModal} type={"Award"} data={data1} onClickDelete={onClickDelete} />}
      <PageHeader title="Awards" id="profile_award" />
      <div className="experience-list-div">
        {data ? (
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <CardContent>
                  <Row className="images-upload-main">
                    <Col md="8" className="preview-thumbnail-div">
                      <h3 id="profile_award_award_name" className="list-title mb-2">{`${d?.award_name} Award (${d?.country})`}</h3>
                      {d?.certificate && <>
                        <div className="thumbnail-img">
                          <img id="profile_award_certificate"
                            src={d?.certificate}
                            alt={`Preview `}
                          />
                          <p id="profile_award_certificate_tag">{`Certificate`}</p>
                        </div>
                      </>
                      }
                      {d?.trophies?.map((item, index) => <div key={index} className="thumbnail-img">
                        <>
                          <img id={`profile_award_image${index + 1}`}
                            src={item}
                            alt={`Preview `}
                          />
                          <p id={`profile_award_p${index + 1}`}>{`image${index + 1}`}</p>
                        </>
                      </div>)}

                    </Col>
                    <Col md="4">
                      <div className="list-btns gap-3">
                        <ButtonComponent
                          id="profile_award_view_btn"
                          type="button"
                          name="VIEW"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToView(d?.id)}
                        />

                        <ButtonComponent
                          id="profile_award_edit_btn"
                          type="button"
                          name="EDIT"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToEdit(d?.id)}
                        />

                        <ButtonComponent
                          id="profile_award_delete_btn"
                          type="button"
                          name="DELETE"
                          size="md"
                          variant="outline-primary"
                          onClick={() => { setData(d?.award_name); setID(d?.award_id); setModal(true) }}
                        />
                      </div>
                    </Col>
                  </Row>
                </CardContent>
              </div>
            );
          })
        ) : (
          <AlertComponent variant="danger">
            {/* No records found, please add your details */}
          </AlertComponent>
        )}
      </div>
      <hr />
      <ButtonComponent
        id="add_another_award_btn"
        type="button"
        name="ADD ANOTHER AWARD"
        size="md"
        variant="outline-primary"
        iconBack={<AiOutlinePlus />}
        onClick={handleAnotherPosition}
      />
      <hr />
      <div className="profile-next-bottom">
        <div className="fixed-bottom">
          <div className="sub-div-next-bottom">
            <ButtonComponent
              id={`profile_next_btn`}
              className={`rounded-1 px-3 py-2 enable mt-4`}
              name={"NEXT SECTION"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              onClick={() => navigate("/profileview/patents")}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AwardsList;
