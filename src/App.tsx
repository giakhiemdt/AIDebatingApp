import './App.css'
import { MainLayout } from './layouts/MainLayout'
import HomePage from './pages/Home/HomePage'

function App() {
  return (
    <MainLayout title="AI Debating App" subTitle="Frontend scaffold">
      <HomePage />
    </MainLayout>
  )
}

export default App
