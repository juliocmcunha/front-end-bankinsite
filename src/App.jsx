import { useState } from 'react'
import { ativosDisponiveis } from './data/ativos'
import { Cofrinho } from './components/Cofrinho'
import { Investimentos } from './components/Investimentos'
import { Historico } from './components/Historico'
import './index.css' 

function App() {
  const [abaAtiva, setAbaAtiva] = useState('extrato')
  const [saldoGeral, setSaldoGeral] = useState(1000)
  const [saldoCofrinho, setSaldoCofrinho] = useState(0)
  const [portfolio, setPortfolio] = useState({})
  const [historico, setHistorico] = useState([])

  const registrarTransacao = (tipo, valor, detalhes = "") => {
    const nova = {
      id: Date.now(), tipo, valor, detalhes,
      horario: new Date().toLocaleTimeString('pt-BR')
    }
    setHistorico([nova, ...historico])
  }

  const movimentarCofrinho = (tipo, valor) => {
    if (tipo === 'GUARDAR') {
      if (valor > saldoGeral) return alert("Saldo insuficiente!")
      setSaldoGeral(saldoGeral - valor)
      setSaldoCofrinho(saldoCofrinho + valor)
      registrarTransacao('Guardou no Cofrinho', valor)
    } else {
      if (valor > saldoCofrinho) return alert("Cofrinho possui menos que isso!")
      setSaldoCofrinho(saldoCofrinho - valor)
      setSaldoGeral(saldoGeral + valor)
      registrarTransacao('Retirou do Cofrinho', valor)
    }
  }

  const negociarAtivo = (ativo, operacao, qtd) => {
    const custoTotal = ativo.preco * qtd
    const posseAtual = portfolio[ativo.id] || 0

    if (operacao === 'COMPRAR') {
      if (custoTotal > saldoGeral) return alert("Saldo em conta insuficiente!")
      setSaldoGeral(saldoGeral - custoTotal)
      setPortfolio({ ...portfolio, [ativo.id]: posseAtual + qtd })
      registrarTransacao('Compra de Ativo', custoTotal, `${qtd}x ${ativo.id}`)
    } else {
      if (qtd > posseAtual) return alert("Você não possui essa quantidade para vender!")
      setSaldoGeral(saldoGeral + custoTotal)
      setPortfolio({ ...portfolio, [ativo.id]: posseAtual - qtd })
      registrarTransacao('Venda de Ativo', custoTotal, `${qtd}x ${ativo.id}`)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>DevBank 💰</h1>
        <p>
          Conta: <strong className="saldo-destaque">R$ {saldoGeral.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
        </p>
      </header>

      <nav className="app-nav">
        {['extrato', 'cofrinho', 'investimentos', 'historico'].map(aba => (
          <button 
            key={aba} 
            onClick={() => setAbaAtiva(aba)} 
            className={`nav-button ${abaAtiva === aba ? 'nav-button-active' : ''}`}
          >
            {aba}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {abaAtiva === 'extrato' && (
          <div className="extrato-container">
            <h2>📄 Extrato Geral</h2>
            <p>Seu saldo total disponível em conta corrente é de <strong>R$ {saldoGeral.toFixed(2)}</strong></p>
          </div>
        )}

        {abaAtiva === 'cofrinho' && (
          <Cofrinho saldoCofrinho={saldoCofrinho} movimentarCofrinho={movimentarCofrinho} />
        )}

        {abaAtiva === 'investimentos' && (
          <Investimentos ativos={ativosDisponiveis} portfolio={portfolio} negociarAtivo={negociarAtivo} />
        )}

        {abaAtiva === 'historico' && (
          <Historico historico={historico} />
        )}
      </main>
    </div>
  )
}

export default App