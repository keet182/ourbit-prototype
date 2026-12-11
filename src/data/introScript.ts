// Script for the "Ask for intro" flow with Morgan (all fake).
// Copy comes from the Figma frames "Ask Priya for intro", "Requests sent" and "Messages: Morgan replied".

/** How long each stage lasts before the next one happens (milliseconds). Change these to speed the demo up or down. */
export const FORWARD_DELAY_MS = 4000 // Priya forwards your note to Morgan
export const ACCEPT_DELAY_MS = 4000 // Morgan accepts and becomes a 1st-degree connection
export const REPLY_DELAY_MS = 1200 // Morgan "types" before each reply

export const INTRO_PERSON_ID = 'p2' // Morgan Tate
export const INTRO_VIA_ID = 'priya' // the mutual connection who forwards the intro

export const NOTE_TO_PRIYA =
  "Hi Priya, I'm moving from animation into product design and saw you worked with Morgan at Northwind. Would you be open to introducing us?"
export const NOTE_TO_MORGAN =
  "Hi Morgan, I'm an animator exploring product design. Your onboarding case study stuck with me, and I'd be grateful for 15 minutes to hear how you made the move."

/** Morgan's first message, shown the moment the intro is accepted. */
export const OPENING = { text: 'Hi Kaitlyn, Priya passed along your note. Happy to connect!', time: '10:42 am' }

/**
 * What you send in the chat, one message at a time. The composer is pre-filled with the next one.
 * `reply` is what Morgan answers after that message (none after the last two, as in the design).
 */
export const SCRIPT: { me: string; time: string; reply?: { text: string; time: string } }[] = [
  {
    me: "Thanks so much, Morgan! I'm an animator moving into product design, and your onboarding case study stuck with me. Would you have 15 minutes this week to share how you made the move?",
    time: '2:15 pm',
    reply: { text: 'Absolutely. Does Thursday at 2pm work?', time: '11:03 am' },
  },
  { me: "Thursday at 2 works great. I'll send a calendar invite.", time: '2:15 pm' },
  { me: 'Thanks again to Priya for the intro.', time: '2:15 pm' },
]

// ---- Add to network (direct request, no mutual connection) ----
export const NETWORK_ACCEPT_DELAY_MS = 5000 // Morgan accepts your request

export const NETWORK_OPENING = { text: 'Hi Kaitlyn, thanks for the request. Happy to connect!', time: '10:42 am' }

/** Same idea as SCRIPT, for a conversation that started from Add to network (no intro to thank Priya for). */
export const SCRIPT_NETWORK: typeof SCRIPT = [
  SCRIPT[0],
  SCRIPT[1],
  { me: 'Looking forward to it!', time: '2:15 pm' },
]

/** How long the "Morgan accepted" banner stays on screen. */
export const BANNER_MS = 6000
