import React, { useEffect } from 'react'
import { Loader } from '../../../components'
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { cleanStates, getRandomQuestions, getTestInstance, setQuestionSet, setTestSessionID } from '../../../services/slices/testSlice';
import { setCEPPlanId } from '../../../services/slices/cepSlice';

const TestInit = () => {
    const { id, instanceId } = useParams();
    const dispatch = useDispatch();

    useEffect(() => {
        if (instanceId) {
            dispatch(getTestInstance(instanceId)).then((response) => {
                dispatch(cleanStates()).then((res) => {
                    dispatch(setTestSessionID(instanceId));
                    dispatch(setCEPPlanId(response?.data?.response?.[0]?.cep_plan_id));
                });
            });
        }
    }, [instanceId])

    useEffect(() => {
        if (id) {
            dispatch(getRandomQuestions({ id: id })).then((res) => {
                if (res?.data?.statusCode === 200) {
                    let questionSet = res?.data?.response?.question_set;
                    if (questionSet?.length > 0) {
                        let tmp = [];
                        for (let i = 0; i <= 1; i++) {
                            if (questionSet[i]?.id) {
                                tmp.push(questionSet[i]?.id);
                            }
                        }
                        // for (let i = 0; i <= 2; i++) {
                        //     if (questionSet[i]?.id) {
                        //         tmp.push(questionSet[i]?.id);
                        //     }
                        // }
                        dispatch(setQuestionSet({
                            id: tmp,
                            questionSet,
                            testId: id,
                        }))
                    }
                }
            })
        }
    }, [id])
    return (
        <div><Loader /></div>
    )
}

export default TestInit