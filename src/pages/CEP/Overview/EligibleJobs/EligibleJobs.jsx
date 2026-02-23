import "./EligibleJobs.css";

export default function EligibleJobs(props) {

  return (
    <div className="eligible-jobs-container">
      <h1 className="header-1a">Eligible Jobs</h1>
      <div className="eligible-jobs-card">
        <h1 className="text-medium-normal cep-overview-time-commitment-lower-header-text">
          If you complete this plan you will be eligible for good job
          opportunities
        </h1>
        <div className="eligible-jobs-list-container">
          {props?.jobs?.map((job, index) => {
            return (
              <div className="eligible-jobs-list-item" key={index}>
                <h1 className="text-2a eligible-jobs-list-item-text">
                  {job?.position}
                </h1>
              </div>
            );
          })}
          {/* <div className="eligible-jobs-list-item">
            <h1 className="text-2a eligible-jobs-list-item-text">User Experience Designer</h1>
          </div>
          <div className="eligible-jobs-list-item">
            <h1 className="text-2a eligible-jobs-list-item-text">User Interface Designer</h1>
          </div>
          <div className="eligible-jobs-list-item">
            <h1 className="text-2a eligible-jobs-list-item-text">Illustrator Artist</h1>
          </div>
          <div className="eligible-jobs-list-item">
            <h1 className="text-2a eligible-jobs-list-item-text">Graphic Designer</h1>
          </div>
          <div className="eligible-jobs-list-item">
            <h1 className="text-2a eligible-jobs-list-item-text">UX Researcher</h1>
          </div> */}
        </div>
      </div>
    </div>
  );
}
