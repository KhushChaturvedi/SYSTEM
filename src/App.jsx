import './App.css'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import LevelPanel from './components/LevelPanel'
import QuestList from './components/QuestList'
import HunterLaws from './components/HunterLaws'
import CompleteDayButton from './components/CompleteDayButton'

function App() {

  const [totalXP, setTotalXP] = useState(() => {
    const saved = localStorage.getItem('totalXP')
    return saved ? JSON.parse(saved) : 0
  })

  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('stats')
    return saved ? JSON.parse(saved) : {
      focus:     0,
      intellect: 0,
      vitality:  0,
      wealth:    0,
    }
  })

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('streak')
    return saved ? JSON.parse(saved) : 0
  })

  const [dayLocked, setDayLocked] = useState(() => {
    const saved = localStorage.getItem('dayLocked')
    return saved ? JSON.parse(saved) : false
  })

  const [quests, setQuests] = useState(() => {
    const saved = localStorage.getItem('quests')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('totalXP', JSON.stringify(totalXP))
  }, [totalXP])

  useEffect(() => {
    localStorage.setItem('stats', JSON.stringify(stats))
  }, [stats])

  useEffect(() => {
    localStorage.setItem('streak', JSON.stringify(streak))
  }, [streak])

  useEffect(() => {
    localStorage.setItem('dayLocked', JSON.stringify(dayLocked))
  }, [dayLocked])

  useEffect(() => {
    localStorage.setItem('quests', JSON.stringify(quests))
  }, [quests])

  useEffect(() => {

    const today = new Date().toDateString()
    const lastDate = localStorage.getItem('lastDate')

    if (lastDate && lastDate !== today) {

      // Only reset the completed status of each quest, never remove them
      setQuests(prev => prev.map(q => ({ ...q, completed: false })))

      // Unlock the day
      setDayLocked(false)
      localStorage.setItem('dayLocked', JSON.stringify(false))
    }

    localStorage.setItem('lastDate', today)

  }, [])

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