import { useState } from 'react'
import styles from './Investimentos.module.css' 

export function Investimentos({ ativos, portfolio, negociarAtivo }) {
  const [qtdInvestir, setQtdInvestir] = useState({})

  const lidarNegociacao = (ativo, operacao) => {
    const qtd = parseFloat(qtdInvestir[ativo.id] || 0)
    if (qtd <= 0) return
    negociarAtivo(ativo, operacao, qtd)
    setQtdInvestir({ ...qtdInvestir, [ativo.id]: '' })
  }

  const LinhaInvestimento = ({ ativo }) => (
    <div className={styles.linhaAtivo}>
      <div className={styles.infoAtivo}>
        <span className={styles.ticker}>{ativo.id}</span>
        <span className={styles.preco}>R$ {ativo.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
      </div>
      
      <div className={styles.posseAtivo}>
        <span>Possui: <strong>{portfolio[ativo.id] || 0}</strong></span>
      </div>
      
      <div className={styles.controles}>
        <input 
          type="number" 
          placeholder="Qtd" 
          value={qtdInvestir[ativo.id] || ''}
          onChange={(e) => setQtdInvestir({ ...qtdInvestir, [ativo.id]: e.target.value })}
          className={styles.inputQtd}
        />
        <button onClick={() => lidarNegociacao(ativo, 'COMPRAR')} className={styles.btnComprar} title="Comprar Ativo">
          C
        </button>
        <button onClick={() => lidarNegociacao(ativo, 'VENDER')} className={styles.btnVender} title="Vender Ativo">
          V
        </button>
      </div>
    </div>
  )

  return (
    <div className={styles.container}>
      <h2 className={styles.titulo}>📈 Painel de Investimentos</h2>
      
      <section className={styles.secaoAtivos}>
        <h3 className={styles.subtitulo}>📊 Ações</h3>
        {ativos.acoes.map(a => <LinhaInvestimento key={a.id} ativo={a} />)}
      </section>

      <section className={styles.secaoAtivos}>
        <h3 className={styles.subtitulo}>🏢 FIIs (Fundos Imobiliários)</h3>
        {ativos.fiis.map(a => <LinhaInvestimento key={a.id} ativo={a} />)}
      </section>

      <section className={styles.secaoAtivos}>
        <h3 className={styles.subtitulo}>🏦 CDB (Renda Fixa)</h3>
        <p className={styles.textoInformativo}>Rendimento estável de 110% do CDI ao ano.</p>
        <p className={styles.textoInformativo} style={{ fontSize: '0.85rem', color: '#888' }}>*Investimentos automáticos via saldo em conta.</p>
      </section>

      <section className={styles.secaoAtivos}>
        <h3 className={styles.subtitulo}>₿ Criptomoedas</h3>
        {ativos.cripto.map(a => <LinhaInvestimento key={a.id} ativo={a} />)}
      </section>
    </div>
  )
}