import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import rightArrow from "../../../assets/images/survey/right-arrow.png";
import { ButtonComponent, Loader } from "../../../components";
import AnswerBlock from "../../../components/AnswerBlock/AnswerBlock";
import * as Icon from "react-feather";
import {
  cleanCEPOnboardData,
  getCEPActions,
  setCEPPlanId,
  setCareerGoals,
  suggestAspiredPostions
} from "../../../services/slices/cepSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import {
  cleanStates,
  getTestResults
} from "../../../services/slices/testSlice";
import "./CEPCareerGoals.scss";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import { Modal, ModalBody, UncontrolledTooltip } from "reactstrap";

export default function CEPCareerGoals() {
  const { aspired_positions, loading, short_term_goals, long_term_goals } =
    useSelector((state) => state.cep);
  const { data } = useSelector((state) => state.personalInfo);
  const [shortTermGoal, setShortTermGoal] = useState(short_term_goals);
  const [longTermGoal, setLongTermGoal] = useState(long_term_goals);
  const [modal, setModal] = useState(false);
  const [modalData, setData] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  console.log("--------aspired_positions------", aspired_positions);

  useEffect(() => {
    dispatch(postPersonalInfo());
    if (short_term_goals) {
      setShortTermGoal(short_term_goals);
    }
    // if (long_term_goals) {
    //   setLongTermGoal(long_term_goals);
    // }
  }, []);

  useEffect(() => {
    dispatch(getCEPActions()).then((response) => {
      let status = response.data.response;
      if (status.cep === "done") {
        dispatch(setCEPPlanId(status?.cep_plan_id));
        if (status.test_instance_id) {
          if (status.interview_instance_id && status.interview === "done") {
            // navigate("/cep_overview");
            navigate(`/cep_overview_details/${status?.cep_plan_id}`);
          } else {
            dispatch(cleanStates()).then(() => {
              dispatch(
                getTestResults({
                  id: status.test_instance_id,
                })
              ).then(() => {
                navigate("/cep_test_results");
              });
            });
          }
        } else if (status.test === "pending" && status.test_instance_id) {
          dispatch(cleanStates()).then(() => {
            dispatch(
              getTestResults({
                id: status.test_instance_id,
              })
            ).then(() => {
              navigate("/cep_test_results");
            });
          });
        } else {
          navigate("/cep_test_generation");
        }
      } else if (status.onboarded === "done") {
        dispatch(cleanCEPOnboardData());
        dispatch(setCEPPlanId(status.cep_plan_id)).then(() => {
          if (status.test_instance_id) {
            if (status.interview_instance_id && status.interview === "done") {
              // navigate("/cep_overview");
              navigate(`/cep_overview_details/${status?.cep_plan_id}`);
            } else {
              dispatch(cleanStates()).then(() => {
                dispatch(
                  getTestResults({
                    id: status.test_instance_id,
                  })
                ).then(() => {
                  navigate("/cep_test_results");
                });
              });
            }
          } else if (status.test === "pending" && status.test_instance_id) {
            dispatch(cleanStates()).then(() => {
              dispatch(
                getTestResults({
                  id: status.test_instance_id,
                })
              ).then(() => {
                navigate("/cep_test_results");
              });
            });
          } else {
            navigate("/cep_test_generation");
          }
        });
      } else if (status.onboarded === "pending") {
        dispatch(suggestAspiredPostions());
      }
      // if (status.cep === "done") {
      //   navigate("/cep_overview");
      // } else if (status.onboarded === "done") {
      //   dispatch(cleanCEPOnboardData());
      //   dispatch(setCEPPlanId(status.cep_plan_id)).then(() => {
      //     if (status.test === "done") {
      //       if (status.interview === "done") {
      //         navigate("/cep_overview");
      //       } else {
      //         dispatch(cleanStates()).then(() => {
      //           dispatch(
      //             getTestResults({
      //               id: status.test_instance_id,
      //             })
      //           ).then(() => {
      //             navigate("/cep_test_results");
      //           });
      //         });
      //       }
      //     } else {
      //       navigate("/cep_test_generation");
      //     }
      //   });
      // } else if (status.onboarded === "pending") {
      //   dispatch(suggestAspiredPostions());
      // }
    });
  }, []);

  const infoModal = (
    <Modal
      isOpen={modal}
      backdrop={true}
      className="modal-dialog-centered modal-lg thank-you-modal"
      style={{ maxWidth: "600px" }}
    >

      <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
        <div className='d-flex justify-content-center'>
          <p style={{ fontSize: "20px", fontWeight: "bold", color: "#000000" }}>
            {modalData?.aspire_position_name}
          </p>
        </div>
        <div className="text-start modal-description">
          <div style={{ fontSize: "12px", textAlign: "start" }} >
            {modalData?.description?.overview}
            <ul>
              {modalData?.description?.responsibilities?.map((item) => <li>{item}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-4 d-flex justify-content-end align-items-end">
          <ButtonComponent
            className="confirm-btn ms-2"
            name="Cancel"
            onClick={() => setModal(false)}
          />
        </div>

      </ModalBody >
    </Modal >
  )
  return (
    <div className="cep-career-goals-container">
      {loading && <Loader />}
      {modal && infoModal}

      <div>
        <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
          STEP 1/2
        </h1>
        <h1 className="header-1">Career Goals</h1>
        {aspired_positions && aspired_positions["short term"] && (
          <div className="cep-career-goals-lower-container">
            <h1 className="text-2a cep-career-goal-question">
              Choose your Short Term Goal (Next Role)?
              <span className="cep_mandatory_asterix">*</span>
            </h1>
            <div className="cep-choose-short-term-goal-option-container my-custom-tooltip-class">
              {aspired_positions["short term"]?.map((goal, index) => {
                return (
                  <div className="position-relative">
                    <AnswerBlock
                      key={index}
                      index={index}
                      option={goal.aspire_position_name}
                      onClick={(index) => setShortTermGoal([index])}
                      selected={shortTermGoal.includes(index)}
                    />
                    <div className="position-absolute px-1" style={{ top: "0px" }}>
                      <Icon.Info color='#1f6bd9' className="ficon mb-auto me-1 cursor-pointer" size={16} onClick={() => { setData(goal); setModal(true) }} />
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}
        {/* {aspired_positions && aspired_positions["long term"] && (
          <div className="cep-career-goals-lower-container">
            <h1 className="text-2a cep-career-goal-question">
              Choose your Long Term Goal?
              <span className="cep_mandatory_asterix">*</span>
            </h1>
            <div className="cep-choose-short-term-goal-option-container">
              {aspired_positions["long term"]?.map((goal, index) => {
                return (
                  <AnswerBlock
                    key={index}
                    index={index}
                    option={goal.aspire_position_name}
                    onClick={(index) => setLongTermGoal([index])}
                    selected={longTermGoal.includes(index)}
                  />
                );
              })}
            </div>
          </div>
        )} */}
        {!loading && (aspired_positions && (!aspired_positions["short term"] || !aspired_positions["long term"]) && <div className="mt-2">
          <NoSurveys text='No position available!' />
        </div>)}

      </div>
      <div className="cep-career-goals-button-container">
        <div className="question-container-footer">
          <div className="question-next-button-container">
            <ButtonComponent

              disabled={shortTermGoal.length === 0}
              backgroundColor="blue-blue"
              size="md"
              name={"NEXT"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              onClick={() => {
                dispatch(
                  setCareerGoals({
                    shortTermGoal,
                    longTermGoal,
                  })
                ).then(() => {
                  navigate("/cep_time_commitment");
                });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
