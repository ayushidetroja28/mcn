import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Row } from 'reactstrap';
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import { Loader } from '../../../components';
import { getCEPActions, getCEPActivitiesCount, getCEPActivitiesSprint, getCEPGraph, getCEPSkillBasedPerformance, getCEPTimeCommitent } from '../../../services/slices/cepSlice';
import CEPOverviewGraph from './CEPOverviewGraph';
import CEPSprint from './CEPSprint';
import CEPStructure from './CEPStructure';
import CEPWizard from './CEPWizard';
import { CEP_NOT_DONE } from '../../../assets';
import CEPTimeCommitment from './CEPTimeCommitment';
import CEPSkillPerformance from './CEPSkillPerformance';
import CEPStructure1 from './CEPStructure1';

const NewOverview = () => {

  const [cepPlanID, setCepPlanID] = useState();
  const [cepPlanAction, setCepPlanAction] = useState();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const timer = useRef(null);

  const { cep_graph, cep_activities_count, cep_activities_sprint, cep_skill_based_performance, cep_time_commitment } = useSelector((store) => store.cep);

  function apiCall10() {
    dispatch(getCEPActions()).then((res) => {
      if (res?.data?.status === 200) {
        setCepPlanAction(res?.data?.response);
        setCepPlanID(res?.data?.response?.cep_plan_id);
        if (res?.data?.response?.cep === "done") {
          clearTimeout(timer.current);
          timer.current = null;
          navigate(`/cep_overview_details/${res?.data?.response?.cep_plan_id}`);
          // dispatch(getCEPGraph({ cep_plan_id: res?.data?.response?.cep_plan_id })).then(() => {
          //   dispatch(getCEPActivitiesCount({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   dispatch(getCEPActivitiesSprint({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   dispatch(getCEPSkillBasedPerformance({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   dispatch(getCEPTimeCommitent({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   setLoading(false);
          // })
        } else {
          timer.current = setTimeout(apiCall10, 10000);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    })
  }

  useEffect(() => {
    dispatch(getCEPActions()).then((res) => {
      if (res?.data?.status === 200) {
        setCepPlanAction(res?.data?.response);
        setCepPlanID(res?.data?.response?.cep_plan_id);
        if (res?.data?.response?.cep === "done") {
          clearTimeout(timer.current);
          timer.current = null;
          navigate(`/cep_overview_details/${res?.data?.response?.cep_plan_id}`);
          // dispatch(getCEPGraph({ cep_plan_id: res?.data?.response?.cep_plan_id })).then(() => {
          //   dispatch(getCEPActivitiesCount({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   dispatch(getCEPActivitiesSprint({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   dispatch(getCEPSkillBasedPerformance({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   dispatch(getCEPTimeCommitent({ cep_plan_id: res?.data?.response?.cep_plan_id }));
          //   setLoading(false);
          // })
        } else {
          timer.current = setTimeout(apiCall10, 10000);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    })
  }, [])


  return (
    <div className='mt-5 mx-3'>
      {loading ? <Loader /> : <>
        {cepPlanAction?.interview !== "done" && <div className='cep-wizard-setp-visibility'><CEPWizard data={cepPlanAction} /></div>}

        {/* {cepPlanAction?.cep === "done" ? <>
          <CEPOverviewGraph data={cep_graph} />
          <div className='my-3'>
            <Row>
              <Col md="4" sm="12">
                <h2 className="header-2 my-3">Structure and updates</h2>
                
                <CEPStructure data={cep_activities_count} />

              </Col>
              <Col md="8" sm='12'>
                <div className='my-3 d-flex justify-content-end align-items-end text-primary cursor-pointer' onClick={() => navigate(`/cep_overview_details/${cepPlanID}`)}>
                  <h5 className="header-5 sidebar-header m-0 my-auto">Detailed Plan</h5>
                  <div className='my-auto ms-2'>
                    <img
                      className="template-selection-drop-down-image"
                      src={dropDown}
                      alt="drop-down"
                    />
                  </div>
                </div>

                <CEPSprint data={cep_activities_sprint} />
              </Col>
              <Col md="6" sm="12" className='mt-4'>
                <CEPTimeCommitment data={cep_time_commitment} />
              </Col>
              <Col md="6" sm="12" className='mt-4'>
                <CEPSkillPerformance data={cep_skill_based_performance} />
              </Col>
            </Row>
          </div>
        </> : <>
          <div className='d-flex justify-content-center align-items-center my-5'>
            <img src={CEP_NOT_DONE} />
          </div>
        </>} */}

      </>}


    </div>
  )
}

{/* <CEPStructure1 data={{
                  "tests": 2,
                  "c_tests": 1,
                  "projects": 2,
                  "c_projects": 0,
                  "trainings": 5,
                  "c_trainings": 4,
                  "interviews": 2,
                  "c_interviews": 2,
                  "assignments": 2,
                  "c_assignments": 1,
                  "coaching_sessions": 2,
                  "c_coaching_sessions": 0,
                  "mentoring_sessions": 2,
                  "c_mentoring_sessions": 1
                }} /> */}
export default NewOverview