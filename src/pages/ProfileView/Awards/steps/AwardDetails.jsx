import moment from "moment/moment";
import React, { useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import "react-datepicker/dist/react-datepicker.css";
import { useDispatch, useSelector } from "react-redux";
import { ImagesUpload, Input, Spacer } from "../../../../components";
import DatepickerComponent from "../../../../components/From/DatePicker";
import { extractInfoAPI, imageUploadApi, imageUploadCertificateApi } from "../../../../services/slices/profileSlice";
import LoadingModal from "../../../ResumeInterview/Modal/LoadingModal";
import { toast } from "react-toastify";

const AwardDetails = (props) => {
  const { values, setFieldValue, handleChange, errors } = props;
  const [image, setImage] = useState(values?.certificate);
  const { extractInfoData } = useSelector((store) => store.profile)
  const dispatch = useDispatch();
  const [creatingModal, setCreatingModal] = useState(false);

  const handleCertificate = (image) => {
    if (values?.award_add_type === "UPLOAD_CERTIFICATE") {
      if (typeof image !== 'string') {
        new Promise((res) => {
          const reader = new FileReader();
          const { type, name, size } = image;
          reader.addEventListener('load', () => {
            res({
              "tag": "candidate-awards",
              "uuid": String(localStorage.getItem("user_id")),
              "filename": name,
              "filetype": type,
              "content": reader.result.split("base64,")[1]
            })

            if (reader.result.split("base64,")[1]) {
              dispatch(imageUploadCertificateApi({
                "uploads": {
                  "tag": "candidate-awards",
                  "uuid": String(localStorage.getItem("user_id")),
                  "filename": name,
                  "filetype": type,
                  "content": reader.result.split("base64,")[1]
                }
              })).then((res2) => {
                if (res2.status === 200) {
                  const images = res2.data.payload;
                  dispatch(extractInfoAPI({ "filename": images?.[0] })).then((res1) => {
                    console.log("----res1---", res1);

                    setCreatingModal(false);
                    if (res1?.data?.statusCode === 200) {
                      let data = res1?.data?.response;
                      if (data?.certificateName === 'null' && data?.issuedDate === "null") {
                        toast.error("Information not extracted!");
                      } else {
                        if (data?.issuedDate) {
                          let date = moment(data?.issuedDate).format('MMM yyyy');
                          setFieldValue("received_on", date === 'Invalid date' ? '' : date || "");
                        }
                        let zip_code = data?.zipCode !== "null" ? data?.zipCode : '';
                        let city = data?.city !== "null" ? data?.city : '';
                        let country = data?.country !== "null" ? data?.country : '';
                        data?.certificateName !== 'null' && setFieldValue("award_name", data?.certificateName || "");
                        zip_code && setFieldValue("zip_code", zip_code || "");
                        city && setFieldValue("city", city || "");
                        country && setFieldValue("country", country || "");
                      }
                    } else {
                      toast.error("Information not extracted!");
                    }
                  })
                }
              })
            }
          });
          reader.readAsDataURL(image);
        })

      }
    }
  }



  return (
    <Row>
      {values?.award_type === "UPLOAD_CERTIFICATE" && creatingModal && <LoadingModal modal={creatingModal} setModal={setCreatingModal} text={["In the works.", "Unleashing AI power.", "Hold on tight."]} />}
      <Spacer size="30px" />
      <ImagesUpload accept="image/*" name="certificate" {...props} setImage={setImage} handleCertificate={handleCertificate} setCreatingModal={setCreatingModal} />

      <Row className="mt-5">
        <Col sm='12' md='6' lg='4'>
          <Input
            control="input"
            type="text"
            name="award_name"
            label="Award Name*"
            value={values.award_name}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6' lg='4'>
          <DatepickerComponent
            id={`profile_award_received_on`}
            name="received_on"
            label="Received On*"
            maxDate={new Date()}
            dateFormat="dd MMM yyyy"
            {...props}
          />
        </Col>
      </Row>
    </Row>
  );
};

export default AwardDetails;
