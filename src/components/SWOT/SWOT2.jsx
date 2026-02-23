import { Col, Row } from "reactstrap";
import "./SWOT.css";

export default function SWOT2({
  strengths,
  weakness,
  oppurtunities,
  threats,
}) {
  return (
    <div className="swot-container">
      {/* <SWOTModal /> */}
      <div className="">
        <div className=" d-flex flex-column gap-2">
          <Row className="match-heights">
            <Col md='6' sm='12' className="mt-2">
              <div className="past-submitted-project-strength-container">
                <div className="past-submitted-strength-text-container">
                  <h1 id='strength' className="text-2 past-submitted-strength-header-text">
                    Strength
                  </h1>
                  <div className="swot-item-list">
                    {strengths?.length === 1 && (strengths?.[0] === "None" ? <h1 id={`h1_strength_${0}`} className="text-1bb swot-item-text" key={0}>
                      {"None - Concentrate on improving key skills"}
                    </h1> : <h1 id={`h1_strength_${0}`} className="text-1bb swot-item-text" key={0}>
                      {strengths?.[0]}
                    </h1>)}
                    {strengths?.length === 0 && (<h1 id={`h1_strength_${0}`} className="text-1bb swot-item-text" key={0}>
                      {"None - Concentrate on improving key skills"}
                    </h1>)}
                    {strengths?.length > 1 && (strengths?.map((strength, index) => {
                      return (
                        <h1 id={`h1_strength_${index}`} className="text-1bb swot-item-text" key={index}>
                          {strength === "None" ? "None - Concentrate on improving key skills" : strength}
                        </h1>
                      );
                    }))}
                  </div>
                </div>

              </div>
            </Col>
            <Col md='6' sm='12' className="mt-2">
              <div className="past-submitted-project-weakness-container ">
                <div className="past-submitted-weakness-text-container">
                  <h1 id={`h1_weakness`} className="text-2 past-submitted-weakness-header-text">
                    Weakness
                  </h1>
                  <div className="swot-item-list">
                    {weakness?.map((weakness, index) => {
                      return (
                        <h1 id={`h1_weakness_${index}`} className="text-1bb swot-item-text" key={index}>
                          {weakness}
                        </h1>
                      );
                    })}
                  </div>
                </div>

              </div>
            </Col>
            <Col md='6' sm='12' className="mt-2">
              <div className="past-submitted-project-oppurtunity-container">
                <div className="past-submitted-oppurtunity-text-container">
                  <h1 id={`h1_oppurtunity`} className="text-2 past-submitted-oppurtunity-header-text">
                    Opportunities
                  </h1>
                  <div className="swot-item-list">
                    {oppurtunities?.map((oppurtunity, index) => {
                      return (
                        <h1 id={`h1_oppurtunity_${index}`} className="text-1bb swot-item-text" key={index}>
                          {oppurtunity}
                        </h1>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Col>
            <Col md='6' sm='12' className="mt-2">
              <div className="past-submitted-project-threat-container ">
                <div className="past-submitted-threat-text-container">
                  <h1 id={`h1_threat`} className="text-2 past-submitted-threats-header-text">
                    Threats
                  </h1>
                  <div className="swot-item-list">
                    {threats?.map((threat, index) => {
                      return (
                        <h1 id={`h1_threat_${index}`} className="text-1bb swot-item-text" key={index}>
                          {threat}
                        </h1>
                      );
                    })}
                  </div>
                </div>
                {/* <div className="past-submitted-threat-sub-container">
              <div className="past-submitted-threat-t-container">
                <h1 id={`h1_T`} className="header-3 past-submitted-swot-letter-text">T</h1>
              </div>
            </div> */}
              </div>
            </Col>
          </Row>

        </div>

      </div>
    </div>
  );
}
