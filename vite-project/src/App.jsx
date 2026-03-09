import './App.css'
import Header from './assets/components/Header.jsx'
import Footer from './assets/components/Footer.jsx'  
import Botao from './Botao.jsx'
import Prato from './Prato.jsx'
function App() {
 

  return (
 <>
 <Header></Header>
 <div>
  <h1>Olá, mundo React</h1>
  <p>editando o App.jsx</p>
 </div>
 <div>
  <h2>testando novos elementos</h2>
  <Botao></Botao>
  <Prato></Prato>
 </div>
 
 <Footer></Footer>

  </>

  )
}

export default App
