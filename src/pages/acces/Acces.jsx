import React, {useEffect, useState} from "react";

//Style
import {
  ContainerDashbord,
  GeneralMenu,
  ComposantsDashbord,
} from "./StyleAcces";

import NavBarHorizontal from "../../components/Menue/NavBarHorizontal";
import NavBarVertical from "../../components/Menue/NavBarVertical";
import HeaderResponsive from "../../components/Menue/HeaderResponsive";
import { useParams } from "react-router-dom";
import leftOut from "../../assets/components/leftOut.png"
import { Image } from "../../components/globaux/StyleGlobaux";
import { SelectList, Option } from "../../components/globaux/StyleGlobaux";
import { useNavigate } from "react-router-dom";
import { getFunction, routeGetAdmins, routeGetModules, getIdFunction, routeGetOneAcces, UpdateFunction,routeCreateAcces } from "../../components/mesFonction/Function";
import LoaderSp from "../../components/loader/LoaderSpecial";
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';
import { ButtonClic } from "../../components/globaux/StyleGlobaux";
import { toast } from "react-toastify";

const Acces = () => {

  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(true);
  const [listeAdmin, setListeAdmin] = useState([]);
  const [modules, setModules] = useState([]);
  const [gestAcces, setGestAcces] = useState([]);
  const [intergestAcces, setInterGestAcces] = useState([]);
  const [acces, setAcces] = useState([]);
  const [affTab, setAffTab] = useState(false);
  const [id_admin, setId_admin] = useState(false);



  const navigate = useNavigate();
  let tabAcces =[]
  let cmpt = 0

  const changeAdmin = (id)=>{
    setId_admin(id)
    getIdFunction(routeGetOneAcces, id)
    .then((us) => {
      const retour = intergestAcces.map((item) => {
        const mesAcces = us.find((acces) => item.id_menu === acces.id_menu);
      
        if (mesAcces) {
          item.id_admin = mesAcces.id_admin;
          item.etat = true;
        } else {
          
          item.id_admin = us[0].id_admin; 
          item.etat = false;
        }
      
        return item;
      });
              
      setGestAcces(retour)
      setAcces(retour)
      setAffTab(true)
    })
    .catch((error) => {
      setAffTab(error.message)
      // console.log("error", error.message)
      const rsul = intergestAcces.map((item)=>{
        return {
                id_menu : item.id_menu, 
                id_admin : id,
                etat : false
        }
      })
      setGestAcces(rsul)
      setAcces(rsul)
    });
  }


  const changeAcces = (id_menu, value)=>{
    const objetTrouve = gestAcces.find(objet => objet.id_menu == id_menu);
    const currentObj = { ...objetTrouve, etat: value }
    const autre = gestAcces.filter(objet => objet.id_menu != id_menu);
    const tabFinal = [...autre, currentObj]
    setGestAcces(tabFinal)
    setAcces(tabFinal)
  }

  const createAcces = (route, id, data)=>{
    setLoading(false)

    const tab = data.filter(objet => objet.etat == true);

    // const formData = new FormData();
    // formData.append("acces", JSON.stringify(tab));

    const objt = {
        acces : tab
    }

    UpdateFunction(route, id, objt)
    .then((us) => {
      toast.success("Les accès ont bien été modifiés.", {
        position: toast.POSITION.TOP_RIGHT,
      });
      setAffTab(false)
      setReloading(!reloading)
      setLoading(false)
    })
    .catch((error) => {
      console.log("error", error)
      toast.error(error, {
        position: toast.POSITION.TOP_RIGHT,
      });
      setLoading(false)
    });
  }  

  useEffect(() => {
    
    setLoading(true)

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
      const resul = r.map((item)=>{
          return{
            id_menu : item.id_menu,
            lib : item.lib,
            id_admin : 0,
            etat : false
          }
      })
      setInterGestAcces(resul)
    })
    .catch((error) => {
      console.log("error", error);
      setLoading(false)
    });
     
  }, [reloading]);

  return loading ?  <LoaderSp/>

  :
  
  (
    <ContainerDashbord>
      <HeaderResponsive/>
      <GeneralMenu>
        <NavBarHorizontal/>
      </GeneralMenu>
      <ComposantsDashbord>
        
        <NavBarVertical titre="droit d'accès"/>

        <div className="components_container" >
          <div className="container_retour" onClick={()=>navigate("/compte")}>
            <Image src={leftOut} width={30} height={30}/>
            <span className="retour_text">Retour</span>
          </div>

          <div className="container_body">
            <SelectList
              width="85%"
              height="48px"
              onChange={(v)=>{changeAdmin(v.target.value)}}
              style={{marginBottom: 10, color: "black"}}
            >
              <Option value="">Choisir l'adminitrateur</Option>
              {
                listeAdmin.map((item)=>(
                  <Option value={item.id_admin}>{item.email}</Option>
                ))
              }
            </SelectList>

            <div className="container_tableau">

              {
                // affTab ? 
                id_admin ? 
                  <>
                    <Table bordered hover>
                      <thead>
                        <tr>
                          <th>Modules</th>
                          <th>Accès</th>
                        </tr>
                      </thead>
                      <tbody>
                        {modules.map((item) => (
                          <tr key={item.id}>
                            <td>{item.lib}</td>
                            <td>
                              {acces.map((accesItem) => {
                                if (item.id_menu === accesItem.id_menu) {
                                  return (
                                    <Form.Check
                                      key={accesItem.id}
                                      size={20}
                                      name="group1"
                                      type="checkbox"
                                      checked={accesItem.etat}
                                      onChange={(e) => changeAcces(item.id_menu, e.target.checked)}
                                    />
                                  );
                                }
                                return null; // Remarquez que nous devons retourner quelque chose même pour les éléments qui ne correspondent pas
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>

                    <ButtonClic
                      bg="#5455FE"
                      width="40%"
                      onClick={() =>createAcces(routeCreateAcces, id_admin, gestAcces)}
                    >
                      Valider
                    </ButtonClic>
                  </>
                :

                  " "
              }
            </div> 
          </div> 
        </div>
      </ComposantsDashbord>
    </ContainerDashbord>
  );
};

export default Acces;
