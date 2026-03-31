
function Sidebar() {
    return ( 
    <aside className='hidden md:block bg-gray-300'>
    <header className="flex flex-row">
      <img src={logo} alt="imagem da logo" />
      <h1>Aluno Online</h1>
    </header>
    <Menu />
    </aside>
    );
}

export default Sidebar;