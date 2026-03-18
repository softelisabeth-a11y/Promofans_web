import React, {useEffect} from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "./DashStyle";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import TypeCompteUser from "../../components/differentCompte/TypeCompteUser";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";



const TypeCompteUsers = () => {

  useEffect(() => {
  }, []);
  return (
    <ContainerDashbord>
      <GeneralMenu>
        <NavBarHorizontal />
      </GeneralMenu>
      <ComposantsDashbord>
        <HeaderResponsive />
        <NavBarVertical titre="compte"/>
        <TypeCompteUser />
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default TypeCompteUsers;
