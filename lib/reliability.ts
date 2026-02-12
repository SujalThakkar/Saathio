/**
 * Reliability score action types
 */
export type ScoreAction =
    | 'ATTENDED'
    | 'NO_SHOW'
    | 'CANCELLED_BEFORE_DEADLINE'
    | 'CANCELLED_AFTER_DEADLINE'
    | 'POSITIVE_FEEDBACK'
    | 'NEGATIVE_FEEDBACK'

/**
 * Score change rules
 */
const SCORE_RULES: Record<ScoreAction, number> = {
    ATTENDED: 5,
    NO_SHOW: -15,
    CANCELLED_BEFORE_DEADLINE: -5,
    CANCELLED_AFTER_DEADLINE: -10,
    POSITIVE_FEEDBACK: 3,
    NEGATIVE_FEEDBACK: -5,
}

/**
 * Calculate new reliability score based on action
 * @param currentScore Current reliability score
 * @param action Action that affects the score
 * @returns New reliability score (clamped between 0 and 100)
 */
export function calculateNewScore(
    currentScore: number,
    action: ScoreAction
): number {
    const change = SCORE_RULES[action]
    const newScore = currentScore + change

    // Clamp between 0 and 100
    return Math.max(0, Math.min(100, newScore))
}

/**
 * Get reliability badge info based on score
 * @param score Reliability score (0-100)
 * @returns Badge info with color, label, and description
 */
export function getReliabilityBadge(score: number): {
    color: string
    bgColor: string
    label: string
    description: string
} {
    if (score >= 90) {
        return {
            color: 'text-green-700',
            bgColor: 'bg-green-100',
            label: 'Highly Reliable',
            description: 'Exceptional commitment and attendance',
        }
    } else if (score >= 70) {
        return {
            color: 'text-yellow-700',
            bgColor: 'bg-yellow-100',
            label: 'Reliable',
            description: 'Good attendance record',
        }
    } else {
        return {
            color: 'text-red-700',
            bgColor: 'bg-red-100',
            label: 'Needs Improvement',
            description: 'Work on building consistency',
        }
    }
}
