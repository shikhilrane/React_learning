import React from 'react'
import { useParams } from 'react-router-dom'

const ParameterComponent = () => {
    const {id} = useParams();
  return (
    <div>
        Parameters : {id}
    </div>
  )
}

export default ParameterComponent