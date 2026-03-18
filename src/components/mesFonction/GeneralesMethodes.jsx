import axios from "axios";
import { useState } from "react";
import moment from "moment";

export const CRUD = {
  GetUser() {
    return axios
      .get("http://localhost:3200/promofans/recuperation_user")
      .then((res) => res.data.data)
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  GetJeu() {
    return axios
      .get("http://localhost:3200/promofans/recuperation_jeux")
      .then((res) => res.data.data)
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  GetPromotion() {
    return axios
      .get("http://localhost:3200/promofans/recuperation_promotion")
      .then((res) => res.data.data)
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  UpdateEtatUser(id_user, etat) {
    return axios
      .put(`http://localhost:3200/promofans/etatUser/${id_user}`, {
        etat_cpt: etat,
      })
      .then((res) => {
        return res.data.message;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  UpdateStatutJeu(id_jeu, statut) {
    return axios
      .put(`http://localhost:3200/promofans/bloquer_jeu/${id_jeu}`, {
        statut,
      })
      .then((res) => {
        return res.data.message;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  UpdateAll(id_jeu, donnee, route) {
    return axios
      .put(`http://localhost:3200/${route}/${id_jeu}`, donnee)
      .then((res) => {
        return res.data.message;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  LancerJeu(id_jeu, etat, route) {
    // const startDate = moment().format("DD/MM/YYYY h:mm:ss");
    // const endDate = moment().add(1, "months").format("DD/MM/YYYY h:mm:ss");
  
    // let endDate
    // Obtenez la date actuelle
// Obtenez la date actuelle
const dateActuelle = new Date();

// Ajoutez un mois
dateActuelle.setMonth(dateActuelle.getMonth() + 1);

// Convertissez la date en une chaîne de caractères au format ISO
const dateFin = dateActuelle.toISOString().slice(0, 19).replace('T', ' ');

const infoLancement = {
  etat,
  debut: new Date().toISOString().slice(0, 19).replace('T', ' '),
  fin: dateFin
};

// Insérez infoLancement dans votre base de données ici

    // const infoLancement = {
    //   etat,
    //   debut: new Date().toISOString().slice(0, 19).replace('T', ' '),
    //   fin: dateActuelle.toISOString().slice(0, 19).replace('T', ' ')
    // };
    return axios
      .put(`http://localhost:3200/${route}/${id_jeu}`, infoLancement)
      .then((res) => {
        return res.data;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  DeleteUser(id_user) {
    return axios
      .delete(`http://localhost:3200/promofans/deletUser/${id_user}`)
      .then((res) => {
        return res.data.message;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  DeleteAll(id_jeu, route) {
    return axios
      .delete(`http://localhost:3200/${route}/${id_jeu}`)
      .then((res) => {
        return res.data.message;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  AjoutAll(data_login, route) {
    return axios
      // .post(`http://localhost:3000/${route}`, data_login)
      .post(`http://localhost:3200/${route}`, data_login)
      .then((ajout) => {
        return ajout.data.message;
      })
      .catch((error) => {
        throw error.response.data.message;
      });
  },
  async AllUser() {
    try {
      const user = await this.GetUser();
      return user;
    } catch (error) {
      throw error;
    }
  },
  async AllJeu() {
    try {
      const jeux = await this.GetJeu();
      return jeux;
    } catch (error) {
      throw error;
    }
  },
  async AllPromotion() {
    try {
      const jeux = await this.GetPromotion();
      return jeux;
    } catch (error) {
      throw error;
    }
  },
};

