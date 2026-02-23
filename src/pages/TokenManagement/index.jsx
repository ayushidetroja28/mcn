import React from 'react'
import { TokenLayout } from '../../components'
import Token from './Token'
import { Route, Routes } from 'react-router-dom'
import './token.scss'

const TokenManagement = () => {
    return (
        <Routes>
            <Route element={<TokenLayout />}>
                <Route path="/" index element={<Token />} />
            </Route>
        </Routes>
    )
}

export default TokenManagement