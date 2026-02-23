import { useEffect, useState } from "react";
import * as Icon from "react-feather";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import SearchFilter from "../../pages/ExploreFeature/SearchFilter";
import { firstCap } from "../../utils/utils";
import "./Sidebar.styles.scss";
import ReactReadMoreReadLess from "react-read-more-read-less";


const ExploreSearchFeature = ({ setShow, setSearch, search, callSearchAPI }) => {
  const location = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);


  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(k => k + 1);
    // setKey(key + 1);
  }, [location.pathname])

  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side sidenav">
          <h5 className="your-profile mt-3">{location.pathname.includes('certification') ? 'Certification' : firstCap(location.pathname.replaceAll("/explore/", ""))}</h5>
          <hr />
          {!location.pathname.includes('certification') && <div className="search-box ms-3 mb-2">
            <div className="table-search-explore d-flex bg-white">
              <Icon.Search className="ficon my-auto" size={16} />
              <input
                placeholder={`Search for ${location.pathname.replaceAll("/explore/", "")}`}
                className="form-control"
                onChange={(e) => {
                  setSearch(e.target.value)
                }}
                value={search}
                onKeyDown={(e) => {
                  e.key === "Enter" && callSearchAPI({ page: 1, count: 12 })
                }}
              />
              {search?.length > 0 && <Icon.XCircle className="ficon my-auto cursor-pointer" size={18} onClick={() => {
                setSearch("");
                callSearchAPI({ page: 1, count: 12, from_search: true });
              }} />}
            </div>
          </div>}
          {!location.pathname.includes('certification') && <SearchFilter key={key} />}

        </div>

        <div className="nav-bottom">
          <div className="ps-4 d-flex flex-column fixed-bottom">
            <p className="fs-14 fw-semibold text-dark">
              <ReactReadMoreReadLess
                charLimit={100}
                readMoreClassName="text-primary"
                readLessClassName="text-primary"
                readMoreText={"Read more"}
                readLessText={"Read less"}
              >
                {randomQuoteData?.quote?.quote || "Hard work will pay off later, laziness pays off now"}
              </ReactReadMoreReadLess>
            </p>
            <span className="fs-12 fw-bold text-secondary">- {randomQuoteData?.quote?.author || "Adam Smith"}</span>
          </div>
        </div>
      </aside >
    </>
  );
};

export default ExploreSearchFeature;
