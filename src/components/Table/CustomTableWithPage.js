import PropTypes from 'prop-types'
import React from 'react'
import Pagination from 'react-js-pagination'
import { Col, Row } from 'reactstrap'
import './customtable.scss'

const CustomTableWithPage = (props) => {

  return (
    <div className=''>
      <div className="table-responsive table-padding rounded-lg data-table mt-1">
        <table className={`table align-items-center mb-0 table-header-bg`}>
          {props?.columnHeaders && <thead>
            <tr className="" >{props?.columnHeaders}</tr>
          </thead>}
          <tbody>{props?.dataRows}</tbody>
        </table>
        {props?.results?.length === 0 && (
          <div className="d-flex justify-content-center">
            <div>
              {/* <img src={NO_DATA} height="100" width="100" /> */}
              <p className="text-center my-5">No Data Found</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// component props validation
CustomTableWithPage.propTypes = {
  columnHeaders: PropTypes.number,
  dataRows: PropTypes.number,
  results: PropTypes.number,
}

export default CustomTableWithPage
