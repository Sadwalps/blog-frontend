import { commonAPI } from "./commonApi"
import { serverURL } from "./serverUrl"

//api to add post
export const addpostAPI = async (reqBody) => {
    return await commonAPI(`POST`, `${serverURL}/addPost`, reqBody)
}

//api to get post
export const getpostAPI = async () => {
    return await commonAPI(`GET`, `${serverURL}/getPost`, {})
}

//api to delete post
export const deletepostAPI = async (id) => {
    return await commonAPI(`DELETE`, `${serverURL}/deletePost/${id}`, {})
}

//api to edit post
export const editpostAPI = async (id, reqBody) => {
    return await commonAPI(`PUT`, `${serverURL}/editPost/${id}`, reqBody)
}
