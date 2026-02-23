import { useDispatch } from "react-redux";
import { ButtonPrimary } from "../Buttons/Buttons";
// import { deleteQuestion, getQuestions, setEditingQuestion } from "../../redux/Test/slice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactReadMoreReadLess from "react-read-more-read-less";

import "./TestListItem.css";
import coin from "../../assets/images/icons/coin.png";
import ButtonComponent from "../Button";

// import DeleteModal from "../Modal/DeleteModal";

export default function TestListItem({ name, description, id, skills, level, coins, is_enabled }) {
  // const { questionList } = useSelector((state) => state.test);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);

  const handleClick = () => {
    // dispatch(getRandomQuestions({ id: id })).then((res) => {
    //   if (res?.data?.statusCode === 200) {
    //     let questionSet = res?.data?.response?.question_set;
    //     if (questionSet?.length > 0) {
    //       let tmp = [];
    //       for (let i = 0; i <= 2; i++) {
    //         if (questionSet[i]?.id) {
    //           tmp.push(questionSet[i]?.id);
    //         }
    //       }
    //       dispatch(setTestName(name)).then(() => {
    //         dispatch(
    //           setQuestionSet({
    //             id: tmp,
    //             questionSet,
    //             testId: id,
    //           })
    //         );
    //       });
    //     }
    //   }
    // })
    navigate("/test/test_instructions/" + id);
  };

  return (
    <div className="question-list-item-container h-100 d-flex flex-column justify-content-between" style={{ padding: "16px" }}>
      <div>
        <h1 className="header-3" id='header_name'>{name}</h1>
        <div className="d-flex flex-column gap-2">
          <h1 id={`h1_description`} className="text-3 project-detail-date-text">
            <ReactReadMoreReadLess
              charLimit={200}
              readMoreClassName="text-primary"
              readLessClassName="text-primary"
              readMoreText={"Read more"}
              readLessText={"Read less"}
            >
              {`${description ? description : "-"}`}
            </ReactReadMoreReadLess>
          </h1>
          <div className="mt-2 d-flex gap-1 flex-wrap">
            {skills?.length > 0 && skills?.map((e, i) => i < 5 && <span className="me-1 skill-tag">{e?.name || e?.skill}</span>)}
            {level && <span className="me-1 level-tag">{level}</span>}
            {<span className="me-1 token-tag"><img src={coin} alt="" className="coin-image" />{coins}</span>}
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-end align-items-end">
        <ButtonComponent
          id='btn_take_test'
          fullWidth
          backgroundColor="blue-blue"
          name="TAKE TEST"
          disabled={is_enabled ? is_enabled : false}
          onClick={() => handleClick()}
        />
      </div>
    </div>
  );
}
