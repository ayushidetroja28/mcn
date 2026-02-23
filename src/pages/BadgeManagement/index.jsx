import React from 'react'
import { TokenLayout } from '../../components'
import Token from './Badge'
import { Route, Routes } from 'react-router-dom'
import './token.scss'

const BadgeManagement = () => {
    return (
        <Routes>
            <Route element={<TokenLayout />}>
                <Route path="/" index element={<Token />} />
            </Route>
        </Routes>
    )
}

export default BadgeManagement