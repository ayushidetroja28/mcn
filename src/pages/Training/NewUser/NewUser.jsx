import { useNavigate } from "react-router-dom";
import "./NewUser.css";
import TestCommon from "../../../components/TestCommon/TestCommon";
import group5 from "../../../assets/images/icons/group-5.png";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getTrainingOperationApi } from "../../../services/slices/trainingSlice";
import { useSelector } from "react-redux";
import { Loader } from "../../../components";
import { toast } from "react-toastify";

export default function NewUser() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const scheduleTest = () => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      navigate("/training_overview/trainings");
    } else {
      toast.error("You have not enough token.")
    }
  };
  const { loading } = useSelector((state) => state.training);

  useEffect(() => {
    dispatch(getTrainingOperationApi()).then((res) => res?.data?.response?.length > 0 && scheduleTest())
  }, [])

  return (
    <>
      {loading ? <Loader /> : <div className="new-user-container">
        <h1 className="header-1 first-time-user-header">Overview</h1>
        <TestCommon
          header="How Trainings helps to upgrade your skills"
          subheader="Hurry up! Take your first step now."
          list={[
            "Training or learning objectives are the intended measurable outcome that your learners will achieve once they've finished a course. They should detail the information that will be acquired and what learners will be able to accomplish through learning this information. Importantly, training objectives should be concise, focused statements that break down what each course will accomplish and how they will help reach the business's overall end goal of training.",
          ]}
          buttonText="Search Trainings"
          onClick={scheduleTest}
        />
      </div>}

    </>
  );
}
