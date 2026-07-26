import { useState } from 'react'
import styles from './Cofrinho.module.css' // Importa o CSS que você acabou de criar

export function Cofrinho({ saldoCofrinho, movimentarCofrinho }) {
  const [valorDigitado, setValorDigitado] = useState('')

  const lidarComEnvio = (tipo) => {
    const valor = parseFloat(valorDigitado)
    if (isNaN(valor) || valor <= 0) return
    movimentarCofrinho(tipo, valor)
    setValorDigitado('')
  }

  return (
    <div className={styles.container}>
      <h2>🐷 Meu Cofrinho</h2>
      <h1 className={styles.saldo}>R$ {saldoCofrinho.toFixed(2)}</h1>
      
      <input 
        type="number" 
        value={valorDigitado} 
        placeholder="Valor R$"
        onChange={(e) => setValorDigitado(e.target.value)}
        className={styles.inputValor}
      /> 
      
      <br />
      
      <button onClick={() => lidarComEnvio('GUARDAR')} className={styles.btnGuardar}>
        Guardar
      </button>
      <button onClick={() => lidarComEnvio('RETIRAR')} className={styles.btnRetirar}>
        Retirar
      </button>
    </div>
  )
}