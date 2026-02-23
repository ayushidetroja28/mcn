import "./SWOT.css";

export default function SWOT({
  strengths,
  weakness,
  oppurtunities,
  threats,
}) {
  return (
    <div className="swot-container">
      {/* <SWOTModal /> */}
      <div className="past-submitted-project-swot-container">
        <div className="past-submitted-project-swot-upper-container">
          <div className="past-submitted-project-strength-container swot-strength-container">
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
            <div className="past-submitted-strength-sub-container">
              <div className="past-submitted-strength-s-container">
                <h1 id={`h1_S`} className="header-3 past-submitted-swot-letter-text">S</h1>
              </div>
            </div>
          </div>

          <div className="past-submitted-project-weakness-container swot-weakness-container">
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
            <div className="past-submitted-weakness-sub-container">
              <div className="past-submitted-weakness-w-container">
                <h1 id={`h1_W`} className="header-3 past-submitted-swot-letter-text">W</h1>
              </div>
            </div>
          </div>
        </div>
        <div className="past-submitted-project-swot-lower-container">
          <div className="past-submitted-project-oppurtunity-container swot-oppurtunities-container">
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
            <div className="past-submitted-oppurtunity-sub-container">
              <div className="past-submitted-oppurtunity-o-container">
                <h1 id={`h1_O`} className="header-3 past-submitted-swot-letter-text">O</h1>
              </div>
            </div>
          </div>

          <div className="past-submitted-project-threat-container swot-threat-container">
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
            <div className="past-submitted-threat-sub-container">
              <div className="past-submitted-threat-t-container">
                <h1 id={`h1_T`} className="header-3 past-submitted-swot-letter-text">T</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
