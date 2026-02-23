import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Input, Select } from "../../../../../components";
import axios from "axios";
import { ErrorDisplay } from "../../../../../components/From/TextError";
import { useSelector } from "react-redux";

const Address = (props) => {
  const { values, handleChange, setFieldValue, errors, setZipCodeValid } = props;
  const [pin, setPin] = useState(values?.zipCode || "");
  const [error, setError] = useState();
  const { candidateProfileData } = useSelector((state) => state.auth);
  // const country_code = candidateProfileData?.country_code || localStorage.getItem("country_code") || "in";

  // useEffect(() => {
  //   try {
  //     var getCountryNames = new Intl.DisplayNames(['en'], { type: 'region' });
  //     setFieldValue("country", getCountryNames.of(country_code?.toUpperCase()) || "India");
  //   } catch (error) {
  //     console.error("Intl.DisplayNames is not supported", error);
  //   }
  // }, [])

  // const setCountryData = () => {
  //   if (country_code === "in") {

  //     axios.get(`https://api.postalpincode.in/pincode/${pin}`).then((res) => {
  //       console.log("----res------", res);
  //       if (res?.data?.[0]?.Status === "Success") {
  //         if (res?.data?.[0]?.PostOffice === null) {
  //           // setFieldValue("city", "")
  //           // setError("Please enter valid zip code");
  //           setZipCodeValid && setZipCodeValid(true);
  //         } else {
  //           setFieldValue("city", res?.data?.[0]?.PostOffice?.[0]?.Block || res?.data?.[0]?.PostOffice?.[0]?.District)
  //           setError("");
  //           setZipCodeValid && setZipCodeValid(true);
  //         }
  //       } else {
  //         // setFieldValue("city", "")
  //         // setError("Please enter valid zip code");
  //         setZipCodeValid && setZipCodeValid(true);
  //       }
  //     }).catch((error) => {
  //       // setFieldValue("city", "")
  //       // setError("Please enter valid zip code");
  //       setZipCodeValid && setZipCodeValid(true);
  //       console.error(error);
  //     });

  //   } else if (country_code === "sg") {
  //     axios.get(`https://geocode.xyz/${pin}?region=SG&json=1`).then((res) => {
  //       if (res?.data?.standard?.city) {
  //         setFieldValue("city", res?.data?.standard?.city)
  //         setError("");
  //         setZipCodeValid && setZipCodeValid(true);
  //       } else {
  //         // setFieldValue("city", "")
  //         // setError("Please enter valid zip code");
  //         setZipCodeValid && setZipCodeValid(true);
  //       }
  //     }).catch((error) => {
  //       // setFieldValue("city", "")
  //       // setError("Please enter valid zip code");
  //       setZipCodeValid && setZipCodeValid(true);
  //       console.error(error);
  //     });
  //   } else if (country_code === "uk") {
  //     axios.get(`https://api.postcodes.io/postcodes/${pin}`).then((res) => {
  //       console.log("---res-------", res);
  //       if (res?.data?.result?.admin_district) {
  //         setFieldValue("city", res?.data?.result?.admin_district)
  //         setError("");
  //         setZipCodeValid && setZipCodeValid(true);
  //       } else {
  //         // setFieldValue("city", "")
  //         // setError("Please enter valid zip code");
  //         setZipCodeValid && setZipCodeValid(true);
  //       }
  //     }).catch((error) => {
  //       // setFieldValue("city", "")
  //       // setError("Please enter valid zip code");
  //       setZipCodeValid && setZipCodeValid(true);
  //       console.error(error);
  //     });
  //   } else if (country_code === "us") {
  //     axios.get(`https://api.zippopotam.us/us/${pin}`).then((res) => {
  //       if (res?.data?.places?.[0]?.[`place name`]) {
  //         setFieldValue("city", res?.data?.places?.[0]?.[`place name`])
  //         setError("");
  //         setZipCodeValid && setZipCodeValid(true);
  //       } else {
  //         // setFieldValue("city", "")
  //         // setError("Please enter valid zip code");
  //         setZipCodeValid && setZipCodeValid(true);
  //       }
  //     }).catch((error) => {
  //       // setFieldValue("city", "")
  //       // setError("Please enter valid zip code");
  //       setZipCodeValid && setZipCodeValid(true);
  //       console.error(error);
  //     });
  //   } else if (country_code === "au") {
  //     // axios.get(`https://api.zippopotam.us/au/${pin}`).then((res) => {
  //     //   if (res?.data?.places?.[0]?.[`place name`]) {
  //     //     setFieldValue("city", res?.data?.places?.[0]?.[`place name`])
  //     //     setError("");
  //     setZipCodeValid && setZipCodeValid(true);
  //     //   } else {
  //     //     setFieldValue("city", "")
  //     //     setError("Please enter valid zip code");
  //     setZipCodeValid && setZipCodeValid(true);
  //     //   }
  //     // }).catch((error) => {
  //     //   setFieldValue("city", "")
  //     //   setError("Please enter valid zip code");
  //     setZipCodeValid && setZipCodeValid(true);
  //     //   console.error(error);
  //     // });
  //   } else {
  //     axios.get(`https://api.postalpincode.in/pincode/${pin}`).then((res) => {
  //       if (res?.data?.[0]?.PostOffice === null) {
  //         // setFieldValue("city", "")
  //         // setError("Please enter valid zip code");
  //         setZipCodeValid && setZipCodeValid(true);
  //       } else {
  //         setFieldValue("city", res?.data?.[0]?.PostOffice?.[0]?.Block || res?.data?.[0]?.PostOffice?.[0]?.District)
  //         setError("");
  //         setZipCodeValid && setZipCodeValid(true);
  //       }
  //     }).catch((error) => {
  //       // setFieldValue("city", "")
  //       // setError("Please enter valid zip code");
  //       setZipCodeValid && setZipCodeValid(true);
  //       console.error(error);
  //     });

  //   }

  // }


  // useEffect(() => {
  //   setFieldValue("zipCode", pin)
  //   if (pin?.length === 0) {
  //     setZipCodeValid && setZipCodeValid(true);
  //   }
  //   if (pin) {
  //     setTimeout(() => {
  //       setCountryData();
  //     }, 1000);
  //   }
  // }, [pin])

  console.log("-------values----------", values);

  return (
    <div>
      <Row>
        <Col sm='12' md='6'>
          <Input
            // control="input"
            type="number"
            name="zipCode"
            label="Pin Code*"
            value={values.zipCode}
            errors={error ? { "zipCode": "Please enter valid pin code" } : {}}
            onChange={handleChange}
            // onChange={(e) => setPin(e.target.value)}
            {...props}
          />

        </Col>
        <Col sm='12' md='6'>
          <Input
            // disabled={true}
            control="input"
            type="text"
            name="city"
            label="City*"
            value={values.city}
            onChange={handleChange}
            {...props}
          />
        </Col>

        <Col sm='12' md='6'>
          <Select
            // disabled={true}
            name="country"
            label="Country*"
            values={values.country}
            options={[
              {
                _id: 1,
                optValue: "India",
                name: "India",
              },
              {
                _id: 2,
                optValue: "Australia",
                name: "Australia",
              },
              {
                _id: 3,
                optValue: "United Kingdom",
                name: "United Kingdom",
              },
              {
                _id: 4,
                optValue: "Singapore",
                name: "Singapore",
              },
              {
                _id: 5,
                optValue: "United States",
                name: "United States",
              },


            ]}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>

      {/* {props?.mainType === "profile" && <div className='pt-4 profile-add-div'>
        <div className='step-header'>Total years of experience</div>
        <div className='step-sub-header mt-1'>{`Please add total years of experience.`}</div>
        <Row className="mt-5">
          <Col sm='12' md='6'>
            <Input
              type="number"
              name="experience"
              label="Experience*"
              value={values.experience}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </Row>
      </div>} */}
      {error && <ErrorDisplay
      >{error} </ErrorDisplay>}
    </div>
  )
}

export default Address