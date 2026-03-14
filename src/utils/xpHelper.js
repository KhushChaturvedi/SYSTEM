export function calculateLevel(totalXP) {
    let level = 1

    while(totalXP >= xpRequiredForLevel(level + 1)) {
        level += 1
    }

    return level
}

export function xpRequiredForLevel(level){
    return 100 * (level - 1) ** 2
}

export function calculateXPProgress(totalXP){
    const level = calculateLevel(totalXP)

    const calculateLevelXP = xpRequiredForLevel(level)
}