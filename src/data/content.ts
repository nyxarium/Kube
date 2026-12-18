// All editable copy, prices and lists live here.
export const brand = { name: 'Kube', tagline: 'Flip. Focus. Finish.', sub: 'Distraction-Free Smart Pomodoro Cube' }
export const prices = { student: 899, retail: 1199 }
export const peso = (n: number) => `₱${n.toLocaleString('en-PH')}`

export const nav: [string, string][] = [
  ['How It Works', '#how'], ['Specs', '#specs'], ['Compare', '#compare'], ['Roadmap', '#roadmap'], ['Pricing', '#pricing'],
]

export type Face = { id: string; label: string; desc: string; mins: number }
export const faces: Face[] = [
  { id: 'focus', label: '25m Focus', desc: 'Pomodoro Focus', mins: 25 },
  { id: 'break', label: '5m Break', desc: 'Short Break', mins: 5 },
  { id: 'reset', label: '15m Reset', desc: 'Long Break', mins: 15 },
  { id: 'deep', label: '50m Deep Work', desc: 'Deep Work', mins: 50 },
  { id: 'standby', label: 'Standby', desc: 'Standby / Pause', mins: 0 },
]

export const cubeFaces: [string, string][] = [
  ['25m', 'Pomodoro Focus'], ['5m', 'Short Break'], ['15m', 'Long Break'], ['50m', 'Deep Work'],
  ['30m', 'Custom / Study Sprint'], ['Logo', 'Standby / Pause (battery-saving sleep mode)'],
]

export const steps: [string, string][] = [
  ['Flip to choose', 'Rotate Kube to the preset face you want.'],
  ['Auto-start', 'The MPU-6050 orientation sensor detects the face and starts the timer.'],
  ['Stay focused', 'The orange ring counts down while your phone stays put.'],
  ['Take a break', 'A gentle buzzer chimes when the session ends.'],
]

export const specs: [string, string][] = [
  ['Dimensions', '65 mm × 65 mm × 65 mm, palm-sized matte off-white cube'],
  ['Enclosure', '3D-printed PLA+ / PETG, recyclable filament, printed on-demand'],
  ['Microcontroller', 'ESP32 (dual-core, built-in Wi-Fi & Bluetooth)'],
  ['Motion sensor', 'MPU-6050 6-axis accelerometer & gyroscope'],
  ['Display', '1.28" GC9A01 circular color IPS LCD, 240 × 240 px, orange-vermilion progress ring'],
  ['Audio', 'Built-in piezo buzzer, gentle end-of-session chime'],
  ['Power', 'Internal 3.7V Li-Po via USB-C, about 5–7 days of typical timer use'],
]

export const compareCols = ['Kube', 'Smartphone Timer', 'Ordinary Digital Timer']
export const compareRows: [string, boolean, boolean, boolean][] = [
  ['Zero Phone Distractions', true, false, true],
  ['Flip-to-Start Interaction', true, false, false],
  ['Visual Countdown Ring', true, true, false],
  ['Cordless Rechargeable Battery', true, true, false],
  ['Minimalist Desk Aesthetic', true, false, false],
]

export const sdgs: [string, string, string][] = [
  ['SDG 3', 'Good Health & Well-being', 'Reduces digital burnout and doomscrolling.'],
  ['SDG 4', 'Quality Education', 'Helps students build consistent study habits.'],
  ['SDG 9', 'Industry, Innovation & Infrastructure', 'Accessible embedded IoT hardware.'],
  ['SDG 12', 'Responsible Consumption & Production', 'On-demand 3D printing minimizes deadstock waste.'],
]

export const boxItems = ['Kube device', 'USB-C cable', 'Quick-Start Guide']

export const quickStart = [
  'Charge Kube over USB-C (about 2 hours).',
  'Rotate the cube to the preset face you want. The countdown starts on its own.',
  'Focus until the ring finishes, then take a break when the chime sounds.',
]

export const faq: [string, string][] = [
  ['How long does Kube take to charge?', 'About 2 hours over USB-C.'],
  ['How long does the battery last?', 'Roughly 5–7 days of typical timer use on a single charge. The logo face puts Kube into a battery-saving sleep mode.'],
  ['How does flip-to-start work?', 'The MPU-6050 sensor detects which face is up. Rotate Kube to the preset you want and the countdown starts automatically. Rotate to the logo face to pause or sleep.'],
  ['When does Kube Link launch?', 'Kube Link is a planned future update and is not part of the current version. There is no release date yet.'],
]
