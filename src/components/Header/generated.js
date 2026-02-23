import { generateClient } from 'aws-amplify/api';

const API = generateClient()

export const config = {
    "aws_appsync_graphqlEndpoint": process.env.REACT_APP_GRAPHQL_END_POINT,
    "aws_appsync_region": "ap-south-1",
    "aws_appsync_authenticationType": "API_KEY",
    "aws_appsync_apiKey": process.env.REACT_APP_APPSYNC_API_KEY,
}

export const subscribeDoc = /* GraphQL */ `
subscription SubscribeData($name: String!) {
subscribe(name: $name) {
data
name
}
}
`

/**
 * @param  {string} name the name of the channel
 * @param  {nextCallback} next callback function that will be called with subscription payload data
 * @param  {function} [error] optional function to handle errors
 * @returns {Observable} an observable subscription object
 */
export function subscribe(name, next, error) {
    return API.graphql({
        query: `
    subscription SubscribeData {
        subscribe(name: "${name}") {
            data
            name
        }
    }
` }).subscribe({

            next: ({ data }) => { next(data.subscribe) },
            error: error || console.log,
        })
}

/**
 * @callback nextCallback
 * @param {Object} data the subscription response including the `name`, and `data`.
 * @param {Object} [provider] the provider object
 * @param {Object} [payload] the entire payload
 */
