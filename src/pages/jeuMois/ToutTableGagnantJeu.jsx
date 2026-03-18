//Composant
import { ContainerGeneralTab } from "../../components/DataTable/TableauStyle";

import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Loader from "../../components/loader/LoaderSpecial";

//Composant react-bootstrap

import Table from "react-bootstrap/Table";

import Form from "react-bootstrap/Form";


import React, { useState, useEffect } from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { useParams } from "react-router-dom";

//Composant primereact
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import { SearchInput } from "../../components/globaux/StyleGlobaux";
import searchIcon from "../../assets/components/searchIcon.png";
import { Image } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";
import { getIdFunction, routeListeJeuMois, linkImg, getFunction, routeGetUsers, routeGetOneJeuMois, routeGetGagnantsJeux } from "../../components/mesFonction/Function";
import { ButtonClic } from "../../components/globaux/StyleGlobaux";
import LoaderSpecial from "../../components/loader/LoaderSpecial";




export default function ToutTableGagnantJeu() {
    const navigate = useNavigate();



  const [loading, setLoading] = useState(true);
  const [datafiltre, setDatFiltre] = useState([]);
  const [global, setGlobal] = useState([]);
  const [filtre, setFiltre] = useState("");
  const [titre, setTitre] = useState("");
  const [gain, setGain] = useState("");

  const [changeListe, setChangeListe] = useState(0);
  const [listeGgt, setListeGgt] = useState([]);
  const [listeGgtMois, setListeGgtMois] = useState([]);
  const [listeGgtSemaine, setListeGgtSemaine] = useState([]);
  const [listeGgtJour, setListeGgtJour] = useState([]);

  const [changeListe2, setChangeListe2] = useState(0);
  const [listeGgt2, setListeGgt2] = useState([]);
  const [listeGgtMois2, setListeGgtMois2] = useState([]);
  const [listeGgtSemaine2, setListeGgtSemaine2] = useState([]);
  const [listeGgtJour2, setListeGgtJour2] = useState([]);

  


  //State et fonction du modal d'activation ou de desactivation de compte

  
  const toFiltre = (v)=>{

   

   setFiltre(v)
  if(v !=""){
    switch (changeListe) {
      case 0:
        const objetsFiltres = listeGgt2.filter((objet) => {
          return objet.pseudo.toLowerCase().includes(v.toLowerCase()) || objet.email.toLowerCase().includes(v.toLowerCase());
        });
          setListeGgt(objetsFiltres)
        
        break;
      case 1:
        const objetsFiltres2 = listeGgtMois2.filter((objet) => {
          return objet.pseudo.toLowerCase().includes(v.toLowerCase()) || objet.email.toLowerCase().includes(v.toLowerCase());
        });
          setListeGgtMois(objetsFiltres2)
    
        break;
      case 2:
        const objetsFiltres3 = listeGgtSemaine2.filter((objet) => {
          return objet.pseudo.toLowerCase().includes(v.toLowerCase()) || objet.email.toLowerCase().includes(v.toLowerCase());
        });
          setListeGgtSemaine(objetsFiltres3)
       
        break;
      case 3:
        const objetsFiltres4 = listeGgtJour2.filter((objet) => {
          return objet.pseudo.toLowerCase().includes(v.toLowerCase()) || objet.email.toLowerCase().includes(v.toLowerCase());
        });
          setListeGgtJour(objetsFiltres4)
          
        break;
      default:
        break;
    }

  }else{

    switch (changeListe) {
      case 0:
       
          setListeGgt(listeGgt2)
        break;
      case 1:
        
          setListeGgtMois(listeGgtMois2)
   
        break;
      case 2:
       
          setListeGgtSemaine(listeGgtSemaine)
       
        break;
      case 3:
       
          setListeGgtJour(listeGgtJour2)
    
        break;
      default:
        break;
    }


  }

    
      
  }

  // Fonction pour vérifier si une date est dans le mois en cours
function isInCurrentMonth(date) {
  const currentDate = new Date();
  return date.getMonth() === currentDate.getMonth() && date.getFullYear() === currentDate.getFullYear();
}

// Fonction pour vérifier si une date est dans la semaine en cours
function isInCurrentWeek(date) {
  const currentDate = new Date();
  const currentWeekStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() - currentDate.getDay());
  const currentWeekEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + (6 - currentDate.getDay()));
  return date >= currentWeekStart && date <= currentWeekEnd;
}

