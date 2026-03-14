import { useState } from 'react'

function CompleteDayButton({ quests, onCompleteDay, dayLocked }) {

  const [confirming, setConfirming] = useState(false)

  const completedQuests = quests.filter(q => q.completed)
  const totalXPEarned = completedQuests.reduce((sum, q) => sum + q.xp, 0)

  function handleFirstClick() {
    if (dayLocked) return
    setConfirming(true)
  }

  function handleConfirm() {
    onCompleteDay()
    setConfirming(false)
  }

  function handleCancel() {
    setConfirming(false)
  }

  if (dayLocked) {
    return (
      <div className="complete-day-wrapper">
        <div className="day-locked-msg">✦ DAY COMPLETE — WELL DONE, HUNTER ✦</div>
      </div>
    )
  }

  if (confirming) {
    return (
      <div className="complete-day-wrapper">
        <div className="confirm-text">
          Complete day with {completedQuests.length} quests and +{totalXPEarned} XP?
        </div>
        <div className="confirm-buttons">
          <button className="confirm-btn yes" onClick={handleConfirm}>CONFIRM</button>
          <button className="confirm-btn no" onClick={handleCancel}>CANCEL</button>
        </div>
      </div>
    )
  }

  return (
    <div className="complete-day-wrapper">
      <button className="complete-day-btn" onClick={handleFirstClick}>
        ✦ COMPLETE DAY
      </button>
    </div>
  )
}

export default CompleteDayButton