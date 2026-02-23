import React from "react";
import change from "../../assets/images/icons/change@2x.png";
import coin from "../../assets/images/icons/coin@2x.png";
import date from "../../assets/images/icons/date.png";
import jobchange from "../../assets/images/icons/jobchange.png";
import location from "../../assets/images/icons/location.png";
import thinking from "../../assets/images/icons/thinking@2x.png";
import { CardContent, IconContent, PageHeader } from "../../components";
import "./JobProfile.scss";
import ShareModal from "./ShareModal";
import { useState } from "react";

const JobProfiles = () => {
  const [modalShow, setModalShow] = useState(true);

  return (
    <>

      <PageHeader title="Job Profile" onClick={() => setModalShow(true)} />

      <CardContent title="Basic Information" >
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Open to job change?"
            name="Actively interviewing"
            imgUrl={jobchange}
            bgColor="#75cddb"
          />
          <IconContent
            title="Ready to relocate?"
            name="Yes"
            imgUrl={location}
            bgColor="#75cddb"
          />
          <IconContent
            title="Notice Period"
            name="<15 Days"
            imgUrl={date}
            bgColor="#75cddb"
          />
        </div>
        <hr />
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Current CTC"
            name="10.6 LPA"
            imgUrl={coin}
            bgColor="#f4b36d"
          />
          <IconContent
            title="Expected CTC"
            name="14 LPA"
            imgUrl={coin}
            bgColor="#f4b36d"
          />
        </div>
        <hr />
        <div className="d-flex justify-content-start py-3">
          <IconContent
            title="Reason for change"
            name="Growth Prospects, Finanical Growth, Relocate"
            imgUrl={change}
            bgColor="#e45756"
          />
        </div>
      </CardContent>

      <CardContent title="Job Type">
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="Job Type"
            name="Part Time"
            imgUrl={jobchange}
            bgColor="#8a47e5"
          />
          <IconContent title="Role" name="Designer" />
          <IconContent title="Office Timing" name="Shift  Timing" />
          <IconContent title="Travel Profile" name="Frequent" />
        </div>
      </CardContent>

      <CardContent title="Psychometric Evaluation">
        <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
          <IconContent
            title="What  type of person you are?"
            name="Introvert"
            imgUrl={thinking}
            bgColor="#75cddb"
          />
          <IconContent
            title="Your approach for troubleshooting"
            name="Innovative"
          />
        </div>
        <hr />
        <div className="job-data">
          <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
            <IconContent
              title="How is your work doing approach"
              name="Organised"
            />
            <IconContent
              title="What if you face a problem/challenge"
              name="Challenge Oriented"
            />
          </div>
          <hr />
          <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
            <IconContent
              title="What are you motivated by?"
              name="Self Motivated"
            />
            <IconContent title="You  see yourself as a" name="Leader" />
          </div>
          <div className="d-flex justify-content-start py-3 flex-wrap gap-2">
            <IconContent
              title="When it comes to making life-changing choices you are a"
              name="Solo Operator"
            />
          </div>
        </div>
      </CardContent>

      <ShareModal show={modalShow} onHide={() => setModalShow(false)} />
    </>
  );
};

export default JobProfiles;
