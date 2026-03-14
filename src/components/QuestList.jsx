import { useState } from 'react'

function QuestList({ dayLocked, quests, setQuests }) {

  const [questName, setQuestName] = useState('')
  const [xpValue, setXpValue] = useState(10)
  const [selectedStat, setSelectedStat] = useState('focus')

  function handleAddQuest() {
    if (questName.trim() === '') return
    const newQuest = {
      id: Date.now(),
      name: questName.trim(),
      xp: Number(xpValue),
      stat: selectedStat,
      completed: false
    }
    setQuests([...quests, newQuest])
    setQuestName('')
  }

  function handleToggleQuest(id) {
    if (dayLocked) return
    setQuests(quests.map(quest =>
      quest.id === id
        ? { ...quest, completed: !quest.completed }
        : quest
    ))
  }

  function handleRemoveQuest(id) {
    if (dayLocked) return
    setQuests(quests.filter(q => q.id !== id))
  }

  return (
    <div className="quest-panel">

      <div className="quest-panel-title">◈ DAILY QUESTS</div>

      <div
        className="quest-input-row"
        style={{ display: dayLocked ? 'none' : 'flex' }}
      >
        <input
          className="quest-input"
          type="text"
          placeholder="Enter quest name..."
          value={questName}
          onChange={e => setQuestName(e.target.value)}
        />

        <div className="quest-input-selects">

          <div className="quest-select-wrapper">
            <select
              className="quest-select"
              value={xpValue}
              onChange={e => setXpValue(e.target.value)}
            >
              <option value={10}>+10 XP</option>
              <option value={25}>+25 XP</option>
              <option value={50}>+50 XP</option>
              <option value={100}>+100 XP</option>
            </select>
          </div>

          <div className="quest-select-wrapper">
            <select
              className="quest-select"
              value={selectedStat}
              onChange={e => setSelectedStat(e.target.value)}
            >
              <option value="focus">FOCUS</option>
              <option value="intellect">INTELLECT</option>
              <option value="vitality">VITALITY</option>
              <option value="wealth">WEALTH</option>
            </select>
          </div>

        </div>

        <button className="quest-add-btn" onClick={handleAddQuest}>
          + ADD QUEST
        </button>
      </div>

      <div className="quest-divider" />

      {quests.length === 0
        ? (
          <div className="quest-empty">NO ACTIVE QUESTS</div>
        )
        : (
          quests.map(quest => (
            <div
              key={quest.id}
              className={`quest-item ${quest.completed ? 'completed' : ''}`}
            >
              <input
                className="quest-checkbox"
                type="checkbox"
                checked={quest.completed}
                onChange={() => handleToggleQuest(quest.id)}
              />
              <div className="quest-info">
                <div className="quest-name">{quest.name}</div>
                <div className="quest-tags">
                  <span className="quest-tag">{quest.stat.toUpperCase()}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <div className="quest-xp">+{quest.xp} XP</div>
                <button
                  className="quest-delete-btn"
                  onClick={() => handleRemoveQuest(quest.id)}
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))
        )
      }

    </div>
  )
}

export default QuestList