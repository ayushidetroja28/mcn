import React, { useState } from 'react';
import { Col, Row } from 'reactstrap';
import Input from "../../../components/From/Input";
import InputTextArea from "../../../components/From/InputTextArea";
import TextEditorBlog from './TextEditorBlog';

const Name = (props) => {
  const { formik, values, handleChange, setFieldValue, setText } = props;

  return (
    <>
      <Row>
        <Col md="4">
          <Input
            control="input"
            type="text"
            name="name"
            label="Name"
            value={values?.name}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>
      <Row>

        <Col md="8">
          <InputTextArea
            control="input"
            type="text"
            name="description"
            label="Description"
            value={values?.description}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>
      <Row>
        <TextEditorBlog
          oldText={values.question_set}
          setText={setText}
        />
      </Row>


    </>
  )
}

export default Name