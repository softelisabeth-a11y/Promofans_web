import React, { useEffect, useState } from "react";
import axios from "axios";
//style
import { MesComptes } from "./GeneralCompteStyle";

//Image et icon
import Img5 from "../../assets/imgCompte/img5.jpg";
import Img6 from "../../assets/imgCompte/img6.jpg";

//Component
import DetailCompte from "../compte/DetailCompte";
import { toast } from "react-toastify";
import { CRUD } from "../mesFonction/GeneralesMethodes";
import CardStatistique from "../globaux/CardStatistique";
import { ButtonClic } from "../globaux/StyleGlobaux";
import imgPro from "../../assets/components/confAjtPromo.png";
import cmptPart from "../../assets/components/cmptPart.png";
import termine from "../../assets/components/termine.png";
import { useNavigate } from "react-router-dom";
import {getFunction, routeGetAdmins } from "../mesFonction/Function";

const TypeCompteUser = () => {
  const navigate = useNavigate();
  const [nbreComptePart, setNbreComptePart] = useState(0);
  const [nbreCompteProf, setNbreCompteProf] = useState(0);
  const [nbreCompteInactif, setNbreCompteInactif] = useState(0);
  const [nbreCompteAdmin, setNbreCompteAdmin] = useState(0);
  const [loading, setLoading] = useState(false);

  const getNbreComptePart = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/compte_particulier")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };

  const getNbreCompteProf = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/compte_professionnel")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };

  const getNbreCompteInactif = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/compte_inactif_user")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };
  useEffect(() => {
    getNbreComptePart()
      .then((r) => {
        setNbreComptePart(r.length);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });

    getNbreCompteProf()
      .then((r) => {
        const fil = r.filter((item)=>(item.pseudo != "AdminPromo"))
        setNbreCompteProf(fil.length);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });

    getNbreCompteInactif()
      .then((r) => {
        setNbreCompteInactif(r.length);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });

      getFunction(routeGetAdmins)
      .then((r) => {
        setNbreCompteAdmin(r.length)
     setLoading(false)

      })
      .catch((error) => {
        console.log("error", error);
        setLoading(false)
      });
  }, []);

  return (
    <MesComptes>
      <CardStatistique
                colorNbr="#1B2559"
                bgStatus="#05CD99"
                img={imgPro}
                statut="lancées"
                nbreTotal={nbreCompteProf}
                titre="compte(s)"
              >
                <div className="header">
                  <span className="titre">Comptes professionnels</span>
                  <div className="containerButton">
                    
                    <ButtonClic bg="#5455FE" onClick={()=>navigate("/compte-detail/2")}>Voir les utilisateurs</ButtonClic>
                  </div>
                </div>
              </CardStatistique>
             <CardStatistique
                colorNbr="#1B2559"
                bgStatus="#05CD99"
                img={cmptPart}
                statut="lancées"
                nbreTotal={nbreComptePart}
                titre="compte(s)"
              >
                <div className="header">
                  <span className="titre">Comptes particuliers</span>
                  <div className="containerButton">
                    
                    <ButtonClic bg="#dde00b" onClick={()=>navigate("/compte-detail/1")}>Voir les utilisateurs</ButtonClic>
                  </div>
                </div>
              </CardStatistique>
             <CardStatistique
                colorNbr="#1B2559"
                bgStatus="#05CD99"
                img={termine}
                statut="lancées"
                nbreTotal={nbreCompteInactif}
                titre="compte(s)"
              >
                <div className="header">
                  <span className="titre">Comptes Inactifs</span>
                  <div className="containerButton">
                    
                   { nbreCompteInactif == 0 ?
                   ""
                  :
                  <ButtonClic bg="#e92517" onClick={()=>navigate("/compte-detail/3")}>Voir les utilisateurs</ButtonClic>
                  }
                  </div>
                </div>
              </CardStatistique>
              <CardStatistique
                colorNbr="#1B2559"
                bgStatus="#05CD99"
                img={imgPro}
                statut="lancées"
                nbreTotal={nbreCompteAdmin}
                titre="compte(s)"
              >
                <div className="header">
                  <span className="titre">Comptes administrateurs</span>
                  <div className="containerButton">
                    
                    <ButtonClic bg="#05CD99" onClick={()=>navigate("/compte-detail/4")}>Voir administrateurs</ButtonClic>
                  </div>
                </div>
              </CardStatistique>
       {/* <DetailCompte
        image={Img6}
        nbre={nbreComptePart}
        tpc="Comptes administrateurs"
        adapterPage={4}
      /> */}
    </MesComptes>
  );
};

export default TypeCompteUser;
