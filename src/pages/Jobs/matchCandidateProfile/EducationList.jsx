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
import { AiOutlinePlus } from "react-icons/ai";
import DeleteModal from "../../../components/Modal/DeleteModal";
import { useDispatch } from "react-redux";
import { deleteProfileAPI } from "../../../services/slices/authSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import { toast } from "react-toastify";

const EducationList = ({ data }) => {
  const [modal, setModal] = useState(false);
  const [id, setID] = useState();
  const [data1, setData] = useState();
  const navigate = useNavigate();

  const dispatch = useDispatch();

  return (
    <>

      <CardContent title="Education" id="profile_eduction_header">
        <div className="experience-list-div">
          {data ? (
            data?.map((d, i) => {
              return (
                <div key={i} className="">
                  <div className='mt-0'>
                    <Row className="images-upload-main">
                      <Col md="8" className="preview-thumbnail-div">
                        <h3 id={`profile_eduction_degree`} className="list-title mb-2">{`${d?.degree === "Other Degree" ? d?.otherDegree : d?.degree} ${d?.major ? `(${d?.major})` : ''}`}</h3>
                        <p className="city-country-text">
                          <span id={`profile_eduction_university`}>{d?.university === "Other University" ? d?.otherUniversity : d?.university}</span> | <span id={`profile_eduction_college`}>{d?.college === "Other College" ? d?.otherCollege : d?.college}</span> | <span id={`profile_eduction_completion_year`}>{d?.completion_year}</span> | <span id={`profile_eduction_grade`}>{d?.grade}</span>
                        </p>
                      </Col>
                    </Row>
                  </div>
                  <hr />
                </div>
              );
            })
          ) : (
            <></>
          )}
        </div>
      </CardContent>
    </>
  );
};

export default EducationList;
