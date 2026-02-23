import { useNavigate } from "react-router-dom";
import group5 from "../../../assets/images/icons/group-5.png";
import TestCommon from "../../../components/TestCommon/TestCommon";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import "./RegularUser.css";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";

export default function RegularUser() {
  const navigate = useNavigate();

  const scheduleTest = () => {
    navigate("/test/choose");
  };

  let data = [
    {
      name: "Avg. Rating",
      value: 4,
    },
    {
      name: "Highest Rating",
      value: 3.2,
    },
    {
      name: "Lowest Rating",
      value: 3.6,
    },
  ];

  let data1 = {
    totalTest: 10,
  };

  let data2 = {
    last5: [1, 2, 3, 4, 5],
  };
  return (
    <div className="regular-user-container">
      <div className="regular-user-upper-container">
        <h1 className="header-1 regular-user-header">Overview</h1>
        <ButtonPrimary backgroundColor="blue-blue" title="Search trainings" />
      </div>
      <div className="regular-user-middle-container">
        <TestCommon
          variant="secondary"
          header="How Trainings helps to upgrade your skills"
          subheader="Hurry up! Take your first step now."
          list={[
            "Training or learning objectives are the intended measurable outcome that your learners will achieve once they’ve finished a course. They should detail the information that will be acquired and what learners will be able to accomplish through learning this information. Importantly, training objectives should be concise, focused statements that break down what each course will accomplish and how they will help reach the business’s overall end goal of training.",
          ]}
        />
        <PerformanceRatings
          header="Your Performance"
          subHeader="Total Test"
          subHeaderValue={data1.totalTest}
          data={data}
          last5={data2}
        />
      </div>
      <div className="img-group5">
        <img src={group5} alt="tooltip" />
      </div>
    </div>
  );
}
