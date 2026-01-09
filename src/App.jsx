import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCHarAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+-={}[]<>?";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-gray-800 px-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold text-center text-white mb-6">
          🔐 Password Generator
        </h1>

        {/* Password Display */}
        <div className="flex mb-5 rounded-lg overflow-hidden border border-gray-700">
          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="w-full px-3 py-2 bg-gray-800 text-green-400 outline-none"
            placeholder="Generated password"
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 transition"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4 text-sm text-gray-300">
          {/* Length */}
          <div>
            <div className="flex justify-between mb-1">
              <label>Password Length</label>
              <span className="text-blue-400 font-semibold">{length}</span>
            </div>
            <input
              type="range"
              min={6}
              max={32}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full cursor-pointer accent-blue-500"
            />
          </div>

          {/* Checkboxes */}
          <div className="flex justify-between">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
                className="accent-blue-500"
              />
              Numbers
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCHarAllowed((prev) => !prev)}
                className="accent-blue-500"
              />
              Symbols
            </label>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center mt-6">
          Strong & secure passwords 🔒
        </p>
      </div>
    </div>
  );
}

export default App;
