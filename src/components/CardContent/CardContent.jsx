import React from "react";
import Card from "react-bootstrap/Card";
import "./CardContent.styles.scss";
import date from "../../assets/images/icons/date-start.png";


const CardContent = ({ title, subtitle, children }) => {
  return (
    <Card className="card-content-main">
      {title && <Card.Header>{title}
        {subtitle && (
          <p className="subtitle mt-0 mb-0">
            <img src={date} />
            &nbsp;
            {subtitle}
          </p>
        )}</Card.Header>}

      <Card.Body>{children}</Card.Body>
    </Card>
  );
};

export default CardContent;
