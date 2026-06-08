const SIZE_UNITS = ['B', 'KB', 'MB', 'GB']

export function formatSize(bytes) {
  if (!bytes) return '0 B'
  let unitIndex = 0
  let size = bytes
  while (size >= 1024 && unitIndex < SIZE_UNITS.length - 1) {
    size /= 1024
    unitIndex++
  }
  return `${size.toFixed(1)} ${SIZE_UNITS[unitIndex]}`
}

export function formatTime(time) {
  if (!time) return '-'
  return time.replace('T', ' ').slice(0, 19)
}