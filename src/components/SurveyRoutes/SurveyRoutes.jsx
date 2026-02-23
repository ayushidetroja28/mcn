import { Route, Routes } from "react-router-dom";
import MySurveys from "../../pages/Survey/MySurveys/MySurveys";
import CreateSurveyLayout from "../CreateSurveyLayout/CreateSurveyLayout";
import CreateSurvey from "../../pages/Survey/CreateSurvey/CreateSurvey.react";
import QuestionContainer from "../../pages/Survey/QuestionContainer/QuestionContainer.react";
import ChoosePreference from "../../pages/Survey/ChoosePreference/ChoosePreference";
import SurveyTemplateContainer from "../../pages/Survey/SurveyTemplateContainer/SurveyTemplateContainer";
import SurveyResponse from "../../pages/Survey/SurveyResponse/SurveyResponse";
import ShareSurvey from "../../pages/Survey/ShareSurvey/ShareSurvey";
import EditQuestionContainer from "../../pages/Survey/EditQuestionContainer/EditQuestionContainer";
import TestPLayer from "../TestPlayer/TestPlayer";
import SurveyTemplateInfo from "../../pages/Survey/SurveyTemplateContainer/SurveyTemplateInfo";
import EditTemplateQuestionContainer from "../../pages/Survey/EditTemplateQuestionContainer/EditTemplateQuestionContainer";

function SurveyRoutes() {
  return (
    <Routes>
      <Route path="/" index element={<MySurveys />} />
      <Route path="view_response/:id" element={<SurveyResponse />} />
      <Route element={<CreateSurveyLayout />}>
        <Route path="choose" element={<ChoosePreference />} />
        <Route path="create_surveys" element={<CreateSurvey />} />
        <Route path="create_surveys/:id" element={<CreateSurvey />} />
        <Route path="share_survey" element={<ShareSurvey />} />
        <Route path="share_survey/:id" element={<ShareSurvey />} />
        <Route path="templates" element={<SurveyTemplateContainer />} />
        <Route path="templates/:id" element={<SurveyTemplateInfo />} />
        <Route path="create_surveys/edit_questions/:id" element={<EditTemplateQuestionContainer />} />
        <Route path="edit_survey" element={<EditQuestionContainer />} />
        <Route path="edit_survey/:id" element={<EditQuestionContainer />} />
        {/* <Route path="testplayer" element={<TestPLayer />} /> */}
        <Route path="create_surveys/create_questions" element={<QuestionContainer />} />
        <Route path="create_surveys/create_questions/:id" element={<QuestionContainer />} />
      </Route>
    </Routes>
  );
}

export default SurveyRoutes;
