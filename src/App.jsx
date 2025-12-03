import { useState, useEffect } from 'react'
import axios from 'axios'

// Importações de estilo
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css' // <--- AQUI ESTÁ A MÁGICA QUE LIGA O CSS NOVO

function App() {
  const [tarefas, setTarefas] = useState([])
  const [novaTarefa, setNovaTarefa] = useState('')
  const API_JAVA = 'http://localhost:8080/tasks'

  useEffect(() => {
    carregarTarefas()
  }, [])

  const carregarTarefas = async () => {
    try {
      const resposta = await axios.get(API_JAVA)
      setTarefas(resposta.data)
    } catch (erro) {
      console.error("Erro ao conectar:", erro)
    }
  }

  const adicionar = async () => {
    if (!novaTarefa) return
    await axios.post(API_JAVA, { descricao: novaTarefa, concluida: false })
    setNovaTarefa('')
    carregarTarefas()
  }

  const deletar = async (id) => {
    await axios.delete(`${API_JAVA}/${id}`)
    carregarTarefas()
  }

  return (
    // Removemos o "container" do Bootstrap aqui para o CSS controlar o centro
    <div className="cartao-wrapper p-3"> 
      
      <div className="card cartao-tarefas p-4">
        <div className="card-body">
          <h2 className="text-center mb-4 titulo-principal">Minhas Tarefas 🚀</h2>
          
          <div className="input-group mb-4">
            <input 
              type="text" 
              className="form-control form-control-lg"
              placeholder="O que vamos fazer hoje?" 
              value={novaTarefa}
              onChange={(e) => setNovaTarefa(e.target.value)}
            />
            <button className="btn btn-adicionar btn-lg" onClick={adicionar}>Adicionar</button>
          </div>

          <ul className="list-group list-group-flush">
            {tarefas.map(tarefa => (
              <li key={tarefa.id} className="list-group-item d-flex justify-content-between align-items-center shadow-sm">
                <span style={{fontSize: '1.1rem'}}>{tarefa.descricao}</span>
                <button className="btn btn-outline-danger btn-sm rounded-pill" onClick={() => deletar(tarefa.id)}>
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  )
}

export default App