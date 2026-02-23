import React from 'react';
import { Route, Routes } from 'react-router-dom';
import BlogList from './BlogList';
import BlogView from './BlogView';
import './index.scss';

const Blog = () => {

    return (
        <>
            <Routes>
                <Route exact path="/" element={<BlogList />} />
                <Route exact path="/:id" element={<BlogView />} />
            </Routes>
        </>
    )
}

export default Blog