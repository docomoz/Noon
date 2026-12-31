// 17 topic, flow-state, and use-case SEO landing pages for noonsound.com/guides/<slug>/

export const GUIDES = [
  {
    slug: "flow-state-sounds",
    tag: "Flow State",
    title: "Ambient Sounds for Flow State on Mac — Enter Deep Flow | Noon",
    description: "Discover how living, non-looping ambient sounds help you enter and sustain flow state faster. Try Noon’s Flow mix in your browser or free in the Mac menu bar.",
    h1Main: "Ambient sounds for",
    h1Accent: "deep flow state",
    lead: "Flow arrives when your environment stops interrupting you. Noon replaces sudden silences, office chatter, and repetitive music with living acoustic textures that fade into the background and keep you locked in.",
    cardBlurb: "How non-looping ambient audio lowers friction into flow and protects long focus sessions.",
    mix: {
      name: "Deep Flow",
      levels: { rain: 52, library: 34, white: 18 },
    },
    sections: [
      {
        title: "Why repetition breaks flow",
        body: "A 20-second rain loop feels calming for the first minute — until your pattern-hungry brain spots the seam. Once you hear the repeat, part of your attention stays hooked on anticipating it. Noon rebuilds every sound from living fragments so your mind can let go completely.",
      },
      {
        title: "Build a reliable sensory cue",
        body: "Starting the exact same soundscape every time you begin important work teaches your brain a fast shortcut into focus. Pair Noon with a macOS Focus Filter so turning on Work mode starts your Flow mix in one click.",
      },
      {
        title: "Stay in rhythm without watching the clock",
        body: "Use Noon’s built-in Pomodoro timer (25 or 45 minutes) to protect uninterrupted flow blocks, then let a single singing-bowl strike fade the mix into a quiet break so you return fresh.",
      },
    ],
    faq: [
      {
        q: "What are the best sounds for reaching a flow state?",
        a: "Steady broadband textures without sharp transients work best — light rain, soft library murmur, subtle white noise, or distant ocean waves. Avoid tracks with vocals or sudden volume spikes.",
      },
      {
        q: "How loud should ambient sound be for flow?",
        a: "Keep it lower than you think: just loud enough to soften external noise without drawing attention to itself. Noon’s Living Mix keeps the room gently breathing at low volume.",
      },
    ],
    related: ["deep-work-soundscape", "pomodoro-timer-mac", "endel", "brain-fm"],
  },
  {
    slug: "deep-work-soundscape",
    tag: "Deep Work",
    title: "Background Sounds for Deep Work on Mac — Free Menu Bar App | Noon",
    description: "Protect multi-hour deep work sessions on Mac with Noon: 21 living sounds that never loop, Pomodoro timer, Focus Filters, and automatic call muting.",
    h1Main: "Background sounds for",
    h1Accent: "deep work on Mac",
    lead: "Deep work asks for unbroken stretches of clear thought. Noon sits quietly in your Mac menu bar — no browser tabs, no playlists to manage, and no sudden loops pulling you out of the problem.",
    cardBlurb: "Create an acoustic ritual for 90-minute deep work blocks right from the macOS menu bar.",
    mix: {
      name: "Deep Work",
      levels: { rain: 50, library: 36, white: 20 },
    },
    sections: [
      {
        title: "Zero playlist fatigue",
        body: "Picking music burns willpower and invites tab-switching every time an awkward track comes on. One click on Noon’s Focus preset creates an instant, distraction-free acoustic room.",
      },
      {
        title: "Living Mix for multi-hour sessions",
        body: "Over a two-hour session, static noise can feel flat. Living Mix gently shifts each layer around your slider over minutes so your background stays subtle and fresh without moving your controls.",
      },
      {
        title: "Seamless handoff to meetings",
        body: "When deep work ends and a call starts, Noon detects Zoom, Google Meet, or FaceTime automatically, fades smoothly to silence, and restores your soundscape after you hang up.",
      },
    ],
    faq: [
      {
        q: "Can Noon start automatically when I enable Work Focus on macOS?",
        a: "Yes. Open System Settings → Focus → Work → Add Filter → Noon to choose which mix starts with your Focus mode and whether it pauses when Focus ends.",
      },
      {
        q: "Does Noon work offline during flights or focus retreats?",
        a: "Yes. All 21 sounds are bundled inside the Mac app and play completely offline.",
      },
    ],
    related: ["flow-state-sounds", "ambient-sounds-for-coding", "focus-sounds-for-writing", "noisli"],
  },
  {
    slug: "ambient-sounds-for-coding",
    tag: "Coding",
    title: "Ambient Sounds for Coding & Programming on Mac — Noon",
    description: "Stay in the zone while coding. Noon is a lightweight, native macOS menu bar sound mixer with zero CPU bloat, global hotkey ⌃⌥P, and auto-pause on standups.",
    h1Main: "Ambient sounds for",
    h1Accent: "coding & deep debugging",
    lead: "Built by a developer for long sessions in the editor. Noon gives you non-looping rain, café, keyboard, and white noise in a tiny native Mac menu bar app that sleeps when paused and ducks automatically on standups.",
    cardBlurb: "Lightweight native Mac menu bar soundscapes for engineers — with ⌃⌥P hotkey and standup auto-pause.",
    mix: {
      name: "Late-Night Code",
      levels: { rain: 54, keyboard: 26, vinyl: 22 },
    },
    sections: [
      {
        title: "Never fight a browser tab again",
        body: "Your IDE, terminal, and Docker containers already use enough RAM. Noon is a native macOS app with no Dock icon, zero Electron bloat, and a global ⌃⌥P shortcut that works from any Space.",
      },
      {
        title: "Quiet automatically on standups and pair programming",
        body: "Jump into a quick Zoom, Meet, or Slack huddle and Noon fades out smoothly without you touching a button — then fades right back in when the call wraps.",
      },
      {
        title: "Install in one line with Homebrew",
        body: "Prefer CLI installs? Run brew install --cask docomoz/tap/noon, or grab the signed, notarized .dmg or Mac App Store build.",
      },
    ],
    faq: [
      {
        q: "How much CPU does Noon use while coding?",
        a: "Noon uses lightweight native audio generation on macOS and stops its audio engine completely two seconds after pausing so idle overhead is effectively zero.",
      },
      {
        q: "Is Noon open source?",
        a: "Yes — Noon’s Swift source code is MIT-licensed on GitHub, and its recordings come from the open Moodist library.",
      },
    ],
    related: ["deep-work-soundscape", "quiet-during-calls-mac", "moodist", "white-noise-mac-menu-bar"],
  },
  {
    slug: "focus-sounds-for-writing",
    tag: "Writing",
    title: "Ambient Sounds for Writing Without Distraction — Noon",
    description: "Clear mental noise while drafting articles, docs, or books. Mix rain, café murmur, and library hush in Noon — free in your browser and Mac menu bar.",
    h1Main: "Ambient sounds for",
    h1Accent: "calm, steady writing",
    lead: "Lyrics compete directly with the language center of your brain. Noon gives writers warm, wordless atmospheres — from a rainy coffee shop to a quiet library — so sentences flow without friction.",
    cardBlurb: "Wordless acoustic rooms — rainy café, library, and warm vinyl — built for distraction-free writing.",
    mix: {
      name: "Writer’s Café",
      levels: { rain: 52, cafe: 44, vinyl: 22 },
    },
    sections: [
      {
        title: "Protect your verbal working memory",
        body: "Even familiar songs sneak words and tempo shifts into your head while you’re trying to phrase a paragraph. Soft rain, café warmth, and subtle vinyl crackle keep the room cozy without stealing a single syllable.",
      },
      {
        title: "Draft in calm Pomodoro sprints",
        body: "Set a 25- or 30-minute timer in Noon, write until the soft singing bowl rings, step away during the silent 5-minute break, and come back with fresh eyes.",
      },
      {
        title: "A cozy room anywhere you open your Mac",
        body: "Whether you’re editing at a noisy airport gate or a silent apartment at 7 a.m., one click restores the exact writing atmosphere you trust.",
      },
    ],
    faq: [
      {
        q: "What is the best Noon mix for writing?",
        a: "Try Rainy Café (rain + café + a touch of street and vinyl) for creative drafting, or Library (library + clock + soft rain) for editing and deep research.",
      },
      {
        q: "Can I use Noon right in my browser while writing in Google Docs or Notion?",
        a: "Yes — listen directly on noonsound.com or install the native Mac menu bar app so sound keeps playing even if you close your browser.",
      },
    ],
    related: ["coffee-shop-sounds-for-focus", "ambient-sounds-for-reading", "coffitivity", "noisli"],
  },
  {
    slug: "study-sounds-mac",
    tag: "Studying",
    title: "Background Sounds for Studying on Mac — Free + Pomodoro | Noon",
    description: "Study longer without getting distracted or paying for subscriptions. Noon combines 21 living ambient sounds with a built-in Pomodoro timer for Mac and web.",
    h1Main: "Background sounds for",
    h1Accent: "focused studying",
    lead: "Studying is easier when your study room sounds consistent and your breaks are built in. Noon gives students 21 free ambient sounds — library, rain, fireplace, ocean — paired with a menu-bar Pomodoro timer.",
    cardBlurb: "Free study soundscapes (library, rain, café) with a built-in Pomodoro timer for Mac and browser.",
    mix: {
      name: "Study Library",
      levels: { library: 54, rain: 38, clock: 20 },
    },
    sections: [
      {
        title: "Library atmosphere wherever you study",
        body: "Turn a noisy dorm or quiet bedroom into a warm study hall by blending library ambiance, light rainfall, and soft white noise to drown out hallway voices.",
      },
      {
        title: "Built-in Pomodoro for exam prep",
        body: "Choose 15, 25, 30, or 45-minute study blocks. Noon plays your mix while you focus, signals each break with a gentle singing bowl, and gives you a longer 15-minute rest every fourth round.",
      },
      {
        title: "100% free — no student discount needed",
        body: "Every sound, preset, and timer feature is free on macOS and in any browser, with no account or credit card required.",
      },
    ],
    faq: [
      {
        q: "Is Noon completely free for students?",
        a: "Yes. Noon is 100% free for everyone — no subscription, no ads, and no locked sounds.",
      },
      {
        q: "Does Noon work offline in lecture halls or libraries with poor Wi-Fi?",
        a: "Yes. The Mac app stores all sounds locally and works without any internet connection.",
      },
    ],
    related: ["pomodoro-timer-mac", "ambient-sounds-for-reading", "tide", "focus-at-will"],
  },
  {
    slug: "adhd-focus-sounds",
    tag: "ADHD Focus",
    title: "Ambient & White Noise for ADHD Focus on Mac — Noon",
    description: "Gentle acoustic masking for busy minds. Noon blends white noise with living rain, café, and Pomodoro structure on Mac — free, no accounts, and zero loops.",
    h1Main: "Steady background sound for",
    h1Accent: "busy, ADHD minds",
    lead: "Silence can feel weirdly loud when your brain looks for stimulation, while music often pulls you off track. Noon’s non-looping soundscapes and built-in Pomodoro blocks give your mind a steady anchor.",
    cardBlurb: "White noise + living rain and short Pomodoro blocks to anchor attention without musical distraction.",
    mix: {
      name: "Steady Anchor",
      levels: { white: 34, rain: 54, cafe: 28 },
    },
    sections: [
      {
        title: "Gentle stimulation without rabbit holes",
        body: "Noon sits in your menu bar with zero feeds, recommendations, or thumbnails to click. Start your mix with one click and keep your eyes on the task in front of you.",
      },
      {
        title: "White noise softened by real textures",
        body: "Pure static can feel harsh over time. Layer Noon’s real-time synthesized white noise under soft rain or a warm café to smooth the edges while still masking sudden noises.",
      },
      {
        title: "Short, visible Pomodoro sprints",
        body: "Start a 15- or 25-minute timer and watch the calm countdown right in your menu bar. A soft singing bowl marks the transition without startling alarms.",
      },
    ],
    faq: [
      {
        q: "Does Noon make harsh alarms when Pomodoro ends?",
        a: "No. Noon uses a single resonant singing-bowl strike and smoothly fades your soundscape to silence over eight seconds.",
      },
      {
        q: "Can I layer white noise with nature sounds?",
        a: "Yes. Every sound has its own slider, so you can blend white noise with rain, campfire, ocean waves, or café murmur.",
      },
    ],
    related: ["white-noise-mac-menu-bar", "pomodoro-timer-mac", "brain-fm", "flow-state-sounds"],
  },
  {
    slug: "pomodoro-timer-mac",
    tag: "Pomodoro",
    title: "Free Pomodoro Timer with Ambient Sounds for Mac Menu Bar — Noon",
    description: "A calm macOS menu bar Pomodoro timer paired with 21 living ambient sounds. Focus to rain or café audio, break in silence, marked by a soft singing bowl.",
    h1Main: "A calm Pomodoro timer for",
    h1Accent: "the Mac menu bar",
    lead: "Most Pomodoro apps beep harshly and live in a separate window. Noon pairs a minimalist menu-bar countdown with 21 living ambient sounds — focus to your mix, take breaks in silence, and hear a single singing bowl at every shift.",
    cardBlurb: "15–45 min focus cycles in the Mac menu bar with silent breaks and a gentle singing-bowl chime.",
    mix: {
      name: "Pomodoro Focus",
      levels: { rain: 48, library: 34, white: 18 },
    },
    sections: [
      {
        title: "Audio guides your rhythm automatically",
        body: "When a focus interval ends, Noon chimes a singing bowl and fades your mix out smoothly over eight seconds so your break is truly quiet. When the break ends, a brighter bowl chime brings your mix gently back.",
      },
      {
        title: "Play/Pause controls the timer too",
        body: "Need to step away mid-sprint? Pause Noon with ⌃⌥P and the focus countdown pauses with you; press Play during a break to jump back into focus early.",
      },
      {
        title: "Flexible focus lengths & Shortcuts",
        body: "Pick 15, 20, 25, 30, or 45-minute focus blocks in the popover (or any custom 1–180 minute block via Apple Shortcuts), with 5-minute breaks and a 15-minute long break every fourth round.",
      },
    ],
    faq: [
      {
        q: "Does the Pomodoro countdown appear in the Mac menu bar?",
        a: "Yes. Noon shows the remaining time and a subtle phase icon (focus, paused, or break) right beside the menu bar waveform.",
      },
      {
        q: "Can I try the Pomodoro timer in my browser first?",
        a: "Yes — the web mixer on noonsound.com includes the exact same Pomodoro bar with 15, 25, 30, and 45-minute focus blocks.",
      },
    ],
    related: ["tide", "flow-state-sounds", "study-sounds-mac", "deep-work-soundscape"],
  },
  {
    slug: "white-noise-mac-menu-bar",
    tag: "White Noise",
    title: "Free White Noise App for Mac Menu Bar — Synthesized, No Loops | Noon",
    description: "Need clean white noise in your macOS menu bar? Noon synthesizes real-time white noise alongside 20 living ambient sounds — free, offline, and auto-pauses on calls.",
    h1Main: "Clean white noise right in",
    h1Accent: "your Mac menu bar",
    lead: "Many apps loop a tiny white-noise MP3 that subtly ticks every few seconds. Noon synthesizes smooth white noise in real time right on your Mac — alone or layered with rain, wind, or waves — completely free.",
    cardBlurb: "Real-time synthesized white noise in the macOS menu bar — zero loops, offline, and free.",
    mix: {
      name: "Soft White Noise",
      levels: { white: 46, rain: 30 },
    },
    sections: [
      {
        title: "Synthesized in real time, never looped",
        body: "Noon generates white noise live in code rather than playing a short recording on repeat — so there is never a seam, click, or tonal pattern for your ear to catch.",
      },
      {
        title: "Soften it with rain or wind",
        body: "Pure white noise is great for blocking voices; adding a gentle layer of rain, stream, or ocean waves makes it warmer and easier to listen to for an entire workday.",
      },
      {
        title: "Instant toggle from anywhere",
        body: "Keep Noon tucked in your menu bar with no Dock icon, toggle sound from any app with ⌃⌥P, and let it fade out automatically whenever you join a call.",
      },
    ],
    faq: [
      {
        q: "Does Noon work offline as a white noise machine for Mac?",
        a: "Yes. White noise is synthesized locally and all 20 companion sounds are bundled inside the app.",
      },
      {
        q: "Will white noise clip when mixed with other sounds?",
        a: "No. Noon loudness-matches every channel and runs a master peak limiter so layered mixes stay smooth and comfortable.",
      },
    ],
    related: ["open-office-noise-masking", "noizio", "dark-noise", "adhd-focus-sounds"],
  },
  {
    slug: "open-office-noise-masking",
    tag: "Open Office",
    title: "Masking Open Office Chatter on Mac — Acoustic Privacy | Noon",
    description: "Drown out nearby conversations and keyboard clatter in open offices. Blend living café murmur, rain, and white noise in Noon — free for Mac and web.",
    h1Main: "Quiet down an",
    h1Accent: "open office on Mac",
    lead: "Overhearing half a conversation two desks away is one of the fastest ways to lose concentration. Noon blends broadband rain, soft white noise, and café warmth to smooth away nearby chatter.",
    cardBlurb: "Smooth away nearby office conversations with broadband rain, white noise, and auto-pause on calls.",
    mix: {
      name: "Office Shield",
      levels: { rain: 56, white: 32, cafe: 24 },
    },
    sections: [
      {
        title: "Why steady broadband noise beats total silence",
        body: "Noise-canceling headphones reduce low rumble, but human voices still cut through. Adding a gentle bed of rain and white noise raises the ambient floor just enough so sudden speech blends into the background.",
      },
      {
        title: "Built for back-to-back office calls",
        body: "When a teammate calls you on Zoom, Meet, or FaceTime, Noon senses active call audio and fades out on its own — no frantic clicking to mute your background sound.",
      },
      {
        title: "One tap to pause when someone walks over",
        body: "Press ⌃⌥P from any application to smoothly fade Noon out when a colleague taps your shoulder, and press it again to slip right back into focus.",
      },
    ],
    faq: [
      {
        q: "What mix masks human voices best in an open office?",
        a: "Rain (50–60%) combined with White Noise (25–35%) and optional Café (20%) covers the vocal frequency range smoothly without feeling harsh.",
      },
      {
        q: "Does Noon work with AirPods and external headphones?",
        a: "Yes. Noon automatically recovers and keeps playing cleanly when you switch audio outputs or wake your Mac.",
      },
    ],
    related: ["white-noise-mac-menu-bar", "quiet-during-calls-mac", "mynoise", "noisli"],
  },
  {
    slug: "quiet-during-calls-mac",
    tag: "Mac Feature",
    title: "Ambient Sound App That Auto-Pauses on Zoom & Meet Calls | Noon",
    description: "Noon’s Quiet During Calls automatically fades your ambient sounds out on Zoom, Google Meet, FaceTime, and Telegram calls — without microphone permission.",
    h1Main: "Ambient sound that steps back",
    h1Accent: "during every call",
    lead: "Forgetting to pause rain or café noise before joining a meeting breaks your flow — and makes everyone wonder why it’s storming in your living room. Noon fades out automatically on calls and returns smoothly when you hang up.",
    cardBlurb: "Automatic fade-out on Zoom, Meet, FaceTime & Telegram calls — with zero microphone permission.",
    mix: {
      name: "Workday Calm",
      levels: { rain: 50, cafe: 38, vinyl: 16 },
    },
    sections: [
      {
        title: "Works across Zoom, Meet, FaceTime & Telegram",
        body: "Whether your call runs in a native app or a browser tab like Chrome or Safari, Noon recognizes active two-way call audio and smoothly fades your soundscape to silence.",
      },
      {
        title: "Zero microphone permission required",
        body: "Noon never opens your microphone and never asks for mic access. It checks macOS system audio process flags solely to tell when another app is in a two-way call — so dictation or voice recorders don’t falsely trigger it.",
      },
      {
        title: "Returns gently after you hang up",
        body: "Once the call ends, Noon waits a brief beat (so muting and unmuting yourself never causes audio to pump) and then smoothly brings your exact mix back.",
      },
    ],
    faq: [
      {
        q: "Does Noon record or listen to my microphone to detect calls?",
        a: "Never. Noon does not open the microphone and does not request microphone permission. It only reads macOS system state indicating that another app is actively using both audio input and output.",
      },
      {
        q: "Can I turn Quiet During Calls off?",
        a: "Yes — it’s enabled by default and can be toggled anytime from Noon’s gear menu (⚙).",
      },
    ],
    related: ["ambient-sounds-for-coding", "open-office-noise-masking", "noizio", "blankie"],
  },
  {
    slug: "rain-sounds-for-work",
    tag: "Soundscape",
    title: "Living Rain Sounds for Work & Focus on Mac — Never Loops | Noon",
    description: "Listen to soft, living rain that never repeats a loop. Blend rain with distant thunder, café warmth, or a quiet library in Noon — free for Mac and web.",
    h1Main: "Living rain sounds for",
    h1Accent: "calm, focused work",
    lead: "Rain is the world’s favorite background sound for a reason: it softens sharp noises and turns any desk into a shelter. Noon’s granular rain never loops and gently swells and eases with Living Mix.",
    cardBlurb: "Non-looping rain that gently swells and eases — solo or layered with thunder, café, or library.",
    mix: {
      name: "Window Rain",
      levels: { rain: 68, storm: 24, wind: 18 },
    },
    sections: [
      {
        title: "Never sounds the same twice",
        body: "Instead of repeating a 30-second clip, Noon continuously weaves living rain fragments with subtle stereo movement so even a four-hour afternoon feels natural.",
      },
      {
        title: "Layer rain into any mood",
        body: "Pair rain with Café for cozy creative work, Library for reading, Campfire for evening warmth, or Thunderstorm for dramatic rolling distance.",
      },
      {
        title: "Always one click away in macOS",
        body: "Listen immediately in your browser or install Noon’s free Mac menu bar app for offline rain, Pomodoro focus blocks, and automatic call muting.",
      },
    ],
    faq: [
      {
        q: "Is rain available in both the web app and Mac app?",
        a: "Yes. Both noonsound.com and the native Mac app use the same granular rain engine and Living Mix behavior.",
      },
      {
        q: "Can I add distant thunder without harsh loud claps?",
        a: "Yes. Noon’s Thunderstorm channel is loudness-matched and includes a subtle distant-rumble layer you can dial as low as 15–25%.",
      },
    ],
    related: ["rainy-mood", "coffee-shop-sounds-for-focus", "a-soft-murmur", "flow-state-sounds"],
  },
  {
    slug: "coffee-shop-sounds-for-focus",
    tag: "Soundscape",
    title: "Coffee Shop Sounds for Focus & Creativity on Mac — Noon",
    description: "Bring the warm murmur of a rainy café to your desk. Mix living coffee shop ambiance with rain, street hum, and vinyl in Noon — free on Mac and web.",
    h1Main: "Coffee shop sounds for",
    h1Accent: "creative momentum",
    lead: "There’s a sweet spot between library silence and noisy chatter where ideas come easily. Noon’s Rainy Café preset recreates that warm, unhurried room — right in your browser or Mac menu bar.",
    cardBlurb: "Warm, non-looping café ambiance layered with rain, soft street hum, and subtle vinyl crackle.",
    mix: {
      name: "Rainy Café",
      levels: { rain: 55, cafe: 50, city: 20, vinyl: 15 },
    },
    sections: [
      {
        title: "Warmth without eavesdropping",
        body: "Noon’s granular engine keeps café murmur soft and organic so your ear never catches a repeating phrase or clinking spoon.",
      },
      {
        title: "Tune the window and the room",
        body: "Want a busier street outside? Nudge Street up slightly. Prefer a quiet corner table on a rainy Sunday? Raise Rain and add a touch of Vinyl.",
      },
      {
        title: "Work from home without feeling isolated",
        body: "Gentle human ambiance makes solo remote days feel grounded — and automatically fades away the moment you join a Zoom or Meet call.",
      },
    ],
    faq: [
      {
        q: "Can I save my own coffee shop mix?",
        a: "Yes. Adjust the sliders to your liking and click Save — your custom mix appears right at the front of the preset strip.",
      },
      {
        q: "Is Noon free to use as a coffee shop sound generator?",
        a: "Yes — completely free in your browser and in the native Mac app.",
      },
    ],
    related: ["coffitivity", "focus-sounds-for-writing", "rain-sounds-for-work", "noisli"],
  },
  {
    slug: "campfire-sounds-relaxation",
    tag: "Soundscape",
    title: "Campfire & Crickets Sounds to Unwind on Mac — Noon",
    description: "Unwind after work with living campfire crackles, evening crickets, and soft wind. Free in your browser and native macOS menu bar with Noon.",
    h1Main: "Crackling campfire &",
    h1Accent: "summer night calm",
    lead: "Close the laptop tabs and change the mood of the room. Noon blends a warm crackling fire, night crickets, and gentle breeze into an evolving evening atmosphere that never loops.",
    cardBlurb: "Warm crackling campfire, night crickets, and soft wind for reading, journaling, and evening calm.",
    mix: {
      name: "By the Campfire",
      levels: { campfire: 70, crickets: 35, wind: 20 },
    },
    sections: [
      {
        title: "Organic crackles, never a repeating clip",
        body: "A looped fire gives itself away within a minute when the same loud pop repeats. Noon’s granular textures keep every spark and ember unpredictable and warm.",
      },
      {
        title: "Pair with a purring cat or soft rain",
        body: "Turn an outdoor campfire into a rainy cabin evening by adding a layer of rain on the roof or Noon’s gentle, slowed-down purring cat.",
      },
      {
        title: "A quiet companion for dark mode evenings",
        body: "Noon’s dusk backdrop and mix-tinted glass glow softly in warm ember tones while your mix plays.",
      },
    ],
    faq: [
      {
        q: "Can I play the Campfire mix directly in my browser?",
        a: "Yes — click “Try By the Campfire in browser” above to start listening right away, or download the Mac app.",
      },
      {
        q: "Are there any sudden loud sparks in Noon’s campfire?",
        a: "No. Noon normalizes loudness and applies soft limiting so the fire stays warm and steady.",
      },
    ],
    related: ["ambient-sounds-for-sleep", "calm", "ambient-sounds-for-reading", "blankie"],
  },
  {
    slug: "ocean-and-whale-sounds",
    tag: "Soundscape",
    title: "Ocean Waves & Three-Layer Whale Sounds on Mac — Noon",
    description: "Drift into calm with rolling ocean waves, underwater hush, and three-layer whale song. Free in your browser and macOS menu bar with Noon.",
    h1Main: "Ocean waves &",
    h1Accent: "living whale song",
    lead: "Noon’s whales don’t play from a flat recording — they sing across three living layers: the main song, a distant pod drifting wide in stereo, and a deep underwater bed.",
    cardBlurb: "Rolling ocean surf and three-layer whale song for deep calm, reading, and restorative focus.",
    mix: {
      name: "Deep Ocean",
      levels: { waves: 56, whale: 46, underwater: 32 },
    },
    sections: [
      {
        title: "Three independent underwater layers",
        body: "Noon weaves the primary whale voice with sparse, lower-pitched distant calls and deep ocean hush, creating a spacious stereo field that unfolds slowly over hours.",
      },
      {
        title: "Shoreline or deep water",
        body: "Keep Ocean Waves and Wind up for a breezy coastline, or dial in Underwater and Whales for a quiet, submerged stillness.",
      },
      {
        title: "Free on macOS and web",
        body: "No subscription needed. Listen immediately in your browser or keep Noon in your Mac menu bar for offline listening.",
      },
    ],
    faq: [
      {
        q: "Does the whale sound repeat every 30 seconds?",
        a: "No. Noon’s three-layer granular engine varies timing, pitch, pauses, and stereo position continuously so the song stays open and unrepetitive.",
      },
      {
        q: "Can I listen to ocean waves without whales?",
        a: "Yes — Ocean waves, Underwater, and Whales are separate channels with individual sliders.",
      },
    ],
    related: ["portal", "ambient-sounds-for-meditation", "ambient-sounds-for-sleep", "endel"],
  },
  {
    slug: "ambient-sounds-for-reading",
    tag: "Reading",
    title: "Quiet Background Sounds for Reading & Research on Mac — Noon",
    description: "Stay absorbed in books, papers, and long-form reading with quiet library ambiance, soft rain, and ticking clock in Noon — free for Mac and web.",
    h1Main: "Quiet background sounds",
    h1Accent: "for deep reading",
    lead: "Long-form reading and research need space to think. Noon blends subtle library hush, distant rain, and a calm ticking clock so your mind stays on the page instead of every small noise in the room.",
    cardBlurb: "Subtle library ambiance, gentle rain, and warm vinyl for long-form reading and research.",
    mix: {
      name: "Quiet Library",
      levels: { library: 50, rain: 28, clock: 24 },
    },
    sections: [
      {
        title: "Zero vocals, zero tempo pressure",
        body: "Unlike upbeat focus playlists, library and light rain textures let you read at your own pace — whether you’re skimming papers or savoring a novel.",
      },
      {
        title: "Subtle rhythm when you want it",
        body: "Add Noon’s seamlessly timed clock or soft vinyl crackle at low volume for a grounding, analog sense of stillness.",
      },
      {
        title: "Save a dedicated Reading preset",
        body: "Dial in your favorite low-volume mix once, save it to your preset strip, or trigger it automatically with a macOS Reading Focus Filter.",
      },
    ],
    faq: [
      {
        q: "Does Noon’s clock sound drift out of rhythm?",
        a: "No. Unlike the granular nature textures, Noon’s clock uses an exact, seamless rhythmic loop with zero volume drift so the tempo stays steady.",
      },
      {
        q: "Can I dim or darken Noon’s interface for evening reading?",
        a: "Yes. Noon supports System, Light, and Dark appearance modes with soft mix-tinted glass.",
      },
    ],
    related: ["focus-sounds-for-writing", "study-sounds-mac", "campfire-sounds-relaxation", "mynoise"],
  },
  {
    slug: "ambient-sounds-for-sleep",
    tag: "Wind-Down & Sleep",
    title: "Non-Looping Ambient Sounds for Sleep & Evening Wind-Down — Noon",
    description: "Unwind gently with non-looping rain, ocean waves, night train, or a soft heartbeat. Free in your browser and Mac menu bar with Noon.",
    h1Main: "Non-looping sounds for",
    h1Accent: "evening wind-down",
    lead: "Nothing ruins a quiet evening like catching a 15-second audio loop in the dark. Noon’s granular soundscapes — night train, ocean surf, soft rain, and resting heartbeat — breathe naturally until you’re ready to rest.",
    cardBlurb: "Soft night train, rain, ocean waves, and resting heartbeat — smooth, non-looping calm.",
    mix: {
      name: "Night Train",
      levels: { train: 58, rain: 34, heartbeat: 18 },
    },
    sections: [
      {
        title: "Smooth, even loudness with no sudden jolts",
        body: "Every sound in Noon is loudness-normalized and passed through a master limiter, so there are no jarring peaks or sudden transitions.",
      },
      {
        title: "A heartbeat that breathes naturally",
        body: "Noon’s synthesized resting heartbeat gently varies its tempo and warmth like a living pulse, pairing beautifully with a rainy night train or ocean waves.",
      },
      {
        title: "Dark mode that respects your eyes",
        body: "Switch Noon to Dark theme for a low-glare twilight interface that never floods a dim bedroom with bright white light.",
      },
    ],
    faq: [
      {
        q: "Why does non-looping audio matter when winding down?",
        a: "When the room is quiet, your brain is extra sensitive to repeating patterns. Granular synthesis removes the loop point so your mind can settle.",
      },
      {
        q: "Can I play Noon on my MacBook with the display dimmed?",
        a: "Yes. Noon keeps playing smoothly in the background from your menu bar and works completely offline.",
      },
    ],
    related: ["campfire-sounds-relaxation", "ocean-and-whale-sounds", "rainy-mood", "calm"],
  },
  {
    slug: "ambient-sounds-for-meditation",
    tag: "Meditation",
    title: "Singing Bowl & Nature Sounds for Meditation on Mac — Noon",
    description: "Create a quiet space for breathwork and meditation with randomized singing-bowl strikes, flowing stream, and gentle wind — free on Mac and web.",
    h1Main: "Singing bowl & nature",
    h1Accent: "for quiet meditation",
    lead: "Every strike of Noon’s singing bowl rings at its own subtle pitch and stereo position, decaying naturally over thirty seconds while a gentle stream and breeze hold the space.",
    cardBlurb: "Randomized singing-bowl resonance paired with stream, wind, and birds — free, no guided chatter.",
    mix: {
      name: "Stillness",
      levels: { bowl: 42, river: 44, wind: 22, birds: 18 },
    },
    sections: [
      {
        title: "Every bowl strike feels like a new bowl",
        body: "Instead of looping a single bell, Noon triggers whole resonant strikes at gentle, unhurried intervals with slight pitch and pan variation so overlapping tones bloom organically.",
      },
      {
        title: "No voices, streaks, or upsells",
        body: "If you prefer unguided stillness over narrated courses and gamified streaks, Noon gives you clean acoustic space in one click.",
      },
      {
        title: "Time a 15-minute sit with Pomodoro",
        body: "Set Noon’s timer to 15 minutes and let a single singing-bowl chime gently close your session as the soundscape fades into silence.",
      },
    ],
    faq: [
      {
        q: "Can I listen to only the singing bowl without nature sounds?",
        a: "Yes. Turn off every other channel and keep only Singing bowl active, or layer it softly over Stream or Wind.",
      },
      {
        q: "Is Noon free for daily meditation?",
        a: "Yes — completely free on Mac and in the browser, with no account needed.",
      },
    ],
    related: ["calm", "tide", "ocean-and-whale-sounds", "campfire-sounds-relaxation"],
  },
];
