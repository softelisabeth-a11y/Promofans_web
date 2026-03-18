import React from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "../Compte/DashStyle";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import TableGagnantPromo from "./TableGagnantPromo";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import leftOut from "../../assets/components/leftOut.png"
import { Image } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";
const ListeGagnantPromo = () => {
    const navigate = useNavigate();
  return (
    <ContainerDashbord>
      <GeneralMenu>
        <NavBarHorizontal />
      </GeneralMenu>
      <ComposantsDashbord>
        <HeaderResponsive />
        <NavBarVertical titre="Jeu mensuel"/>
        <div className="components_container" >
          <div className="container_retour" onClick={()=>navigate("/promotion")}>
         <Image src={leftOut} width={30} height={30} />
         <span className="retour_text">Retour</span>
          </div>

        <TableGagnantPromo />
        </div>
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default ListeGagnantPromo;
