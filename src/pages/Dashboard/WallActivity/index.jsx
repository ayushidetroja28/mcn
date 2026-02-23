import React, { useEffect, useState } from 'react'
import { Col, Row } from 'reactstrap'
import WallActivityCard from './WallActivityCard'
import { useDispatch } from 'react-redux'
import { wallActivityListAPI } from '../../../services/slices/searchSlice'
import { useSelector } from 'react-redux'
import InfiniteScroll from 'react-infinite-scroll-component'
import { Loader } from '../../../components'

const WallActivity = () => {

    const dispatch = useDispatch();
    const [page, setPage] = useState(1);
    const [apiData, setAPIData] = useState([]);

    const { wallActivityListData, next_source, offset, last_evaluated_key, loading } = useSelector((state) => state.search);

    useEffect(() => {
        dispatch(wallActivityListAPI({ page: page, count: 10, last_evaluated_key: "", next_source: next_source, offset: offset }));
    }, []);

    useEffect(() => {
        wallActivityListData?.length > 0 && setAPIData([...apiData, ...wallActivityListData]);
    }, [wallActivityListData]);

    const fetchMoreData = () => {
        if (last_evaluated_key || offset) {
            dispatch(wallActivityListAPI({ page: page + 1, count: 10, last_evaluated_key: last_evaluated_key, next_source: next_source, offset: offset }));
            setPage(page + 1);
        }
    };

    return (
        <div>
            {loading && <Loader />}
            <Row className="match-height">
                {apiData?.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-[500px]">
                        {/* <img
              src={NoDataFound}
              alt="no_data_found"
              className="h-[300px] w-[300px]"
            /> */}
                        <span className="font-bold text-xl text-gray-500">
                            No Data Found
                        </span>
                    </div>
                ) : (
                    <div
                        id="scrollableDiv"
                        // style={{ height: "calc(100vh - 120px)", overflow: "auto" }}
                        style={{ height: "58vh", overflow: "auto" }}
                    >
                        <InfiniteScroll
                            dataLength={apiData?.length || 50}
                            next={fetchMoreData}
                            hasMore={true}
                            loader={
                                <></>
                            }
                            scrollableTarget="scrollableDiv"
                        >
                            {/* wallActivityListPaginationData?.total_records === apiData?.length ? <></> : <div className='w-100 d-flex justify-content-center align-items-center m-2'>
                                <div className='loading-spinner'>
                                    </div>
                                </div> */}
                            {(apiData || [])?.map((item, index) => (
                                <Col lg="12" className="mt-2 dashboard">
                                    <WallActivityCard item={item} />
                                </Col>
                            ))}
                        </InfiniteScroll>
                    </div>
                )}
                {/* {wallActivityListData2?.map((item) =>
                    <Col lg="12" className="mt-2 dashboard">
                        <WallActivityCard item={item} />

                    </Col>
                )} */}
            </Row>
        </div>
    )
}

export default WallActivity