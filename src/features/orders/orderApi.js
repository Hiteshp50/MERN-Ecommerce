const { mainApi } = require("@/app/mainApi");
// const { url } = require("inspector");

const orderApi = mainApi.injectEndpoints({
    endpoints: (bulider) =({
        getOrders: builder.query({
            query: (token) => ({
                url: 'orders'
            })
        }),

        
    })
});

export const { useGetOrdersQuery } = orderApi;