import React, { useState, useEffect } from "react";
//Composants
import {
  PromotionContainer,
  UploaderCustum,
  PreviewImage,
  ModalBodyContainer,
} from "./StylePormotion";
import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import ButtonAjout from "../../components/globaux/ButtonAjout"
import CardStatistique from "../../components/globaux/CardStatistique";
import PromoLance from "../../assets/components/promolance.png";
import Nonlance from "../../assets/components/nonlance.png";
import Bloque from "../../assets/components/bloque.png";
import Termine from "../../assets/components/termine.png";
import { getFunction, routeTypePromo } from "../../components/mesFonction/Function";
import {
  Input,
  Textearea,
  SelectInput,
  Option,
  ButtonClic,
  Image,
  SelectList,
} from "../../components/globaux/StyleGlobaux";

import { CRUD } from "../../components/mesFonction/GeneralesMethodes";
import LoaderSpecial from "../../components/loader/LoaderSpecial";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

const Promotion = () => {
  //modal restaurant
  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  //modal restaurant
  const [showModalConfi, setShowModalConfi] = useState(false);
  const handleCloseModalConfi = () => setShowModalConfi(false);
  const handleShowModalConfi = () => setShowModalConfi(true);


  const [typPromo, setTypPromo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promotion, setPromotion] = useState([]);
  const [proLancer, setProLancer] = useState([]);
  const [proNonLancer, setProNonLancer] = useState([]);
  const [proBloque, setProBloque] = useState([]);
  const [proTermine, setProTermine] = useState([]);
  const [choixTypePromo, setChoixTypePromo] = useState("");
  const [choixTypePromo1, setChoixTypePromo1] = useState("");
  const [choixTypePromo2, setChoixTypePromo2] = useState("");
  const [choixTypePromo3, setChoixTypePromo3] = useState("");
  const [filterPl, setFilterPl] = useState(false);
  const [filterPn, setFilterPn] = useState(false);
  const [filterPb, setFilterPb] = useState(false);
  const [filterPt, setFilterPt] = useState(false);

  const navigate = useNavigate()

  useEffect(() => {
    //fonction recuperation de promotion
    CRUD.AllPromotion()
      .then((data) => {
        let cmpt = 0
        let tabEnd = []
        data.map((item)=>{
          cmpt++
        const dateFin = new Date(item.date_fin); 
        const maintenant = new Date();
        const diff = dateFin - maintenant;

        if ( item.date_fin != null && diff <= 0  ) {
         tabEnd.push(item)
         if(cmpt == data.length){
          setProTermine(tabEnd);
         }
        } else {
          if(cmpt == promotion.length){
            setProTermine(tabEnd);
           }
        }

      })
        setPromotion(data);
        setLoading(false);
      })
      .catch((error) => {
        toast.error(error, {
          position: toast.POSITION.TOP_RIGHT,
        });
        setLoading(false);
      });

      // getFunction(routeTypePromo)
      // .then((r) => {
      //   setTypPromo(r);
       
      // })
      // .catch((error) => {
      //   console.log('error', error)
      // });
  }, [loading]);

  //  Les fonctions de filtrage de promotion
          // const dateFin = new Date(item.date_fin);
          //   const maintenant = new Date();
          //   const diff = dateFin - maintenant;
  const promoLancer = promotion.filter((promo) => promo.etat_promo === true && promo.statut == false && new Date(promo.date_fin)-new Date() > 0);

  const promoNonLancer = promotion.filter(
    (promo) => promo.etat_promo === false && promo.statut == false
  );

  const promoBloquer = promotion.filter((promo) => promo.statut === true);

  // const promoTerminer = promotion.filter((promo) => promo.statut === false);

  const allTypePromo = [
    "Tous",
    ...new Set(promotion.map((promo) => promo.TypePromotion.lib_tp_promo)),
  ];

  const filterFonctionPl = (val) => {
    setChoixTypePromo(val);
    setFilterPl(true);
    let tab = [];
    if (val == "Tous") {
      setProLancer(promoLancer);
    } else {
      tab = promoLancer.filter((promo) => {
        return promo.TypePromotion.lib_tp_promo === val;
      });
      setProLancer(tab);
    }
  };

  const filterFonctionPn = (val) => {
    setChoixTypePromo1(val);
    setFilterPn(true);
    let tab = [];
    if (val == "Tous") {
      setProNonLancer(promoNonLancer);
    } else {
      tab = promoNonLancer.filter((promo) => {
        return promo.TypePromotion.lib_tp_promo === val;
      });
      setProNonLancer(tab);
    }
  };

  const filterFonctionPb = (val) => {
    setChoixTypePromo2(val);
    setFilterPb(true);
    let tab = [];
    if (val == "Tous") {
      setProBloque(promoBloquer);
    } else {
      tab = promoBloquer.filter((promo) => {
        return promo.TypePromotion.lib_tp_promo === val;
      });
      setProBloque(tab);
    }
  };

  const filterTermine = (val) => {
       
    setChoixTypePromo3(val);
    setFilterPb(true);
    let tabEnd = [];
    let cmpt = 0

    if (val == "Tous") {
  
        promotion.map((item)=>{
          cmpt++
        const dateFin = new Date(item.date_fin); 
        const maintenant = new Date();
        const diff = dateFin - maintenant;

        if (item.date_fin != null && diff <= 0) {
         tabEnd.push(item)
         if(cmpt == promotion.length){
          setProTermine(tabEnd);
         }
        } else {
          if(cmpt == promotion.length){
            setProTermine(tabEnd);
           }
        }

      })
      

    } else {
 
        if (val == "Hebdomadaire") {
       
          promotion.map((item)=>{
            cmpt++
            const dateFin = new Date(item.date_fin); 
            const maintenant = new Date();
            const diff = dateFin - maintenant;
         
            if (item.date_fin != null && diff <= 0 && item.id_tp_promo == 1) {
            
             tabEnd.push(item)
             if(cmpt == promotion.length){
              setProTermine(tabEnd);
             }

            } else {
              if(cmpt == promotion.length){
                setProTermine(tabEnd);
               }
            }
    
          })
         
          
        } else {
       
          promotion.map((item)=>{
            cmpt++
            const dateFin = new Date(item.date_fin); 
            const maintenant = new Date();
            const diff = dateFin - maintenant;
           
            if (item.date_fin != null && diff <= 0 && item.id_tp_promo == 2 ) {
             tabEnd.push(item)
             if(cmpt == promotion.length){
              setProTermine(tabEnd);
             }
            } else {
              if(cmpt == promotion.length){
                setProTermine(tabEnd);
               }
            }
           
          })

        }

    
    }
  };
 

  return (
    <PromotionContainer>
      <HeaderResponsive />
      <div className="container_nav_vertical">
        <NavBarHorizontal />
      </div>

      <div className="container_nav_horizontal">
        <NavBarVertical titre="Promotions"/>

        <div className="components_container">
          {/* <ButtonAjout

          title="AJOUTER UNE NOUVELLE PROMOTION"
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
                statut="lancées"
                nbreTotal={filterPl ? proLancer.length : promoLancer.length}
                titre="lancée(s)"
              >
                <div className="header">
                  <span className="titre">Promotions en cours</span>
                  <div className="containerButton">
                    <SelectList
                      value={choixTypePromo}
                      onChange={(e) => {
                        filterFonctionPl(e.target.value);
                      }}
                    >
                      {allTypePromo.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList>
                    <ButtonClic bg="#5455FE" onClick={()=>navigate("/listes-promotion/1")}>Voir les promotions</ButtonClic>
                  </div>
                </div>
              </CardStatistique>

              <CardStatistique
                colorNbr="#5455FE"
                bgStatus="#05CD99"
                img={Nonlance}
                statut="non lancées"
                nbreTotal={
                  
                  filterPn ? proNonLancer.length : promoNonLancer.length
                  
                }
                titre="non lancée(s)"
              >
                <div className="header">
                  <span className="titre">Promotions non lancées</span>
                  <div className="containerButton">
                    <SelectList
                      value={choixTypePromo1}
                      onChange={(e) => filterFonctionPn(e.target.value)}
                    >
                      {allTypePromo.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList>
                    <ButtonClic bg="#5455FE" onClick={()=>navigate("/listes-promotion/2")}>Voir les promotions</ButtonClic>
                  </div>
                </div>
              </CardStatistique>

              <CardStatistique
                colorNbr="#FFA300"
                bgStatus="#E53E3E"
                img={Bloque}
                statut="bloquées"
                nbreTotal={filterPb ? proBloque.length : promoBloquer.length}
                titre="bloquée(s)"
              >
                <div className="header">
                  <span className="titre">Promotions bloquées</span>
                  <div className="containerButton">
                    <SelectList
                      value={choixTypePromo2}
                      onChange={(e) => filterFonctionPb(e.target.value)}
                    >
                      {allTypePromo.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList>
                    <ButtonClic bg="#FFA300" onClick={()=>navigate("/listes-promotion/3")}>Voir les promotions</ButtonClic>
                  </div>
                </div>
              </CardStatistique>

              <CardStatistique
                colorNbr="#FFA300"
                bgStatus="#E53E3E"
                img={Termine}
                statut="terminées"
                nbreTotal={proTermine.length}
                titre="terminée(s)"
              >
                <div className="header">
                  <span className="titre">Promotions terminées</span>
                  <div className="containerButton">
                    <SelectList
                      value={choixTypePromo3}
                      onChange={(e) => filterTermine(e.target.value)}
                    >
                      {allTypePromo.map((tp, index) => (
                        <option key={index} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </SelectList>
                    <ButtonClic bg="#FFA300" onClick={()=>navigate("/listes-promotion/4")}>Voir les promotions</ButtonClic>
                  </div>
                </div>
              </CardStatistique>
            </div>
          )}
        </div>

      </div>
    </PromotionContainer>
  );
};

export default Promotion;
