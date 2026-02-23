import PropTypes from 'prop-types'
import React from 'react'
import Pagination from 'react-js-pagination'
import { Col, Row } from 'reactstrap'
import './customtable.scss'

const CustomPageBottom = (props) => {

  return (
    <div className=''>
      <Row className="align-items-md-center pt-2" >
        <div className='d-flex justify-content-between'>
          <div></div>
          <Col className="pagination pagination-rounded justify-content-end">
            <Pagination
              hideFirstLastPages={true}
              activePage={props?.pageNumber}
              totalItemsCount={props?.totalCount}
              itemsCountPerPage={props?.perPage}
              pageRangeDisplayed={5}
              itemClass="page-item"
              hideDisabled
              linkClass="page-link"
              onChange={props?.handlePageChange}
            />
          </Col>
        </div>
      </Row>
    </div>
  )
}

// component props validation
CustomPageBottom.propTypes = {
  totalCount: PropTypes.number,
  perPage: PropTypes.number,
  pageNumber: PropTypes.number,
  handlePageChange: PropTypes.func,
}

CustomPageBottom.defaultProps = {
  totalCount: -1,
  handlePageChange: () => { },
}

export default CustomPageBottom
