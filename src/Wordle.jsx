import React, { useState, useEffect } from "react";
import { words } from "./words";

const Wordle = () => {
  const [solution, setSolution] = useState("");
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isWin, setIsWin] = useState(false);

  console.log(`Greetings to the developers ;D, this word is ${solution}`);

  const startNewGame = () => {
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setSolution(randomWord);
    setGuesses([]);
    setCurrentGuess("");
    setMessage("");
    setGameOver(false);
    setShowModal(false);
    setIsWin(false);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const checkGuess = (guess) => {
    if (gameOver) return;
    if (guess.length !== 5) {
      setMessage("Word must be 5 letters");
      return;
    }

    const newGuesses = [...guesses, guess];
    setGuesses(newGuesses);
    setCurrentGuess("");

    if (guess === solution) {
      setMessage("Congratulations, you won!");
      setGameOver(true);
      setIsWin(true);
      setShowModal(true);
    } else if (newGuesses.length >= 6) {
      setMessage(`Game Over. The word was: ${solution}`);
      setGameOver(true);
      setIsWin(false);
      setShowModal(true);
    } else {
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (gameOver) return; 

    if (e.key === "Enter") {
      checkGuess(currentGuess.toLowerCase());
    } else if (e.key === "Backspace") {
      setCurrentGuess(currentGuess.slice(0, -1));
    } else if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < 5) {
      setCurrentGuess(currentGuess + e.key);
    }
  };

  const getCellColor = (letter, index, guess) => {
    if (!solution) return "bg-white";
    if (solution[index] === letter) return "bg-green-500 text-white";
    if (solution.includes(letter)) return "bg-yellow-400 text-white";
    return "bg-gray-300 text-gray-800";
  };

  return (
    <div
      tabIndex="0"
      onKeyDown={handleKeyPress}
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white font-sans outline-none select-none relative"
    >
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 tracking-wide">
        Guess <span className="text-yellow-400">the Word</span>
      </h1>

      <div className="flex flex-col space-y-2 mb-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex justify-center space-x-2">
            {(guesses[i] || (i === guesses.length ? currentGuess : ""))
              .padEnd(5)
              .split("")
              .map((letter, j) => (
                <div
                  key={j}
                  className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center border-2 border-gray-600 text-xl font-bold uppercase rounded-md transition-all duration-200 
                    ${
                      guesses[i]
                        ? getCellColor(letter, j, guesses[i])
                        : "bg-gray-800 text-gray-400"
                    }`}
                >
                  {letter}
                </div>
              ))}
          </div>
        ))}
      </div>

      <p className="text-sm text-gray-400 mt-1">
        Project made by <a className="underline" href="https://leszczynski-karol.github.io/">Karol Leszczyński</a>
      </p>

  
      {showModal && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 text-center w-80 animate-fadeIn">
            <h2
              className={`text-2xl font-bold mb-4 ${
                isWin ? "text-green-400" : "text-red-400"
              }`}
            >
              {isWin ? "You Won!" : "Game Over"}
            </h2>
            <p className="text-gray-300 mb-6">
              {isWin
                ? "Great job! You guessed the word!"
                : `The word was: `}
              {!isWin && (
                <span className="font-bold text-yellow-400">{solution}</span>
              )}
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg transition"
              >
                Close
              </button>
              <button
                onClick={startNewGame}
                className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wordle;
