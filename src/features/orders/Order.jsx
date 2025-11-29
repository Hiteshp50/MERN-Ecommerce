import React from 'react'
import { useParams } from 'react-router'
import { useGetOrdersQuery } from './orderApi';

export default function Order() {
    const {id} = useParams();
    const {data,error, isLoading} = useGetOrdersQuery(id);
  return (
    <div>
        {data && <div>
            <h3>OrderId: </h3> 
        </div>}
      
    </div>
  )
}
