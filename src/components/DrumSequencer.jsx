// import React, { useState, useRef, useEffect } from "react";
// import * as Tone from "tone";

// const instruments = [
//   { name: "Kick", url: "/samples/kick.wav" },
//   { name: "Snare", url: "/samples/snare.wav" },
//   { name: "Hi-Hat", url: "/samples/hihat.wav" },
//   { name: "808", url: "/samples/808.wav" }
// ];

// const DrumSequencer = () => {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [bpm, setBpm] = useState(100);
//   const [loop, setLoop] = useState(true);

//   const steps = 64; // 4 bars
//   const [pattern, setPattern] = useState(
//     instruments.map(() => Array(steps).fill(false))
//   );
//   const [playhead, setPlayhead] = useState(0);

//   const playersRef = useRef(null);
//   const repeatIdRef = useRef(null);
//   const rafRef = useRef(null);

//   const toggleStep = (row, col) => {
//     const newPattern = pattern.map((r, i) =>
//       r.map((cell, j) => (i === row && j === col ? !cell : cell))
//     );
//     setPattern(newPattern);
//   };

//   const updatePlayhead = () => {
//     const stepDuration = 60 / bpm / 4;
//     const pos = Math.floor(Tone.Transport.seconds / stepDuration) % steps;
//     setPlayhead(pos);
//     rafRef.current = requestAnimationFrame(updatePlayhead);
//   };

//   const start = async () => {
//     await Tone.start();
//     Tone.Transport.stop();
//     Tone.Transport.cancel();
//     Tone.Transport.bpm.value = bpm;

//     if (!playersRef.current) {
//       playersRef.current = new Tone.Players(
//         Object.fromEntries(instruments.map(i => [i.name, i.url]))
//       ).toDestination();
//     }

//     let step = 0;
//    repeatIdRef.current = Tone.Transport.scheduleRepeat((time) => {
//   const stepDuration = 60 / bpm / 4; 
//   const currentStep = Math.floor(Tone.Transport.seconds / stepDuration) % steps;

//   // Trigger sounds
//   pattern.forEach((row, rowIndex) => {
//     if (row[currentStep]) {
//       playersRef.current.player(instruments[rowIndex].name).start(time);
//     }
//   });
// }, "16n");


//     Tone.Transport.start();
//     setIsPlaying(true);
//     updatePlayhead();
//   };

//   const stop = () => {
//     Tone.Transport.stop();
//     if (repeatIdRef.current) {
//       Tone.Transport.clear(repeatIdRef.current);
//       repeatIdRef.current = null;
//     }
//     cancelAnimationFrame(rafRef.current);
//     setIsPlaying(false);
//     setPlayhead(0);
//   };

//   // Space = Play/Pause
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.code === "Space") {
//         e.preventDefault();
//         if (isPlaying) {
//           stop();
//         } else {
//           start();
//         }
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isPlaying]); 

//   useEffect(() => {
//     return () => {
//       cancelAnimationFrame(rafRef.current);
//       Tone.Transport.stop();
//       Tone.Transport.cancel();
//     };
//   }, []);

//   return (
//     <div className="p-4 text-white">
//       <h2 className="text-xl font-bold mb-2">Drum Sequencer (4 Bars)</h2>

//       {/* Controls */}
//       <div className="flex gap-4 mb-4">
//         <label>BPM:
//           <input
//             type="number"
//             value={bpm}
//             onChange={(e) => setBpm(Number(e.target.value))}
//             className="border px-2 py-1 ml-2"
//           />
//         </label>

//         <label>Loop:
//           <input
//             type="checkbox"
//             checked={loop}
//             onChange={() => setLoop(!loop)}
//             className="ml-2"
//           />
//         </label>
//       </div>

//       {/* Sequencer Grid */}
//       <div className="grid gap-1 relative">
//         {instruments.map((inst, row) => (
//           <div key={row} className="flex items-center">
//             <div className="w-20 font-semibold">{inst.name}</div>

//             {/*  cues / knobs */}
//             <div className="border p-2 flex">
//    {Array.from({ length: steps }).map((_, col) => (
//               <div key={col} className="relative">
//                 {/* Step button */}
//                 <button
//                   onClick={() => toggleStep(row, col)}
//                   className={`w-6 h-6 border border-gray-700 mx-1 ${
//                     pattern[row][col] ? "bg-purple-800" : "bg-gray-900"
//                   } ${playhead === col ? "border-red-500 border-2" : ""}`}
//                 />
//                 {/* Bar marker */}
//                 {col % 16 === 0 && col !== 0 && (
//                   <div className="absolute top-0 left-0 h-6 w-px bg-black"></div>
//                 )}
//               </div>
//             ))}
//             </div>
         
//           </div>
//         ))}
//       </div>

