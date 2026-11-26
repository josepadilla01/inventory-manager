import './HomePage.css'
import Sidebar from '../sidebar/Sidebar'

const HomePage = () => {
  return (
    <main className="home-page">
      <header className="home-page__header">
        <h1>Inventory System</h1>
      </header>
      <div className="home-page__layout">
        <Sidebar />
        <section className="home-page__content" aria-label="Page content" />
      </div>
    </main>
  )
}

export default HomePage