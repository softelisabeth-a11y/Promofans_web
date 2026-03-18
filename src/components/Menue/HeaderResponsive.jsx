import React, { useState } from 'react'
import { HeaderRespContainer } from './StyleNav'
import Profile from "../../assets/navBar/profil.png"
import { VecteurBottom, Globe, GreenPoint } from '../../assets/navBar/ImageNav'
import { NavLink } from 'react-router-dom'
import { IconeAcceuil, IconeCompte, IconeJob } from '../../assets/navBar/ImageNav'

import { Image } from '../globaux/StyleGlobaux'
import { AiFillHome } from 'react-icons/ai';
import { BsFillPeopleFill } from 'react-icons/bs';
import { GiSandsOfTime } from 'react-icons/gi';
import { BiLogOut } from 'react-icons/bi';
import { FaGamepad } from 'react-icons/fa';

import logo from '../../assets/navBar/logo.png'
import Avata from "../../assets/imgCompte/avata.png";

//  react icones 
import { AiOutlineMenu } from "react-icons/ai";
import { RxCross2 } from "react-icons/rx";

const HeaderResponsive = () => {

    const [extendNavbar, setExtendNavbar] = useState(false);
    const active = ({ isActive }) => {

        return (
            isActive ?
                {
                    width: '100%',
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    paddingTop: "5px",
                    paddingBottom: "5px",
                    paddingRight: "60px",
                    paddingLeft: "60px",
                    textDecoration: 'none',
                    marginTop: "15px",
                    marginBottom: "15px",
                    gap: "13px",
                    borderLeftStyle: "solid",

                }

                :
                {

                    textDecoration: "none",

                }
        );

    }
    return (
        <HeaderRespContainer>

                <div className='container_logo'>
                  <Image src={logo}/>

                  <div onClick={() => { setExtendNavbar((curr) => !curr) }}>

                    {extendNavbar ? <RxCross2 size={30} /> : <AiOutlineMenu size={30} />}

                </div>
                </div>
            <div className='bottom_container'>
              
                        <div className='profilres'>
                            <img src={Avata} alt="" srcSet="" 
                            style={{ height: "50px", width: "50px", borderRadius: "50px" }}
                            />
                            <span className='green_pointRes'><GreenPoint /></span>
                           

                        </div>

                        <div className='opt_langage'>

                        <span  style={{ fontWeight : "bold" }}>Admin</span>
                            {/* <Globe />
                            <select name="" id="">
                                <option value="">EN</option>
                                <option value="">FR</option>
                            </select> */}
                       
                    </div>
                
            </div>
            {extendNavbar && (


                <div className='container_menu' onClick={open} extendNavbar={extendNavbar}>

                    <NavLink style={active} to="/accueil" className='linksMenuResp'>
                    <AiFillHome size={20} color="white"/>
                        <span>Acceuil</span>
                    </NavLink>

                    <NavLink style={active} to="/compte" className='linksMenuResp'>
                    <BsFillPeopleFill size={20} color="white"/>
                        <span>Compte</span>
                    </NavLink>


                    <NavLink style={active} to="/promotion" className='linksMenuResp'>
                    <GiSandsOfTime size={20} color="white"/>
                        <span>Promotion</span>
                    </NavLink>

                    <NavLink style={active} to="/jeuMois" className='linksMenuResp'>
                    <FaGamepad size={20} color="white"/>
                    <span>Jeu mensuel</span>
                    </NavLink>

                    <NavLink style={active} to="/" className='linksMenuResp'>
                    <BiLogOut size={20} color="white"/>
                    <span>Déconnexion</span>
                    </NavLink>

                

                </div>

            )}

        </HeaderRespContainer>
    )
}

export default HeaderResponsive