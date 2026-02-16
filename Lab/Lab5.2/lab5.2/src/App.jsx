
import { Children } from 'react'
import './App.css'

const Layout=({children})=>{
  return(
    <div className='app-container'>
      <nav>Navbar</nav>
      {children}
      <footer>Footer</footer>
    </div>
  )
}


export default Layout
