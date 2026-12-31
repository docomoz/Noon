// 15 competitor alternative landing pages for noonsound.com/alternatives/<slug>/
// Every claim is kept accurate, respectful to the competitor, and focused on real Noon capabilities.

export const ALTERNATIVES = [
  {
    slug: "noizio",
    name: "Noizio",
    title: "Free Noizio Alternative for Mac — Noon",
    description: "Looking for a free Noizio alternative on macOS? Noon lives in your menu bar with 21 non-looping ambient sounds, Living Mix, Pomodoro timer, and call auto-pause.",
    h1Main: "A free alternative to",
    h1Accent: "Noizio for Mac",
    lead: "Noon gives you the same instant menu bar access as Noizio — without paying for sound packs, without audible loops, and with automatic muting during Zoom or Meet calls.",
    cardBlurb: "Free macOS menu bar mixer with 21 non-looping sounds, Pomodoro timer, and auto-pause on calls.",
    mix: {
      name: "Rainy Café",
      levels: { rain: 55, cafe: 50, city: 20, vinyl: 15 },
    },
    comparison: [
      ["Price", "100% free (Mac App Store, .dmg & web)", "Free starter pack; full sounds paid ($9.99 or Setapp)"],
      ["macOS menu bar app", "Native menu bar app for macOS 14+", "Native macOS menu bar app"],
      ["Sound playback", "Living granular textures — never repeats", "Standard looped recordings"],
      ["Dynamic volume drift", "Living Mix gently breathes over hours", "Static slider levels"],
      ["Built-in Pomodoro", "Yes — breaks in silence + singing bowl", "Yes (built-in timer)"],
      ["Auto-pause on calls", "Yes — fades out automatically on calls", "No"],
      ["Account & subscription", "None required, works offline", "App Store purchase or Setapp account"],
    ],
    reasons: [
      {
        title: "No paywall on core sounds",
        body: "All 21 sounds — rain, thunderstorm, campfire, ocean waves, café, library, whales, singing bowl, and white noise — are unlocked from minute one with no upgrade prompts.",
      },
      {
        title: "Rain that never loops",
        body: "Short loops eventually pull your attention back to the seam. Noon continuously rebuilds each recording from living fragments so hours of work still feel natural.",
      },
      {
        title: "Steps back during calls",
        body: "Join a Zoom, Google Meet, FaceTime, or Telegram call and Noon fades out on its own, then brings your mix back once the call ends — without ever asking for microphone permission.",
      },
    ],
    chooseNoon: [
      "You want every sound unlocked for free on macOS and in the browser",
      "You notice audio loops after ten minutes of quiet work",
      "You jump on calls all day and want ambient audio to pause itself",
      "You want native macOS Liquid Glass, Shortcuts, Siri, and Focus Filters",
    ],
    chooseOther: [
      "You already own Noizio via Setapp and rely on a specific legacy sound pack",
      "You prefer a very large catalog of 40+ fixed tracks over 21 curated living textures",
    ],
    faq: [
      {
        q: "Is Noon really a free alternative to Noizio on Mac?",
        a: "Yes. Both the Mac App Store version and the notarized .dmg release of Noon are completely free, with all 21 sounds, custom mixes, Living Mix, and Pomodoro included.",
      },
      {
        q: "Does Noon live in the macOS menu bar like Noizio?",
        a: "Yes. Noon runs as a lightweight menu bar utility with no Dock icon, global pause shortcut (⌃⌥P), and one-click presets.",
      },
      {
        q: "Can I try Noon before downloading the Mac app?",
        a: "Yes — open the Rainy Café mix in your browser on noonsound.com to hear the same 21 living sounds immediately.",
      },
    ],
    related: ["dark-noise", "noisli", "blankie", "white-noise-mac-menu-bar"],
  },
  {
    slug: "noisli",
    name: "Noisli",
    title: "Free Noisli Alternative — No Subscription, Mac & Web | Noon",
    description: "Skip the $10/month subscription and daily time limits. Noon is a free Noisli alternative with 21 living sounds, Pomodoro timer, and a native Mac menu bar app.",
    h1Main: "A free alternative to",
    h1Accent: "Noisli, no limits",
    lead: "Noisli caps free listening at 1.5 hours a day and charges $10–$12/month for Pro. Noon gives you unlimited listening in your browser and a native Mac menu bar app — completely free.",
    cardBlurb: "Unlimited ambient mixing and Pomodoro focus on Mac and web — no $10/mo subscription or daily timer cap.",
    mix: {
      name: "Focus",
      levels: { rain: 50, library: 35, white: 20 },
    },
    comparison: [
      ["Price", "Free forever, unlimited hours", "Free tier capped at 1.5 h/day; Pro $10–$12/mo"],
      ["Native macOS app", "Yes — menu bar app, works offline", "Web app & Chrome extension (no native Mac app)"],
      ["Account required", "No account or sign-in", "Account required to use"],
      ["Sound engine", "21 non-looping granular textures + Living Mix", "28 looped ambient tracks + oscillation"],
      ["Pomodoro timer", "Built-in (15–45 min) with singing-bowl cue", "Advanced timer in Pro plan"],
      ["Quiet during calls", "Automatic fade-out on Zoom, Meet & FaceTime", "Manual pause in browser tab"],
    ],
    reasons: [
      {
        title: "No 90-minute daily cutoff",
        body: "Deep work sessions shouldn’t stop because a free tier ran out of minutes. Listen all day in your browser or offline in the Mac app with zero limits.",
      },
      {
        title: "Out of your browser tabs",
        body: "Instead of hunting for a muted Chrome tab when a call starts, Noon sits quietly in the Mac menu bar, pauses with ⌃⌥P from any app, and ducks automatically during meetings.",
      },
      {
        title: "Mixes that breathe naturally",
        body: "Living Mix gently shifts each channel around your slider over minutes so rain swells and recedes while you work, without touching your saved volumes.",
      },
    ],
    chooseNoon: [
      "You want unlimited free listening without creating an account",
      "You work on a Mac and prefer a native offline menu bar app over a browser tab",
      "You want Pomodoro blocks with silent breaks and a gentle singing-bowl chime",
    ],
    chooseOther: [
      "You rely on Noisli’s built-in distraction-free markdown text editor in the browser",
      "You need a Chrome extension specifically for a Chromebook or Windows machine",
    ],
    faq: [
      {
        q: "Does Noon have a daily listening limit like Noisli’s free plan?",
        a: "No. Noon has no daily time limits, no locked sounds, and no subscription tier in either the web mixer or the Mac app.",
      },
      {
        q: "Can I save and share my favorite mixes like in Noisli?",
        a: "Yes. You can save unlimited custom mixes locally and share any mix with a single URL from the web app.",
      },
      {
        q: "Does Noon work offline on macOS?",
        a: "Yes. Every sound is bundled inside the Mac app and runs locally on your Mac with no internet connection needed.",
      },
    ],
    related: ["a-soft-murmur", "moodist", "coffitivity", "deep-work-soundscape"],
  },
  {
    slug: "endel",
    name: "Endel",
    title: "Free Endel Alternative for Mac — Calm Ambient Focus | Noon",
    description: "Want evolving focus soundscapes on Mac without an Endel subscription? Noon blends 21 living sounds with Living Mix drift, Pomodoro, and call auto-pause for free.",
    h1Main: "A free alternative to",
    h1Accent: "Endel for Mac",
    lead: "If you love Endel’s non-repetitive focus atmosphere but don’t want another subscription or algorithmic synth track, Noon gives you living real-world soundscapes right in your Mac menu bar.",
    cardBlurb: "Evolving natural soundscapes with Living Mix drift and Pomodoro on Mac — free, no subscription.",
    mix: {
      name: "Deep Ocean",
      levels: { waves: 45, whale: 40, underwater: 35 },
    },
    comparison: [
      ["Price", "100% free — no subscription or paywall", "Subscription ($6.99–$19.99/mo or $124.99 lifetime)"],
      ["Sound style", "21 real-world living textures + white noise", "Algorithmic ambient & synthetic music"],
      ["Anti-repetition", "Granular synthesis + Living Mix volume drift", "AI-generated adaptive soundscape engine"],
      ["Manual control", "Mix any combination of 21 sliders freely", "Mode-based presets (Focus, Relax, Sleep)"],
      ["Mac integration", "Menu bar, Liquid Glass, Shortcuts, Focus Filters", "Native macOS app & iOS ecosystem"],
      ["Quiet during calls", "Auto-fades during Zoom, Meet, FaceTime", "Manual pause"],
    ],
    reasons: [
      {
        title: "Evolving audio without a monthly fee",
        body: "Noon’s Living Mix slowly drifts each layer over minutes while granular playback keeps every raindrop and wave fresh — giving you the calm, non-looping feel people pay Endel for.",
      },
      {
        title: "Full control over what you hear",
        body: "Instead of hoping an algorithm picks the right mood, blend rain, library murmur, campfire, or three-layer whales to match the exact room you want to work in.",
      },
      {
        title: "Built for macOS focus routines",
        body: "Pair Noon with Apple Focus Filters so switching your Mac into Work mode starts your Focus mix automatically — and pauses it when Work mode turns off.",
      },
    ],
    chooseNoon: [
      "You prefer natural acoustic textures (rain, café, sea, fire) over synthetic electronic pads",
      "You want a completely free Mac app with zero account signup or upsells",
      "You want automatic call ducking and a menu-bar Pomodoro timer",
    ],
    chooseOther: [
      "You specifically want adaptive electronic music, artist soundscapes, or Apple Watch/iOS sync",
      "You prefer pressing one button for circadian-driven music rather than mixing sounds",
    ],
    faq: [
      {
        q: "How does Noon avoid repetitive loops without Endel’s AI engine?",
        a: "Noon uses a real-time granular engine that continuously slices and re-blends fragments with subtle timing, pitch, and stereo variation, plus Living Mix to gently vary channel balance over time.",
      },
      {
        q: "Does Noon have a focus timer like Endel?",
        a: "Yes. Noon includes a Pomodoro timer (15–45 minute focus blocks) that fades your mix into quiet breaks with a single singing-bowl chime.",
      },
    ],
    related: ["brain-fm", "portal", "focus-at-will", "flow-state-sounds"],
  },
  {
    slug: "dark-noise",
    name: "Dark Noise",
    title: "Free Dark Noise Alternative for Mac — Noon",
    description: "Love Dark Noise’s Apple-native craft but want a free Mac menu bar mixer? Noon offers 21 living non-looping sounds, Liquid Glass UI, Shortcuts, and Focus Filters.",
    h1Main: "A free alternative to",
    h1Accent: "Dark Noise for Mac",
    lead: "Dark Noise is beloved for feeling right at home on Apple devices. Noon brings that same native macOS care — Liquid Glass, Shortcuts, Siri, Focus Filters — with all 21 living sounds unlocked for free.",
    cardBlurb: "Native macOS Liquid Glass mixer with Shortcuts, Focus Filters, Living Mix, and zero Pro paywall.",
    mix: {
      name: "Night Train",
      levels: { train: 60, rain: 30, heartbeat: 18 },
    },
    comparison: [
      ["Price", "Free — all 21 sounds & custom mixes included", "Free base (8 sounds); Pro $19.99/yr or $49.99 lifetime"],
      ["Native macOS craft", "Native macOS app + Liquid Glass + 12 accents", "Native macOS app with widgets & mini-player"],
      ["Shortcuts & Siri", "10 native App Intents + Focus Filter", "Deep Shortcuts & Siri integration"],
      ["Sound playback", "Granular living textures + Living Mix drift", "High-quality looped ambient tracks"],
      ["Pomodoro timer", "Built-in with singing-bowl phase cues", "Sleep / fade-out timer"],
      ["Quiet during calls", "Auto-ducks on Zoom, Meet, FaceTime & Telegram", "Manual pause"],
    ],
    reasons: [
      {
        title: "Custom mixes with no Pro paywall",
        body: "Blend any combination of 21 sounds, save unlimited presets, and trigger them from Spotlight or Shortcuts without upgrading to a paid tier.",
      },
      {
        title: "Built for macOS 14 through Liquid Glass",
        body: "Noon adapts to light and dark themes, tints its backdrop gently from the colors of what’s playing, and breathes quietly in your menu bar.",
      },
      {
        title: "Workday smarts built in",
        body: "Unlike pure sleep-noise apps, Noon pairs a menu-bar Pomodoro timer with automatic call ducking so your soundscape gets out of the way whenever a meeting begins.",
      },
    ],
    chooseNoon: [
      "You want full custom mixing, Shortcuts, and Focus Filters on Mac for free",
      "You want non-looping granular textures and Living Mix volume breathing",
      "You work on a Mac and want Pomodoro + automatic muting during calls",
    ],
    chooseOther: [
      "You want iPhone/iPad/Mac iCloud sync and 50+ sounds across all Apple devices",
      "You rely heavily on iOS Lock Screen widgets and bedtime sleep timers",
    ],
    faq: [
      {
        q: "Does Noon support Apple Shortcuts and Focus Filters like Dark Noise?",
        a: "Yes. Noon ships with 10 native App Intents (Play Mix, Shuffle, Play/Pause, Pomodoro, Volume) plus a Focus Filter that launches your mix when a Focus mode starts.",
      },
      {
        q: "Are custom mixes free in Noon?",
        a: "Yes. Mixing multiple sounds and saving your own presets is completely free in both the Mac app and the web player.",
      },
    ],
    related: ["noizio", "portal", "blankie", "pomodoro-timer-mac"],
  },
  {
    slug: "portal",
    name: "Portal",
    title: "Free Portal Alternative for Mac — Lightweight Menu Bar Audio | Noon",
    description: "Looking for a lighter, free alternative to Portal on Mac? Noon stays in your menu bar with 21 living ambient soundscapes, zero video overhead, and no subscription.",
    h1Main: "A lighter, free alternative to",
    h1Accent: "Portal for Mac",
    lead: "Portal’s 3D video environments look gorgeous, but running fullscreen video and subscriptions isn’t ideal when you just want quiet sound behind real work. Noon stays tiny in your menu bar and free forever.",
    cardBlurb: "Lightweight macOS menu bar audio without fullscreen video overhead or subscriptions.",
    mix: {
      name: "Sea Breeze",
      levels: { waves: 70, wind: 22 },
    },
    comparison: [
      ["Price", "Free — no subscription or trial wall", "Subscription / paid premium unlock"],
      ["Resource footprint", "Audio-only menu bar popover; sleeps when idle", "Audio + high-resolution moving video scenes"],
      ["Custom mixing", "Layer any of 21 sounds with individual sliders", "Curated single-location scenes"],
      ["Living motion", "Granular synthesis + Living Mix volume drift", "Long spatial location recordings"],
      ["Workday tools", "Pomodoro timer + Quiet During Calls", "Focus timer + smart alarms"],
      ["Browser access", "Instant web mixer on noonsound.com", "Apple apps only"],
    ],
    reasons: [
      {
        title: "Zero visual clutter while you work",
        body: "Noon has no Dock icon and no fullscreen window competing for GPU or battery. Open the menu bar popover for two seconds, pick a scene, and get back to your work.",
      },
      {
        title: "Build your own places",
        body: "Combine rain with a quiet library, a crackling campfire with night crickets, or ocean waves with three-layer whale song — or hit Shuffle for a fresh coherent scene.",
      },
      {
        title: "Free on Mac and the web",
        body: "No free trial countdown and no subscription renewal. Download Noon on the Mac App Store or listen right away in any browser.",
      },
    ],
    chooseNoon: [
      "You want low-CPU, battery-friendly ambient sound in the Mac menu bar",
      "You prefer mixing custom sound combinations rather than picking fixed video scenes",
      "You want a free tool with automatic call ducking and Pomodoro",
    ],
    chooseOther: [
      "You specifically want immersive moving video windows, Philips Hue lighting sync, or AirPods head-tracked spatial scenes",
    ],
    faq: [
      {
        q: "Does Noon drain MacBook battery?",
        a: "No. Noon is pure native audio with no video decoding, and its audio engine stops automatically two seconds after you pause so idle CPU usage drops to near zero.",
      },
      {
        q: "Can Noon create immersive nature environments like Portal?",
        a: "Yes. Multi-layer scenes like Thunderstorm, Campfire + Crickets, or three-layer Whales + Underwater give you a rich, evolving sense of place without looping.",
      },
    ],
    related: ["endel", "dark-noise", "calm", "ocean-and-whale-sounds"],
  },
  {
    slug: "brain-fm",
    name: "Brain.fm",
    title: "Free Brain.fm Alternative for Focus & Deep Work | Noon",
    description: "Tired of paying monthly for Brain.fm? Try Noon — a free ambient sound mixer and Pomodoro timer for Mac and web that keeps your head clear without musical hooks.",
    h1Main: "A free alternative to",
    h1Accent: "Brain.fm for deep focus",
    lead: "Brain.fm charges around $7–$20/month for functional focus music. When melodies still feel like too much — or you’d rather skip the subscription — Noon gives you steady, non-looping acoustic environments for free.",
    cardBlurb: "Zero-melody acoustic focus environments and Pomodoro on Mac and web — no monthly fee.",
    mix: {
      name: "Deep Work",
      levels: { rain: 50, library: 35, white: 20 },
    },
    comparison: [
      ["Price", "100% free — no account or trial", "Subscription (~$6.99–$19.99/mo)"],
      ["Audio approach", "21 living natural & urban sounds + white noise", "AI-composed functional instrumental music"],
      ["Native macOS app", "Yes — offline menu bar app", "Web app (plus iOS/Android)"],
      ["Pomodoro timer", "Built-in 15–45 min blocks + quiet breaks", "Focus session timer"],
      ["Quiet during calls", "Auto-fades during Zoom, Meet & FaceTime", "Manual pause in browser"],
      ["Offline listening", "Works completely offline on Mac", "Requires internet in browser"],
    ],
    reasons: [
      {
        title: "Pure acoustic masking, zero melodies",
        body: "Even instrumental music can compete with reading, writing, or coding. Rain, library hush, and soft white noise mask distractions without occupying your verbal working memory.",
      },
      {
        title: "Structured focus with Pomodoro",
        body: "Start a 25- or 45-minute block from the menu bar. A soft singing-bowl chime marks the break and fades your mix to silence so your brain gets real rest.",
      },
      {
        title: "Native Mac comfort, $0/year",
        body: "Keep Noon in your menu bar with ⌃⌥P global pause, Apple Focus Filters, and automatic muting on calls — with zero recurring charges.",
      },
    ],
    chooseNoon: [
      "You want distraction-free sound masking for reading, writing, or coding without music",
      "You want a free offline Mac menu bar app instead of a paid browser subscription",
      "You want built-in Pomodoro breaks and automatic muting during calls",
    ],
    chooseOther: [
      "You strongly respond to rhythmic instrumental music and Brain.fm’s neural phase-locking tracks",
    ],
    faq: [
      {
        q: "Can ambient sounds work as well as Brain.fm for concentration?",
        a: "For many knowledge workers — especially while writing, reading, or debugging — steady non-looping ambient sound (like rain + library + light white noise) is less intrusive than music and easier to sustain for hours.",
      },
      {
        q: "Does Noon require an account or credit card?",
        a: "Never. There are no accounts, no trials, and no subscriptions.",
      },
    ],
    related: ["focus-at-will", "endel", "flow-state-sounds", "adhd-focus-sounds"],
  },
  {
    slug: "mynoise",
    name: "myNoise",
    title: "Clean Native myNoise Alternative for Mac Menu Bar — Noon",
    description: "Love myNoise’s soundscapes but want a simpler, native macOS menu bar app? Noon offers 21 living sounds, Living Mix, Pomodoro, and call auto-pause for free.",
    h1Main: "A clean native alternative to",
    h1Accent: "myNoise on Mac",
    lead: "myNoise is an audio-engineering marvel with hundreds of 10-slider generators, but it lives in a busy browser tab. Noon trades complexity for a calm, native Mac menu bar mixer you can tune in three seconds.",
    cardBlurb: "Simpler, native macOS menu bar mixer for fast daily focus — no browser tab clutter.",
    mix: {
      name: "Library Rain",
      levels: { library: 50, rain: 30, clock: 25 },
    },
    comparison: [
      ["Price", "100% free — all 21 sounds unlocked", "Free web selection; ~$19.99 patron/app unlock"],
      ["Native macOS app", "Native menu bar app (offline)", "Web-first (iOS/iPadOS app)"],
      ["Interface", "Minimal single-column sliders + 1-click presets", "10-band frequency sliders across 350+ generators"],
      ["Anti-repetition", "Granular textures + Living Mix drift", "Randomly modulated multi-band soundscapes"],
      ["Workday features", "Pomodoro timer + Quiet During Calls + ⌃⌥P", "Calibration & tinnitus tools"],
      ["Shortcuts & Focus", "10 native App Intents + macOS Focus Filter", "No native macOS Focus Filter"],
    ],
    reasons: [
      {
        title: "One click instead of ten sliders per sound",
        body: "When you’re starting a work sprint, you shouldn’t have to equalize ten frequency bands. Pick a preset, tap Shuffle, or blend two sounds and get straight into flow.",
      },
      {
        title: "First-class macOS citizen",
        body: "No browser tab to lose or accidentally close. Noon lives in your menu bar, works offline, respects macOS themes, and ducks automatically whenever a video call starts.",
      },
      {
        title: "Curated — one idea, one sound",
        body: "Instead of scrolling through hundreds of variations, Noon focuses on 21 carefully loudness-matched sounds that layer cleanly together without clipping.",
      },
    ],
    chooseNoon: [
      "You want a fast, calm native Mac menu bar app rather than a complex web tool",
      "You want built-in Pomodoro, global hotkey, Focus Filters, and call auto-pause",
      "You prefer a curated 21-sound palette where every combination sounds balanced",
    ],
    chooseOther: [
      "You need clinical frequency calibration, tinnitus notch masking, or 350+ niche sci-fi and synth drones",
    ],
    faq: [
      {
        q: "Does Noon have something like myNoise’s animate mode?",
        a: "Yes — Noon’s Living Mix (enabled by default) slowly drifts each sound’s volume around your slider over minutes so your soundscape stays alive without manual tweaking.",
      },
      {
        q: "Does Noon balance volumes across sounds automatically?",
        a: "Yes. All recordings are loudness-matched and pass through a master peak limiter so layered mixes stay warm and smooth.",
      },
    ],
    related: ["a-soft-murmur", "moodist", "open-office-noise-masking", "white-noise-mac-menu-bar"],
  },
  {
    slug: "a-soft-murmur",
    name: "A Soft Murmur",
    title: "Native Mac Alternative to A Soft Murmur — Noon",
    description: "Love A Soft Murmur’s Meander mode and simplicity? Noon brings Living Mix, 21 non-looping sounds, Pomodoro, and call auto-pause to the Mac menu bar and web for free.",
    h1Main: "A native Mac alternative to",
    h1Accent: "A Soft Murmur",
    lead: "A Soft Murmur pioneered calm ambient mixing and drifting volumes with Meander. Noon brings that same spirit to a native Mac menu bar app with 21 non-looping sounds, Pomodoro, and automatic call ducking.",
    cardBlurb: "If you love A Soft Murmur’s Meander, Noon brings Living Mix to a free native Mac menu bar app.",
    mix: {
      name: "Soft Rain & Bowl",
      levels: { rain: 55, wind: 25, bowl: 28 },
    },
    comparison: [
      ["Price", "100% free — all 21 sounds unlocked", "Free core sounds; paid unlock for full set"],
      ["Native macOS app", "Native menu bar app, offline, Liquid Glass", "Web app (iOS/Android mobile apps)"],
      ["Volume drift", "Living Mix gently drifts every active sound", "Meander feature on web/mobile"],
      ["Sound library", "21 living granular textures (never loops)", "10 ambient sounds"],
      ["Pomodoro timer", "Built-in 15–45 min + silent breaks", "Timer / fade-out"],
      ["Quiet during calls", "Auto-pauses on Zoom, Meet & FaceTime", "Manual pause in browser"],
    ],
    reasons: [
      {
        title: "Living Mix — Meander, evolved",
        body: "Like Meander, Noon’s Living Mix slowly varies each sound around the volume you chose — while keeping your sliders intact and never repeating the underlying recording.",
      },
      {
        title: "More scenes, same calm simplicity",
        body: "Go beyond rain and thunder with café, library, crackling campfire, train, purring cat, vinyl record, singing bowl, and three-layer whales — all in one clean list.",
      },
      {
        title: "Lives in your Mac menu bar",
        body: "No open browser tab required. Control Noon from the menu bar, with ⌃⌥P from any app, or automatically via macOS Focus Filters.",
      },
    ],
    chooseNoon: [
      "You love A Soft Murmur’s minimalist vibe and want it as a native Mac menu bar app",
      "You want more sounds (21 vs 10) unlocked completely free",
      "You want Pomodoro focus blocks and automatic muting on calls",
    ],
    chooseOther: [
      "You only need an Android or iPhone mobile app for bedtime listening",
    ],
    faq: [
      {
        q: "Does Noon have a web version like A Soft Murmur?",
        a: "Yes. You can mix all 21 sounds, save presets, share links, and run Pomodoro right in your browser at noonsound.com — or install the native Mac app.",
      },
      {
        q: "Does Living Mix move my sliders or overwrite saved presets?",
        a: "No. Living Mix gently modulates the audio level around your slider position in real time while leaving your saved mix unchanged.",
      },
    ],
    related: ["noisli", "mynoise", "moodist", "rain-sounds-for-work"],
  },
  {
    slug: "coffitivity",
    name: "Coffitivity",
    title: "Free Coffitivity Alternative for Mac & Web — Café + Rain | Noon",
    description: "Looking for a free Coffitivity alternative? Noon blends living coffee shop chatter with rain, street murmur, and vinyl — free in your browser and Mac menu bar.",
    h1Main: "A free alternative to",
    h1Accent: "Coffitivity",
    lead: "Moderate coffee shop murmur is famous for sparking creative flow. Noon lets you pair living café ambiance with soft rain, distant street hum, or warm vinyl — free in your browser and right in your Mac menu bar.",
    cardBlurb: "Blend living coffee shop ambiance with rain, street, and vinyl — free on Mac and web.",
    mix: {
      name: "Rainy Café",
      levels: { cafe: 58, rain: 48, city: 18, vinyl: 15 },
    },
    comparison: [
      ["Price", "100% free — all 21 sounds & mixes", "Free basic tracks; paid premium subscription"],
      ["Native macOS app", "Native offline menu bar app", "Web app (plus mobile apps)"],
      ["Sound variety", "Café + 20 mixable sounds (rain, library, vinyl…)", "Coffee shop tracks only"],
      ["Non-looping audio", "Granular synthesis — chatter never repeats", "Looped café recordings"],
      ["Pomodoro timer", "Built-in with gentle singing-bowl chime", "None"],
      ["Quiet during calls", "Auto-fades during Zoom, Meet & FaceTime", "Manual pause"],
    ],
    reasons: [
      {
        title: "Café murmur that never repeats a phrase",
        body: "When a café recording loops, your brain quickly recognizes the same laugh or cup clink. Noon’s granular engine blends living fragments so the room always feels organically busy.",
      },
      {
        title: "Layer rain, vinyl, or a quiet street",
        body: "Start with Noon’s built-in Rainy Café preset, then dial in more rain on the window, subtle vinyl crackle, or soft keyboard clicks until the room feels just right.",
      },
      {
        title: "Instant pause when a call starts",
        body: "Working from home with café sound on? Noon fades it out automatically the moment you join a Zoom or Meet call so no one hears fake coffee shop noise behind your voice.",
      },
    ],
    chooseNoon: [
      "You want realistic coffee shop ambiance plus rain, vinyl, and 18 other mixable sounds for free",
      "You want a native Mac menu bar app that pauses itself during calls",
      "You want a built-in Pomodoro timer alongside your café backdrop",
    ],
    chooseOther: [
      "You only want multiple distinct recordings of specific real-world university cafés",
    ],
    faq: [
      {
        q: "Why do coffee shop sounds help with focus and creativity?",
        a: "Gentle, unintelligible background chatter masks sudden quiet-room interruptions and creates a sense of shared momentum without demanding your attention.",
      },
      {
        q: "Can I listen to Rainy Café without installing anything?",
        a: "Yes — click “Try Rainy Café in browser” above to start listening immediately on noonsound.com, or download Noon for Mac.",
      },
    ],
    related: ["coffee-shop-sounds-for-focus", "noisli", "rainy-mood", "focus-sounds-for-writing"],
  },
  {
    slug: "rainy-mood",
    name: "Rainy Mood",
    title: "Free Rainy Mood Alternative for Mac — Living Rain & Thunder | Noon",
    description: "Love Rainy Mood but want a free native Mac menu bar app where you can layer rain with thunder, café, fireplace, or library? Meet Noon.",
    h1Main: "A free Mac alternative to",
    h1Accent: "Rainy Mood",
    lead: "Rainy Mood made rain on the internet iconic. Noon brings living, non-looping rain and distant thunder to your Mac menu bar — and lets you layer it with a campfire, café, or quiet library for free.",
    cardBlurb: "Living, non-looping rain and distant thunder in your Mac menu bar — free to mix with 19 other sounds.",
    mix: {
      name: "Soft Storm",
      levels: { rain: 65, storm: 45, wind: 22 },
    },
    comparison: [
      ["Price", "Free on Mac App Store, .dmg & web", "Free web; ~$4.99 mobile app"],
      ["Native macOS app", "Native menu bar app (macOS 14+)", "Web & iOS/Android mobile app"],
      ["Rain + Thunder", "Multi-layer rain + distant stereo rumbles", "Rain & thunder focus"],
      ["Extra layers", "Mix with café, campfire, library, vinyl, cat…", "Limited to 4 preset scenes"],
      ["Living Mix drift", "Rain naturally swells and eases over minutes", "Randomized thunder"],
      ["Workday tools", "Pomodoro timer + Quiet During Calls", "Sleep timer"],
    ],
    reasons: [
      {
        title: "Rain that swells and eases like real weather",
        body: "With Living Mix enabled, rainfall gently intensifies and softens over minutes while distant thunder rolls in from different sides of the stereo field.",
      },
      {
        title: "Rain on its own — or inside a cozy scene",
        body: "Keep pure rain, or add a warm campfire, a quiet library, a purring cat, or a night train passing through the storm.",
      },
      {
        title: "One click in your Mac menu bar",
        body: "No browser tab eating memory. Start rain from the menu bar, pause anywhere with ⌃⌥P, or let Apple Focus Filters turn it on when you sit down to work.",
      },
    ],
    chooseNoon: [
      "You want a dedicated, free native Mac menu bar app for rain and thunder",
      "You like pairing rain with café, fireplace, white noise, or library sounds",
      "You want Pomodoro blocks and automatic muting on calls",
    ],
    chooseOther: [
      "You want a standalone iPhone or Android app dedicated strictly to heavy rainstorms",
    ],
    faq: [
      {
        q: "Does Noon’s rain sound loop?",
        a: "No. Noon’s granular engine continuously blends randomized fragments with subtle pitch and stereo variation, so you never hear a repeating cycle.",
      },
      {
        q: "Can I play rain and thunder separately?",
        a: "Yes. Rain and Thunderstorm are independent channels with their own volume sliders.",
      },
    ],
    related: ["rain-sounds-for-work", "coffitivity", "a-soft-murmur", "ambient-sounds-for-sleep"],
  },
  {
    slug: "focus-at-will",
    name: "Focus@Will",
    title: "Free Focus@Will Alternative — No Subscription | Noon",
    description: "Looking for a free Focus@Will (focus.music) alternative? Noon delivers calm, non-looping ambient soundscapes and a built-in Pomodoro timer on Mac and web.",
    h1Main: "A free alternative to",
    h1Accent: "Focus@Will",
    lead: "Focus@Will charges around $15/month for distraction-free focus audio. If you want a calm acoustic backdrop and structured work sprints on Mac — without a recurring bill — Noon is completely free.",
    cardBlurb: "Free ambient focus soundscapes and Pomodoro timer on Mac — no $15/mo subscription.",
    mix: {
      name: "Deep Study",
      levels: { library: 50, rain: 40, clock: 22 },
    },
    comparison: [
      ["Price", "Free forever — no trial or credit card", "7-day trial, then ~$14.99/mo subscription"],
      ["Audio style", "21 living ambient soundscapes & white noise", "Curated instrumental focus music channels"],
      ["Native macOS app", "Native offline menu bar app", "Web & mobile apps"],
      ["Focus timer", "Built-in Pomodoro (15–45 min) + bowl cue", "Built-in session timer"],
      ["Quiet during calls", "Auto-ducks during Zoom, Meet & FaceTime", "Manual pause"],
      ["Account required", "No account", "Account & quiz required"],
    ],
    reasons: [
      {
        title: "Zero onboarding quizzes or subscriptions",
        body: "Open Noon, click Play, and start working. No personality surveys, no trial timers, and no monthly charges.",
      },
      {
        title: "Steady focus for reading and writing",
        body: "Ambient rain, library ambiance, and gentle white noise keep your mind anchored without beats or chord changes competing with complex thought.",
      },
      {
        title: "Designed around real Mac workflows",
        body: "Use global shortcut ⌃⌥P, automate with Shortcuts and Focus Filters, and let Quiet During Calls handle meetings automatically.",
      },
    ],
    chooseNoon: [
      "You want a completely free focus sound tool without a subscription",
      "You prefer natural ambient textures over instrumental music tracks",
      "You work on a Mac and want offline menu bar playback + call auto-pause",
    ],
    chooseOther: [
      "You specifically work better with curated, energetic instrumental music channels",
    ],
    faq: [
      {
        q: "Does Noon include a focus timer like Focus@Will?",
        a: "Yes. Noon has a built-in Pomodoro timer (15, 20, 25, 30, or 45-minute focus blocks) that fades out to silent breaks with a soft singing-bowl chime.",
      },
      {
        q: "Is Noon free for commercial or office work?",
        a: "Yes. Noon is completely free for personal, student, and workplace use on macOS and the web.",
      },
    ],
    related: ["brain-fm", "endel", "deep-work-soundscape", "pomodoro-timer-mac"],
  },
  {
    slug: "tide",
    name: "Tide",
    title: "Free Tide Alternative for Mac & Browser — Pomodoro + Sounds | Noon",
    description: "Love Tide’s mix of Pomodoro timer and nature sounds, but want a clean, free Mac menu bar app? Noon pairs 21 living sounds with Pomodoro and call auto-pause.",
    h1Main: "A free Mac alternative to",
    h1Accent: "Tide",
    lead: "Tide blends Pomodoro focus blocks with nature sounds, mainly on mobile with a Premium tier. Noon brings that exact calm ritual natively to your Mac menu bar and browser — completely free.",
    cardBlurb: "Pomodoro timer paired with 21 living ambient sounds in the Mac menu bar — free, no Premium tier.",
    mix: {
      name: "Calm Focus",
      levels: { rain: 48, birds: 28, river: 36 },
    },
    comparison: [
      ["Price", "100% free — no Premium paywall", "Freemium with Tide Premium subscription"],
      ["macOS experience", "Native menu bar app + Liquid Glass", "Mobile-first (iOS/Android + browser extension)"],
      ["Pomodoro timer", "15–45 min focus + silent breaks + bowl chime", "Pomodoro timer with stats"],
      ["Sound mixing", "Mix any of 21 living sounds freely", "Single preset nature soundscapes"],
      ["Menu bar countdown", "Live countdown + phase icon in menu bar", "No native menu bar countdown"],
      ["Quiet during calls", "Auto-fades during Zoom, Meet & FaceTime", "Manual pause"],
    ],
    reasons: [
      {
        title: "Pomodoro right in your menu bar",
        body: "See your remaining focus time at a glance beside Noon’s gently breathing waveform icon — without keeping a phone app open on your desk.",
      },
      {
        title: "Silent breaks marked by a singing bowl",
        body: "When a focus block finishes, a single singing-bowl strike rings out and your soundscape fades smoothly into silence so your break actually feels like a break.",
      },
      {
        title: "Layer custom scenes, not fixed tracks",
        body: "Blend stream water, distant birds, rain, or café chatter at your exact levels instead of choosing one fixed soundscape.",
      },
    ],
    chooseNoon: [
      "You want Tide’s Pomodoro + ambient sound workflow natively on macOS",
      "You want every sound and custom mix unlocked for free",
      "You want automatic muting when a video call begins",
    ],
    chooseOther: [
      "You primarily want mobile sleep tracking, guided breathing animations, and iOS/Android daily streaks",
    ],
    faq: [
      {
        q: "How does Noon’s Pomodoro timer work with sound?",
        a: "Your chosen mix plays during focus blocks. At the end of focus, a singing-bowl chime sounds and the audio fades smoothly to silence for your 5-minute (or 15-minute long) break, then gently returns when focus resumes.",
      },
      {
        q: "Can I pause Pomodoro with a keyboard shortcut?",
        a: "Yes. Pausing playback with ⌃⌥P during a focus block automatically pauses the Pomodoro countdown, and pressing it again resumes both.",
      },
    ],
    related: ["pomodoro-timer-mac", "calm", "noisli", "flow-state-sounds"],
  },
  {
    slug: "calm",
    name: "Calm",
    title: "Free Calm Alternative for Background Focus Sounds on Mac | Noon",
    description: "Don’t pay $70+/year for Calm just to play rain or ocean waves while you work. Noon is a free Mac menu bar and web mixer with 21 living sounds and no account.",
    h1Main: "A free alternative to",
    h1Accent: "Calm for focus sounds",
    lead: "Calm is great for guided meditation and sleep stories, but paying $70+ a year just to listen to rain, campfire, or ocean waves on your Mac is overkill. Noon gives you 21 living ambient sounds for free.",
    cardBlurb: "Skip the $70/yr subscription if you just want calm, non-looping ambient soundscapes on Mac.",
    mix: {
      name: "Evening Campfire",
      levels: { campfire: 68, crickets: 34, wind: 20 },
    },
    comparison: [
      ["Price", "Free forever — no account required", "Calm Premium (~$69.99–$79.99/year)"],
      ["Native macOS app", "Lightweight menu bar app (works offline)", "Web app & mobile apps (no native Mac app)"],
      ["Sound mixing", "Mix 21 living sounds with individual sliders", "Single pre-made soundscapes"],
      ["Anti-repetition", "Granular textures + Living Mix drift", "Recorded soundscape loops"],
      ["Workday focus", "Pomodoro timer + Quiet During Calls + ⌃⌥P", "Meditation, Sleep Stories & breathing"],
      ["Privacy", "No login, no profile, no ads", "Account & personalized profile"],
    ],
    reasons: [
      {
        title: "Pure ambient sound, zero bloat",
        body: "No daily check-ins, upsell banners, or sprawling media feeds. Click Noon in your menu bar, fade in rain, ocean waves, or a singing bowl, and breathe.",
      },
      {
        title: "Designed to live on your Mac",
        body: "Noon runs offline in macOS with a single quiet icon in the menu bar, light and dark themes, and instant pause from any app.",
      },
      {
        title: "Sounds that feel genuinely alive",
        body: "Whales sing in three independent layers, every singing-bowl strike rings with its own tone, and rain never repeats a loop.",
      },
    ],
    chooseNoon: [
      "You mainly use Calm for background nature sounds while working, reading, or unwinding on Mac",
      "You want a free, zero-account app with custom mixing and Pomodoro",
    ],
    chooseOther: [
      "You specifically subscribe to Calm for voice-guided meditations, celebrity Sleep Stories, and mindfulness courses",
    ],
    faq: [
      {
        q: "Does Noon include meditation or relaxation sounds?",
        a: "Yes — Noon includes a resonant singing bowl (with natural randomized strikes), ocean waves, whales, stream, campfire, crickets, wind, and a gently drifting heartbeat.",
      },
      {
        q: "Do I need an account to use Noon?",
        a: "No. Download it for Mac or open noonsound.com and press play immediately.",
      },
    ],
    related: ["portal", "tide", "ambient-sounds-for-meditation", "ambient-sounds-for-sleep"],
  },
  {
    slug: "moodist",
    name: "Moodist",
    title: "Native macOS Menu Bar Alternative to Moodist — Noon",
    description: "Love Moodist’s open-source ambient sounds? Noon builds on the same open Moodist audio library with a native macOS menu bar app, granular non-looping playback, Living Mix, and call auto-pause.",
    h1Main: "A native Mac evolution of",
    h1Accent: "Moodist",
    lead: "Noon openly credits and builds upon Moodist’s wonderful open-licensed recordings — re-engineered with a real-time granular audio engine that eliminates loops, Living Mix drift, and a polished native macOS menu bar app.",
    cardBlurb: "Built on Moodist’s open sound library — re-engineered as a native Mac menu bar app with zero loops and call ducking.",
    mix: {
      name: "Rainy Café",
      levels: { rain: 55, cafe: 50, city: 20, vinyl: 15 },
    },
    comparison: [
      ["Price", "100% free & MIT-licensed code", "Free & open source"],
      ["macOS experience", "Official native menu bar app + Liquid Glass", "Web-first (community Mac/Raycast wrappers)"],
      ["Playback engine", "Granular synthesis — eliminates audible loops", "Direct audio track looping"],
      ["Living Mix", "Automatic gentle channel volume drift", "Static volumes"],
      ["Sound curation", "21 loudness-matched, non-clipping sounds", "80+ individual recordings"],
      ["Quiet during calls", "Auto-fades during Zoom, Meet & FaceTime", "Manual pause"],
      ["Apple integration", "10 Shortcuts App Intents, Siri & Focus Filter", "Web shortcuts only"],
    ],
    reasons: [
      {
        title: "Same open spirit, zero audible loops",
        body: "Moodist’s recordings are great, but short files still loop noticeably after a few minutes. Noon’s granular engine slices and blends living fragments in real time so you never hear the seam.",
      },
      {
        title: "Curated & loudness-matched",
        body: "Every sound in Noon is normalized to the same comfortable level and protected by a master limiter — plus white noise and heartbeat are synthesized in code instead of looped.",
      },
      {
        title: "Built natively for macOS",
        body: "Enjoy Liquid Glass, 12 accents, a menu bar Pomodoro timer, global ⌃⌥P hotkey, Apple Focus Filters, and automatic Quiet During Calls.",
      },
    ],
    chooseNoon: [
      "You love Moodist’s sounds and want a polished, native macOS menu bar app",
      "You notice loops in standard recordings and want granular non-looping textures + Living Mix",
      "You want automatic muting during Zoom/Meet calls and Apple Shortcuts support",
    ],
    chooseOther: [
      "You want Moodist’s massive 80+ niche sound catalog (airports, submarines, specific street markets) or browser-based notepad/todo widgets",
    ],
    faq: [
      {
        q: "How is Noon related to Moodist?",
        a: "Noon uses open-licensed recordings (Pixabay License / CC0) sourced from the open Moodist library — fully credited in CREDITS.md — and transforms them with Noon’s custom granular audio engine, Living Mix, and native macOS interface.",
      },
      {
        q: "Is Noon also open source?",
        a: "Yes. Noon’s source code is published under the MIT license on GitHub.",
      },
    ],
    related: ["a-soft-murmur", "noisli", "blankie", "quiet-during-calls-mac"],
  },
  {
    slug: "blankie",
    name: "Blankie",
    title: "Blankie Alternative for Mac with Pomodoro & Call Ducking — Noon",
    description: "Comparing Blankie and Noon on macOS? Both are free menu bar mixers without loops — Noon adds a built-in Pomodoro timer, automatic Quiet During Calls, Focus Filters, and a web mixer.",
    h1Main: "A feature-rich alternative to",
    h1Accent: "Blankie for Mac",
    lead: "Blankie is a lovely free macOS menu bar mixer. If you want the same zero-subscription craft plus a built-in Pomodoro timer, automatic muting during Zoom or Meet calls, Apple Focus Filters, and a matching web app, try Noon.",
    cardBlurb: "Free macOS menu bar mixer adding Pomodoro, automatic call ducking, Focus Filters, and a web player.",
    mix: {
      name: "Cozy Cabin",
      levels: { campfire: 62, rain: 40, cat: 32 },
    },
    comparison: [
      ["Price", "100% free — no ads or subscriptions", "Free — no ads or subscriptions"],
      ["macOS menu bar app", "Native menu bar app + Liquid Glass + 12 accents", "Native macOS menu bar popover"],
      ["Non-looping sound", "Granular textures + Living Mix volume drift", "Multi-layered Kaleidoscopes"],
      ["Built-in Pomodoro", "Yes — 15–45 min focus + silent breaks + bowl", "No built-in Pomodoro"],
      ["Quiet during calls", "Auto-fades during Zoom, Meet, FaceTime & Telegram", "Manual pause"],
      ["Shortcuts & Focus", "10 App Intents, Siri & Focus Filter", "Basic system controls"],
      ["Web browser version", "Full 21-sound web mixer on noonsound.com", "Mac app only"],
    ],
    reasons: [
      {
        title: "Workday automation built in",
        body: "Start your Focus mix automatically when macOS Work Focus activates, run Pomodoro sprints from the menu bar, and let Noon pause itself whenever a call starts.",
      },
      {
        title: "Same mix in your browser too",
        body: "Working on a shared computer or want to share your exact soundscape with a teammate? Noon’s web mixer mirrors the Mac app with shareable mix links.",
      },
      {
        title: "Coherent Shuffle & instant presets",
        body: "One click on Shuffle builds a scene that actually makes sense together — a rainy café, a summer-night campfire, or the deep ocean with whales.",
      },
    ],
    chooseNoon: [
      "You want Pomodoro focus cycles and Quiet During Calls inside your menu bar mixer",
      "You use Apple Shortcuts, Siri, or macOS Focus Filters",
      "You want both a native Mac app and an instant web version",
    ],
    chooseOther: [
      "You already love Blankie’s specific sound library and don’t need Pomodoro or call ducking",
    ],
    faq: [
      {
        q: "Does Noon pause automatically on calls without microphone access?",
        a: "Yes. Noon checks macOS audio process state to detect active two-way calls (Zoom, Meet, FaceTime, Telegram) without ever opening or requesting microphone permission.",
      },
      {
        q: "Is Noon also completely free like Blankie?",
        a: "Yes — free on the Mac App Store, free via direct .dmg / Homebrew, and free on the web.",
      },
    ],
    related: ["noizio", "dark-noise", "moodist", "quiet-during-calls-mac"],
  },
];
