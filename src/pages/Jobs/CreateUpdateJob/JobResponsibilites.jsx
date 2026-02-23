import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
// import "./TextEditor.css";
import { Col, Row, UncontrolledTooltip } from "reactstrap";
import InputTextArea from "../../../components/From/InputTextArea";
import { useDispatch } from "react-redux";
import { getAIDataAPI } from "../../../services/slices/jobSlice";

export default function JobResponsibilities(props) {
  const { values, handleChange, formik, setFieldValue } = props;
  const dispatch = useDispatch();
  const clickOnAI = (url) => {
    dispatch(getAIDataAPI({ url: url, payload: { "job_role": values?.job_role?.[0]?.name || "Data Scientist" } })).then((res) => {
      console.log("------res-----", res);
      if (res?.status === 200) {
        if (url === "/job-responsibilities") {
          setFieldValue("responsibilities", res?.data?.job_responsibilities || "")
        } else {
          setFieldValue("job_description", res?.data?.job_description || "")
        }
      }
    })
  }

  return (
    <div style={{ marginBottom: "0rem" }} className='rounded rounded-3 border border-2 p-4 mt-3'>
      <div className='pb-4'>
        <div className='header-2 border-bottom border-bottom-4'>
          Job Content
        </div>
      </div>

      <Row className="pt-3">
        <Col sm='12' md='12'>
          <div className="position-relative">
            <InputTextArea
              height={'150px'}
              type="text"
              name="responsibilities"
              label="Describe the key responsibilities for this role..."
              value={values.responsibilities}
              onChange={handleChange}
              {...props}
            />
            <div id={`TooltipExample`} className="position-absolute" style={{ marginLeft: "-48px", top: "0px" }} onClick={() => values?.job_role?.[0]?.name && clickOnAI("/job-responsibilities")}>
              <div class="ai-container">
                <div class="ai-icon"></div>
              </div>
            </div>

            <UncontrolledTooltip
              placement="top"
              target={`TooltipExample`}
            >
              {values?.job_role?.[0]?.name ? "Complete With AI" : "Please select role"}
            </UncontrolledTooltip>
          </div>
        </Col>
        <Col sm='12' md='12'>
          <div className="position-relative">
            <InputTextArea
              height={'150px'}
              type="text"
              name="job_description"
              label="Provide a detailed job description..."
              value={values.job_description}
              onChange={handleChange}
              {...props}
            />
            <div id={`TooltipExample2`} className="position-absolute" style={{ marginLeft: "-48px", top: "0px" }} onClick={() => values?.job_role?.[0]?.name && clickOnAI("/job-description")}>
              <div class="ai-container">
                <div class="ai-icon"></div>
              </div>
            </div>
            <UncontrolledTooltip
              placement="top"
              target={`TooltipExample2`}
            >
              {values?.job_role?.[0]?.name ? "Complete With AI" : "Please select role"}
            </UncontrolledTooltip>
          </div>
        </Col>
      </Row>
    </div>
  );
}
