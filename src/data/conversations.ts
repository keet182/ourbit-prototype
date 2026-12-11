// Past conversations with 1st-degree connections (all fake), shown in the Messages tab.
// Newest first. `from: 'me'` is Kaitlyn. Consecutive messages from one person are shown in one block.

export interface PastMessage {
  from: 'me' | 'them'
  text: string
  time: string
}
export interface PastDay {
  /** "NOV 14" */
  label: string
  messages: PastMessage[]
}
export interface Conversation {
  id: string
  initials: string
  name: string
  role: string
  /** Shown in the list. */
  date: string
  days: PastDay[]
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'leo',
    initials: 'LM',
    name: 'Leo Marchetti',
    role: 'Junior UI designer @ Brightloop',
    date: 'DEC 1',
    days: [
      {
        label: 'NOV 21',
        messages: [
          { from: 'me', text: 'Hey Leo! Congrats on the Spark Habit launch. The check-in animation is so satisfying.', time: '4:12 pm' },
          { from: 'them', text: 'Thank you!! That one took us about six rounds of easing curves. I kept thinking of you, honestly. Animators are the only people who get why it matters.', time: '4:40 pm' },
          { from: 'them', text: 'Are you still thinking about moving into product design?', time: '4:41 pm' },
          { from: 'me', text: 'Yes, working on a case study now. Mostly motion-heavy prototypes so far, so I need to show more of the research side.', time: '5:03 pm' },
        ],
      },
      {
        label: 'DEC 1',
        messages: [
          { from: 'them', text: 'Random thing: we just opened a UI designer role on the team. It’s more mid-level than what you’re aiming for, but worth a look. I can walk you through how the team works if you want.', time: '10:18 am' },
          { from: 'me', text: 'I saw it! I’m a bit under-experienced for it, but I’d love to hear how the design team is set up. Are you free for a call this week?', time: '11:02 am' },
          { from: 'them', text: 'Thursday afternoon works. I’ll send you a time.', time: '11:15 am' },
        ],
      },
    ],
  },
  {
    id: 'priya',
    initials: 'PK',
    name: 'Priya Kapoor',
    role: 'Marketing coordinator @ Northwind Labs',
    date: 'NOV 30',
    days: [
      {
        label: 'NOV 14',
        messages: [
          { from: 'them', text: 'Hi Kaitlyn! It was so good to see you at the open studio on Friday. Your onboarding prototype was a crowd favourite.', time: '9:30 am' },
          { from: 'me', text: 'Thanks Priya, that means a lot. I was nervous about showing something so unfinished.', time: '9:52 am' },
          { from: 'them', text: 'Unfinished is the point of an open studio! A few of our designers asked who made it.', time: '9:55 am' },
        ],
      },
      {
        label: 'NOV 30',
        messages: [
          { from: 'them', text: 'Heads up: we just posted a junior product designer role. Small team, lots of room to learn. It sounded like you.', time: '1:20 pm' },
          { from: 'me', text: 'Oh wow, thank you for thinking of me! Is there anything I should know before I apply?', time: '1:48 pm' },
          { from: 'them', text: 'Show your process, not just final screens. They love seeing the messy middle. And mention me when you apply so they can match the referral.', time: '2:05 pm' },
          { from: 'me', text: 'Will do. I owe you a coffee!', time: '2:11 pm' },
        ],
      },
    ],
  },
  {
    id: 'dana',
    initials: 'DO',
    name: 'Dana Okafor',
    role: 'Junior animator @ Studio GiGi',
    date: 'NOV 27',
    days: [
      {
        label: 'NOV 26',
        messages: [
          { from: 'me', text: 'Dana! How’s life at GiGi? I heard Moth Hours is in full swing.', time: '6:45 pm' },
          { from: 'them', text: 'Chaos, but the good kind. We’re at about 40% animated and I have never drawn so many moths. Send help.', time: '7:10 pm' },
          { from: 'them', text: 'Also, you’re quiet on socials. What are you working on?', time: '7:10 pm' },
        ],
      },
      {
        label: 'NOV 27',
        messages: [
          { from: 'me', text: 'Mostly case studies. I’m trying to move from animation into product design, so lots of flows and wireframes.', time: '9:20 am' },
          { from: 'them', text: 'Honestly makes sense. Your timing and sense of pacing carry over to interaction design a ton.', time: '9:41 am' },
          { from: 'me', text: 'That’s what I’m hoping to show. Would you mind looking over my portfolio when it’s ready?', time: '9:44 am' },
          { from: 'them', text: 'Of course! Send it over whenever. I’ll leave comments on the animation sections first.', time: '10:02 am' },
        ],
      },
    ],
  },
  {
    id: 'nina',
    initials: 'NP',
    name: 'Nina Petrov',
    role: 'Junior motion designer @ Pinewood Digital',
    date: 'NOV 22',
    days: [
      {
        label: 'NOV 22',
        messages: [
          { from: 'them', text: 'Kaitlyn! Quick question: how did you do the squash and stretch on the bounce in your reel? Mine always looks stiff.', time: '3:02 pm' },
          { from: 'me', text: 'Ha, thanks! I keep the volume constant and key the stretch one frame before contact, then let it overshoot a little on the recovery.', time: '3:24 pm' },
          { from: 'them', text: 'The overshoot on the recovery. That’s the thing I was missing.', time: '3:30 pm' },
          { from: 'them', text: 'We’re doing a UI motion pass on Leaf Ledger and I’m learning a lot of this on the fly. Would you want to trade notes sometime? I can show you how we handle menus in-engine.', time: '3:31 pm' },
          { from: 'me', text: 'I’d love that! I know nothing about how motion works inside a game engine.', time: '3:50 pm' },
          { from: 'them', text: 'Deal. Next week?', time: '3:52 pm' },
        ],
      },
    ],
  },
  {
    id: 'ines',
    initials: 'IM',
    name: 'Ines Moreno',
    role: 'Storyboard assistant @ Studio GiGi',
    date: 'NOV 19',
    days: [
      {
        label: 'NOV 18',
        messages: [
          { from: 'me', text: 'Ines, thanks again for coffee yesterday. Your tip about thumbnailing before opening any software has already saved me an afternoon.', time: '8:30 am' },
          { from: 'them', text: 'So glad it helped! Honestly it’s the same for app flows: thumbnail the whole journey on paper first.', time: '9:15 am' },
        ],
      },
      {
        label: 'NOV 19',
        messages: [
          { from: 'them', text: 'I found that screen-flow template I mentioned. Sending it over now.', time: '12:40 pm' },
          { from: 'me', text: 'Got it, thank you! This is a lifesaver.', time: '12:58 pm' },
          { from: 'me', text: 'Do you ever miss animation, now that you’re deeper into storyboarding?', time: '12:59 pm' },
          { from: 'them', text: 'Sometimes! But boarding is just animation with fewer frames and more arguments. 😄', time: '1:20 pm' },
        ],
      },
    ],
  },
  {
    id: 'rafael',
    initials: 'RD',
    name: 'Rafael Duarte',
    role: 'Junior character animator @ Freelance',
    date: 'NOV 11',
    days: [
      {
        label: 'NOV 10',
        messages: [
          { from: 'them', text: 'Hey! I’m wrapping a freelance character gig and the client wants a second pass on the walk cycles. Do you know anyone who takes short contracts?', time: '5:12 pm' },
          { from: 'me', text: 'I might! I’m free in the evenings. What’s the scope?', time: '5:40 pm' },
        ],
      },
      {
        label: 'NOV 11',
        messages: [
          { from: 'them', text: 'About six cycles, one week, paid at an hourly rate. I’ll check with the producer and send details.', time: '10:05 am' },
          { from: 'me', text: 'Sounds great. Rigs in Maya?', time: '10:20 am' },
          { from: 'them', text: 'Yep, simple rigs. I’ll send the files tomorrow.', time: '10:22 am' },
        ],
      },
    ],
  },
]
