import './App.css'

function App() {
  return (
    <div className="main-wrapper">
      <div className="grid-layout-container">
        
        {/* Header Section: Name and Surname Components */}
        <header className="row-wrapper blue-outline">
          <div className="box-item sidebar-peach"></div>
          <div className="box-item name-component">Reden</div>
          <div className="box-item name-component">Lobo</div>
          <div className="box-item sidebar-peach"></div>
        </header>

        {/* Main Body Section: Asymmetric Grid */}
        <main className="body-grid">
          <div className="box-item large-red"></div>
          <div className="stack-column">
            <div className="box-item stack-red"></div>
            <div className="box-item stack-red"></div>
          </div>
        </main>

        {/* Footer Section: Subj Code and Section Components */}
        <footer className="row-wrapper blue-outline">
          <div className="box-item sidebar-purple"></div>
          <div className="box-item info-component">C-PEITEL3</div>
          <div className="box-item info-component">IT3B</div>
          <div className="box-item sidebar-purple"></div>
        </footer>

      </div>
    </div>
  )
}

export default App