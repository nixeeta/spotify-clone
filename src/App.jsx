import './index.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Content from './components/Content';

function App() {

  return (
    <di className='flex flex-col h-screen bg-black'>
      <div>
        <Navbar />
      </div>
      <div className='flex flex-1'>
        <div>
          <Sidebar />
        </div>
        <div>
          <Content />
        </div>
      </div>
    </di>
  )
}

export default App