import './style.css'

// import Button  from "./components/button/index.js";

// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'


// import { setupCounter } from './counter.js'
import Header from "./components/header/index.js";

document.querySelector('#app').innerHTML = `
  <div>

    
    ${Header()}
    
    
  </div>
  
`

setupCounter(document.querySelector('#counter'))
