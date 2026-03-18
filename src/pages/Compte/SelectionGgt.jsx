import React from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "./DashStyle";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";

import TableauTirage from "../../components/DataTable/TableauTirage";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import { useParams } from "react-router-dom";
import leftOut from "../../assets/components/leftOut.png"
import { Image } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";

const SelectionGgt = () => {
//   const { globalT } = useParams();
  const navigate = useNavigate();

  const { id } = useParams();



  return (
    <ContainerDashbord>
      <HeaderResponsive />
      <GeneralMenu>
        <NavBarHorizontal />
      </GeneralMenu>
      <ComposantsDashbord>
        
        <NavBarVertical titre="Tirage"/>

        <div className="components_container" >
          <div className="container_retour" onClick={()=>navigate("/jeuMois")}>
         <Image src={leftOut} width={30} height={30} />
         <span className="retour_text">Retour</span>
          </div>
        
            
            <TableauTirage id={id}/>
           
            
         
  
        </div>
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default SelectionGgt;
