import logo from './assets/learn.svg'
import avatar from './assets/avatar.svg'

function App() {
  return <div className="flex flex-col md:flex-col md:flex-row"> 
   <aside className='hidden md:block bg-gray-300'>
    <header>
      <img src={logo} alt="imagem da logo" />
      <h1>Olá, Aluno</h1>
    </header>
    <nav>
      <ul>
        <li>Dashboard</li>
        <li>Notas</li>
        <li>Faltas</li>
        <li>Boletos</li>
        <li>Requerimentos</li>
        <li>Sair</li>
      </ul>
    </nav>
   </aside>
   <main>
    <header>
      <h1>Olá, Aluno</h1>
      <img src={avatar} alt="imagem do avatar" />
    </header>
    <h2>Bem-vindo ao portal do aluno</h2>
    <section>
      <article></article>
      <h3>Mural de avisos</h3>
      <ul>
        <li>Incrição para o projeto de exetensão</li>
        <li>Eleição para representante de turma</li>
        <li></li>
      </ul>
      <article></article>
      <h3>Calendário acadêmico</h3>
      <ul>
        <li></li>
        <li></li>
        <li></li>
      </ul>
      <article></article>
      <h3>Minhas Diciplinas</h3>
      <ul>
        <li>Construção de Frontend</li>
        <li></li>
        <li></li>
      </ul>
    </section>
   </main>
  </div>
}

export default App;