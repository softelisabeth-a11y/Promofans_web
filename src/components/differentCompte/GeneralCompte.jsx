import React,{useEffect,useState} from "react";
import axios from "axios";
//style
import { MesComptes } from "./GeneralCompteStyle";
import LoaderSpecial from "../loader/LoaderSpecial";

//Image et icon
import Img1 from "../../assets/imgCompte/img1.jpg";
import Img2 from "../../assets/imgCompte/img2.jpg";
import Img3 from "../../assets/imgCompte/img3.jpg";
import Img4 from "../../assets/imgCompte/img4.jpg";
//Component
import TousCompte from "../compte/TousCompte";
import { useNavigate } from "react-router-dom";
import { getFunction, routeListePromo, routeListeJeuMois, routeGetAdmins } from "../mesFonction/Function";

const GeneralCompte = () => {

  const navigate = useNavigate()
const [loading,setLoading] = useState(false)
const [nbreUser,setNbreUser] = useState(0)
const [promotion,setPromotion] = useState(0)
const [jeu,setJeu] = useState(0)

  const getNbreUser = async () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      axios
        .get("http://localhost:3200/promofans/recuperation_user")
        .then((res) => {
          resolve(res.data.data);
        })
        .catch((error) => reject(error));
    });
  };

  const redirect = (value)=>{
    if(value == "compte"){
      navigate("/compte/")
    }
    if(value == "promotion"){
      navigate("/promotion")
    }
    if(value == "jeu"){
      navigate("/jeuMois")
    }
  }

  useEffect(() => {
    getNbreUser()
      .then((r) => {
        const fil = r.filter((item)=>(item.pseudo != "AdminPromo"))
        getFunction(routeGetAdmins)
      .then((admin) => {
  
        setNbreUser(fil.length + admin.length);
        setLoading(false);
   

      })
      .catch((error) => {
        console.log("error", error);
        setLoading(false);
      });
        
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
      getFunction(routeListePromo)
      .then((r) => {
        setPromotion(r.length);
      })
      .catch((error) => {
        console.log("error", error);
      });
      getFunction(routeListeJeuMois)
      .then((r) => {
        setJeu(r.length);
      })
      .catch((error) => {
        console.log("error", error);
      });
  }, []);

  return (
    <MesComptes>
      {loading && <LoaderSpecial/>}
      <TousCompte image={Img1} nbre={nbreUser} tpc="Comptes" />
      <TousCompte image={Img2} nbre={promotion} tpc="Promotions" />
      <TousCompte image={Img3} nbre={jeu} tpc="Jeux mensuel"   />
      {/* <TousCompte image={Img3} nbre={jeu} tpc="Jeux mensuel" onclick={()=>redirect("jeu")} /> */}
      {/* <TousCompte image={Img4} nbre="105" tpc="Bon plans" /> */}
    </MesComptes>
  );
};

export default GeneralCompte;
