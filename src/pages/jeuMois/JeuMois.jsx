import React, { useState, useEffect } from "react";
import {
  ContainerJeuMois,
  UploaderCustum,
  PreviewImage,
  ModalBodyContainer,
} from "./jeuMoisStyle";
import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import ButtonAjout from "../../components/globaux/ButtonAjout";
import CardStatistique from "../../components/globaux/CardStatistique";
import PromoLance from "../../assets/components/promolance.png";
import Nonlance from "../../assets/components/nonlance.png";
import Bloque from "../../assets/components/bloque.png";
import Termine from "../../assets/components/termine.png";
import confirmAjout from "../../assets/components/confirmAjout.png";
import CustumModal from "../../components/modal/Modal";
import { UploadIcon } from "../../assets/components/ImageSVG";
import { Uploader, Message, Loader, useToaster } from "rsuite";
import {
  Input,
  Textearea,
  SelectInput,
  Option,
  ButtonClic,
  SelectList,
  Image,
} from "../../components/globaux/StyleGlobaux";
import { toast } from "react-toastify";

import { CRUD } from "../../components/mesFonction/GeneralesMethodes";
import LoaderSpecial from "../../components/loader/LoaderSpecial";
import { useNavigate } from "react-router-dom";

const JeuMois = () => {
  //modal restaurant
  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => {
    setShowModal(true);
    handleCloseModalConfi();

   
  };

  //modal restaurant
  const [showModalConfi, setShowModalConfi] = useState(false);
  const handleCloseModalConfi = () => setShowModalConfi(false);
  const handleShowModalConfi = () => setShowModalConfi(true);

  const [loading, setLoading] = useState(true);
  const [jeux, setJeux] = useState([]);
  const [jeuLancer, setJeuLancer] = useState([]);
  const [jeuNonLancer, setJeuNonLancer] = useState([]);
  const [jeuBloque, setJeuBloque] = useState([]);
  const [jeuTermine, setJeuTermine] = useState([]);
  const [choixTypeTirage, setChoixTypeTirage] = useState("");
  const [choixTypeTirage1, setChoixTypeTirage1] = useState("");
  const [choixTypeTirage2, setChoixTypeTirage2] = useState("");
  const [choixTypeTirage3, setChoixTypeTirage3] = useState("");
  const [filterJl, setFilterJl] = useState(false);
  const [filterJn, setFilterJn] = useState(false);
  const [filterJb, setFilterJb] = useState(false);
  const [filterJt, setFilterJt] = useState(false);

 

  // les lien
  const lienAjoutJeu = "promofans/jeux";

  // const lienRecuperationPromo = "promofans/recuperation_promotion";

  const data_jeu = {
    titre : "",
    gain: "",
    desc_jeu: "",
    nbre_gagnant: "",
    etat_jeu: false,
    statut: true,
  };
  const [infoJeu, setInfoJeu] = useState(data_jeu);

  const navigate = useNavigate();

  useEffect(() => {
    //fonction recuperation de promotion
    CRUD.AllJeu()
      .then((data) => {
        setJeux(data);
       
        let cmpt = 0
        let tab =[]
        data.map((item)=>{
          cmpt ++
          const dateFin = new Date(item.date_fin); 
        const maintenant = new Date();
        const diff = dateFin - maintenant;
        if (diff <= 0 && item.etat_jeu) {
             tab.push(item)
             if (cmpt == data.length) {
                setJeuTermine(tab)
              
             } 
        } else {
          if (cmpt == data.length) {
            setJeuTermine(tab)
         } 
        }

        })
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });
  }, [loading]);

  //fonction d'ajout de jeu
  const addJeu = (donnee, lienAjoutJeu) => {
    setLoading(true);
    CRUD.AjoutAll(donnee, lienAjoutJeu)
      .then((retour) => {
        handleShowModalConfi();
        setLoading(false);
        setInfoJeu(data_jeu);
        handleCloseModal();
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
        handleClose();
      });
  };

  //  Les fonctions de filtrage de promotion
  const filtreLancer = jeux.filter((jeu) => jeu.etat_jeu === true && jeu.statut == false && new Date(jeu.date_fin) - new Date() > 0);

  const filtreNonLancer = jeux.filter((jeu) => jeu.etat_jeu === false && jeu.statut == false);

  const filtreBloquer = jeux.filter((jeu) => jeu.statut === true);

  // const jeuTerminer = promotion.filter((promo) => promo.statut === false);

  const allTypeJeu = [
    "Tous",
    "Sur la plateforme",
    "Évènementiel",

  ];


  const filterFonctionJl = (val) => {
    setChoixTypeTirage(val);
    setFilterJl(true);
    let tab = [];
    if (val == "Tous") {
      setJeuLancer(filtreLancer);
    } else {
      tab = filtreLancer.filter((jeu) => {
        return jeu.TypeTirage.lib_tp_tirage === val;
      });
      setJeuLancer(tab);
    }
  };

  const filterFonctionJn = (val) => {
    setChoixTypeTirage1(val);
    setFilterJn(true);
    let tab = [];
    if (val == "Tous") {
      setJeuNonLancer(filtreNonLancer);
    } else {
      tab = filtreNonLancer.filter((jeu) => {
        return jeu.TypeTirage.lib_tp_tirage === val;
      });
      setJeuNonLancer(tab);
    }
  };

  const filterFonctionJb = (val) => {
    setChoixTypeTirage2(val);
    setFilterJb(true);
    let tab = [];
    if (val == "Tous") {
      setJeuBloque(filtreBloquer);
    } else {
      tab = filtreBloquer.filter((jeu) => {
        return jeu.TypeTirage.lib_tp_tirage === val;
      });
      setJeuBloque(tab);
    }
  };

  
  // const rechercheJeu = jeux.filter((jeu) =>
  //   jeu.desc_jeu.toLowerCase().includes(search.toLowerCase())
  // );
 
  return (
    <ContainerJeuMois>
      <HeaderResponsive />
      <div className="container_nav_vertical">
        <NavBarHorizontal />
      </div>

      <div className="container_nav_horizontal">
        <NavBarVertical titre="Jeu mensuel"/>

        <div className="components_container">
          {/* <ButtonAjout
            title="Ajouter Un Nouveau Jeu"
            onClick={() => {
              handleShowModal();
            }}
          /> */}
          {loading ? (
            <LoaderSpecial />
          ) : (
            <div className="container_card">
              <CardStatistique
                colorNbr="#1B2559"
                bgStatus="#05CD99"
                img={PromoLance}
                nbreTotal={filterJl ? jeuLancer.length : filtreLancer.length}
                titre="lancé(s)"
              >
                <div className="header">
                  <span className="titre">Jeux lancés</span>
                  <div className="containerButton">
                    {/* <SelectList
                      value={choixTypeTirage}
                      onChange={(e) => filterFonctionJn(e.target.value)}
                    >
                      
                      {allTypeJeu.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList> */}
                    <ButtonClic
                      bg="#5455FE"
                      onClick={() => navigate(`/liste-jeu-mois/${1}`)}
                    >
                      Voir les Jeux
                    </ButtonClic>
                  </div>
                </div>
              </CardStatistique>

              <CardStatistique
                colorNbr="#5455FE"
                bgStatus="#05CD99"
                img={Nonlance}
                nbreTotal={
                  filterJn ? jeuNonLancer.length : filtreNonLancer.length
                  
                }
                titre="non lancé(s)"
              >
                <div className="header">
                  <span className="titre">Jeux non lancés</span>
                  <div className="containerButton">
                    {/* <SelectList
                      value={choixTypeTirage1}
                      onChange={(e) => filterFonctionJn(e.target.value)}
                    >
                      
                      {allTypeJeu.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList> */}
                    <ButtonClic bg="#5455FE" onClick={() => navigate(`/liste-jeu-mois/${2}`)}>Voir les Jeux</ButtonClic>
                  </div>
                </div>
              </CardStatistique>

              <CardStatistique
                btn="#FFA300"
                colorNbr="#FFA300"
                bgStatus="#E53E3E"
                img={Bloque}
                nbreTotal={filterJn ? jeuBloque.length : filtreBloquer.length}
                titre="bloqué(s)"
              >
                <div className="header">
                  <span className="titre">Jeux bloqués</span>
                  <div className="containerButton">
                    {/* <SelectList
                      value={choixTypeTirage2}
                      onChange={(e) => filterFonctionJb(e.target.value)}
                    >
                      
                      {allTypeJeu.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList> */}
                    <ButtonClic bg="#5455FE" onClick={() => navigate(`/liste-jeu-mois/${3}`)}>Voir les Jeux</ButtonClic>
                  </div>
                </div>
              </CardStatistique>

              <CardStatistique
                btn="#FFA300"
                colorNbr="#FFA300"
                bgStatus="#E53E3E"
                img={Termine}
                nbreTotal={jeuTermine.length}
                titre="terminé(s)"
              >
                <div className="header">
                  <span className="titre">Jeux terminés</span>
                  <div className="containerButton">
                    {/* <SelectList
                      value={jeuTermine}
                      onChange={(e) => filterFonctionJb(e.target.value)}
                    >
                      
                      {allTypeJeu.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList> */}
                    <ButtonClic bg="#5455FE" onClick={() => navigate(`/liste-jeu-mois/${4}`)}>Voir les Jeux</ButtonClic>
                  </div>
                </div>
              </CardStatistique>
            </div>
          )}
        </div>
      </div>

      {/* Modal d'ajout jeu  */}
      <CustumModal
        title="AJOUTER UNE NOUVEAU JEU"
        show={showModal}
        handleClose={handleCloseModal}
      >
        
  

<ModalBodyContainer>
    <p style={{width:'82%'}}>Description</p>
          <Input
            placeholder="Titre"
            width="85%"
            height="48px"
            type="text"
            min={1}
            value={infoJeu.titre}
            onChange={(e) => setInfoJeu({ ...infoJeu, titre: e.target.value })}
          />
    <p style={{width:'82%'}}>Gain</p>
          <Input
            placeholder="Gain"
            width="85%"
            height="48px"
            type="number"
            min={1}
            value={infoJeu.gain}
            onChange={(e) => setInfoJeu({ ...infoJeu, gain: e.target.value })}
          />

    <p style={{width:'82%'}}>Nombre de gagnant</p>
          <Input
            placeholder="Nombre de gagnant"
            width="85%"
            height="48px"
            type="number"
            min={1}
            value={infoJeu.nbre_gagnant}
            onChange={(e) =>
              setInfoJeu({ ...infoJeu, nbre_gagnant: e.target.value })
            }
          />

    <p style={{width:'82%'}}>Description</p>
          <Textearea
            placeholder="Description"
            width="85%"
            height="108px"
            value={infoJeu.desc_jeu}
            onChange={(e) =>
              setInfoJeu({ ...infoJeu, desc_jeu: e.target.value })
            }
          ></Textearea>

          {/* <div className='container_button'> */}
          <ButtonClic
            bg="#5455FE"
            width="50%"
            onClick={() => addJeu(infoJeu, lienAjoutJeu)}
          >
            Valider
          </ButtonClic>
          {/* </div> */}
        </ModalBodyContainer>
        
      </CustumModal>

      {/* Confirmation ajout jeu
       */}
      <CustumModal
        headColor={"#F05801"}
        title="LE NOUVEAU JEU
A BIEN ÉTÉ AJOUTÉ"
        show={showModalConfi}
        handleClose={handleCloseModalConfi}
      >
        <ModalBodyContainer>
          <Image src={confirmAjout} />

          <div className="container_button">
            <ButtonClic outline width="40%" onClick={() => handleShowModal()}>
              Créer Un Nouveau
            </ButtonClic>
            <ButtonClic
              bg="#5455FE"
              width="40%"
              onClick={() => handleCloseModalConfi()}
            >
              Fermé
            </ButtonClic>
          </div>
        </ModalBodyContainer>
      </CustumModal>
    </ContainerJeuMois>
  );
};

export default JeuMois;