// Fonction pour vérifier si une date est dans le jour actuel
function isInCurrentDay(date) {
  const currentDate = new Date();
  return date.getDate() === currentDate.getDate() && date.getMonth() === currentDate.getMonth() && date.getFullYear() === currentDate.getFullYear();
}


  useEffect(() => {
    setLoading(true)
    getFunction(routeGetGagnantsJeux)
    .then((us) => {
   
      const users = us.map((item)=>{
        return {
          id : item.id_user,
          id_jeu : item.id_jeu,
          dat :new Date(item.createdAt)
        }
      })
      const ggt_mois = users.filter(element => isInCurrentMonth(element.dat));

      const ggt_semaine = users.filter(element => isInCurrentWeek(element.dat));

      const ggt_jour = users.filter(element => isInCurrentDay(element.dat));

      getFunction(routeGetUsers)
      .then((us) => {
        
    const liste = (participants)=>{

      if (participants.length > 0) {
        const tab = us.map((item) => {
          const mesJeu = participants.find((res) => item.id_user == res.id );
      
          if (mesJeu) {
                return {...item, id_jeu : mesJeu.id_jeu}
          } else {
            
            return null;
          }  
        });
        const finTab = tab.filter((item)=>(item != null))
        return finTab
        
      } else {
        return [];
      }
     
    }

const listeGene = liste(users)
const listMois = liste(ggt_mois)
const listSemaine = liste(ggt_semaine)
const listJour = liste(ggt_jour)

getFunction(routeListeJeuMois)
      .then((jeux) => {

        const infoUsersJeux =(data)=>{

          if (data.length > 0) {

            const resultat = data.map((item)=>{

              const mesJeu = jeux.find((res) => item.id_jeu == res.id_jeu );

              return {
                ...item, 
                  titre_jeu : mesJeu.titre,
                  gain : mesJeu.gain
                
              }

            })

            return resultat

            
          } else {
            return []
          }


        }


      
        const listeGeneFinal = infoUsersJeux(listeGene)
        const listeMoisFinal = infoUsersJeux(listMois)
        const listeSemaineFinal = infoUsersJeux(listSemaine)
        const listeJourFinal = infoUsersJeux(listJour)

        setListeGgt(listeGeneFinal)
        setListeGgtMois(listeMoisFinal)
        setListeGgtSemaine(listeSemaineFinal)
        setListeGgtJour(listeJourFinal)

        setListeGgt2(listeGeneFinal)
        setListeGgtMois2(listeMoisFinal)
        setListeGgtSemaine2(listeSemaineFinal)
        setListeGgtJour2(listeJourFinal)

        setLoading(false)
      })
      .catch((error) => {
        setLoading(false)
      });




   
     
      })

      
      .catch((error) => {
        setLoading(false)
        console.log(error)
      });

    
  
    
    })
    .catch((error) => {
      setLoading(false)
      console.log(error)
    });

  }, []);

  

  return loading ? (<LoaderSpecial/>)
  :
  (
    <ContainerGeneralTab>
      <div className="container-btn-tout-liste-jeux">
              <ButtonClic
                      bg="#5455FE"
                      onClick={() => setChangeListe(0)}
                    >
                      Tous les gagnants
                    </ButtonClic>
              <ButtonClic
                      bg="#05CD99"
                      onClick={() => setChangeListe(1)}
                    >
                      Gagnants du mois
                    </ButtonClic>
              <ButtonClic
                      bg="#1B2559"
                      onClick={() => setChangeListe(2)}
                    >
                     Gagnants de la semaine
                    </ButtonClic>
              <ButtonClic
                      bg="#e92517"
                      onClick={() => setChangeListe(3)}
                    >
                     Gagnants du jour
                    </ButtonClic>
              </div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container fluid>
          
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <div className="search_container" style={{}}>
              <Image src={searchIcon} width="25px" height="25px" />
        <SearchInput type="text" value={filtre} onChange={(v)=>toFiltre(v.target.value)} />
        <p style={{
          fontSize : 15, 
          fontWeight : "800",
          marginLeft: 15,
        }}>{titre}</p>
          </div>
            </Nav>

            <Form className="d-flex">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginRight: "16px",
                  paddingBottom:"8px"
                }}
              >
                
              </div>
             
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginRight: "16px",
                  paddingBottom:"8px"
                }}
              >
                
              </div>
             
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Tableau */}
      {/* {loading ? <Loader />: */}
      <Table className="table-responsive">
       
        <thead>
          <tr>
            <th></th>
            <th>ID</th>
            <th>Photo</th>
            <th>Pseudo</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Jeux</th>
            <th>Gain</th>
          </tr>
        </thead>
        <tbody>
          {
         
        changeListe == 0 ? 
          listeGgt.map((item, index) => {
          
            return (
              <tr key={index}>
                <td></td>
                
                <td>{item.id_user}</td>
                <td><Image src={linkImg+item.img} alt="photo gagnant jeu" 
                width={45}
                height={45}
                /></td>
                <td>{item.pseudo}</td>
                <td>{item.email}</td>
                <td>{item.tel}</td>
                <td>{item.titre_jeu}</td>
                <td>{item.gain}</td>
              </tr>
            );
          })
          
          :
          changeListe == 1 ?
          listeGgtMois.map((item, index) => {
          
            return (
              <tr key={index}>
                <td></td>
                
                <td>{item.id_user}</td>
                <td><Image src={linkImg+item.img} alt="photo gagnant jeu" 
                width={45}
                height={45}
                /></td>
                <td>{item.pseudo}</td>
                <td>{item.email}</td>
                <td>{item.tel}</td>
                <td>{item.titre_jeu}</td>
                <td>{item.gain}</td>
              </tr>
            );
          })
          :
          changeListe == 2 ?
          listeGgtSemaine.map((item, index) => {
          
            return (
              <tr key={index}>
                <td></td>
                
                <td>{item.id_user}</td>
                <td><Image src={linkImg+item.img} alt="photo gagnant jeu" 
                width={45}
                height={45}
                /></td>
                <td>{item.pseudo}</td>
                <td>{item.email}</td>
                <td>{item.tel}</td>
                <td>{item.titre_jeu}</td>
                <td>{item.gain}</td>
              </tr>
            );
          })
          :
          listeGgtJour.map((item, index) => {
          
            return (
              <tr key={index}>
                <td></td>
                
                <td>{item.id_user}</td>
                <td><Image src={linkImg+item.img} alt="photo gagnant jeu" 
                width={45}
                height={45}
                /></td>
                <td>{item.pseudo}</td>
                <td>{item.email}</td>
                <td>{item.tel}</td>
                <td>{item.titre_jeu}</td>
                <td>{item.gain}</td>
              </tr>
            );
          })
          }
        </tbody>
      </Table>


    </ContainerGeneralTab>
  );
}
