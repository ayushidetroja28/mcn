import { format } from "date-fns";
import React from "react";
import {
  CardContent,
  IconContent,
  PageHeader
} from "../../../components";
import { imageURL } from "../../../constants/imageUrl";

const AwardsView = ({ data }) => {
  return (
    <>
      <PageHeader title="Awards - View" id="profile_award_view" />

      <div className="address-view-main">
        <CardContent title={data?.award_name} id="profile_award_name">
          <div className="d-flex justify-content-start py-1">
            <div>
              {data?.certificate && <img id="profile_award_certificate" className="preview-img" src={data?.certificate} />}
            </div>
            <div>
              {data?.trophies?.map((img, i) => {
                return (
                  <img id={`profile_award_trophie_${i}`} className="preview-img" src={img} key={i} />
                );
              })}
            </div>
          </div>
          <hr />
          <div className="d-flex justify-content-start py-3">
            <IconContent
              title="Received On"
              name={
                data?.received_on &&
                format(new Date(data.received_on), "dd MMM yyyy")
              }
              imgUrl={imageURL.dateIconImg}
              bgColor="#e55756"
              width="auto"
              id="profile_award_received_on"
            />
            {/* <IconContent
              title="Location"
              name={data?.choose_location}
              imgUrl={imageURL.locationIconImg}
              bgColor="#8a47e5"
              width="auto"
              id="profile_award_location"
            /> */}
            <IconContent
              title="City"
              name={data ? data?.zip_code + " | " + data?.city + " | " : ""}
              imgUrl={imageURL.locationIconImg}
              bgColor="#8a47e5"
              width="auto"
              id="profile_award_zip_code"
            />
          </div>
        </CardContent>
      </div>
    </>
  );
};

export default AwardsView;
