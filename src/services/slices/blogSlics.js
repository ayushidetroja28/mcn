import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { api } from "../../axiosCommon";
// import { toast } from "react-toastify";

const initialStates = {
    loading: false,
    error: {},
    postBlogData: "",
    putBlogData: "",
    deleteBlogData: "",
    getBlogData: "",
    singleBlogData: "",
};


/**
 * @param {postBlogAPI}
 */
export const postBlogAPI = (payload) => async (dispatch) => {

    try {
        dispatch(blogSetState([{ key: "loading", value: true }]));
        const response = await api.post(`/blog_operations`, payload);
        if (response) {
            dispatch(
                blogSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    { key: "postBlogData", value: response },
                ])
            );
        }
        return response;
    } catch (error) {
        dispatch(blogSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
    }
};

/**
 * @param {putBlogAPI}
 */
export const putBlogAPI = (payload) => async (dispatch) => {
    try {
        dispatch(blogSetState([{ key: "loading", value: true }]));
        const response = await api.put(`/blog_operations`, payload);
        if (response) {
            dispatch(
                blogSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    { key: "putBlogData", value: response },
                ])
            );
        }
        return response;
    } catch (error) {
        dispatch(blogSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
    }
};

/**
 * @param {deleteBlogAPI}
 */
export const deleteBlogAPI = ({ id }) => async (dispatch) => {
    try {
        dispatch(blogSetState([{ key: "loading", value: true }]));
        const response = await api.delete(`/blog_operations` + `?id=${id}`,
            null
        );
        if (response) {
            dispatch(
                blogSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    { key: "deleteBlogData", value: response },
                ])
            );
        }
        return response;
    } catch (error) {
        dispatch(blogSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
    }
};

/**
 * @param {getBlogAPI}
 */
export const getBlogAPI = () => async (dispatch) => {
    try {
        dispatch(blogSetState([{ key: "loading", value: true }]));
        const response = await api.get(`/blog_operations` + `?page=1&count=150`,
            null
        );
        if (response) {
            dispatch(
                blogSetState([
                    { key: "loading", value: false },
                    { key: "error", value: {} },
                    { key: "getBlogData", value: response?.data?.response },
                ])
            );
        }
        return response;
    } catch (error) {
        dispatch(blogSetState([{ key: "loading", value: false }]));
        return error?.response?.data;
    }
};


/**
 * @param {getSingleBlogAPI}
 */
export const getSingleBlogAPI = ({ id }) =>
    async (dispatch) => {
        try {
            dispatch(blogSetState([{ key: "loading", value: true }]));
            const response = await api.get(`/blog_operations` + `?id=${id}`,
                null
            );
            if (response) {

                dispatch(
                    blogSetState([
                        { key: "loading", value: false },
                        { key: "error", value: {} },
                        { key: "singleBlogData", value: response?.data?.response?.[0] },
                    ])
                );
            }
            return response;
        } catch (error) {
            dispatch(blogSetState([{ key: "loading", value: false }]));
            return error?.response?.data;
        }
    };

/**
 * @param {setSingleBlogData}
 */
export const setSingleBlogData = () =>
    async (dispatch) => {
        dispatch(
            blogSetState([{ key: "singleBlogData", value: '' }])
        );
    };


// ** Create Slice
/**
 * @param {blogSlice}
 */
const blogSlice = createSlice({
    name: "blog",
    initialState: initialStates,
    reducers: {
        blogSetState: (state, { payload }) => {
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

export const { blogSetState } = blogSlice.actions;

const { reducer } = blogSlice;

export default reducer;
