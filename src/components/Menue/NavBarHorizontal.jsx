import React, {useEffect, useState} from "react";
import { ContainerNavHorizontal, ContainerBottom } from "./StyleNav";
import Image from "../../assets/navBar/backgroung.png";
import Logo from "../../assets/navBar/logo.png";
import {
  IconeAcceuil,
  IconeCompte,
  IconeJob,
} from "../../assets/navBar/ImageNav";
import { NavLink } from "react-router-dom";
import Icone from "../../assets/navBar/autresIcones.png";

import { handleLogout, getFunction, routeGetAdmins, routeGetModules, getIdFunction, routeGetOneAcces } from "../../components/mesFonction/Function";

import { AiFillHome } from 'react-icons/ai';
import { BsFillPeopleFill } from 'react-icons/bs';
import { BsFillGiftFill } from 'react-icons/bs';
import { GiSandsOfTime } from 'react-icons/gi';
import { BiLogOut } from 'react-icons/bi';
import { FaGamepad } from 'react-icons/fa';

const NavBarHorizontal = () => {

  const idAdmin = localStorage.getItem("id_admin");



  const [loading, setLoading] = useState(true);
    const [reloading, setReloading] = useState(true);
    const [listeAdmin, setListeAdmin] = useState([]);
    const [modules, setModules] = useState([]);
    const [gestAcces, setGestAcces] = useState([]);
    const [intergestAcces, setInterGestAcces] = useState([]);
    const [acces, setAcces] = useState([]);
    const [affTab, setAffTab] = useState(false);
    const [id_admin, setId_admin] = useState(false);

    const icones = [
                     {
                      id : 1, 
                      lib :BsFillPeopleFill
                     },
                     {
                      id : 2, 
                      lib :GiSandsOfTime
                     },
                     {
                      id : 4, 
                      lib :FaGamepad
                     },
                     {
                      id : 3, 
                      lib :BsFillGiftFill
                     },

                      ]

  const active = ({ isActive }) => {
    return isActive
      ? {
          width: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: "5px",
          paddingBottom: "5px",
          paddingRight: "60px",
          paddingLeft: "60px",
          textDecoration: "none",
          marginTop: "10px",
          marginBottom: "10px",
          gap: "13px",
          borderLeftStyle: "solid",
            color:"white" ,
          //  border: "2px solid green"
          // padding : "20px 60px",
          //   align-items:center;
          //   text-decoration: none;
          //   color:var(--primary-white) ;
          //  margin : 15px 0;
          //  gap: 13px;
        }
      : {
          textDecoration: "none",
        };
  };

  useEffect(() => {
    setLoading(true)

    getIdFunction(routeGetOneAcces, idAdmin)
    .then((us) => {
        const retour = us.map((item)=>{
          return {
                 id_menu : item.id_menu, 
                 id_admin : item.id_admin
          }
        })

        setAcces(retour)
    })
    .catch((error) => {
        
    });
  
    getFunction(routeGetAdmins)
      .then((r) => {
     setListeAdmin(r)
     setLoading(false)

      })
      .catch((error) => {
        console.log("error", error);
        setLoading(false)
      });
 
    getFunction(routeGetModules)
    .then((r) => {
      setModules(r)
      setLoading(false)
      })
      .catch((error) => {
        // console.log("error", error);
        setLoading(false)
      });
     
  }, [reloading]);

  return (
    <ContainerNavHorizontal>
      <div className="container_logo">
        <img src={Logo} alt="" />
      </div>
     
      <ContainerBottom imgurl={Image}>
        <NavLink style={active} to="/accueil" className="linksMenu">
          <AiFillHome size={20} color="white"/>
          <span>Accueil</span> 
        </NavLink>

        {
          modules ? (
            modules.map((item) => (
              <React.Fragment key={item.id_menu}>
              {icones.map((icone) => {
                console.log(item.id_menu, icone.id)
                if (item.id_menu === icone.id) {
                  const IconComponent = icone.lib;
                  const mesAcces = acces.find((acces) => item.id_menu === acces.id_menu);
        
                  if (mesAcces) {
                    console.log(item.lib);
                    return (
                      <NavLink
                        style={active}
                        to={"/" + item.lien}
                        className="linksMenu"
                        key={item.id_menu}
                      >
                        <IconComponent size={20} color="white" />
                        <span>{item.lib}</span>
                      </NavLink>
                    );
                  } 
                }
                return null;
              })}
            </React.Fragment>
          )))

          :

          <>
            <NavLink style={active} to="/compte" className="linksMenu">
              <BsFillPeopleFill size={20} color="white"/>
              <span>Compte</span>
            </NavLink>

            <NavLink style={active} to="/promotion" className="linksMenu">
              <GiSandsOfTime size={20} color="white"/>
              <span>Promotion</span>
            </NavLink>

            <NavLink style={active} to="/jeuMois" className="linksMenu">
              <FaGamepad size={20} color="white"/>
              <span>Jeu mensuel</span>
            </NavLink>

            <NavLink style={active} to="/acces" className="linksMenu">
              <FaGamepad size={20} color="white"/>
              <span>Accès admin</span>
            </NavLink>
          </>
        }

        <NavLink  onClick={() => {handleLogout()}} className="linksMenu">
        <BiLogOut size={20} color="white"/>
          <span>Déconnexion</span>
        </NavLink>

      </ContainerBottom>
    </ContainerNavHorizontal>
  );
};

export default NavBarHorizontal;