//       {/* Play / Stop Buttons */}
//       <div className="mt-4 flex gap-2">
//         {!isPlaying ? (
//           <button
//             onClick={start}
//             className="px-4 py-2 bg-green-500 text-white rounded"
//           >
//             Play
//           </button>
//         ) : (
//           <button
//             onClick={stop}
//             className="px-4 py-2 bg-red-500 text-white rounded"
//           >
//             Stop
//           </button>
//         )}
//       </div>

//       <p className="mt-2 text-sm text-gray-500">Press <b>Space</b> to Play/Pause</p>
//     </div>
//   );
// };

// export default DrumSequencer;




import React, { useState, useRef, useEffect } from "react";
import * as Tone from "tone";

const instruments = [
  { name: "Kick", url: "/samples/kick.wav" },
  { name: "Snare", url: "/samples/snare.wav" },
  { name: "Hi-Hat", url: "/samples/hihat.wav" },
  { name: "808", url: "/samples/808.wav" }
];

const DrumSequencer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(100);
  const [loop, setLoop] = useState(true);

  const steps = 64; // 4 bars
  const [pattern, setPattern] = useState(
    instruments.map(() => Array(steps).fill(false))
  );
  const [playhead, setPlayhead] = useState(0);

  const playersRef = useRef(null);
  const repeatIdRef = useRef(null);
  const rafRef = useRef(null);

  // ✅ preload samples once
  useEffect(() => {
    playersRef.current = new Tone.Players(
      Object.fromEntries(instruments.map(i => [i.name, i.url])),
      () => console.log("✅ Samples loaded")
    ).toDestination();

    return () => {
      Tone.Transport.stop();
      Tone.Transport.cancel();
    };
  }, []);

  const toggleStep = (row, col) => {
    const newPattern = pattern.map((r, i) =>
      r.map((cell, j) => (i === row && j === col ? !cell : cell))
    );
    setPattern(newPattern);
  };

  const updatePlayhead = () => {
    const stepDuration = 60 / bpm / 4;
    const pos = Math.floor(Tone.Transport.seconds / stepDuration) % steps;
    setPlayhead(pos);
    rafRef.current = requestAnimationFrame(updatePlayhead);
  };

  const start = async () => {
    await Tone.start();
    Tone.Transport.stop();
    Tone.Transport.cancel();
    Tone.Transport.seconds = 0; // reset transport
    Tone.Transport.bpm.value = bpm;

    repeatIdRef.current = Tone.Transport.scheduleRepeat((time) => {
      const stepDuration = 60 / bpm / 4;
      const currentStep = Math.floor(Tone.Transport.seconds / stepDuration) % steps;

      pattern.forEach((row, rowIndex) => {
        if (row[currentStep]) {
          playersRef.current.player(instruments[rowIndex].name).start(time);
        }
      });
    }, "16n");

    Tone.Transport.start("+0.1"); // add slight buffer so step 0 fires
    setIsPlaying(true);
    updatePlayhead();
  };

  const stop = () => {
    Tone.Transport.stop();
    if (repeatIdRef.current) {
      Tone.Transport.clear(repeatIdRef.current);
      repeatIdRef.current = null;
    }
    cancelAnimationFrame(rafRef.current);
    setIsPlaying(false);
    setPlayhead(0);
  };

  // 🎹 Spacebar Play/Pause
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        if (isPlaying) {
          stop();
        } else {
          start();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying]);

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-2">Drum Sequencer (4 Bars)</h2>

      {/* Controls */}
      <div className="flex gap-4 mb-4">
        <label>
          BPM:
          <input
            type="number"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="border px-2 py-1 ml-2 text-black"
          />
        </label>

        <label>
          Loop:
          <input
            type="checkbox"
            checked={loop}
            onChange={() => setLoop(!loop)}
            className="ml-2"
          />
        </label>
      </div>

      {/* Sequencer Grid */}
      <div className="grid gap-1 relative">
        {instruments.map((inst, row) => (
          <div key={row} className="flex items-center">
            <div className="w-20 font-semibold">{inst.name}</div>
            <div className="border p-2 flex">
              {Array.from({ length: steps }).map((_, col) => (
                <div key={col} className="relative">
                  <button
                    onClick={() => toggleStep(row, col)}
                    className={`w-6 h-6 border border-gray-700 mx-1 ${
                      pattern[row][col] ? "bg-purple-800" : "bg-gray-900"
                    } ${playhead === col ? "border-red-500 border-2" : ""}`}
                  />
                  {/* Bar marker */}
                  {col % 16 === 0 && col !== 0 && (
                    <div className="absolute top-0 left-0 h-full w-px bg-gray-500"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Play / Stop */}
      <div className="mt-4 flex gap-2">
        {!isPlaying ? (
          <button
            onClick={start}
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Play
          </button>
        ) : (
          <button
            onClick={stop}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Stop
          </button>
        )}
      </div>

      <p className="mt-2 text-sm text-gray-400">Press <b>Space</b> to Play/Pause</p>
    </div>
  );
};

export default DrumSequencer;

