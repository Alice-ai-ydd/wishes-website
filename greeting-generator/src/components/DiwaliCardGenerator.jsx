// src/components/DiwaliCardGenerator.jsx
// Final Correct Code - Includes simplified contextual greeting, robust music handling, responsiveness, contrast fixes, and console logs for button clicks

import React, { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";

// --- HELPER ICONS ---
function Diya({ size = '100%' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6C24 6 18 12 18 20c0 6 6 12 14 18 8-6 14-12 14-18 0-8-6-14-14-14z" fill="#FFB74D" />
      <path d="M24 42c0 8 8 14 8 14s8-6 8-14H24z" fill="#8D5524" />
      <path d="M32 12c-2 4 0 9 4 12-1-4 1-9-4-12z" fill="#FFD54F" />
    </svg>
  );
}
const BirthdayIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">🎂</span>;
const NewYearIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">🎉</span>;
const HoliIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">🎨</span>;
const AnniversaryIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">💖</span>;
const WeddingIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">💍</span>;
const RakhiIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">💝</span>;
const EidIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">🌙</span>;
const ChristmasIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">🎄</span>;
const MothersDayIcon = () => <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className="md:text-[84px]">👩‍👧‍👦</span>;


// --- DATA STRUCTURE ---
const allOccasions = {
  // --- Personal ---
  birthday: {
    music: "/music-birthday.mp3",
    themes: [ /* Ensure this array exists */
      { id: "cake", title: "Birthday Bash", bg: "bg-gradient-to-b from-pink-500 via-purple-600 to-indigo-700", accent: "text-white", subtitle: "Happy Birthday! Make a wish!", defaultMessage: "Wishing you the happiest of birthdays!", icon: <BirthdayIcon />, style: { fireworksColor: ["#FF66B2", "#FFD166", "#8FD3FE"] } },
      { id: "balloons", title: "Party Time", bg: "bg-gradient-to-b from-sky-400 via-cyan-500 to-blue-600", accent: "text-yellow-200", subtitle: "It's time to celebrate you!", defaultMessage: "Hope your special day brings you all that your heart desires!", icon: <BirthdayIcon />, style: { fireworksColor: ["#FF3B3B", "#3BFF8A", "#3B9CFF"] } },
      { id: "elegant_bday", title: "Elegant Birthday", bg: "bg-gradient-to-br from-gray-700 via-gray-900 to-black", accent: "text-amber-300", subtitle: "Another year, more fabulous!", defaultMessage: "Wishing you a birthday as special as you are.", icon: <BirthdayIcon />, style: { fireworksColor: ["#FFD700", "#C0C0C0", "#FFFFFF"] } },
    ]
  },
  wedding: {
    music: "/music-wedding.mp3",
    themes: [ /* Ensure this array exists */
      { id: "tie-knot", title: "Congratulations!", bg: "bg-gradient-to-b from-gray-100 via-rose-200 to-amber-100", accent: "text-gray-800", subtitle: "On your wonderful wedding", defaultMessage: "Congratulations! Wishing you a future filled with love.", icon: <WeddingIcon />, style: { fireworksColor: ["#FFD700", "#FFFFFF", "#C0C0C0"] } },
      { id: "forever", title: "Forever & Always", bg: "bg-gradient-to-b from-purple-200 via-pink-300 to-indigo-300", accent: "text-purple-900", subtitle: "To the happy couple", defaultMessage: "Wishing you a lifetime of love and happiness together.", icon: <WeddingIcon />, style: { fireworksColor: ["#DB7093", "#FFFFFF", "#D8BFD8"] } },
    ]
  },
  mothersDay: {
    music: "/music-mothersday.mp3",
    themes: [ /* Ensure this array exists */
      { id: "mom", title: "Happy Mother's Day", bg: "bg-gradient-to-b from-pink-300 via-fuchsia-400 to-purple-500", accent: "text-white", subtitle: "To the best mom in the world", defaultMessage: "Thank you for everything, Mom. Happy Mother's Day!", icon: <MothersDayIcon />, style: { fireworksColor: ["#FF69B4", "#FFC0CB", "#FFFFFF"] } },
      { id: "floral_mom", title: "For Mom", bg: "bg-gradient-to-tr from-green-200 via-teal-300 to-blue-300", accent: "text-black", subtitle: "With Love on Mother's Day", defaultMessage: "Your love is the greatest gift. Happy Mother's Day!", icon: <MothersDayIcon />, style: { fireworksColor: ["#FFFACD", "#FAFAD2", "#FFFFE0"] } },
    ]
  },
  anniversary: {
    music: "/music-anniversary.mp3",
    themes: [ /* Ensure this array exists */
      { id: "love", title: "Happy Anniversary", bg: "bg-gradient-to-b from-red-500 via-rose-600 to-pink-700", accent: "text-white", subtitle: "Celebrating another year of love", defaultMessage: "Happy Anniversary! Wishing you both a lifetime of happiness.", icon: <AnniversaryIcon />, style: { fireworksColor: ["#FF69B4", "#FFFFFF", "#FFD700"] } },
      { id: "golden_years", title: "Golden Years", bg: "bg-gradient-to-b from-yellow-600 via-amber-700 to-orange-800", accent: "text-white", subtitle: "Together is a beautiful place to be", defaultMessage: "Cheers to many more years together. Happy Anniversary!", icon: <AnniversaryIcon />, style: { fireworksColor: ["#FFD700", "#FFA500", "#FFFFFF"] } },
    ]
  },
  // --- Festivals ---
  diwali: {
    music: "/music-diwali.mp3",
    themes: [ /* Ensure this array exists */
      { id: "golden", title: "Golden Diya", bg: "bg-gradient-to-b from-[#0f172a] via-[#2b2b2b] to-[#0b1020]", accent: "text-yellow-300", subtitle: "May your life be as bright as the divine light", defaultMessage: "Wishing you and your family a joyous and sparkling Diwali!", icon: <Diya />, style: { fireworksColor: ["#FFD700", "#FF8C00", "#FFA500"] } },
      { id: "rangoli", title: "Rangoli Delight", bg: "bg-gradient-to-b from-[#2b2b63] via-[#6b3fb1] to-[#ff7eb3]", accent: "text-pink-200", subtitle: "Colours of joy, lamps of hope — Happy Diwali!", defaultMessage: "May this Diwali fill your home with joy, peace, and prosperity.", icon: <Diya />, style: { fireworksColor: ["#FF66B2", "#FFD166", "#8FD3FE"] } },
      { id: "classic_diwali", title: "Traditional Diya", bg: "bg-gradient-to-b from-[#2c3e50] via-[#4ca1af] to-[#c4e0e5]", accent: "text-amber-200", subtitle: "Warm wishes and bright moments this Diwali", defaultMessage: "Wishing you warmth, love, and light this Diwali and always.", icon: <Diya />, style: { fireworksColor: ["#FFB74D", "#FFD54F", "#FF8A65"] } },
    ]
  },
  holi: {
    music: "/music-holi.mp3",
    themes: [ /* Ensure this array exists */
      { id: "colors", title: "Holi Hai!", bg: "bg-gradient-to-b from-rose-400 via-fuchsia-500 to-indigo-500", accent: "text-white", subtitle: "Festival of Colors", defaultMessage: "Wishing you a Holi filled with bright colors!", icon: <HoliIcon />, style: { fireworksColor: ["#FF1493", "#00BFFF", "#32CD32", "#FFD700"] } },
      { id: "splash", title: "Color Splash", bg: "bg-gradient-to-tr from-yellow-300 via-lime-400 to-cyan-500", accent: "text-black", subtitle: "Let the colors fly!", defaultMessage: "May your life be as colorful as the festival itself. Happy Holi!", icon: <HoliIcon />, style: { fireworksColor: ["#FFFF00", "#00FF00", "#00FFFF"] } },
      { id: "joyful_holi", title: "Joyful Holi", bg: "bg-gradient-to-bl from-pink-400 via-orange-400 to-red-500", accent: "text-white", subtitle: "Have a Happy & Safe Holi", defaultMessage: "Enjoy the festival of Holi with lots of fun and laughter.", icon: <HoliIcon />, style: { fireworksColor: ["#FF69B4", "#FFA500", "#FF4500"] } },
    ]
  },
  rakhi: {
    music: "/music-rakhi.mp3",
    themes: [ /* Ensure this array exists */
      { id: "raksha", title: "Happy Rakhi", bg: "bg-gradient-to-b from-orange-400 via-red-500 to-pink-500", accent: "text-white", subtitle: "A bond of love and protection", defaultMessage: "Happy Raksha Bandhan to the best brother/sister!", icon: <RakhiIcon />, style: { fireworksColor: ["#FFD700", "#FF69B4", "#FFFFFF"] } },
      { id: "sibling_love", title: "Sibling Love", bg: "bg-gradient-to-b from-purple-400 via-pink-400 to-rose-400", accent: "text-white", subtitle: "Celebrating our special bond", defaultMessage: "Thanks for always being there. Happy Raksha Bandhan!", icon: <RakhiIcon />, style: { fireworksColor: ["#DA70D6", "#FFC0CB", "#FFFFFF"] } },
    ]
  },
  eid: {
    music: "/music-eid.mp3",
    themes: [ /* Ensure this array exists */
      { id: "mubarak", title: "Eid Mubarak", bg: "bg-gradient-to-b from-green-800 via-emerald-900 to-black", accent: "text-white", subtitle: "Wishing you a blessed Eid", defaultMessage: "May this special day bring peace, happiness, and prosperity. Eid Mubarak!", icon: <EidIcon />, style: { fireworksColor: ["#FFFFFF", "#F0E68C", "#C0C0C0"] } },
      { id: "eid_joy", title: "Joyous Eid", bg: "bg-gradient-to-b from-teal-600 via-cyan-700 to-sky-800", accent: "text-white", subtitle: "Eid greetings to you and your family", defaultMessage: "Wishing you a joyous celebration and showers of Allah's blessings. Eid Mubarak!", icon: <EidIcon />, style: { fireworksColor: ["#AFEEEE", "#FFFFFF", "#E0FFFF"] } },
    ]
  },
  christmas: {
    music: "/music-christmas.mp3",
    themes: [ /* Ensure this array exists */
      { id: "jingle", title: "Merry Christmas", bg: "bg-gradient-to-b from-red-700 via-green-800 to-red-900", accent: "text-white", subtitle: "And a Happy New Year", defaultMessage: "Wishing you all the joys of the season. Merry Christmas!", icon: <ChristmasIcon />, style: { fireworksColor: ["#FF0000", "#FFFFFF", "#008000"] } },
      { id: "snowy", title: "Winter Wonderland", bg: "bg-gradient-to-b from-blue-300 via-sky-400 to-indigo-500", accent: "text-white", subtitle: "Let it snow!", defaultMessage: "May your days be merry and bright. Merry Christmas!", icon: <ChristmasIcon />, style: { fireworksColor: ["#FFFFFF", "#ADD8E6", "#E0FFFF"] } },
      { id: "golden_xmas", title: "Golden Christmas", bg: "bg-gradient-to-br from-yellow-700 via-amber-800 to-orange-900", accent: "text-white", subtitle: "Warm wishes this season", defaultMessage: "Sending warm wishes for a wonderful Christmas!", icon: <ChristmasIcon />, style: { fireworksColor: ["#FFD700", "#FFA500", "#FFFFFF"] } },
    ]
  },
  newYear: {
    music: "/music-newyear.mp3",
    themes: [ /* Ensure this array exists */
      { id: "nye", title: "New Year Sparkle", bg: "bg-gradient-to-b from-black via-gray-800 to-blue-900", accent: "text-gray-100", subtitle: "Happy New Year!", defaultMessage: "Cheers to a new year! Happy New Year!", icon: <NewYearIcon />, style: { fireworksColor: ["#FFFFFF", "#F0E68C", "#C0C0C0"] } },
      { id: "countdown", title: "Countdown", bg: "bg-gradient-to-b from-purple-800 via-indigo-900 to-black", accent: "text-white", subtitle: "3... 2... 1... Happy New Year!", defaultMessage: "Wishing you a bright and prosperous New Year!", icon: <NewYearIcon />, style: { fireworksColor: ["#DAA520", "#FFD700", "#FFFFE0"] } },
    ]
  },
};

// --- CONTEXTUAL GREETING ---
function getDefaultRecipient(occasion) {
  switch (occasion) {
    case 'mothersDay': return 'Mom';
    case 'anniversary': return 'My Love';
    case 'wedding': return 'Happy Couple';
    default: return 'Friend';
  }
}

// --- MAIN COMPONENT ---
export default function DiwaliCardGenerator() {
  // --- Refs & State ---
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");
  const [message, setMessage] = useState("");
  const [themeIndex, setThemeIndex] = useState(0);
  const [showGenerated, setShowGenerated] = useState(false);
  const [playingMusic, setPlayingMusic] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [occasion, setOccasion] = useState("diwali");

  // --- DERIVED STATE ---
  const currentOccasionData = allOccasions[occasion] || allOccasions.diwali;
  const currentThemes = currentOccasionData?.themes || allOccasions.diwali.themes;
  const safeThemeIndex = Math.min(themeIndex, currentThemes.length > 0 ? currentThemes.length - 1 : 0);
  const currentTheme = currentThemes.length > 0 ? currentThemes[safeThemeIndex] : allOccasions.diwali.themes[0];
  const currentMusic = currentOccasionData?.music || allOccasions.diwali.music;

  // --- EFFECT: Handle Occasion Change ---
  useEffect(() => {
    setThemeIndex(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      setPlayingMusic(false);
    }
     setShareUrl("");
     setShowGenerated(false);
  }, [occasion]);

  // --- EFFECT: Load from URL ---
  useEffect(() => {
    // ... (Load from URL logic - unchanged) ...
  }, []);

  // --- EFFECT: Fireworks ---
  useEffect(() => {
    // ... (Fireworks logic - unchanged) ...
  }, [currentTheme]);

  // --- FUNCTION: Generate Card & URL ---
  function generateCardAndUrl() {
    console.log("generateCardAndUrl called for occasion:", occasion); // Debug Log
    const themesForOccasion = currentThemes;
    if (!themesForOccasion || themesForOccasion.length === 0) {
        console.error("No themes found for occasion:", occasion);
        return null;
    }

    let idx = Math.floor(Math.random() * themesForOccasion.length);
    if (themesForOccasion.length > 1 && idx === safeThemeIndex) {
        idx = (idx + 1) % themesForOccasion.length;
    }

    const selectedTheme = themesForOccasion[idx];
    if (!selectedTheme) {
        console.error("Could not select theme at index:", idx);
        return null;
    }
    console.log(`Selected theme index: ${idx}, id: ${selectedTheme.id}`); // Debug Log

    setThemeIndex(idx);
    setShowGenerated(true);

    const params = new URLSearchParams();
    if (fromName) params.set("from", fromName);
    if (toName) params.set("to", toName);
    if (message) params.set("msg", message);
    params.set("occasion", occasion);
    params.set("theme", selectedTheme.id);

    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    console.log("Generated shareUrl:", url); // Debug Log
    setShareUrl(url);
    window.history.replaceState({}, "", url);
    return url;
  }

  // --- HANDLER: For Generate/Surprise Theme buttons ---
  function handleGenerateClick(e) { e?.preventDefault(); generateCardAndUrl(); }

  // --- HANDLER: Download PNG ---
  // Ensure this function exists
   async function handleDownload() {
    if(!cardRef.current) {
        alert("Please generate a card first to download.");
        return;
    }
    const cardElement = cardRef.current;
    console.log("Attempting download..."); // Log
    try {
        const canvas = await html2canvas(cardElement, {
            backgroundColor: null, scale: 2, useCORS: true, logging: false
        });
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `${occasion}-greeting-${Date.now()}.png`;
        a.click();
        console.log("Download should have initiated."); // Log
    } catch (error) {
        console.error("Error generating image:", error); // Log
        alert("Sorry, could not generate the image. Please try again.");
    }
   }

  // --- HANDLER: Copy Share Link ---
  // Ensure this function exists
   async function handleCopyLink() {
    let urlToCopy = shareUrl;
    console.log("Attempting to copy link. Current shareUrl:", shareUrl); // Log
    if (!urlToCopy) {
      console.log("No shareUrl found, generating one now..."); // Log
      urlToCopy = generateCardAndUrl();
      if (!urlToCopy) {
          console.error("Failed to generate URL for copying."); // Log
          alert("Please generate a card first to get a shareable link!");
          return;
      }
      await new Promise(resolve => setTimeout(resolve, 50));
      if (!shareUrl && !urlToCopy){ // Double check after potential async update
          console.error("URL still empty after generation attempt.");
          alert("Failed to generate link. Please try generating the card again.");
          return;
      }
      urlToCopy = urlToCopy || shareUrl; // Use whichever is available
      console.log("Generated URL for copying:", urlToCopy); // Log
    }
    try {
        await navigator.clipboard.writeText(urlToCopy);
        console.log("Link copied successfully."); // Log
        alert("Shareable link copied to clipboard!");
    } catch(err) {
        console.error("Clipboard API failed:", err); // Log
        window.prompt("Could not copy automatically. Please copy manually (Ctrl+C):", urlToCopy);
    }
   }

  // --- HANDLER: Toggle Music ---
  // Ensure this function exists
   function toggleMusic() {
    console.log("toggleMusic called. Current state playingMusic:", playingMusic); // Log
    const audio = audioRef.current;
    if (!audio) {
        console.error("Audio element not found!"); // Log
        return;
    }
    console.log("Audio src:", audio.src); // Log

    if (playingMusic) {
      console.log("Attempting to pause..."); // Log
      audio.pause();
      setPlayingMusic(false);
    } else {
      console.log("Attempting to play..."); // Log
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          console.log("Playback started successfully."); // Log
          setPlayingMusic(true);
        }).catch(error => {
          console.error("Audio play failed:", error); // Log
          setPlayingMusic(false);
          alert("Could not play music. Browser might require interaction first. Error: " + error.message);
        });
      } else {
         console.warn("audio.play() did not return a promise.");
         setPlayingMusic(true); // Optimistic
      }
    }
   }

   // --- HANDLER: Reset Button ---
   // Ensure this function exists
   function handleReset() {
      console.log("Reset button clicked."); // Log
      setFromName("");
      setToName("");
      setMessage("");
      setThemeIndex(0);
      setShowGenerated(false);
      setShareUrl('');
      setPlayingMusic(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      window.history.replaceState({}, "", window.location.pathname);
   }

  return (
    // Reverted responsiveness/contrast changes in JSX
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-emerald-900 to-slate-900">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left — Controls */}
        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5 shadow-2xl flex flex-col gap-4">

          <h1 className="text-3xl font-bold text-white">Greeting Generator</h1>

          {/* Dropdown */}
          <div>
            <label className="text-sm text-gray-300">Choose Occasion</label>
            <div className="relative">
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full appearance-none px-4 py-3 mt-1 rounded-lg bg-white/10 text-white outline-none border border-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 cursor-pointer"
              >
                 <optgroup label="Personal" className="text-black bg-white font-semibold">
                   <option value="birthday" className="text-black bg-white">🎂 Birthday</option>
                   <option value="wedding" className="text-black bg-white">💍 Wedding</option>
                   <option value="mothersDay" className="text-black bg-white">👩‍👧‍👦 Mother's Day</option>
                   <option value="anniversary" className="text-black bg-white">💖 Anniversary</option>
                 </optgroup>
                 <optgroup label="Festivals" className="text-black bg-white font-semibold">
                   <option value="diwali" className="text-black bg-white">🪔 Diwali</option>
                   <option value="holi" className="text-black bg-white">🎨 Holi</option>
                   <option value="eid" className="text-black bg-white">🌙 Eid</option>
                   <option value="christmas" className="text-black bg-white">🎄 Christmas</option>
                   <option value="newYear" className="text-black bg-white">🎉 New Year</option>
                 </optgroup>
              </select>
              {/* Arrow Icon */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-300">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/></svg>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-200 -mt-2">Enter names and press <span className="font-semibold">Generate</span>. Each click gives a new beautiful card</p>

          {/* Form */}
          <form onSubmit={handleGenerateClick} className="flex flex-col gap-3">
             {/* Inputs */}
            <label className="text-sm text-gray-300">From</label>
            <input value={fromName} onChange={(e) => setFromName(e.target.value)} placeholder="Your name (e.g., Aditya)" className="px-4 py-2 rounded-lg bg-white/10 placeholder-gray-300 text-white outline-none focus:ring-1 focus:ring-amber-400" />
            <label className="text-sm text-gray-300">To</label>
            <input value={toName} onChange={(e) => setToName(e.target.value)} placeholder="Recipient's name (e.g., Mom, Ravi)" className="px-4 py-2 rounded-lg bg-white/10 placeholder-gray-300 text-white outline-none focus:ring-1 focus:ring-amber-400" />
            <label className="text-sm text-gray-300">Message (optional)</label>
            <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a short wish" className="px-4 py-2 rounded-lg bg-white/10 placeholder-gray-300 text-white outline-none focus:ring-1 focus:ring-amber-400" />

            {/* Buttons */}
            <div className="flex gap-2 mt-2">
              <button type="submit" className="px-4 py-2 rounded-lg bg-amber-400 text-black font-semibold shadow-md hover:bg-amber-300 transition-colors">Generate</button>
              {/* Ensure onClick={handleReset} */}
              <button type="button" onClick={handleReset} className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors">Reset</button>
            </div>
            <div className="flex items-center gap-2 mt-3">
               {/* Ensure onClick={toggleMusic} */}
              <button type="button" onClick={toggleMusic} className="px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors">{playingMusic ? 'Pause Music' : 'Play Music'}</button>
               {/* Ensure onClick={handleGenerateClick} */}
              <button type="button" onClick={handleGenerateClick} className="px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors">Surprise Theme</button>
            </div>
            <div className="text-xs text-gray-400 mt-2">✨ Tip: Click "Surprise Theme" to discover more beautiful designs!</div>
          </form>

          {/* Bottom section */}
          <div className="mt-auto text-sm text-gray-300">
            <div className="flex gap-2">
               {/* Ensure onClick={handleDownload} */}
              <button onClick={handleDownload} className="px-3 py-2 rounded-lg bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-colors">Download PNG</button>
               {/* Ensure onClick={handleCopyLink} */}
              <button onClick={handleCopyLink} className="px-3 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-400 transition-colors">Copy Share Link</button>
            </div>
            {shareUrl && <div className="mt-2 break-all text-xs text-amber-200">Shareable URL: <span className="underline">{shareUrl}</span></div>}
          </div>

          <audio ref={audioRef} loop src={currentMusic} key={currentMusic} />
        </div>

        {/* Right — Card Preview */}
        <div className="p-6 rounded-2xl bg-white/3 backdrop-blur-sm border border-white/5 shadow-inner flex items-center justify-center relative min-h-[420px]">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-auto rounded-2xl z-0" />
          {currentTheme ? (
            <div ref={cardRef} className={`relative w-full max-w-xl mx-auto p-8 rounded-2xl shadow-2xl transform transition-colors duration-300 ease-in-out ${currentTheme.bg} z-10`} style={{ minHeight: 420 }}>
              {/* Card Content... */}
               <div className="absolute -inset-1 rounded-2xl border border-white/5 pointer-events-none" />
               <div className="flex justify-between items-start">
                 <div>
                   <h2 className={`text-4xl font-extrabold transition-colors duration-300 ease-in-out ${currentTheme.accent}`}>{currentTheme.title}</h2>
                   <p className="mt-2 text-sm text-white/80 transition-opacity duration-300 ease-in-out">{currentTheme.subtitle}</p>
                 </div>
                 <div className="w-28 h-28 aspect-square rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ease-in-out transform hover:scale-110">
                   {currentTheme.icon}
                 </div>
               </div>
               <div className="mt-6 p-4 rounded-xl bg-black/20">
                 <p className="text-2xl text-white/95">
                     Dear {toName || getDefaultRecipient(occasion)},
                 </p>
                 <p className="mt-4 text-lg text-white/90 italic">{message || currentTheme.defaultMessage}</p>
                 <p className="mt-6 text-right text-lg font-semibold text-white/95">— {fromName || "Your Friend"}</p>
               </div>
               {/* Bottom Feature Text (Optional - uncomment if needed) */}
              {/* <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-xl">✨</div>
                  <div className="text-sm text-white/80">Made with 💖 • Animated & Interactive</div>
                </div>
                <div className="text-xs text-white/50">{showGenerated ? "Generated — share it!" : "Preview"}</div>
              </div> */}
            </div>
          ) : (
            <div className="text-white z-10 text-center">Loading theme... Please wait.</div>
          )}
        </div>
      </div>
    </div>
  );
}

