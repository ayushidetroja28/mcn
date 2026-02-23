import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Nav, NavItem, NavLink } from "reactstrap";
import { CoinCounter, LatestNewImage } from "../../../../assets";
import { ButtonComponent, Loader } from "../../../../components";
import TokenCreditModal from "../../../../components/TokenCreditModal";
import { getCandidateProfileAPI, getCandidateRankCardAPI, sendWPMsgAPI, updateWPMsgStatusAPI } from "../../../../services/slices/authSlice";
import {
  imageUploadApi,
  postPersonalInfoAPI,
} from "../../../../services/slices/profileSlice";
import { getTokenForTaskApi } from "../../../../services/slices/tokenSlice";
import { fileToUriCandidate } from "../../../../utils/utils";
import { profileValidation } from "../../../../validations/Validations";
import ProfileChatBot from "../../ProfileChatBot";
import "./index.scss";
import Name from "./Steps/Name";
import { getCEPActions, getCEPByTenantIDAPI, onBoardCEPPanUser } from "../../../../services/slices/cepSlice";

const PersonalInfo = ({ personalDetails, values }) => {
  let mainType = "profile";
  const [name, setName] = useState("");
  const [loader, setLoader] = useState(false);
  const [subSkill, setSubSkill] = useState([]);
  const [tab, setTab] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentValidationSchema = profileValidation[0];

  const [tokenModal, setTokenModal] = useState(false);
  const [creditedToken, setCreditedToken] = useState(0);
  const [zipCodeValid, setZipCodeValid] = useState(true);

  const { candidateProfileData } = useSelector((state) => state.auth);

  const createCEPForCandidate = () => {
    dispatch(getCEPActions()).then((response) => {
      let status = response.data.response;
      if (status?.onboarded === "pending") {
        dispatch(getCEPByTenantIDAPI({ id: localStorage.getItem("tenant_id") })).then((res) => {
          console.log("------res---------", res);
          if (res?.data?.response?.length > 0) {
            let mainData = res?.data?.response?.[0];
            let payload = {
              aspired_position_id: mainData?.aspired_position_id,
              time_commitment: {
                weekday_commitment: mainData?.time_commitment?.weekday_commitment,
                weekend_commitment: mainData?.time_commitment?.weekend_commitment,
              },
            };
            dispatch(onBoardCEPPanUser(payload)).then((res) => {
              // if (res?.data?.status === 200) {
              //   navigate("/cep_overview");
              // } else {
              //   toast.error(res?.data?.response || res?.data?.error);
              // }
            });
          }
        })
      }
    })
  }

  const sendMessage = (name, mobile) => {
    if (!candidateProfileData?.is_whatsapp_message_sent) {
      dispatch(sendWPMsgAPI({
        "body": {
          "message_type": "template",
          "to_number": mobile,
          "content_sid": "HXbc7279e406ffa3115dd51ff2f6bd7453",
          "content_variables": {
            "1": name
          }
        }
      })).then((res) => {
        if (res?.data?.statusCode === 200) {
          dispatch(updateWPMsgStatusAPI())
        }
      })
    }
  }

  const updateProfileResponse = (payload) => {
    dispatch(postPersonalInfoAPI(payload)).then((res) => {
      dispatch(getCandidateRankCardAPI());
      dispatch(getCandidateProfileAPI({ "candidate_ids": [Number(localStorage.getItem("user_id"))] }));
      setLoader(false);
      if (!personalDetails?.address?.zip_code) {
        createCEPForCandidate();
      }
      if (res?.data?.statusCode === 200) {
        if (res?.data?.response?.token?.status === 200) {
          setCreditedToken(res?.data?.response?.token?.tokens_credited);
          setTokenModal(true);
        } else {
          navigate(personalDetails?.first_name ? "/profileview/softSkills" : "/profileview/personalInfo/after");
        }
      } else {
        toast.error('Something went wrong!')
      }
    });
  }
  async function submitForm(values, actions) {
    let url = "";
    const payload = {
      personal_details: {
        name: {
          title: values.title,
          first_name: values.firstName,
          last_name: values.lastName,
          sex: values?.gender || "",
        },
        email_phone_details: {
          email: values.email,
          mobile: values.phoneNumber,
        },
        address: {
          zip_code: values?.zipCode || "",
          city: values?.city || "",
          country: values?.country || "",
        },
        profile_photo: "",
      },
    };

    sendMessage(values?.firstName, values?.phoneNumber);

    if (typeof values.profilePic === "object") {
      const newImagesPromises = [];
      newImagesPromises.push(
        fileToUriCandidate(
          values?.profilePic,
          "candidate-profile",
          String(localStorage.getItem("user_id"))
        )
      );

      const newImages = await Promise.all(newImagesPromises);
      if (newImages) {
        dispatch(imageUploadApi({ uploads: newImages })).then((res) => {
          if (res?.data?.status === 200) {
            const images = res.data.payload;
            payload.personal_details.profile_photo = images[0];
            updateProfileResponse(payload);
          }
        });
      } else {
        updateProfileResponse(payload);
      }
      actions.setSubmitting(false);
    } else {
      payload.personal_details.profile_photo = values.profilePic;
      updateProfileResponse(payload);
      actions.setSubmitting(false);
    }
  }

  function handleSubmit(values, actions) {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
    setLoader(true);

    submitForm(values, actions);
    return false;
  }

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: "profile_add_address" })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

  return (
    <>
      {loader && <Loader />}
      {tokenModal && (
        <TokenCreditModal
          modal={tokenModal}
          setModal={setTokenModal}
          token={creditedToken}
          message="by adding address"
          path={personalDetails?.first_name ? "/profileview/softSkills" : "/profileview/personalInfo/after"}
        />
      )}
      <div className="profile-top box-left-right-padding">
        <div className="d-flex justify-content-start pb-2 pe-4">
          <div className="rounded-2 shadow-sm bg-white d-flex">
            <div className="d-flex flex-wrap justify-content-center align-items-center text-center" id="profile_token_credit_title">
              <span className="ms-2">Earn </span>
              <span className="feedback-count ms-1" id="profile_token_credit_count">{token} coins</span><span className="ms-2">by adding your Address</span>
            </div>
            <img
              className="ms-2 me-3"
              src={CoinCounter}
              height={90}
              alt=""
              style={{ marginTop: "-16px" }}
            />
          </div>
        </div>
      </div>

      <div className="pt-4 box-left-right-padding profile-add-div">
        {personalDetails?.first_name ? <>
          <div className="step-header" id="profile_step_header">{"Personal Information"}</div>
        </> : <>
          <div className="d-flex gap-3 cursor-pointer">
            <Nav className="mb-0 cursor-pointer feedback-nav">
              <NavItem>
                <NavLink
                  active={tab === 1}
                  onClick={() => {
                    setTab(1);
                  }}
                  className={`py-3 ${tab === 1
                    ? "text-primary feedback-nav-active"
                    : "text-secondary"
                    }`}
                >
                  <span className="ms-2 fs-5">Personal Information</span>

                </NavLink>
              </NavItem>

              <NavItem className="ms-3">
                <NavLink
                  active={tab === 2}
                  onClick={() => {
                    setTab(2);
                  }}
                  className={`py-3 ${tab === 2
                    ? "text-primary feedback-nav-active"
                    : "text-secondary"
                    }`}
                >
                  <div className="position-relative">
                    <span className="ms-2 fs-5">Profile Bot</span>
                    <div className="position-absolute" style={{ top: "-17px", right: "-30px" }}>
                      <img src={LatestNewImage} height={24} />
                    </div>
                  </div>

                </NavLink>
              </NavItem>
            </Nav>
          </div>
          <div className="low-hr" />
        </>}
        {tab === 1 ? <>
          <div className="py-5 new-profile-input">
            <Formik
              initialValues={values}
              validationSchema={currentValidationSchema}
              validateOnMount
              enableReinitialize
              onSubmit={handleSubmit}
            >
              {(formik) => {
                const {
                  handleChange,
                  values,
                  errors,
                  touched,
                  isSubmitting,
                  setFieldValue,
                } = formik;

                const isError = (name) => {
                  return errors[name] && touched[name]
                    ? "error-border"
                    : "valid-border";
                };

                const props = {
                  values,
                  errors,
                  touched,
                  handleChange,
                  isError,
                  setFieldValue,
                  formik,
                  mainType,
                  setName,
                  setSubSkill,
                  subSkill,
                  setZipCodeValid,
                };

                return (
                  <Form>
                    <Name {...props} />

                    <div className="d-flex justify-content-end align-items-end send-request-btn">
                      <div className="d-flex flex-wrap gap-2">

                        <ButtonComponent
                          id={`profile_SAVE_DATA_btn`}
                          disabled={isSubmitting || (!zipCodeValid)}
                          type="submit"
                          className={`rounded-1 enable`}
                          name={"SAVE & CONTINUE"}

                        />
                      </div>
                    </div>

                  </Form>
                );
              }}
            </Formik>
          </div>
        </> : <>
          <ProfileChatBot />
        </>}
      </div>
    </>
  );
};

export default PersonalInfo;
