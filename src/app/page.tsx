"use client";
import { useEffect, useState } from "react";

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export default function Home() {
  const [guess, setGuess] = useState<number>(0);
  const [shake, setShake] = useState(false);

  const [value, setValue] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [L, setL] = useState<number>(0);
  const [U, setU] = useState<number>(1000);
  const [win, setWin] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [attempt, setAttempt] = useState<number>(0);

  const showMessage = (msg: string, isWin = false) => {
    setMessage(msg);
    setWin(isWin);
    setShowToast(true);
  };
  const validateNumber = () => {
    setAttempt((prev) => prev + 1);

    const numValue = Number(value);

    if (isNaN(numValue) || numValue < 0 || numValue > 1000 || value === "") {
      setMessage("⚠️ Entrez un nombre entre 0 et 1000 !");
      return;
    }

    if (numValue <= L || numValue >= U) {
      setMessage(`⚠️ Entrez un nombre entre ${L} et ${U} !`);
      setShowToast(true);
      setShake(true); // active animation
      setTimeout(() => setShake(false), 500); // reset après 0.5s
      return;
    }

    if (numValue === guess) {
      return showMessage(`🎉 Vous avez gagné en ${attempt + 1} essais !`, true);
    }

    if (numValue < guess) {
      setL(numValue);
      return showMessage("Plus petit !");
    }

    if (numValue > guess) {
      setU(numValue);
      return showMessage("Plus grand !");
    }
  };

  const resetGame = () => {
    setGuess(getRandomInt(0, 1000));
    setValue("");
    setMessage("");
    setL(0);
    setU(1000);
    setWin(false);
    setShowToast(false);
    setAttempt(0);
  };

  useEffect(() => {
    resetGame();
  }, []);

  // Disparition auto du toast après 5s
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="flex flex-col justify-center items-center mt-5">
      <h1 className="badge badge-soft badge-success items-center">
        GUESS SOULD BE FUN🎉
      </h1>
      <p>{guess}</p>

      {/* On affiche seulement si le jeu n’est pas gagné */}
      {!win && (
        <div className="flex w-full items-center justify-center mt-30">
          <div className="badge badge-ghost">{L}</div>
          <input
            type="number"
            className={`input ${shake ? "shake" : ""}`}
            required
            placeholder="Type a number between 0 to 1000"
            min="0"
            max="1000"
            title="Must be between be 0 to 1000"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <div className="badge badge-ghost">{U}</div>
        </div>
      )}

      <span>
        {showToast && (
          <div className="toast toast-end">
            <div className={win ? `alert alert-success` : `alert alert-info`}>
              <span>{message}</span>
            </div>
          </div>
        )}
      </span>

      {!win ? (
        <button
          className="btn btn-soft btn-info mt-5 rouded"
          onClick={() => validateNumber()}
        >
          Valider
        </button>
      ) : (
        <div>
          <button
            className="btn btn-soft btn-info mt-5 rouded"
            onClick={() => resetGame()}
          >
            🔄 Rejouer
          </button>
          <p>avec {attempt} essaie</p>
        </div>
      )}

      {!win && <p className="validator-hint">Must be between be 0 to 1000</p>}
    </div>
  );
}
