import React, { Children } from "react";
import { ContainerCard, SelectList, ButtonClic } from "./StyleGlobaux";
import { Check } from "../../assets/components/ImageSVG";

const CardStatistique = ({
  btn,
  titre,
  colorNbr,
  bgStatus,
  img,
  nbreTotal,
  value,
  onChange,
  typeP,
  children
}) => {

  return (
    <ContainerCard>
      {children}

      <div className="body">
        <div className="statistique">
          <div className="nbre" style={{ color: colorNbr }}>
            <span style={{ fontSize: 50 }}>{nbreTotal}</span>

            <span style={{ fontSize: 20 }}>{titre}</span>
          </div>

        </div>

        <img src={img} alt="image statut promo" className="image_card" />
      </div>
    </ContainerCard>
  );
};

export default CardStatistique;
