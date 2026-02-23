import { ErrorMessage, FieldArray } from "formik";
import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiFillCloseCircle } from "react-icons/ai";
import { ButtonComponent, Input } from "../../../../components";
import { ErrorDisplay } from "../../../../components/From/TextError";
import InputTextArea from "../../../../components/From/InputTextArea";

const ProjectDescrption = (props) => {
  const { values, handleChange } = props;

  return (
    <div className="py-4">

      <Row>
        <Col md="12">
          <InputTextArea
            control="input"
            type="textarea"
            name="projectDescription"
            label="Project Description"
            value={values.ProjectDescrption}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <FieldArray name="projectUrls">
          {({ remove, push }) => (
            <div>
              {values?.projectUrls?.length > 0 &&
                values?.projectUrls?.map((pu, index) => {
                  return (
                    <Row className="projecturl-div" key={index}>
                      <Col>
                        <Input
                          type="text"
                          name={`projectUrls.${index}.url`}
                          label="Project URL"
                          value={pu.url}
                          onChange={handleChange}
                          {...props}
                        />
                        {/* <ErrorMessage
                          name={`projectUrls.${index}.url`}
                          component={ErrorDisplay}
                        /> */}
                        <ErrorMessage name={`projectUrls.${index}.url`}>
                          {msg => <ErrorDisplay id={`projectUrls.${index}.url`}>{msg}</ErrorDisplay>}
                        </ErrorMessage>
                        {index > 0 && (
                          <div className="close-icon-div">
                            <AiFillCloseCircle
                              id={`remove_url_${index}`}
                              onClick={() => {
                                remove(index);
                              }}
                            />
                          </div>
                        )}
                      </Col>
                    </Row>
                  );
                })}
              <ButtonComponent
                id="add_another_url_btn"
                type="button"
                name="+ ADD ANOTHER URL"
                variant="outline-primary"
                size="md"
                onClick={() =>
                  push({
                    id: values?.projectUrls?.length + 1,
                    url: "",
                  })
                }
              />
            </div>
          )}
        </FieldArray>
      </Row>
    </div>
  );
};

export default ProjectDescrption;
