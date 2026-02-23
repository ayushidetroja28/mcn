import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import {
  ButtonComponent,
  CardContent,
  Input,
  PageHeader
} from "../../../components";
import { socialList, socialListModal } from "../../../constants";
import { socialValues } from "../../../constants/InitialValues";
import { socialValidation } from "../../../validations/Validations"
import "./SocialLinks.styles.scss";
import * as Yup from "yup";

const SocialLinksEdit = ({ data, externalLinks, handleSocialLinkSubmit, setLoad }) => {
  const [values, setValues] = useState(socialValues);
  const [validation, setValidation] = useState();
  const [addSocialOther, setAddSocialOther] = useState([]);
  const [urls, setUrls] = useState([]);
  const [newUrl, setNewUrl] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [socialListArr, setSocialListArr] = useState(socialList);
  const [isRemoved, setRemoved] = useState(false);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleAddUrl = () => {
    setUrls([...urls, newUrl]);
    setNewUrl("")
    setShowInput(false);
  };

  const handleRemoveUrl = (urlToRemove) => {
    setUrls(urls.filter((url) => url !== urlToRemove));

  }
  const intialData = () => {
    const valuesArr = socialListArr.map((sl) => sl.link);
    const nameArr = socialListArr.map((sl) => sl.name);
    const data = {};
    const data1 = {};
    valuesArr.forEach((value) => {
      data[value] = "";
    });
    nameArr.forEach((value) => {
      data1[value] = Yup.string()
        .matches(
          /^(https?:\/\/|www\.)\S*$/,
          'Enter a correct URL starting with "https://" or "www."'
        )
    });
    setValues(data);
    setValidation(Yup.object().shape(data1));
  };

  const loadWithApiData = () => {
    const newSocialList = socialList.filter(
      (e1) => !data.some((e2) => e2.type === e1.name)
    );

    const newAddSocialData = socialListModal.filter((e1) =>
      data.some((e2) => e2.type === e1.name)
    );
    setAddSocialOther(newAddSocialData);
    const newData = [...newSocialList, ...data];

    setSocialListArr(newData);

    const dataArr = {};
    const data1 = {};
    data.forEach((value) => {
      dataArr[value.type] = value.link;
      data1[value.name] = Yup.string()
        .matches(
          /^(https?:\/\/|www\.)\S*$/,
          'Enter a correct URL starting with "https://" or "www."'
        )
    });
    setValues(dataArr);
    setValidation(Yup.object().shape(data1));
  };

  useEffect(() => {
    // preparing initial values
    if (!externalLinks) {
      intialData();
    } else {
      loadWithApiData();
    }
  }, [data]);

  const handleAddSocial = (value) => {
    const data = [...addSocialOther];

    const isObjectPresent = addSocialOther.find((o) => o.name === value.name);
    if (!isObjectPresent) {
      data.push(value);
    }
    setAddSocialOther(data);
  };

  const handleRemoveSocial = (value) => {
    const data = [...addSocialOther];
    const itemToRemoveIndex = addSocialOther.findIndex(function (r) {
      return r.name === value.name;
    });

    data.splice(itemToRemoveIndex, 1);

    var result = data.map(function (o1) {
      return socialListArr.some(function (o2) {
        return o1.type !== o2.type; // assumes unique id
      });
    });

    setRemoved(true);
    setAddSocialOther(data);
  };

  const handleAddFinal = () => {
    if (isRemoved) {
      const newArr = [];
      socialList.filter(function (o1) {
        return socialListArr.some(function (o2) {
          if (o1.name === o2.name) {
            newArr.push({
              id: o2.id,
              link: o2.link,
              name: o1.name,
              type: o1.type,
              imgUrl: o2.imgUrl,
            });
          }
        });
      });

      const data = [...newArr, ...addSocialOther];

      setSocialListArr(data);
    } else {
      var result = addSocialOther.filter(function (o1) {
        return !socialListArr.some(function (o2) {
          return o1.name === o2.name; // assumes unique id
        });
      });
      const data = [...socialListArr, ...result];
      const dataArr = {};
      const data1 = {};
      data.forEach((value) => {
        dataArr[value.name] = values[value.name] ?? "";
        data1[value.name] = Yup.string()
          // .matches(
          //   /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
          //   'Enter correct url!'
          // );
          .matches(
            /^(https?:\/\/|www\.)\S*$/,
            'Enter a correct URL starting with "https://" or "www."'
          );
      });
      setValidation(Yup.object().shape(data1));
      setValues(dataArr);

      setSocialListArr(data);
    }
    setRemoved(false);
    setShow(false);
  };

  function areAllValuesEmpty(obj) {
    return Object.values(obj).every(value => value === "");
  }

  return (
    <>
      <PageHeader title="Website URL" id={`profile_social_header`} />
      {validation && <Formik
        initialValues={values}
        validationSchema={validation}
        validateOnMount
        enableReinitialize
        onSubmit={(values) => {
          setLoad(true);

          const data = [];
          socialListArr.map((d) => {
            Object.keys(values).map((key) => {
              if (key === d.name && values[key]) {
                data.push({
                  link: values[key],
                  type: key,
                  id: d.id,
                });
              }
            });
          });
          handleSocialLinkSubmit(data);
        }}
      >
        {(formik) => {
          const { handleChange, handleSubmit, values, errors, touched } =
            formik;

          const props = {
            values,
            errors,
            touched,
          };

          return (
            <div>
              <Form onSubmit={handleSubmit} className="pt-3" style={{ paddingBottom: "8rem" }}>
                {socialListArr.map((sl, i) => {
                  return (
                    <Row key={i} className="social-edit-div">
                      <Col>
                        <div className="img-div social-link ">
                          <img src={sl.imgUrl} id={`profile_social_image_${i}`} />
                          <label className="label-social my-auto h-100" id={`profile_social_label_${i}`}>{sl.name}</label>
                        </div>
                        <div className="input-div">
                          <Input
                            type="text"
                            name={sl.name}
                            value={values.name || ""}
                            placeholder="e.g.linkedin.com/"
                            onChange={(e) => {
                              handleChange(e);
                              // updateValues(values);
                            }}
                            {...props}
                          />
                        </div>
                      </Col>
                    </Row>
                  );
                })}
                <ButtonComponent
                  id={`profile_social_add_another_btn`}
                  type="button"
                  name="+ ADD ANOTHER URL"
                  size="md"
                  variant="outline-primary"
                  onClick={handleShow}
                />



                <div className="profile-bottom">
                  <div className="fixed-bottom">
                    <div className="py-3 px-5">
                      <hr className="w-100 my-4" />
                      <div className="d-flex justify-content-between send-request-btn">
                        <ButtonComponent disabled={areAllValuesEmpty(values)} id={`profile_social_submit_btn`} type="submit" name="SUBMIT" size="md" />
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            </div>
          );
        }}
      </Formik>}

      <Modal
        centered
        show={show}
        onHide={handleClose}
        className="add-social-modal"
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header className="close" closeButton>
          <Modal.Title id={`profile_social_add_url`}>Add URL</Modal.Title>

        </Modal.Header>
        <Modal.Body className="px-4">

          {/* {
            showInput ? (
              <div className="d-flex justify-content-between mb-2">
                <input
                  type="text"
                  placeholder="Website URL"
                  value={newUrl}
                  className="input-url px-2"
                  onChange={(e) => setNewUrl(e.target.value)} />
                <span className={`add-inputurl ms-4 my-auto ${newUrl ? `text-primary` : ``}`} onClick={handleAddUrl}>Add</span>
              </div>

            ) : (
              <span className="addUrl" onClick={() => setShowInput(true)}> + ADD URL</span>

            )
          } */}
          <ul>
            {urls.map((url, index) => {
              <li key={url} id={`profile_social_url_${index}`}>
                {url}
                <button id={`profile_social_remove_${index}`} onClick={() => handleRemoveUrl(url)}>Remove</button>
              </li>
            })}
          </ul>

          {socialListModal.map((sl, i) => {
            const isObjectPresent = addSocialOther.find(
              (o) => o.link === sl.link
            );
            return (
              <Row key={i} className="social-modal">
                <Col className="d-flex justify-content-between">
                  <div className="img-div social-link d-flex">
                    <img src={sl.imgUrl} id={`profile_social_image_${i}`} />
                    <label className="label-heading" id={`profile_social_label_${i}`}>{sl.name}</label>
                  </div>
                  <div className="add-remove-div">
                    {isObjectPresent ? (
                      <span
                        id={`profile_social_remove_${i}`}
                        className="remove"
                        onClick={() => handleRemoveSocial(sl)}
                      >
                        Remove
                      </span>
                    ) : (
                      <span id={`profile_social_add_${i}`} className="add" onClick={() => handleAddSocial(sl)}>
                        Add
                      </span>
                    )}
                  </div>
                </Col>
              </Row>
            );
          })}
        </Modal.Body>
        <Modal.Footer>
          <ButtonComponent
            id={`profile_social_add_btn`}
            type="button"
            name="ADD"
            size="md"
            onClick={() => {
              handleAddFinal();
            }}
          />
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default SocialLinksEdit;
