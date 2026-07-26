import styles from './Historico.module.css'

export function Historico({ historico }) {
  return (
    <div className={styles.container}>
      <h2 className={styles.titulo}>🕒 Log de Atividades</h2>
      
      {historico.length === 0 ? (
        <p className={styles.vazio}>Nenhuma transação ainda.</p>
      ) : (
        <div className={styles.lista}>
          {historico.map((h) => {
            
            const ehSaida = h.tipo.includes('Compra') || h.tipo.includes('Guardou')
            
            return (
              <div 
                key={h.id} 
                className={`${styles.itemTransacao} ${ehSaida ? styles.itemSaida : styles.itemEntrada}`}
              >
                <div className={styles.info}>
                  <span className={styles.tipo}>{h.tipo}</span>
                  {h.detalhes && <span className={styles.detalhes}>{h.detalhes}</span>}
                  <span className={styles.horario}>{h.horario}</span>
                </div>
                
                <span className={`${styles.valor} ${ehSaida ? styles.valorSaida : styles.valorEntrada}`}>
                  {ehSaida ? '-' : '+'} R$ {h.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}