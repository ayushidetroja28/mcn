import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

import { navPaths } from "../../../constants/paths";

import moment from 'moment';
import {
  AlertComponent,
  ButtonComponent,
  CardContent,
  PageHeader
} from "../../../components";
import { useEffect } from "react";
import DeleteModal from "../../../components/Modal/DeleteModal";
import { useState } from "react";
import { deleteProfileAPI } from "../../../services/slices/authSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import * as Icon from "react-feather";

const PatentsList = ({ data }) => {
  const [modal, setModal] = useState(false);
  const [id, setID] = useState();
  const [data1, setData] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    data === undefined && navigate(navPaths.PATENTS_ADD)
  }, [data])

  const goToEdit = (id) => {
    navigate(`${navPaths.PATENTS_EDIT}/${id}`);
  };

  const goToView = (id) => {
    navigate(`${navPaths.PATENTS_VIEW}/${id}`);
  };

  const handleAnotherPosition = () => {
    navigate(navPaths.PATENTS_ADD);
  };

  const dispatch = useDispatch();

  const onClickDelete = () => {
    dispatch(deleteProfileAPI("?patent_id=" + id)).then((res) => {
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
      {modal && <DeleteModal modal={modal} setModal={setModal} type={"Patent"} data={data1} onClickDelete={onClickDelete} />}
      <PageHeader title="Patent" id={`profile_patent_header`} />
      <div className="experience-list-div">
        {data ? (
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <CardContent>
                  <Row>
                    <Col md="8">
                      <h3 id={`profile_patent_patent_no`} className="list-title mb-2">{`Patent ${d?.patent_no || ""}`}</h3>
                      <p id={`profile_patent_p`} className="city-country-text">
                        <span id={`profile_patent_issued_by`}>{d?.issued_by}</span> | <span>{d?.status}</span>{d?.validity && <>- <span id={`profile_patent_validity`}>
                          {moment(d?.validity).format("DD MMM YYYY")}
                        </span></>}
                      </p>
                    </Col>
                    <Col md="4">
                      <div className="list-btns gap-3">
                        <ButtonComponent
                          id={`profile_patent_view_btn`}
                          type="button"
                          name="VIEW"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToView(d?.id)}
                        />

                        <ButtonComponent
                          id={`profile_patent_edit_btn`}
                          type="button"
                          name="EDIT"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToEdit(d?.id)}
                        />

                        <ButtonComponent
                          id={`profile_patent_delete_btn`}
                          type="button"
                          name="DELETE"
                          size="md"
                          variant="outline-primary"
                          onClick={() => { setData(d?.patent_no); setID(d?.patent_id); setModal(true) }}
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
        id={`profile_patent_add_another_patents`}
        type="button"
        name="ADD ANOTHER PATENTS"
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
              onClick={() => navigate("/profileview/education")}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default PatentsList;
