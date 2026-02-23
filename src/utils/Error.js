// ** React Imports
import { Link } from "react-router-dom";

// ** Reactstrap Imports
import { Button } from "reactstrap";

// ** Styles

const Error = () => {
  // ** Hooks

  return (
    <div className="h-100">

      <div className="d-flex justify-content-center align-items-center">

        <div className="misc-wrapper mt-5">
          <a className="brand-logo d-flex align-items-center" href="/">
            {/* {mode === "dark" && <img src={DuraPowerLogo} className="error-text" />} */}
          </a>
          <div className="misc-inner p-2 p-sm-3">
            <div className="w-100 text-center">
              <h2 className="mb-1">Page Not Found 🕵🏻‍♀️</h2>
              <p className="my-3">
                Oops! 😖 The requested URL was not found on this server.
              </p>
              <Button
                tag={Link}
                to="/"
                color="primary"
                className="btn-sm-block mb-2"
              >
                Back to home
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Error;
