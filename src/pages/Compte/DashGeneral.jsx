import React from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "./DashStyle";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import Tableau from "../../components/DataTable/Tableau";
import TableauAdmin from "../../components/DataTable/TableauAdmin";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import { useParams } from "react-router-dom";
import leftOut from "../../assets/components/leftOut.png"
import { Image } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";

const DashGeneral = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <ContainerDashbord>
      <HeaderResponsive />
      <GeneralMenu>
        <NavBarHorizontal />
      </GeneralMenu>
      <ComposantsDashbord>
        
        <NavBarVertical titre="compte"/>

        <div className="components_container" >
          <div className="container_retour" onClick={()=>navigate("/compte")}>
         <Image src={leftOut} width={30} height={30} />
         <span className="retour_text">Retour</span>
          </div>
          {
            id == 4 ?
            
            <TableauAdmin />
            :
            <Tableau />
          }
  
        </div>
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default DashGeneral;
