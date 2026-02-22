import React from 'react'

const CoverLetter =async({params}) => {
    const {id}=await params
  return (
    <div>
      This is a CoverLetter :{id}
    </div>
  )
}

export default CoverLetter
