import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import SkillToggle from "../../../components/From/SkillToggle";
import { skillValidation } from "../../../validations/Validations";
// import NextBtnFooter from "../NextBtnFooter";
import { AskFeedbackGirl, CoinCounter } from "../../../assets";
import * as Icon from "react-feather";
import { ButtonComponent } from "../../../components";
import { useSelector } from "react-redux";


const SoftSkillsEdit = ({ values, handleSkillsEdit }) => {

  const { softSkillData } = useSelector((state) => state?.auth);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    if (softSkillData?.length > 0) {
      let a = [];
      softSkillData?.map((item) => {
        a.push({
          label: item?.name,
          value: item?.name,
        })
      })
      setSkills(a);
    }
  }, [softSkillData])

  return (
    <>
      <div className='step-text mt-3'>STEP 1/1</div>
      <div className='step-header'>Soft Skills</div>
      <div className='step-sub-header mt-1'>Choose as many of the soft skills you are good at.</div>
      <div className="softskills-edit-div py-4">
        <Formik
          initialValues={values}
          validationSchema={skillValidation}
          validateOnMount
          enableReinitialize
          onSubmit={(values) => {
            handleSkillsEdit(values);
          }}
        >
          {(formik) => {
            const { handleSubmit, values, errors, touched } = formik;

            const isError = (name) => {
              return errors[name] && touched[name]
                ? "error-border"
                : "valid-border";
            };

            return (
              <Form noValidate onSubmit={handleSubmit}>
                <Row className="">

                  <SkillToggle
                    data={skills}
                    name="skill"
                    value={values.skill}
                    isError={isError("skill")}
                  />
                </Row>
                <div className="profile-bottom">
                  <div className="fixed-bottom">
                    <div className="py-3 px-5">
                      <hr className="w-100 my-4" />
                      <div className="d-flex justify-content-between send-request-btn">
                        <ButtonComponent
                          // disabled={disabled}
                          // onClick={clickOnNext}
                          type="submit"
                          className={`rounded-1 px-3 py-2 enable`}
                          name={"NEXT"}
                          iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>

      {!values?.skill && <div className="girl-bottom" >
        <div className="fixed-bottom" style={{ marginRight: `${350}px` }}>
          <div className='position-relative'>
            <div className='d-flex justify-content-end'>
              <img className="me-3" src={AskFeedbackGirl} height={110} alt="" />
            </div>
            <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
              <div className="rounded-2 shadow-sm bg-white d-flex flex-column px-2 py-3">
                {/* <div className="d-flex justify-content-center mb-1"> */}
                {/* <img className="" src={Address} height={16} alt="" /> */}
                {/* </div> */}
                <div className=" text-center">
                  Soft skills describes your approach to life, work, and relationships with people.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>}


    </>
  );
};

export default SoftSkillsEdit;
