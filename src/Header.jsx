import React, { Children } from 'react'

function Header({object, Description, children})
{
//   let {{props}}
// console.log(props)

  return (
    <div>
        <h1>Header Section 312 | {object.name} | Description: {Description.Desc}</h1>
        {children}
    </div>
  )
}

export default Header