import "./JobsSuggetionsContainer.css";

export default function JobsSuggetionsContainer() {
  let data = [
    {
      name: "Lead UI/UX Designer",
      company: "Everymedia Technologies Private Limited",
      posted: 1,
      role: "Visualizer",
      salary: "200",
      location: "Mumbai",
    },
    {
      name: "Lead UI/UX Designer",
      company: "Everymedia Technologies Private Limited",
      posted: 1,
      role: "Visualizer",
      salary: "200",
      location: "Mumbai",
    },
    {
      name: "Lead UI/UX Designer",
      company: "Everymedia Technologies Private Limited",
      posted: 1,
      role: "Visualizer",
      salary: "200",
      location: "Mumbai",
    },
  ];

  return (
    <div className="jobs-suggestions-container">
      {data.map((job, index) => {
        return (
          <div className="jobs-suggestions-wrapper" key={index}>
            <div className="job-suggestions-header-container">
              <div className="job-suggestions-header-wrapper">
                <h1 className="header-5">{job.name}</h1>
                <h1 className="text-very-tiny-bold job-suggestions-sub-header">
                  {job.company}
                </h1>
              </div>
              <div className="job-suggestions-header-date-container">
                <h1 className="text-medium-normal job-suggestions-date-text">
                  {job.posted} days ago
                </h1>
              </div>
            </div>
            <div className="job-suggestion-entity-container">
              <div className="view-job-details-wrapper">
                <h1 className="breadcrumb-open-sans">Role</h1>
                <h1 className="view-job-detail-entity text-1bbb">{job.role}</h1>
              </div>
              <div className="view-job-details-wrapper">
                <h1 className="breadcrumb-open-sans">Salary</h1>
                <h1 className="view-job-detail-entity text-1bbb">
                  upto {job.salary}k P.A
                </h1>
              </div>
              <div className="view-job-details-wrapper">
                <h1 className="breadcrumb-open-sans">Location</h1>
                <h1 className="view-job-detail-entity text-1bbb">
                  {job.location}
                </h1>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
