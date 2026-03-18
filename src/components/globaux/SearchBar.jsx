import React from "react";
import { ContainerSearchBar } from "./StyleGlobaux";
import { SearchInput,Option,SelectList } from "./StyleGlobaux";
import { Image } from "./StyleGlobaux";
import leftOut from "../../assets/components/leftOut.png";
import searchIcon from "../../assets/components/searchIcon.png";
import ButtonAjout from "./ButtonAjout";

const SearchBar = ({ titleBtn, onClickRetour, onClick, data, filterListe, id }) => {
  const search = (typ, value) => {
    filterListe(typ, value);
  };

  return (
    <ContainerSearchBar>
      <div className="retour" onClick={onClickRetour} style={{cursor: 'pointer'}}>
        <Image src={leftOut} width="25px" height="25px" />
        <span className="retour_text">Retour</span>
      </div>

      <div className="search_container">
        <SearchInput
          placeholder="Rechercher"
          onChange={(v) => search("inp", v.target.value)}
        />
        <Image src={searchIcon} width="25px" height="25px" />
      </div>

      <SelectList
        search
        width="218px"
        height="47px"
        onChange={(v) => search("sel", v.target.value)}
      >
           <Option value="tous">Tous</Option>
        {data.map((item,index) => (
          <Option key={index} value={item.id_tp_promo}>{item.lib_tp_promo}</Option>
        ))}
      </SelectList>
      { 
     id == 2 &&
      <ButtonAjout title="Ajouter nouvelle promotion" onClick={onClick}/>
}
    </ContainerSearchBar>
  );
};


export default SearchBar;

export const SearchBarJeu = ({ titleBtn, onClick, value,value1, onChange,onChange1,onClick1, id }) => {
  return (
    <ContainerSearchBar>
      <div className="retour" style={{cursor: 'pointer'}}>
        <Image src={leftOut} width="25px" height="25px"  />
        <span className="retour_text" onClick={onClick}>
          Retour
        </span>
      </div>

      <div className="search_container">
        <SearchInput type="text"   placeholder="Rechercher" value={value} onChange={onChange} />
        <Image src={searchIcon} width="25px" height="25px" />
      </div>

      {/* <SelectList search width="218px" height="47px" value={value1} onChange={onChange1}>
        <option value="Tous">Promotion non lancées</option>
      </SelectList> */}

     { 
     id == 2 &&
     <ButtonAjout
        title="Ajouter Un Nouveau Jeu"
        onClick={onClick1}
      />}
    </ContainerSearchBar>
  );
};
