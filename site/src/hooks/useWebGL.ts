import { useState } from 'react'

function detect() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'))
  } catch {
    return false
  }
}

export const useWebGL = () => useState(detect)[0]
