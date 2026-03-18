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
import { getIdFunction, routeVerifyTirageJeu, linkImg, getFunction, routeGetUsers, routeGetOneJeuMois } from "../../components/mesFonction/Function";




export default function TableGagnantJeu() {
    const navigate = useNavigate();
  const { id } = useParams();



  const [loading, setLoading] = useState(true);
  const [datafiltre, setDatFiltre] = useState([]);
  const [global, setGlobal] = useState([]);
  const [filtre, setFiltre] = useState("");
  const [titre, setTitre] = useState("");
  const [gain, setGain] = useState("");

  


  //State et fonction du modal d'activation ou de desactivation de compte

  
  const toFiltre = (v)=>{
   setFiltre(v)
  if(v !=""){
    const objetsFiltres = global.filter((objet) => {
      return objet.pseudo.toLowerCase().includes(v.toLowerCase());
    });
      setDatFiltre(objetsFiltres)

  }else{
    setDatFiltre(global)
  }

    
      
  }

  useEffect(() => {

    getIdFunction(routeVerifyTirageJeu, id)
    .then((us) => {
   
      const users = us.map((item)=>{
        return {
          id : item.id_user
        }
      })
      
      getFunction(routeGetUsers)
      .then((us) => {
        
        const ggt = us.map((item) => {
          const mesJeu = users.find((res) => item.id_user == res.id );
        
          if (mesJeu) {
                return item
          } else {
            
            return null;
          }  
        });

        const finTab = ggt.filter((item)=>(item != null))

      // console.log("finTab", finTab)

      getIdFunction(routeGetOneJeuMois, id)
      .then((us) => {
      
       const gain = us.gain / users.length

setGain(gain)
setTitre(us.titre)
setDatFiltre(finTab)
setGlobal(finTab)

      })
      .catch((error) => {
        
      });
     
      })

      
      .catch((error) => {
        
        console.log(error)
      });

    
  
    
    })
    .catch((error) => {

      console.log(error)
    });

  }, []);

  

  return (
    <ContainerGeneralTab>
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
            <th>Gain</th>
          </tr>
        </thead>
        <tbody>
          {
         

          datafiltre.map((item, index) => {
          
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
                <td>{gain}</td>
              </tr>
            );
          })
          
          
         
          
          }
        </tbody>
      </Table>


    </ContainerGeneralTab>
  );
}
