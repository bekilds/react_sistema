import { useState } from 'react';

function Botao() {
    const [contador , setContador] = useState(0)
    const estiloBotao = {margin: '0 10px'}

  return (
    <>
    <p>Valor: {contador}</p>
    <button onClick ={() => setContador(contador + 1)}>Aumentar</button>
    <button onClick ={() => setContador(contador - 1)}>diminuir</button>
    <button onClick ={() => setContador(0)}>resetar</button>
    </>
  );
}

export default Botao;