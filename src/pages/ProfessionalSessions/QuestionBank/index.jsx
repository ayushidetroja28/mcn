import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './index.scss';
import QuestionBankADD from './QuestionBankADD';
import QuestionBankList from './QuestionBankList';
const QuestionBank = () => {

    return (
        <>
            <Routes>
                <Route exact path="/" element={<QuestionBankList />} />
                <Route exact path="/add" element={<QuestionBankADD />} />
                <Route exact path="/edit/:id" element={<QuestionBankADD />} />
            </Routes>
        </>
    )
}

export default QuestionBank