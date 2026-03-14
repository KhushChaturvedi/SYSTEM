import './App.css'
import { useState } from 'react'
import Header from './components/Header'
import LevelPanel from './components/LevelPanel'
import QuestList from './components/QuestList'
import HunterLaws from './components/HunterLaws'
import CompleteDayButton from './components/CompleteDayButton'

function App() {

  const [totalXP, setTotalXP] = useState(0)
  const [stats, setStats] = useState({
    focus:     0,
    intellect: 0,
    vitality:  0,
    wealth:    0,
  })
  const [streak, setStreak] = useState(0)
  const [dayLocked, setDayLocked] = useState(false)
  const [quests, setQuests] = useState([])

  function handleCompleteDay() {
    const completedQuests = quests.filter(q => q.completed)
    const xpEarned = completedQuests.reduce((sum, q) => sum + q.xp, 0)
    const newStats = { ...stats }
    completedQuests.forEach(q => {
      if (newStats[q.stat] !== undefined) {
        newStats[q.stat] = Math.min(100, newStats[q.stat] + 5)
      }
    })
    setTotalXP(prev => prev + xpEarned)
    setStats(newStats)
    setStreak(prev => prev + 1)
    setDayLocked(true)
  }

  return (
    <div className="app">
      <Header />
      <LevelPanel totalXP={totalXP} stats={stats} streak={streak} />
      <QuestList dayLocked={dayLocked} quests={quests} setQuests={setQuests} />
      <HunterLaws />
      <CompleteDayButton
        quests={quests}
        onCompleteDay={handleCompleteDay}
        dayLocked={dayLocked}
      />
    </div>
  )
}

export default App