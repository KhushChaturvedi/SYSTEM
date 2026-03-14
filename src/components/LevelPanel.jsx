import { calculateLevel, calculateXPProgress, xpRequiredForLevel } from '../utils/xpHelper'

const STATS = [
  { key: 'focus',     label: 'FOCUS',     color: '#3b82f6' },
  { key: 'intellect', label: 'INTELLECT', color: '#7c3aed' },
  { key: 'vitality',  label: 'VITALITY',  color: '#22c55e' },
  { key: 'wealth',    label: 'WEALTH',    color: '#f59e0b' },
]

function LevelPanel({ totalXP, stats, streak }) {

  const level = calculateLevel(totalXP)
  const xpPercent = calculateXPProgress(totalXP)
  const nextLevelXP = xpRequiredForLevel(level + 1)
  const currentLevelXP = xpRequiredForLevel(level)
  const xpDisplay = totalXP - currentLevelXP
  const xpNeeded = nextLevelXP - currentLevelXP

  function getStatPercent(key) {
    return Math.min(100, stats?.[key] || 0)
  }

  return (
    <div className="level-panel">

      <div className="level-row">
        <div>
          <div className="level-label">LEVEL</div>
          <div className="level-number">{level}</div>
        </div>
        <div className="level-title">
          {level < 5  ? 'E-RANK HUNTER'  :
           level < 10 ? 'D-RANK HUNTER'  :
           level < 20 ? 'C-RANK HUNTER'  :
           level < 35 ? 'B-RANK HUNTER'  :
           level < 50 ? 'A-RANK HUNTER'  :
                        'S-RANK HUNTER'  }
        </div>
      </div>

      <div className="xp-bar-wrapper">
        <div className="xp-bar-label-row">
          <span className="xp-bar-label">EXPERIENCE</span>
          <span className="xp-bar-label">{xpDisplay} / {xpNeeded} XP</span>
        </div>
        <div className="xp-bar-track">
          <div
            className="xp-bar-fill"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
      </div>

      <div className="stats-grid">
        {STATS.map(stat => (
          <div
            key={stat.key}
            className="stat-card"
            style={{
              borderLeft: `2px solid ${stat.color}`,
              boxShadow: `inset 2px 0 8px ${stat.color}22`
            }}
          >
            <div className="stat-name">{stat.label}</div>
            <div className="stat-value" style={{ color: stat.color }}>
              {stats?.[stat.key] || 0}
            </div>
            <div className="stat-bar-track">
              <div
                className="stat-bar-fill"
                style={{
                  width: `${getStatPercent(stat.key)}%`,
                  background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)`
                }}
              />
            </div>
          </div>
        ))}

        <div className="stat-card streak">
          <div>
            <div className="stat-name">🔥 CURRENT STREAK</div>
            <div className="stat-value">{streak || 0}</div>
          </div>
          <div className="stat-name">DAYS</div>
        </div>

      </div>

    </div>
  )
}

export default LevelPanel