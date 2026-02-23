import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { apiInVideoSearch, apiSearch, apiWall } from "../../axiosCommon";

const initialStates = {
    error: {},
    loading: false,
    searchListData: [],
    wallActivityListData: [],
    last_evaluated_key: [],
    next_source: "dynamo",
    offset: 0,
    searchFilterData: [],
    searchListMainData: [],
    searchListMainFilterData: null,
};


/**
* @param {searchListMainAPI}
*/
export const searchListMainAPI = (payload) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiSearch.get(`search/${payload || ""}`, null);

            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "searchListMainData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {inVideoSearchListPI}
*/
export const inVideoSearchListPI = ({ query }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiInVideoSearch.get(`/search?query=${query || ""}&limit=50`, null);

            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "inVideoSearchListData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
* @param {searchListMainFilter}
*/
export const searchListMainFilter = (data) =>
    async (dispatch) => {
        dispatch(
            authSetState([
                { key: "searchListMainFilterData", value: data },
            ])
        );
    };


/**
* @param {searchListAPI}
*/
export const searchListAPI = ({ type, input, page, count }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiSearch.get(`search/${type}?search=${input}&page=${page}&count=${count}`, null);
            if (response) {
                dispatch(
                    authSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "searchListData", value: response?.data },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };


/**
 *
 * @param {setSearchFilter}
 */
export const setSearchFilter = (payload) => async (dispatch) => {
    dispatch(authSetState([{ key: "searchFilterData", value: payload }]));
};

/**
* @param {removeSearchListData}
*/
export const removeSearchListData = () =>
    async (dispatch) => {
        dispatch(
            authSetState([{ key: "searchListData", value: [] }, { key: "searchListMainData", value: [] }, { key: "searchListMainFilterData", value: null }])
        );
    };

/**
* @param {wallActivityListAPI}
*/
export const wallActivityListAPI = ({ page, count, last_evaluated_key, next_source, offset }) =>
    async (dispatch) => {
        try {
            dispatch(authSetState([{ key: "loading", value: true }]));
            const response = await apiWall.get(`?page=${page}&count=${count}&next_source=${next_source}${last_evaluated_key ? `&last_evaluated_key=${last_evaluated_key}` : ''}${offset > 0 ? `&offset=${offset}` : ''}`, null);
            if (response) {
                if (response?.data?.statusCode === 200) {
                    dispatch(
                        authSetState([
                            { key: "loading", value: false },
                            { key: "error", value: {} },
                            { key: "wallActivityListData", value: response?.data?.response },
                            { key: "last_evaluated_key", value: response?.data?.last_evaluated_key || "" },
                            { key: "next_source", value: response?.data?.next_source },
                            { key: "offset", value: response?.data?.offset || 0 },
                        ])
                    );
                }
            }
            return response;
        } catch (error) {
            // console.log("------error-------", error);
            dispatch(authSetState([{ key: "loading", value: false }]));
            return error?.response?.data || "";
        }
    };


// ** Create Slice
/**
 * @param {searchSlice}
 */
const searchSlice = createSlice({
    name: "search",
    initialState: initialStates,
    reducers: {
        authSetState: (state, { payload }) => {
            if (Array.isArray(payload)) {
                for (const obj of payload) {
                    _.set(state, obj.key, obj.value);
                }
            } else {
                _.set(state, payload.key, payload.value);
            }
        },
    },
});

export const { authSetState } = searchSlice.actions;

const { reducer } = searchSlice;

export default reducer;
