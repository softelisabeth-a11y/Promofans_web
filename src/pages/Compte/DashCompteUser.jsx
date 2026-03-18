import React from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "./DashStyle";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import GeneralCompte from "../../components/differentCompte/GeneralCompte";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";

const DashGeneral = () => {

    const id_user = localStorage.getItem("id_user");
    // console.log(id_user)

  return (
    <ContainerDashbord>
      <HeaderResponsive />
      <GeneralMenu>
        <NavBarHorizontal />
      </GeneralMenu>

      <ComposantsDashbord>
        
        <NavBarVertical titre="accueil"/>
        <GeneralCompte />
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default DashGeneral;
