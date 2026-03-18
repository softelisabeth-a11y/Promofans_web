import {useEffect, useState } from 'react'
import { GloblaStyles } from './Theme/GobalStyle';
//Composants
import Connexion from "./pages/connexion/ConnexionAdmin";
import 'bootstrap/dist/css/bootstrap.min.css';
import TousCompte from "./components/compte/TousCompte"
import Tableau from "./components/DataTable/Tableau"
import GeneralCompte from './components/differentCompte/GeneralCompte';
import DashGeneral from './pages/Compte/DashGeneral';
import DashCompteUser from './pages/Compte/DashCompteUser';
import TypeCompteUser from './pages/Compte/TypeCompteUser';
import Promotion from './pages/promotion/Promotion';
import ListePromo from './pages/promotion/ListePromo';
import JeuMois from './pages/jeuMois/JeuMois';
import ListeJeuMois from './pages/jeuMois/ListeJeuMois';
// import Deconnexion from './pages/connexion/Deconnexion';
import AjoutJeux from './pages/jeu/ajoutJeux';
import ListeGagnantJeu from './pages/jeuMois/ListeGagnantJeu';
import Acces from './pages/acces/Acces';
import ListeGagnantPromo from './pages/jeuMois/ListeGagnantPromo';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getIdFunction, routeGetOneUser } from './components/mesFonction/Function';
import SelectionGgt from './pages/Compte/SelectionGgt'
import ToutListeGagnantJeu from './pages/jeuMois/ToutListeGagnantJeu';

//Notification container et son css
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import 'localStorage'

const controle = (route, id)=>{
  
  getIdFunction(route, id)
  .then((us) => {
    setId_user(localStorage.getItem("id_user"))  
  })
  .catch((error) => {
    
    // console.log(error)
  });
}

function App() {
    const [id_user,setId_user] = useState("");
    // const [id_user,setId_user] = useState(localStorage.getItem("id_user"));
    const [loader,setLoader] = useState(false);
    // if (id_user !== undefined){const [id_user,setId_user] = useState(null) }
    useEffect(() => {
        // setId_user(localStorage.getItem("id_user"))
        controle(routeGetOneUser, localStorage.getItem("id_user"))
        setLoader(false)

        document.addEventListener("wheel", function(event){
            if(document.activeElement.type === "number" )
            {
                document.activeElement.blur();
            }
        });
    }, [id_user]);

  return !loader && (
  
    <BrowserRouter>
    <ToastContainer/>
    <GloblaStyles />
      <Routes>
        <Route path="/" element={<Connexion />} />
          {id_user !== null ? (
              <>
              <Route path="/accueil" element={<DashCompteUser />} />
              <Route path="/compte" element={<TypeCompteUser />} />
              <Route path="compte-detail/:id" element={<DashGeneral />} />
              <Route path="/selection-gagnants/:id" element={<SelectionGgt />} />
              <Route path="/jeu" element={<AjoutJeux />} />
              <Route path="/promotion" element={<Promotion />} />
              <Route path="listes-promotion/:id" element={<ListePromo />} />
              <Route path="/jeuMois" element={<JeuMois />} />
              <Route path="/liste-jeu-mois/:id" element={<ListeJeuMois />} />
              <Route path="/jeuMois/listeGagnantJeu/:id" element={<ListeGagnantJeu />} />
              <Route path="/jeuMois/listeGagnantPromo/:id" element={<ListeGagnantPromo />} />
              <Route path="/tout-les-gagnants-jeux" element={<ToutListeGagnantJeu />} />
              <Route path="/acces" element={<Acces />} />
              </>
          ) : (
              // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
              <Route path="*" element={<Navigate to="/" />} />
          )}
      </Routes>


    </BrowserRouter>
    
  )
}

export default App
