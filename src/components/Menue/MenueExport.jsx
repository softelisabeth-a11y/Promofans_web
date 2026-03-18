import React from 'react'
import { MenueExportContainer } from './StyleNav'
import NavBarHorizontal from './NavBarHorizontal'
import NavBarVertical from './NavBarVertical'
import HeaderResponsive from './HeaderResponsive'

function MenueExport(props) {
  return (
    <MenueExportContainer>
         <HeaderResponsive/>
        <div className='container_nav_vertical'>
        <NavBarHorizontal/>
        </div>

        <div className='container_bottom'>
          
        <div className='container_nav_horizontal'>
        <NavBarVertical/>
        </div>
      
           
           <div className='components_container'>
           {props.children}
           </div>


        </div>
       
        
       

    </MenueExportContainer>
  )
}

export default MenueExport