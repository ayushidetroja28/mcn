import { useEffect, useState } from "react";
import "../MySurveys/MySurveys.css";
// import { api } from "../../../axiosCommon";
// import { apiUrl } from "../../../constants/apiUrl";
import SurveyTemplate from "../../../components/SurveyTemplates/SurveyTemplate";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getSurveyTemplateList } from "../../../services/slices/surveySlice";
import { useSelector } from "react-redux";
import CustomPagination from "../../../components/Table/CustomTable";
import { Loader } from "../../../components";

export default function SurveyTemplateContainer() {
  let data = {
    status: 200,
    response: [
      {
        id: 30,
        survey_name: "X Development survey",
        survey_update_date: "2023-12-10 17:37:03",
      },
      {
        id: 31,
        survey_name: "A Skill survey",
        survey_update_date: "2023-03-01 10:20:00",
      },
      {
        id: 32,
        survey_name: "D New survey",
        survey_update_date: "2023-02-09 20:10:00",
      },
      {
        id: 33,
        survey_name: "J Test survey",
        survey_update_date: "2023-11-05 00:20:00",
      },
    ],
  };
  const [surveyData] = useState(data);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [perPage, setPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);

  const { loading, surveyTemplateData, surveyTemplatePaginationData } = useSelector((store) => store.survey);

  const onClick = (id) => {
    navigate(`/survey/templates/${id}`)
  }

  useEffect(() => {
    dispatch(getSurveyTemplateList({ page: currentPage, count: perPage }))
  }, [])

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(getSurveyTemplateList({ page: pageNumber, count: perPage }))
  };

  return (
    <div className="home-container">
      {loading && <Loader />}
      <div className="home-header-container">
        <div className="home-header-container">
          <h1 className="home-header header-1">
            Pick a template to create a brand new Survey
          </h1>
        </div>
      </div>
      <div className="home-survey-container">
        <SurveyTemplate data={surveyTemplateData} edit={'no'} onClick={onClick} />
      </div>

      <div>
        <CustomPagination
          totalCount={surveyTemplatePaginationData?.total_records || 0}
          pageNumber={currentPage}
          perPage={perPage}
          handlePageChange={handlePageChange}
        />

      </div>
    </div>
  );
}
