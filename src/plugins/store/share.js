/** Modifier settings as a short string for share links. Only changed values are sent. */

// Same ranges as the sliders, so that an edited link cannot set a value that breaks a run.
const LIMITS = {
  speed: [0.5, 2.5],
  advertisetime: [0, 2000],
  greatSize: [0.25, 5],
  goodSize: [0.25, 2],
  frequency: [1000, 20_000],
  gentime: [10_000, 200_000],
  healtime: [8000, 60_000],
  hyperfocusStacksMax: [1, 20],
  dstime: [1000, 10_000],
  glyphduration: [1000, 30_000],
  glyphbasesize: [15, 90],
  wiggleDuration: [2000, 60_000],
  wiggleGreat: [1, 30],
  wiggleGood: [0, 40],
}
const TOGGLES = ['continuous', 'goodZone']
const SOUND = /^advertise_0[1-4]$/

/** Bring a saved value back inside its slider, for when a range has shrunk. */
export function clampModifiers (modifiers) {
  for (const [key, [min, max]] of Object.entries(LIMITS)) {
    modifiers[key] = Math.min(max, Math.max(min, modifiers[key]))
  }
}

export function encodeModifiers (modifiers, defaults) {
  return Object.keys(defaults)
    .filter(key => (key in LIMITS || key === 'advertise' || TOGGLES.includes(key)) && modifiers[key] !== defaults[key])
    .map(key => `${key}:${modifiers[key]}`)
    .join(',')
}

/** The complete set the sender had: defaults plus every valid value in the string. */
export function decodeModifiers (text, defaults) {
  const result = { ...defaults }
  for (const part of text.split(',')) {
    const [key, value] = part.split(':')
    if (key === 'advertise' && SOUND.test(value)) {
      result.advertise = value
    } else if (TOGGLES.includes(key) && (value === 'true' || value === 'false')) {
      result[key] = value === 'true'
    } else if (Object.hasOwn(LIMITS, key) && value && Number.isFinite(Number(value))) {
      const [min, max] = LIMITS[key]
      result[key] = Math.min(max, Math.max(min, Number(value)))
    }
  }
  return result
}
