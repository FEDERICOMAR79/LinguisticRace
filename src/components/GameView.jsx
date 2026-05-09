import React, { useState, useEffect, useRef } from 'react';
import { getRandomCondition, calculateWeight, countChars, normalizeWord } from '../gameLogic';
import carPlayer from '../assets/car_player.png';
import carBot from '../assets/car_bot.png';

const GameView = ({ onFinish }) => {
  const [playerPos, setPlayerPos] = useState(0);
  const [bots, setBots] = useState([
    { id: 1, pos: 0, name: 'BOT 1', color: '#ffea00' }
  ]);
  const [currentWord, setCurrentWord] = useState('');
  const [condition, setCondition] = useState(getRandomCondition());
  const [round, setRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(60);
  const [usedWords, setUsedWords] = useState(new Set());
  const [feedback, setFeedback] = useState(null);
  const [totalScore, setTotalScore] = useState(0);

  const finishLine = 30;
  const inputRef = useRef(null);

  // Bot Logic
  useEffect(() => {
    const botInterval = setInterval(() => {
      setBots(prev => prev.map(bot => {
        const success = Math.random() > 0.7; // Slightly more competitive
        if (success) {
          return { ...bot, pos: Math.min(finishLine, bot.pos + Math.floor(Math.random() * 3) + 2) };
        }
        return bot;
      }));
    }, 2500);
    return () => clearInterval(botInterval);
  }, []);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleTimeOut();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Check Win Condition
  useEffect(() => {
    if (playerPos >= finishLine) {
      onFinish({ message: 'YOU WIN!', score: totalScore });
    } else if (bots.some(b => b.pos >= finishLine)) {
      onFinish({ message: 'BOT WINS!', score: totalScore });
    }
  }, [playerPos, bots]);

  const handleTimeOut = () => {
    showFeedback('TIME OUT! -1', 'error');
    setPlayerPos(prev => Math.max(0, prev - 1));
    nextRound();
  };

  const nextRound = () => {
    setCondition(getRandomCondition());
    setTimeLeft(60);
    setRound(r => r + 1);
    setCurrentWord('');
    inputRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const word = currentWord.trim().toLowerCase();

    if (word.length === 0) return;

    if (usedWords.has(word)) {
      showFeedback('Repeated', 'error');
      return;
    }

    const isValidCondition = condition.validate(word);

    // Heuristic pre-filter
    const isRealistic = (w) => {
      if (w.length < 2) return false;
      const { v, c } = countChars(w);
      if (v === 0 && w.length > 2) return false;
      return true;
    };

    if (!isRealistic(word)) {
      showFeedback('Invalid Structure', 'error');
      setCurrentWord('');
      return;
    }

    showFeedback('Verifying...', 'info');

    try {
      const response = await fetch(`https://api.datamuse.com/words?sp=${word}&max=1`);
      const data = await response.json();

      const exists = data.length > 0 && normalizeWord(data[0].word) === normalizeWord(word);

      if (!exists) {
        showFeedback("Word doesn't exist", 'error');
        setCurrentWord('');
        return;
      }

      if (isValidCondition) {
        const weight = calculateWeight(word);
        const advance = 5;

        setPlayerPos(prev => Math.min(finishLine, prev + advance));
        setTotalScore(prev => prev + weight);
        setUsedWords(prev => new Set(prev).add(word));
        showFeedback(`VALID! +${advance} (Weight: ${weight})`, 'success');
        nextRound();
      } else {
        showFeedback("Doesn't meet condition", 'error');
      }
    } catch (error) {
      if (isValidCondition) {
        const weight = calculateWeight(word);
        setPlayerPos(prev => Math.min(finishLine, prev + 3));
        setTotalScore(prev => prev + weight);
        showFeedback('Valid (Offline)', 'success');
        nextRound();
      }
    }

    setCurrentWord('');
  };

  const showFeedback = (msg, type) => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 2000);
  };

  return (
    <div className="flex flex-col p-2 sm:p-4 gap-4 w-full max-w-4xl mx-auto items-center">

      {/* Race Track */}
      <div className="glass p-0 h-[120px] w-full relative overflow-hidden flex flex-col track-asphalt border-white/10 shadow-xl rounded-xl">
        <div className="absolute inset-0 speed-bg opacity-20"></div>

        {/* Track Decorative Elements */}
        <div className="absolute top-0 left-0 right-0 h-1 curb-pattern z-10"></div>
        <div className="absolute bottom-0 left-0 right-0 h-1 curb-pattern z-10"></div>

        {/* Start Line */}
        <div className="absolute right-16 top-0 bottom-0 w-2 bg-white/10 border-x border-white/5 flex items-center justify-center z-10">
          <div className="bg-white/10 px-1 py-4 text-[8px] font-black text-white/40 [writing-mode:vertical-rl] uppercase">START</div>
        </div>

        {/* Finish Line */}
        <div className="absolute left-0 top-0 h-full w-16 checkered-flag z-30 shadow-lg flex items-center justify-center border-r-4 border-white/10">
          <div className="bg-black/90 px-1 py-2 font-black text-white text-[11px] [writing-mode:vertical-rl] tracking-[0.2em] uppercase border border-white/20 rounded-sm">FINISH</div>
        </div>

        {/* Traffic Light */}
        <div className="absolute right-4 top-2 flex flex-col gap-0.5 p-1 bg-black/90 rounded border border-white/10 z-40 shadow-xl scale-75">
          <div className={`w-2.5 h-2.5 rounded-full ${timeLeft > 30 ? 'bg-primary shadow-[0_0_10px_var(--primary-glow)]' : 'bg-primary/10'}`}></div>
          <div className={`w-2.5 h-2.5 rounded-full ${timeLeft <= 30 && timeLeft > 10 ? 'bg-secondary shadow-[0_0_10px_var(--secondary-glow)]' : 'bg-secondary/10'}`}></div>
          <div className={`w-2.5 h-2.5 rounded-full ${timeLeft <= 10 ? 'bg-danger shadow-[0_0_10px_var(--danger)]' : 'bg-danger/10'}`}></div>
        </div>

        {/* Lanes Container */}
        <div className="flex-1 flex flex-col justify-center pl-20 pr-2">
          {/* Track for Player */}
          <div className="relative h-12 w-full flex items-center">
            <div className="absolute top-1/2 left-0 right-0 h-[1px] road-line opacity-10"></div>
            <div
              className="absolute h-full flex items-center transition-all duration-700 ease-out z-20"
              style={{ right: `${(playerPos / finishLine) * 80}%` }}
            >
              <div className="car-vibration relative">
                <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-2 bg-gradient-to-r from-primary/30 to-primary/0 blur-md"></div>
                <img src={carPlayer} className="h-10 w-16 object-contain filter drop-shadow-[0_0_15px_var(--primary)] scale-x-[-1]" alt="Player Car" />
              </div>
              <div className="mr-2 px-2 py-0.5 bg-primary text-black text-[9px] font-black rounded italic skew-x-[15deg] border-r-2 border-black/20 shadow-lg order-first">YOU</div>
            </div>
          </div>

          {/* Track for Bot */}
          {bots.map(bot => (
            <div key={bot.id} className="relative h-12 w-full flex items-center">
              <div className="absolute top-1/2 left-0 right-0 h-[1px] road-line opacity-10"></div>
              <div
                className="absolute h-full flex items-center transition-all duration-700 ease-out z-10"
                style={{ right: `${(bot.pos / finishLine) * 80}%` }}
              >
                <div className="car-vibration opacity-90">
                  <img src={carBot} className="h-10 w-16 object-contain scale-x-[-1]" style={{ filter: `drop-shadow(0 0 10px ${bot.color})` }} alt="Bot Car" />
                </div>
                <div className="mr-2 px-2 py-0.5 bg-white/10 text-white text-[9px] font-black rounded italic border-r-2 border-white/20 shadow-lg order-first">{bot.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area + Stats */}
      <div className="flex flex-col items-center gap-4 w-full max-w-xl">
        {/* Stats Row */}
        <div className="flex gap-4 sm:gap-8 items-center">
          <div className="text-xs sm:text-sm tracking-widest text-text-dim uppercase font-black italic">RND {round}</div>
          <div className="text-xs sm:text-sm tracking-widest text-text-dim uppercase font-black italic">SCORE: <span className="text-primary">{totalScore}</span></div>
          <div className={`text-xs sm:text-sm tracking-widest uppercase font-black italic ${timeLeft < 10 ? 'text-danger animate-pulse' : 'text-text-dim'}`}>TIME: {timeLeft}s</div>
        </div>

        {/* Input Form - FIXED TEXT VISIBILITY */}
        <form onSubmit={handleSubmit} className="w-full flex gap-2">
          <div className="relative flex-1 group">
            <div className="absolute inset-0 bg-primary/20 blur-xl opacity-20 group-focus-within:opacity-40 transition-opacity"></div>
            <div className="relative bg-black/80 border-2 border-primary/20 group-focus-within:border-primary p-1 rounded-2xl overflow-hidden backdrop-blur-xl">
              <input
                ref={inputRef}
                type="text"
                autoFocus
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                className="w-full bg-transparent text-black text-2xl sm:text-3xl text-center py-4 font-black tracking-[0.2em] outline-none placeholder:text-white/5 uppercase italic drop-shadow-[0_0_10px_var(--primary-glow)]"
                placeholder="TYPE HERE..."
                value={currentWord}
                onChange={(e) => setCurrentWord(e.target.value.replace(/[^a-zA-Z]/g, ''))}
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-primary hover:bg-white text-black px-6 rounded-2xl flex items-center justify-center font-black transition-all shadow-[0_0_20px_var(--primary-glow)] hover:scale-105 active:scale-95 text-lg italic"
          >
            GO!
          </button>
        </form>

        {/* Race Directive Card - UPDATED TO RED */}
        <div className="relative w-full max-w-sm group">
          <div className="absolute inset-0 bg-secondary blur-3xl opacity-10"></div>
          <div className="glass p-4 border-secondary/40 relative overflow-hidden flex flex-col items-center text-center shadow-2xl border-t-secondary/80 bg-gradient-to-br from-secondary/30 to-transparent backdrop-blur-md rounded-2xl">
            <div className="text-[10px] tracking-[0.4em] text-secondary font-black mb-1 uppercase italic">RACE DIRECTIVE</div>
            <div className="text-xl sm:text-2xl font-black leading-tight text-white drop-shadow-[0_2px_8px_var(--secondary-glow)] uppercase italic tracking-wider">{condition.label}</div>
          </div>
        </div>

        {feedback && (
          <div className={`text-xl font-bold ${feedback.type === 'success' ? 'text-primary drop-shadow-[0_0_10px_var(--primary-glow)]' : 'text-danger'} animate-bounce italic font-black`}>
            {feedback.msg}
          </div>
        )}
      </div>

      {/* Speed Legend */}
      <div className="flex justify-center items-center gap-4 py-2">
        <div className="flex items-center gap-4 glass px-6 py-2 border-primary/20 bg-black/60 skew-x-[-15deg] shadow-xl">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-[10px] font-black text-primary tracking-widest uppercase">VOWEL +1</span>
          </div>
          <div className="w-px h-4 bg-white/10"></div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-[10px] font-black text-primary tracking-widest uppercase">CONS +2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameView;
