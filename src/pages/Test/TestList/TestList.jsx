import { useSelector } from "react-redux";
import TestListItem from "../../../components/TestListItem/TestListItem";
import { Loader } from "../../../components";
import "./TestList.css";
import NoSurveys from "../../../components/NoSurveys/NoSurveys";
import { NoFeedback } from "../../../assets";
import { useEffect, useState } from "react";
import CustomPagination from "../../../components/Table/CustomTable";
import { getAllTest } from "../../../services/slices/testSlice";
import { useDispatch } from "react-redux";

export default function TestList() {
  const { testList, skills, testPagination, loading } = useSelector((state) => state.test);

  const [perPage, setPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(getAllTest({ skills: skills, page: pageNumber, count: perPage }))
  };

  return (
    <div>
      <div className="test-list-container" style={{ marginBottom: "50px" }}>
        {loading ? (
          <Loader />
        ) : (
          testList?.map((test, index) => {
            return (
              <TestListItem
                key={index}
                id={test.id}
                name={test.test_name}
                description={test.description}
                skills={test?.skill}
                level={test?.level}
                coins={test?.tokens_required}
                is_enabled={test?.is_enabled === false ? true : false}
              />
            );
          })
        )}
        {testList?.length === 0 && (
          <div className="recommended-projects-no-data-container">
            <div className="no-survey-container">
              <img className="no-survey-image" id={`no_data_img`} src={NoFeedback} alt="no surveys" />
              <h1 className="header-1" id={`no_data_text`}>{'Tests for this skill and level are coming soon!'}</h1>
              <h1 className="header-1" id={`no_data_text`}>{'Try a different selection for now.'}</h1>

            </div>
            {/* <NoSurveys text={`Tests for this skill and level are coming soon! Try a different selection for now.`} /> */}
          </div>
        )}

      </div>

      <div>
        <CustomPagination
          totalCount={testPagination?.total_records || 0}
          pageNumber={currentPage}
          perPage={perPage}
          handlePageChange={handlePageChange}
        />

      </div>
    </div>
  );
}
