import './App.css'
import About from './assets/components/about'
import Layout from './assets/components/layout'
import img from './assets/components/img/OIP.jpg'

function App() {
  return (
    <>
      <Layout />
      <main>
        <img src={img} alt="Profile" className="profile-image" />
  
      </main>
    </>
  )
}

export default App
