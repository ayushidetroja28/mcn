import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import { navPaths } from "../../../constants/paths";

import { useState } from "react";
import * as Icon from "react-feather";
import { useDispatch } from "react-redux";
import { Input } from "reactstrap";
import {
  ButtonComponent,
  PageHeader
} from "../../../components";
import { postPersonalInfoAPI } from "../../../services/slices/profileSlice";
import Select from 'react-select';

const ExperienceAsk = ({ data }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [path, setPath] = useState('');
  const [experience, setExperience] = useState('');
  const optionData = [{ value: "no", label: 'I am a student / No experience.' }, { value: "yes", label: "I am an experienced professional" }];

  useEffect(() => {
    if (path === "no") {
      setExperience("");
    }
  }, [path])

  const onClickNext = () => {
    if (experience) {
      const payload = {
        personal_details: {
          name: {
            title: data?.personal_details?.title,
            first_name: data?.personal_details?.first_name,
            last_name: data?.personal_details?.last_name,
            sex: data?.personal_details?.sex || "",
            total_experience: experience,
          },
        },
      };
      dispatch(postPersonalInfoAPI(payload)).then((res) => {
        if (res?.status === 200) {
          navigate(navPaths.EXPERIENCE_ADD);
        }
      });
    } else {
      navigate(navPaths.EDUCATION_ADD);
    }

  }

  return (
    <>

      <PageHeader title="Experience" id="profile_experience_header" />
      <div className="experience-list-div exp-select">

        <div className="text-start modal-description mt-4">
          <span className='header-4 text-secondary'>{`Years of Professional Experience*`}</span>
        </div>

        <Select
          className="React mt-1"
          classNamePrefix="select"
          options={optionData}
          onChange={(e) => {
            setPath(e.value);
          }}
        />
        {path === "yes" && <>
          <div className='pt-4 profile-add-div'>
            <div className='header-4 text-secondary'>Total years of experience</div>
            <Row className="mt-1">
              <Col sm='12' md='6' lg='4'>
                <Input
                  type="number"
                  name="experience"
                  label="Experience*"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
              </Col>
            </Row>
          </div>
        </>}

        <div className="d-flex justify-content-end align-items-end send-request-btn mt-3">
          <div className="d-flex flex-wrap gap-2">

            <ButtonComponent
              id={`experience_ask_SAVE_DATA_btn`}
              disabled={path === "no" ? false : (!experience)}
              className={`rounded-1 enable`}
              name={path === "yes" ? "SAVE & CONTINUE" : "SKIP & CONTINUE"}
              onClick={() => onClickNext()}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ExperienceAsk;
