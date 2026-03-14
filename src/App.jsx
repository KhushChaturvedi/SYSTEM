import './App.css'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import LevelPanel from './components/LevelPanel'
import QuestList from './components/QuestList'
import HunterLaws from './components/HunterLaws'
import CompleteDayButton from './components/CompleteDayButton'

function App() {

  // Instead of starting with 0, we check localStorage first.
  // localStorage.getItem('totalXP') looks for saved data on the device.
  // If it finds it, JSON.parse converts it from text back to a number.
  // If nothing is saved yet, we use 0 as the starting value.
  const [totalXP, setTotalXP] = useState(() => {
    const saved = localStorage.getItem('totalXP')
    return saved ? JSON.parse(saved) : 0
  })

  // Same pattern for stats — load from device or start fresh
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('stats')
    return saved ? JSON.parse(saved) : {
      focus:     0,
      intellect: 0,
      vitality:  0,
      wealth:    0,
    }
  })

  // Load streak from device or start at 0
  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('streak')
    return saved ? JSON.parse(saved) : 0
  })

  // Load dayLocked from device or start as false
  const [dayLocked, setDayLocked] = useState(() => {
    const saved = localStorage.getItem('dayLocked')
    return saved ? JSON.parse(saved) : false
  })

  // Load quests from device or start with empty list
  const [quests, setQuests] = useState(() => {
    const saved = localStorage.getItem('quests')
    return saved ? JSON.parse(saved) : []
  })

  // This runs every time totalXP changes and saves it to the device.
  // JSON.stringify converts the number to text so localStorage can store it.
  useEffect(() => {
    localStorage.setItem('totalXP', JSON.stringify(totalXP))
  }, [totalXP])

  // Saves stats to device every time stats changes
  useEffect(() => {
    localStorage.setItem('stats', JSON.stringify(stats))
  }, [stats])

  // Saves streak to device every time streak changes
  useEffect(() => {
    localStorage.setItem('streak', JSON.stringify(streak))
  }, [streak])

  // Saves dayLocked to device every time it changes
  useEffect(() => {
    localStorage.setItem('dayLocked', JSON.stringify(dayLocked))
  }, [dayLocked])

  // Saves quests to device every time the list changes
  useEffect(() => {
    localStorage.setItem('quests', JSON.stringify(quests))
  }, [quests])

  // This runs once when the app loads and checks if it is a new day.
  // If the last saved date is different from today, we reset the day.
  useEffect(() => {

    // Get today's date as a simple string like "2026-3-14"
    const today = new Date().toDateString()

    // Check what date was saved last time the app was used
    const lastDate = localStorage.getItem('lastDate')

    // If the saved date is different from today, it's a new day
    if (lastDate && lastDate !== today) {

      // Unlock the day so new quests can be added
      setDayLocked(false)

      // Clear the quest list for the fresh day
      setQuests([])

      // Clear quests from localStorage too
      localStorage.setItem('quests', JSON.stringify([]))
      localStorage.setItem('dayLocked', JSON.stringify(false))
    }

    // Save today's date so tomorrow we can detect the day change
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