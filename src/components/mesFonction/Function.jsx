import axios from 'axios';
// routes 

// const sequelize = new Sequelize('vxwfzxmb_promo', 'vxwfzxmb_promoall', 'A@zerty#2023',

// http://localhost:3200
// https://webpromo.letesarl.com
// http://localhost:3200

export const linkImg = "http://localhost:3200/file/"

export const routeGetUsers ="http://localhost:3200/promofans/recuperation_user"

export const routeGetOneUsers ="http://localhost:3200/promofans/one_user"

export const routeTypeTirage ="http://localhost:3200/promofans/recuperation_type_tirage"

export const routeTypePromo ="http://localhost:3200/promofans/recuperation_type_promotion"

export const routeListePromo = "http://localhost:3200/promofans/liste_promtions";

export const routeListe_participants = "http://localhost:3200/promofans/liste_participants"; 

export const route_choix_gagnant_promo = "http://localhost:3200/promofans/gagnants_promo"; 

export const routeOnePromo = "http://localhost:3200/promofans/one_promo";

export const routeCreatePromo = "http://localhost:3200/promofans/promotion";

export const routeUpdatePromo = "http://localhost:3200/promofans/update_promo"; 

export const routeDeletePromo = "http://localhost:3200/promofans/delete_promo"; 

export const routeListeJeuMois = "http://localhost:3200/promofans/recuperation_jeux"; 

export const routeGetOneJeuMois = "http://localhost:3200/promofans/one_jeu"; 

export const routeUpdateJeuMois = "http://localhost:3200/promofans/modification_jeu"; 

export const routeVerifyTirageJeu = "http://localhost:3200/promofans/gagnants_jeu"; 

export const routeGetGagnantsJeux = "http://localhost:3200/promofans/gagnants_jeux"; 

export const routeTirageJeu = "http://localhost:3200/promofans/tirage_jeu"; 

export const routeTirageJeuManuel = "http://localhost:3200/promofans/tirage_jeu_manuel"; 


export const routeGetOneUser = "http://localhost:3200/promofans/one_user"; 

export const routeUpdateUser = "http://localhost:3200/promofans/update_user"; 

export const routeUpdateUserByAdmin = "http://localhost:3200/promofans/updateSolde_user_by_admin"; 

export const routeGetAdmins = "http://localhost:3200/promofans/admins"; 

export const routeCreateAdmin = "http://localhost:3200/promofans/create_admin"; 

export const routeDeleteAdmin = "http://localhost:3200/promofans/delete_admin"; 

export const routeUpdateAdmin = "http://localhost:3200/promofans/update_admin"; 

export const routeDesactiveAdmin = "http://localhost:3200/promofans/desactive_admin"; 

export const routeGetModules = "http://localhost:3200/promofans/modules"; 

export const routeGetOneAcces = "http://localhost:3200/promofans/one_acces"; 

export const routeCreateAcces = "http://localhost:3200/promofans/create_acces"; 

export const routeGetNotifActive = "http://localhost:3200/promofans/notifications_active"

export const routeGetNotif = "http://localhost:3200/promofans/notifications"

export const routeDeactiveNotif = "http://localhost:3200/promofans/update_notification"



// ----------------fonction de créaction de users ------------
export const createFunction = async (route, data) => {
return new Promise(async (resolve, reject)=>{
        await axios
            .post(route, data)

            .then((res) => {
                // resolve(res);
                resolve(res.data);
            })
            // .catch((error) => reject(error));
            .catch((error) => reject(error));

        })
    };
      
      
//  récupération type de tirage 
export const getFunction = async (route) => {

    return new Promise((resolve, reject) => {
        axios
          .get(route)
            .then((response) => {
                resolve(response.data.data)
            })
            .catch((error) => reject(error.response))
})
}

// -----------------fonction de récupération par id ---------------- 
  
export const getIdFunction = async (route, id) => {
    return new Promise(async (resolve, reject)=>{
          await axios
                .get(route+"/"+id)
    
                .then((res) => {
                    resolve(res.data.data);
    
                })
                .catch((error) => reject(error.response));
    
            })
        };

// -----------------fonction de récupération par id ---------------- 
  
export const UpdateFunction = async (route, id, data) => {
  return new Promise(async (resolve, reject)=>{
        await axios
              .put(route+"/"+id, data)
  
              .then((res) => {
                  resolve(res.data.data);
  
              })
              .catch((error) => reject(error.response.data));
  
          })
      };

// -----------------fonction de récupération par id ---------------- 
  
export const DesactiveFunction = async (route) => {
    return new Promise(async (resolve, reject)=>{
          await axios
                .put(route)
    
                .then((res) => {
                    resolve(res.data.data);
    
                })
                .catch((error) => reject(error.response.data));
    
            })
        };

// -----------------fonction de suppression par id ---------------- 
  
export const deleteFunction = async (route, id) => {
  return new Promise(async (resolve, reject)=>{
        await axios
              .delete(route+"/"+id)
  
              .then((res) => {
                  resolve(res.data.data);
  
              })
              .catch((error) => reject(error.response.data));
  
          })
      };

      // -----------------fonction de double delete par id ---------------- 
  
export const doubleDeleteFunction = async (route, id1, id2) => {
    return new Promise(async (resolve, reject)=>{
          await axios
                .delete(route+"/"+id1+"/"+id2)
    
                .then((res) => {
                    resolve(res.data.message);
    
                })
                .catch((error) => reject(error.response.data));
    
            })
        };
           
// Focntion d'ajout de compte 
export const verifyUsers = async (insert, pwd2) => {
    
    const control = insert.pwd
   
       const vide = insert.pseudo !="" &&
                    insert.email !="" && 
                    insert.tel !="" && 
                    insert.pwd !="" && 
                    insert.adresse != ""
                    // insert.id_typC !="" && 
                    // insert.id_py !=""
    if (vide) {
   
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   
        if(!emailRegex.test(insert.email)){
   
            return "Adresse email non valide" 
        }else{
   
            if (pwd2 == control) {
   
                return "success"
            }else{

                return "Les mots passe ne correspondent pas "
   
            }
   
        }
   
   }else{
 
        return "Renseignez tous les champs." 
   }  
};


export const verifyAdmin = async (insert, pwd2) => {
    
    const control = insert.pwd
   
       const vide = insert.email !="" && 
                    insert.tel !="" && 
                    insert.pwd !="" && 
                    insert.typeAdmin !=""
                   
    if (vide) {
   
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   
    if(!emailRegex.test(insert.email)){
   
     
     
     return "Adresse email non valide" 
    }else{
   
     if (pwd2 == control) {
   
       
        return "success"
   }else{

   return "Les mots passe ne correspondent pas "
   
   }
   
    }
   
   }else{
 

     return "Renseignez tous les champs." 
   }  
     };
   
     // fonction de créaction de users 
   export const createUser = async (insert) => {
     return new Promise(async (resolve, reject)=>{
           await axios
           .post("http://localhost:3200/promofans/user", insert)
           // .post("http://192.168.100.15:3000/promofans/user", insert)
     
                 .then((res) => {
                     resolve(res.data.data);
     
                 })
                 .catch((error) => reject(error.response));
     
             })
         };

   export const handleLogout = () => {
    // Efface le token JWT du local storage
    localStorage.removeItem('id_user');
    // Redirige l'utilisateur vers la page de connexion ou ailleurs
    window.location.replace('/'); // Vous pouvez rediriger l'utilisateur vers la page de connexion
   };
