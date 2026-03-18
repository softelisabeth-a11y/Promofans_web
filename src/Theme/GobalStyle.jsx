import { createGlobalStyle } from "styled-components";

export const GloblaStyles = createGlobalStyle`
    /* Global styles */
*,
h1,
h2,
h3,
h4,
h5,
h6,
p,
span {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Roboto','Montserrat',  sans-serif;
}
body {
    background-color :#FBFBFB ;
    font-family:'Roboto', 'Montserrat', sans-serif;
    padding:0;
    margin: 0;
}

/* CSS to hide the number input controls */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type="number"] {
  -moz-appearance: textfield;
}


:root {  
    /*------------ COLORS ---------------*/
--primary-color:#5455FE;
--secondary-color:#FFA300;
--primary-white:#FFF;
--primary-black:#1B2559;
--primary-green:#05CD99;
--primary-red:#E53E3E;

--primary-cendre:#DFDFDF;
--primary-verte:#00972F;
--primary-color1:#CD0C8A;
--primary-arrirePlan:#E0E0E0;
}
`
