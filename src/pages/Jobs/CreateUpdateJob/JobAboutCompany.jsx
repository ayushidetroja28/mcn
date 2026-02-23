import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Col, Row } from "reactstrap";
import InputTextArea from "../../../components/From/InputTextArea";

export default function JobAboutCompany(props) {
  const { values, handleChange, formik, setName } = props;


  return (
    <div style={{ marginBottom: "0rem" }} className='rounded rounded-3 border border-2 p-4 mt-3'>
      <div className='pb-4'>
        <div className='header-2 border-bottom border-bottom-4'>
          About the Company
        </div>
      </div>

      <Row className="pt-3">
        <Col sm='12' md='12'>
          <InputTextArea
            type="text"
            name="about"
            label="About the Company*"
            value={values.about}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>
    </div>
  );
}
