import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// import Cookies from 'js-cookie';
import { Cookies } from "react-cookie";


//Image et icons
import LogoPromofans from "../../assets/imgConnexion/logo_pro.jpg";
import { Person, Cadnat } from "../../assets/imgConnexion/iconSvg";
import Superfans from "../../assets/imgConnexion/superfans.jpg";

//Notification
import { toast } from "react-toastify";

//Style
import {
  ContainerGeneral,
  ContainerConnexion,
  ContainerFormulaire,
  ContainerInput,
  MonInput,
  ResponsiveConnexion,
} from "./ConnexionStyle";

const Connexion = () => {
    const [id_user,setId_user] = useState(localStorage.getItem("id_user"));

    useEffect(() => {
        if (id_user !== null){
            window.location.replace('/accueil');
        }
    }, [id_user]);

    
  const [user, setUser] = useState(null);
  //Info user
  const [em, setEm] = useState("");
  const [mp, setMp] = useState("");

  const navigate = useNavigate();

  const connexionAdmin = async (em, mp) => {
    const entete = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "Access-Control-Allow-Origin": "*",
    };
    const data_login = {
      email: em,
      password: mp,
    };

    await axios
      .post(
        // "https://api.promofan97.com/promofans/loginAdmin",
        "http://localhost:3200/promofans/loginAdmin",
        data_login,
        { headers: entete }
      )
      .then((reussite) => {

        if (reussite.data.data.etat_cpt == false) {
          toast.error("Compte désactivé contacter l'administrateur", {
            position: toast.POSITION.TOP_RIGHT,
          });
          navigate("/");

        } else {

          toast.success(reussite.data.message, {
            position: toast.POSITION.TOP_RIGHT,
          });
         localStorage.setItem("email",reussite.data.data.email)
         localStorage.setItem("nom",reussite.data.data.email.slice(0, -10))
         localStorage.setItem("id_admin",reussite.data.data.id_admin)
         localStorage.setItem("id_user",reussite.data.data.id_user);
         setId_user(localStorage.getItem("id_user"));


          navigate("/accueil");
        }
        
      })
      .catch((error) => {
        toast.error(error.response.data.message, {
          position: toast.POSITION.TOP_RIGHT,
        });
        navigate("/");
      });
  };

  return (
    <ContainerGeneral>
      <ContainerConnexion>

        <div className="container_left">
          <ContainerFormulaire>
            <div className="bloc_img">
              <img
                src={LogoPromofans}
                alt="logo"
                style={{ width: "100px", height: "40px" }}
              />
            </div>
            <div className="formulaire_input">
              <p className="titre">Bienvenue sur admin Promofans</p>
              <ContainerInput>
                <Person />
                <MonInput
                  type="email"
                  placeholder="johnpeter@gmail.com"
                  value={em}
                  onChange={(e) => setEm(e.target.value)}
                />
              </ContainerInput>
              <ContainerInput>
                <Cadnat />
                <MonInput
                  type="password"
                  placeholder="mot de passe"
                  value={mp}
                  onChange={(e) => setMp(e.target.value)}
                />
              </ContainerInput>
              <ContainerInput autreStyle onClick={() => connexionAdmin(em, mp)}>
                Se connecter
              </ContainerInput>
            </div>
          </ContainerFormulaire>
        </div>
        <div className="container_right">
          <ContainerFormulaire formVariante>
            <img
              src={Superfans}
              alt="Superfans"
              style={{ width: "300px", height: "300px" }}
            />
          </ContainerFormulaire>
        </div>
      </ContainerConnexion>
      <ResponsiveConnexion>
        <div className="bloc_img">
          <img
            src={LogoPromofans}
            alt="logo"
            style={{ width: "100px", height: "40px" }}
          />
        </div>
        <div className="formulaire_input">
          <p className="titre">Bienvenue sur admin Promofans</p>
          <ContainerInput>
            <Person />
            <MonInput
              type="email"
              placeholder="johnpeter@gmail.com"
              value={em}
              onChange={(e) => setEm(e.target.value)}
            />
          </ContainerInput>
          <ContainerInput>
            <Cadnat />
            <MonInput
              type="password"
              placeholder="mot de passe"
              value={mp}
              onChange={(e) => setMp(e.target.value)}
            />
          </ContainerInput>
          <ContainerInput autreStyle onClick={() => connexionAdmin(em, mp)}>
            Se connecter
          </ContainerInput>
        </div>
      </ResponsiveConnexion>
    </ContainerGeneral>
  );
};

export default Connexion;
