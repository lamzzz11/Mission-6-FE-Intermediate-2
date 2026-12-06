import { useEffect, useState } from 'react'

const videos = (from, count) => Array.from({ length: count }, (_, index) => ({ id: 'video-' + (from + index), kind: 'video' }))

// Three "Introduction to HR" sections, 16 modules in total, as in the Figma sidebar.
export const SECTIONS = [
  { title: 'Introduction to HR', modules: [{ id: 'pretest', kind: 'pretest' }, ...videos(0, 5), { id: 'summary-0', kind: 'summary' }, { id: 'quiz', kind: 'quiz' }, { id: 'exam', kind: 'exam' }] },
  { title: 'Introduction to HR', modules: [...videos(5, 3), { id: 'summary-1', kind: 'summary' }] },
  { title: 'Introduction to HR', modules: [...videos(8, 2), { id: 'summary-2', kind: 'summary' }] },
]
export const MODULE_IDS = SECTIONS.flatMap((section) => section.modules.map((module) => module.id))
export const VIDEO_COUNT = MODULE_IDS.filter((id) => id.startsWith('video-')).length
export const SUMMARY_COUNT = MODULE_IDS.filter((id) => id.startsWith('summary-')).length
export const PASSING_SCORE = 80

const PROGRESS_EVENT = 'videobelajar:progress'
const progressKey = (courseId) => 'videobelajar-progress-' + courseId

function readResult(mode, courseId) {
  try {
    const stored = JSON.parse(localStorage.getItem('videobelajar-result-' + mode + '-' + courseId) || 'null')
    return Number.isInteger(stored?.score) ? stored.score : null
  } catch {
    return null
  }
}

export function readDoneModules(courseId) {
  let visited = []
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey(courseId)) || '[]')
    // Older saves used 'summary' for the first section's summary.
    if (Array.isArray(stored)) visited = stored.map((id) => id === 'summary' ? 'summary-0' : id).filter((id) => MODULE_IDS.includes(id))
  } catch {
    // Start from zero when storage is unavailable.
  }
  const done = new Set(visited)
  if (readResult('Pretest', courseId) !== null) done.add('pretest')
  if (readResult('Quiz', courseId) >= PASSING_SCORE) done.add('quiz')
  if (readResult('UjianAkhir', courseId) >= PASSING_SCORE) done.add('exam')
  return done
}

export function markModuleDone(courseId, id) {
  const done = readDoneModules(courseId)
  if (done.has(id)) return
  done.add(id)
  try {
    localStorage.setItem(progressKey(courseId), JSON.stringify([...done]))
  } catch {
    // Progress still updates on screen for this visit.
  }
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: courseId }))
}

export function useDoneModules(courseId) {
  const [done, setDone] = useState(() => readDoneModules(courseId))

  useEffect(() => {
    setDone(readDoneModules(courseId))
    const handleProgress = (event) => {
      if (event.detail === courseId) setDone(readDoneModules(courseId))
    }
    window.addEventListener(PROGRESS_EVENT, handleProgress)
    return () => window.removeEventListener(PROGRESS_EVENT, handleProgress)
  }, [courseId])

  return done
}
