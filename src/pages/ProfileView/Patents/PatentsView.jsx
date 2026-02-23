import React from "react";
import date from "../../../assets/images/icons/date.png";
import {
  CardContent,
  IconContent,
  PageHeader
} from "../../../components";
import { Hammer, PatentSVG, PendingSVG } from "../../../assets";
import moment from 'moment';

const PatentsView = ({ data }) => {

  return (
    <>
      <PageHeader title="Patent Details" id={`profile_patent_details`} />

      <div className="address-view-main">
        <CardContent title={data?.award_name} id={`profile_patent_name`}>
          <div className="d-flex justify-content-start py-3">
            <IconContent
              id={`profile_patent_patent_no`}
              title="Patent Number"
              name={data?.patent_no}
              imgUrl={PatentSVG}
              bgColor="#f4b36d"
              width="auto"
            />
            <IconContent
              id={`profile_patent_status`}
              title="Status"
              name={data?.status}
              imgUrl={PendingSVG}
              bgColor="#47d59f"
              width="auto"
            />
          </div>
          <hr />
          <div className="d-flex justify-content-start py-3">
            <IconContent
              id={`profile_patent_issued_by`}
              title="Issued By"
              name={data?.issued_by}
              imgUrl={Hammer}
              bgColor="#8a47e5"
              width="auto"
            />
            <IconContent
              id={`profile_patent_validity`}
              title="Validity"
              name={moment(data?.validity).format("DD MMM YYYY")}
              imgUrl={date}
              bgColor="#e45756"
              width="auto"
            />
          </div>
        </CardContent>
      </div>
    </>
  );
};

export default PatentsView;
