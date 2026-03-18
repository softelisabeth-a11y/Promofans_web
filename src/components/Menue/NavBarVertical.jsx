import React, {useEffect, useState} from "react";
import { ContainerNavBarVertical } from "./StyleNav";
import Profile from "../../assets/navBar/profil.png";
import { VecteurBottom, Globe, GreenPoint } from "../../assets/navBar/ImageNav";
import Avata from "../../assets/imgCompte/avata.png";
import { Popover, Whisper, Button } from 'rsuite';

import { ButtonClic, Input } from "../../components/globaux/StyleGlobaux";
import { handleLogout, routeGetUsers, routeListeJeuMois, routeGetNotif, routeDeactiveNotif, getFunction, DesactiveFunction} from "../../components/mesFonction/Function";
import CustumModal from "../modal/Modal";
import { ModalBodyContainer } from "../../pages/promotion/StylePormotion";
import { useNavigate } from "react-router-dom";

const DefaultPopover = React.forwardRef(({ content, ...props }, ref) => {
    return (
        <Popover ref={ref} title={content} {...props}>
          <span>Administrateur </span>
          <hr style={{backgroundColor:'darkblue', marginTop:'10px', marginBottom:'10px'}} />
            <ButtonClic bg="#3b55db" width="100%" onClick={() => {handleLogout()}}>
                Déconnexion
            </ButtonClic>
        </Popover>
    );
});

const CustomComponent = ({ placement, nomAdmin, children, email }) => (
    <Whisper
        trigger="click"
        placement={placement}
        controlId={`control-id-${placement}`}
        speaker={<DefaultPopover content={`${email}`} />}
    >
      <Button appearance="subtle">
        <img
          src={Avata}
          alt="Admin image"
          style={{ height: "30px", width: "30px", borderRadius: "60px" }}
      />
        <div className="user">
          <span style={{ fontWeight: "bold" }}>{nomAdmin}</span>
          <span>Admin</span>
        </div>
      </Button>
    </Whisper>
);

const NavBarVertical = ({titre}) => {
  const navigate = useNavigate();

  const [nbreC, setNbreC] = useState([]);
  const [partenaire, setPartenaire] = useState([]);
  const [jeux, setJeux] = useState([]);
  // const [notif, setNotif] = useState(false)
  // const [cpt, setCpt] = useState(false)
  // const [part, setPart] = useState(false)
  // const [jeu, setJeu] = useState(false)

   //modal confirm DeBloq
   const [showModalRtrDeBloq, setShowModalRtrDeBloq] = useState(false);
   const handleCloseModalRtrDeBloq = () => {
    // setNotif(true)

    // const aujourdhui = new Date()

    DesactiveFunction(routeDeactiveNotif)
    .then((up) => {
      console.log("Notifs désactivées");
    })
    .catch((error) => {
      console.log("error", error);
    });

    setShowModalRtrDeBloq(false);
   };

   const handleShowModalRtrDeBloq = () => {
       setShowModalRtrDeBloq(true);
   };

  const nomAdmin = localStorage.getItem("nom");
  const email = localStorage.getItem("email");

  useEffect(() => {
    // if (!notif){
      getFunction(routeGetNotif)
        .then((r) => {
            const aujourdhui = new Date()
            const retour = r.map((item)=>{
              return {
                      id : item.id_notif,
                      type : item.type,
                      state : item.is_active,
                      dat :new Date(item.createdAt)
              }
            })

            const newAjout = retour.filter((item)=>(item.dat.toDateString() === aujourdhui.toDateString() && item.type === "compte" && item.state === true))

            const newAjoutPart = retour.filter((item)=>(item.dat.toDateString() === aujourdhui.toDateString() && item.type === "professionnel" && item.state === true))

            const newJeu = retour.filter((item)=>(item.dat.toDateString() === aujourdhui.toDateString() && item.type === "jeu" && item.state === true))

            setNbreC(newAjout)
            setPartenaire(newAjoutPart)
            setJeux(newJeu)
        })
        .catch((error) => {
            console.log("error", error);
        });
    // }
  }, []);
  return (
    <ContainerNavBarVertical>
      <div className="container_titre">
        <span style={{ fontWeight: "bold" }}>Dashboard</span>
        <span style={{ fontWeight: "bold" }}>/</span>
        <span>{titre}</span>
      </div>

      <div className="container_options">
        <div className="container_profil">
          <div className="profil">
          </div>

          <button type="button" class="notification btn btn-primary position-relative" onClick={()=>handleShowModalRtrDeBloq()}>
            Nouvelle notification !!!
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {nbreC.length + partenaire.length +jeux.length}
            </span>
          </button>

          <CustomComponent nomAdmin={nomAdmin} email={email} placement="bottomEnd"/>
        </div>

        <div className="opt_langage">
        </div>
      </div>

      <CustumModal
        title="NOTIFICATIONS"
        show={showModalRtrDeBloq}
        handleClose={handleCloseModalRtrDeBloq}
      >
        <ModalBodyContainer>
                  
          <div className="container_info_notification" style={{cursor:'pointer'}}>
            <div className="info_notification" onClick={()=> navigate("/compte")}>
              Nouveaux comptes : {nbreC.length}
            </div>

            <div className="info_notification" style={{cursor:'pointer'}} 
              onClick={()=>navigate("/compte-detail/2")}
            >
              Nouveaux partenaires : {partenaire.length}
      
            </div> 

            <div className="info_notification" style={{cursor:'pointer'}} onClick={() => navigate(`/liste-jeu-mois/${2}`)}>
              Jeux non validés : {jeux.length}
            </div> 
          </div>

          <div style={{ padding: 10, width: "90%" }}></div>

          <ButtonClic bg="#5455FE" width="40%" onClick={() => handleCloseModalRtrDeBloq()}>
            Fermer
          </ButtonClic>
        </ModalBodyContainer>
      </CustumModal>
    </ContainerNavBarVertical>
  );
};

export default NavBarVertical;
