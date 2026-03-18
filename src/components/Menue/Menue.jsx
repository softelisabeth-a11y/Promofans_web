import React from 'react'
import NavBarHorizontal from './NavBarHorizontal'
import NavBarVertical from './NavBarVertical'
import HeaderResponsive from './HeaderResponsive'

// const Menue = () => {
//   return (
//     <div style={{width : "100%", background :"red"}}>

//    <HeaderResponsive/>
//       ffgffff
//     </div>
//   )
// }

// export default Menue
const Menue = () => {
  return (
    <div style={{width : "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", background :  "#F5F7FD"}}>

      <div style={{width:"30%"}}>
        <NavBarHorizontal/>
        <HeaderResponsive/>
      </div>

      <div style={{maxWidth : "1217px", padding : 15, height : "100vh",display: "flex", flexDirection: "column", alignItems: "center", justifyContent: 'center', marginLeft: 800}}>

        <NavBarVertical/>
      </div>

    </div>
  )
}

export default Menue
