import './Sidebar.css'

const navigationOptions = [
  'Dashboard',
  'Products',
  'Categories',
  'Suppliers',
  'Stock Movements',
  'Reports',
  'Settings',
]

const Sidebar = () => {
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <h2 className="sidebar__heading">Navigation</h2>
      <ul className="sidebar__options">
        {navigationOptions.map((option) => (
          <li key={option}>
            <a href="#">{option}</a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
