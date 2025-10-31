import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import { Home } from './pages/Home'

// Import original games
import BarterSystem from './components/g5/m1/BarterSystem'
import CoinTradingGame from './components/g5/m1/CoinTradingGame'
import IndianNotesLab from './components/g5/m1/IndianNotesLab'
import UpiPayment from './components/g5/m1/UpiPayment'
import RbiSimulation from './components/g5/m1/RbiSimulation'
import StartupTycoonJr from './components/g5/m1/StartupTycoonJr'

// Import story system
import StoryWrapper from './components/story/StoryWrapper'
import TestStoryIntegration from './components/story/TestStoryIntegration'

// Import character and celebration components
import CharacterCreator from './components/character/CharacterCreator'
import { CharacterProvider } from './components/character/CharacterContext'
import { SoundManager } from './components/celebrations/SoundManager'
import { PointsDisplayManager } from './components/ui/PointsDisplay'

// Story-wrapped game components
const BarterSystemWithStory = () => (
  <StoryWrapper gameId="barterSystem">
    <BarterSystem />
  </StoryWrapper>
)

const CoinTradingWithStory = () => (
  <StoryWrapper gameId="coinTrading">
    <CoinTradingGame />
  </StoryWrapper>
)

const IndianNotesWithStory = () => (
  <StoryWrapper gameId="indianNotesLab">
    <IndianNotesLab />
  </StoryWrapper>
)

const UpiPaymentWithStory = () => (
  <StoryWrapper gameId="upiPayment">
    <UpiPayment />
  </StoryWrapper>
)

const RbiSimulationWithStory = () => (
  <StoryWrapper gameId="rbiSimulation">
    <RbiSimulation />
  </StoryWrapper>
)

const StartupTycoonWithStory = () => (
  <StoryWrapper gameId="startupTycoon">
    <StartupTycoonJr />
  </StoryWrapper>
)

function App() {
  const [count, setCount] = useState(0)

  return (
    //<SoundManager>
      <CharacterProvider>
        <Router>
          <Routes>
            <Route path='/' element={<CharacterCreator/>} />
            <Route path='/home' element={<Home/>} />
            
            {/* Story-wrapped games */}
            <Route path='/test-story' element={<TestStoryIntegration/>} />
            <Route path='/barter-system' element={<BarterSystemWithStory/>} />
            <Route path='/coin-trading' element={<CoinTradingWithStory/>} />
            <Route path='/indian-notes' element={<IndianNotesWithStory/>} />
            <Route path='/upi-payment' element={<UpiPaymentWithStory/>} />
            <Route path='/rbi-simulation' element={<RbiSimulationWithStory/>} />
            <Route path='/startup-tycoon-jr' element={<StartupTycoonWithStory/>} />
          </Routes>
          
          {/* Global components */}
          <PointsDisplayManager />
        </Router>
      </CharacterProvider>
    //</SoundManager>
  )
}

export default App