import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import {
  Input,
  RadioToggle,
  Select,
  Spacer
} from "../../../../components";
import { ErrorDisplay } from "../../../../components/From/TextError";
import axios from "axios";
import { useSelector } from "react-redux";
import { allCountryList } from "../../../../utils/utils";

const AwardReceive = (props) => {
  const { values, handleChange, isError, setFieldValue } = props;
  const [pin, setPin] = useState(values?.zip_code || "");
  const [error, setError] = useState();
  const [country, setCountry] = useState([]);
  const { candidateProfileData } = useSelector((state) => state.auth);

  const country_code = candidateProfileData?.country_code || localStorage.getItem("country_code") || "in";

  useEffect(() => {
    try {
      var getCountryNames = new Intl.DisplayNames(['en'], { type: 'region' });
      !values.country && setFieldValue("country", getCountryNames.of(country_code?.toUpperCase()));
    } catch (error) {
      console.error("Intl.DisplayNames is not supported", error);
    }
    allCountryList(setCountry)
  }, [])

  const setCountryData = () => {
    if (country_code === "in") {
      axios.get(`https://api.postalpincode.in/pincode/${pin}`).then((res) => {
        if (res?.data?.[0]?.PostOffice === null) {
          // setFieldValue("city", "")
          // setFieldValue("country", "India")
          // setError("Please enter valid zip code")
        } else {
          setFieldValue("city", res?.data?.[0]?.PostOffice?.[0]?.Block || res?.data?.[0]?.PostOffice?.[0]?.District)
          // setFieldValue("country", res?.data?.[0]?.PostOffice?.[0]?.Country)
          // setFieldValue("country", "India")
          setError("")
        }
      }).catch((error) => {
        // setFieldValue("city", "")
        // setError("Please enter valid zip code")
        console.error(error);
      });
    } else if (country_code === "sg") {
      axios.get(`https://geocode.xyz/${pin}?region=SG&json=1`).then((res) => {
        if (res?.data?.standard?.city) {
          setFieldValue("city", res?.data?.standard?.city)
          setError("")
        } else {
          // setFieldValue("city", "")
          // setError("Please enter valid zip code")
        }
      }).catch((error) => {
        // setFieldValue("city", "")
        // setError("Please enter valid zip code")
        console.error(error);
      });
    } else if (country_code === "uk") {
      axios.get(`https://api.postcodes.io/postcodes/${pin}`).then((res) => {
        console.log("---res-------", res);
        if (res?.data?.result?.admin_district) {
          setFieldValue("city", res?.data?.result?.admin_district)
          setError("")
        } else {
          // setFieldValue("city", "")
          // setError("Please enter valid zip code")
        }
      }).catch((error) => {
        // setFieldValue("city", "")
        // setError("Please enter valid zip code")
        console.error(error);
      });
    } else if (country_code === "us") {
      axios.get(`https://api.zippopotam.us/us/${pin}`).then((res) => {
        if (res?.data?.places?.[0]?.[`place name`]) {
          setFieldValue("city", res?.data?.places?.[0]?.[`place name`])
          setError("")
        } else {
          // setFieldValue("city", "")
          // setError("Please enter valid zip code")
        }
      }).catch((error) => {
        // setFieldValue("city", "")
        // setError("Please enter valid zip code")
        console.error(error);
      });
    } else if (country_code === "au") {
      // axios.get(`https://api.zippopotam.us/au/${pin}`).then((res) => {
      //   if (res?.data?.places?.[0]?.[`place name`]) {
      //     setFieldValue("city", res?.data?.places?.[0]?.[`place name`])
      //     setError("")
      //   } else {
      //     setFieldValue("city", "")
      //     setError("Please enter valid zip code")
      //   }
      // }).catch((error) => {
      //   setFieldValue("city", "")
      //   setError("Please enter valid zip code")
      //   console.error(error);
      // });
    }

  }
  useEffect(() => {
    setFieldValue("zip_code", pin)
    if (pin) {
      setTimeout(() => {
        setCountryData();
      }, 1000);
    }
  }, [pin])

  return (
    <Row className="award-type-div">

      <Spacer size="15px" />

      {/* <RadioToggle
        data={rolesList}
        name="choose_location"
        value={values.choose_location}
        isError={isError("choose_location")}
        label="Choose Location*"
      /> */}

      <Row className="mt-5">
        <Col sm='12' md='6' lg='4'>
          <Input
            control="input"
            type="number"
            name="zip_code"
            label={props.addressValidation ? "Pin Code*" : "Pin Code"}
            value={values.zip_code}
            onChange={(e) => setPin(e.target.value)}
            {...props}
          />

        </Col>
        <Col sm='12' md='6' lg='4'>
          <Input
            // disabled={true}
            control="input"
            type="text"
            name="city"
            label={props.addressValidation ? "City*" : "City"}
            value={values.city}
            onChange={handleChange}
            {...props}
          />
        </Col>

        <Col sm='12' md='6' lg='4'>
          <Select
            // disabled={values.choose_location === "India" ? true : false}
            name="country"
            label={props.addressValidation ? "Country*" : "Country"}
            values={values.country}
            options={country}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>
      {error && <ErrorDisplay id={`profile_award_error_country`}
      >{error} </ErrorDisplay>}
    </Row>
  );
};

export default AwardReceive;
