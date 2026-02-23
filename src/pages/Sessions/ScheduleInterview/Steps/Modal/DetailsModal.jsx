import { Button, Modal } from "react-bootstrap";
import {
  IconContent,
  TextRounded
} from "../../../../../components";
import { firstCap } from "../../../../../utils/utils";

const DetailsModal = (props) => {

  const skill = props?.selectedData?.skill ? typeof props?.selectedData?.skill === "string" ? JSON.parse(props?.selectedData?.skill) : props?.selectedData?.skill : []

  return (
    <Modal {...props} className="interviewer-modal" centered size="lg">
      <Modal.Title id="contained-modal-title-vcenter">
        {firstCap(props?.data?.details_title)}
      </Modal.Title>
      <div className="px-2">
        <hr />
        <div title="Product Designer" className="clearfix">
          <div className="modal-sec-title">
            {props.selectedData?.designation}
          </div>

          <div>
            <div className="d-flex py-3 ">
              <IconContent title="Company" name={props.selectedData?.current_company} />
              <div className="ms-3">
                <IconContent title="Experience" name={props.selectedData?.total_experience + " years"} />
              </div>
              <div className="ms-3">
                <IconContent title={`No. of ${props?.data?.session}`} name="0" />
              </div>
            </div>
            <div className="schedule-skill-list">
              <p className="mb-1">Skills</p>
              {skill?.map((item, i) => <div key={i} className="skill-tag me-2 mt-2" style={{ fontWeight: "600" }}>
                {item?.name}
              </div>)}
            </div>
          </div>
          <br />
          <br />
          <div className="clearfix" style={{ clear: "both" }}>
            <hr />
          </div>
          <div>
            <h6 className="int-det-hearing">Ratings</h6>
            <div className="py-3">
              No Review Available
            </div>
            {/* <div className="mt-3 d-flex">
              <div className="text-start mt-3">
                <FeedbackCircleProgress rating={4.0} />
              </div>
              <div className="ms-4" style={{ width: "250px" }}>
                <LineProgress
                  icon={<AiOutlineDollar />}
                  name="Quality of Question"
                  rating={4.0}
                />
                <LineProgress name="Technical Skills" rating={3.2} />
              </div>
              <div className="ms-4" style={{ width: "250px" }}>
                <LineProgress name="Soft Skills" rating={3.0} />
                <LineProgress name="Expectations" rating={2.0} />
              </div>
              <Col></Col>
            </div> */}
          </div>
          <hr />
          <div>
            <h6 className="int-det-hearing">Latest Review</h6>
            <div className="d-flex justify-content-start py-3">
              <div className="d-flex justify-content-center">
                <div>
                  No Review Available
                </div>
              </div>
              {/* <ReviewContent
                title="Uday"
                name="Interviewer was good.He asked relevant questions.And his communication was quiet impressive."
                imgUrl={
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fHByb2ZpbGV8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60"
                }
                rating={4.5}
                dateTime="1 day ago"
              /> */}
            </div>
            {/* <div className="d-flex justify-content-start py-3">
              <ReviewContent
                title="Pooja"
                name="Interviewer was good.He asked relevant questions.And his communication was quiet impressive."
                imgUrl={
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fHByb2ZpbGV8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60"
                }
                rating={4}
                dateTime="2 days ago"
              />
            </div> */}
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-end">
        <Button
          className="btn"
          variant="primary"
          onClick={props.onHide}
        >
          CLOSE
        </Button>
      </div>

    </Modal>
  );
};

export default DetailsModal;
