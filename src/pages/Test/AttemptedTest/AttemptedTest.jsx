import moment from "moment";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "reactstrap";
import { Loader } from "../../../components";
import AttemptedTestCard from "../../../components/AttemptedTestCard/AttemptedTestCard";
import {
  getAttemptedTests
} from "../../../services/slices/testSlice";
import "./AttemptedTest.css";

export default function AttemptedTest(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { attemptedTests, loading } = useSelector((state) => state.test);

  useEffect(() => {
    dispatch(getAttemptedTests());
  }, []);

  const getMinutes = (time) => {
    let hms = time;
    let a = hms.split(":");
    let minutes = +a[0] * 60 + +a[1];
    return minutes;
  };

  return (
    <div className="attempted-test-container">
      <h1 className="label-1 attempted-test-text" id='setp'>Step 2/2</h1>
      <h1 className="header-1 attempted-test-header" id='setp_header'>{props.header}</h1>
      {loading ? (
        <Loader />
      ) : (
        <div className="attempted-test-cards-main-container">
          {attemptedTests?.test_ids?.map((item, index) => {
            return (
              <AttemptedTestCard
                key={index}
                header={item.name}
                question={item.total_questions}
                marks={item.total_marks}
                mins={getMinutes(item.duration)}
                date={moment
                  .utc(item.completed_on)
                  .local()
                  .format("DD MMM YYYY hh:mm a")}
                disabled={item.status === "Processing" ? true : false}
                btnText={
                  item.status === "Processing" ? "Pending" : "View Results"
                }
                onClick={() => {
                  navigate(`/attempted_test/results/${item.instance_id}`);
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
