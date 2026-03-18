import React from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "../Compte/DashStyle";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import ToutTableGagnantJeu from "./ToutTableGagnantJeu";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import leftOut from "../../assets/components/leftOut.png"
import { Image } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";

const ToutListeGagnantJeu = () => {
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
          <div className="container_retour" onClick={()=>navigate("/jeuMois")}>
         <Image src={leftOut} width={30} height={30} />
         <span className="retour_text">Retour</span>
          </div>
           
            <ToutTableGagnantJeu />

           
        
        </div>
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default ToutListeGagnantJeu;
