import React from "react";
import { Breadcrumb, BreadcrumbItem } from "reactstrap";

const Breadcrumbs = (props) => {
  const {
    breadCrumbTitle,
    breadCrumbParent,
    breadCrumbParent2,
    breadCrumbParent3,
    breadCrumbActive,
  } = props;

  return (
    <div className="pt-3 pb-1 bg-secondary bg-opacity-10 px-5">
      <h6 className="mb-0 text-primary breadcum-title">{`${breadCrumbTitle ?? ""}`}</h6>
      <span className="mb-0 text-secondary breadcum-subtitle">
        <Breadcrumb>
          <BreadcrumbItem tag="li" className="text-secondary">
            <span className="mb-0" to={breadCrumbParent.route}>{breadCrumbParent.name}</span>
          </BreadcrumbItem>
          {breadCrumbParent2 ? (
            <BreadcrumbItem tag="li" className="text-secondary">
              <span className="mb-0" to={breadCrumbParent2.route}>{breadCrumbParent2.name}</span>
            </BreadcrumbItem>
          ) : (
            ""
          )}
          {breadCrumbParent3 ? (
            <BreadcrumbItem tag="li" className="text-secondary">
              <span className="mb-0" to={breadCrumbParent3.route}>{breadCrumbParent3.name}</span>
            </BreadcrumbItem>
          ) : (
            ""
          )}
          <BreadcrumbItem tag="li" className="text-primary" active>
            {breadCrumbActive}
          </BreadcrumbItem>
        </Breadcrumb>
      </span>
    </div>
  );
};

export default Breadcrumbs;
