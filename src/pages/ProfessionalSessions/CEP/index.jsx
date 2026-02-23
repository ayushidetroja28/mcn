import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getAllCEPAPI } from '../../../services/slices/sessionSlice';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomPagination from '../../../components/Table/CustomTable';
import { Col, Row } from 'reactstrap';
import CEPDetailItem from '../../../components/CEPDetailItem/CEPDetailItem';
import './updateCep.scss';
import { removeSearchListData } from '../../../services/slices/searchSlice';

const CepList = () => {

    const dispatch = useDispatch();
    const { getAllCEPData, getAllCEPDataPagination } = useSelector((store) => store.session)
    console.log("-----------", getAllCEPData);
    const navigate = useNavigate();
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        dispatch(getAllCEPAPI({ count: perPage, page: currentPage }));
    }, [])

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        dispatch(getAllCEPAPI({ count: perPage, page: pageNumber }));
    };

    const clickOnEdit = (id) => {
        dispatch(removeSearchListData()).then(() => {
            navigate(`/pro/interview/cep/${id}`);
        })
    }
    return (
        <div className='dashboard'>
            <Row className='match-height' style={{ marginBottom: "50px" }}>
                {getAllCEPData?.map((item) =>
                    <Col md="12" lg="6" className='mt-2'>
                        <CEPDetailItem item={item} clickOnEdit={clickOnEdit} />
                    </Col>
                )}
            </Row>
            <div>
                <CustomPagination
                    totalCount={getAllCEPDataPagination?.total_records || 0}
                    pageNumber={currentPage}
                    perPage={perPage}
                    handlePageChange={handlePageChange}
                />

            </div>
        </div>
    )
}

export default CepList