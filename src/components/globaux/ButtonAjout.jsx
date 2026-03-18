import React from 'react'
import { ContainerButtonAjout } from './StyleGlobaux'
import { Plus } from '../../assets/components/ImageSVG'

const ButtonAjout = ({onClick, title}) => {
  return (
    <ContainerButtonAjout onClick={onClick}>
        <Plus/>
      <span>{title}</span>
    </ContainerButtonAjout>
  )
}

export default ButtonAjout