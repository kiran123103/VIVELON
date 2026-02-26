import React from 'react'

const NavLinks = () => {
    const  links =[{
        name:"About US"
        },
        {
            name:"CONTACT US"
        },
         {
            name:"PRODUCTS"
        },
         {
            name:"SALEs"
        },
    ]
  return (
    <div>
      {
        links.map(link=>(
            <div className="">
                <div className="">
                    <h1 className="">
                        {link.name}
                    </h1>
                </div>
            </div>
        ))
      }
    </div>
  )
}

export default NavLinks
