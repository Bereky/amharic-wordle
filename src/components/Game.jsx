import React, { useState, useEffect } from 'react';
import GuessRow from './GuessRow';
import InputForm from './InputForm';
import Keyboard from './Keyboard';
import { wordList, isInSameFamily, getBaseLetter } from '../utils/wordData';


const Game = () => {
    const [targetWord, setTargetWord] = useState('');
    const [guesses, setGuesses] = useState([]);
    const [currentGuess, setCurrentGuess] = useState('');
    const [gameOver, setGameOver] = useState(false);
    const [message, setMessage] = useState('');
    const [letterColors, setLetterColors] = useState({});

    useEffect(() => {
        setTargetWord(wordList[Math.floor(Math.random() * wordList.length)]);
    }, []);

    const handleKeyPress = (key) => {
        if (gameOver) return;

        if (key === 'Backspace') {
            setCurrentGuess(currentGuess.slice(0, -1));
            setMessage('');
        } else if (key === 'Enter') {
            handleSubmit();
        } else if (currentGuess.length < 4 && /[ሀ-፞]/.test(key)) {
            setCurrentGuess(currentGuess + key);
            setMessage('');
        }
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        
        if (gameOver || currentGuess.length !== 4 || !wordList.includes(currentGuess)) {
            setMessage('Please enter a valid 4-letter Amharic word.');
        const colors = Array(4).fill('bg-red-200');

        for (let i = 0; i < 4; i++) {
            setLetterColors(colors)
        }
            return;
        }

        const colors = Array(4).fill('bg-gray-400');
        const targetLetters = targetWord.split('');
        const guessLetters = currentGuess.split('');

        // First pass: Green (exact match) and Yellow (correct letter, wrong position)
        for (let i = 0; i < 4; i++) {
            if (guessLetters[i] === targetLetters[i]) {
                colors[i] = 'bg-green-500';
            } else if (targetLetters.includes(guessLetters[i])) {
                colors[i] = 'bg-yellow-400';
            }
        }

        // Second pass: Pink (correct family, correct position) and Blue (correct family, wrong position)
        for (let i = 0; i < 4; i++) {
            if (colors[i] === 'bg-gray-400') {
                const guessBase = getBaseLetter(guessLetters[i]);
                const targetBaseAtPos = getBaseLetter(targetLetters[i]);
                if (guessBase === targetBaseAtPos && guessLetters[i] !== targetLetters[i]) {
                    colors[i] = 'bg-pink-400';
                } else {
                    for (let j = 0; j < 4; j++) {
                        if (i !== j && isInSameFamily(guessLetters[i], targetLetters[j]) && colors[i] === 'bg-gray-400') {
                            colors[i] = 'bg-blue-400';
                            break;
                        }
                    }
                }
            }
        }

        // Update letter colors for keyboard
        const newLetterColors = { ...letterColors };
        guessLetters.forEach((letter, i) => {
            const currentColor = letterColors[letter];
            const newColor = colors[i];
            const colorPriority = {
                'bg-green-500': 5,
                'bg-yellow-400': 4,
                'bg-pink-400': 3,
                'bg-blue-400': 2,
                'bg-gray-400': 1,
            };
            if (!currentColor || colorPriority[newColor] > colorPriority[currentColor]) {
                newLetterColors[letter] = newColor;
            }
        });
        setLetterColors(newLetterColors);

        const newGuess = { word: currentGuess, colors };
        setGuesses([...guesses, newGuess]);
        setCurrentGuess('');
        setMessage('');

        if (currentGuess === targetWord) {
            setGameOver(true);
            setMessage('Congratulations! You won!');
        } else if (guesses.length + 1 >= 6) {
            setGameOver(true);
            setMessage(`Game Over! The word was ${targetWord}.`);
        }
    };

    const resetGame = () => {
        setTargetWord(wordList[Math.floor(Math.random() * wordList.length)]);
        setGuesses([]);
        setCurrentGuess('');
        setGameOver(false);
        setMessage('');
        setLetterColors({});
    };

    return (
        <div className="max-w-md mx-auto p-4 rounded-lg shadow-lg flex flex-col h-screen justify-center">
            <p>{targetWord}</p>
            <div className="w-full items-center justify-center">
                <h1 className="text-3xl font-bold text-center mb-4">ወርድል</h1>
                <div className="mb-4 flex flex-col items-center">
                    {Array(6).fill().map((_, index) => (
                        <GuessRow
                            key={index}
                            guess={guesses[index]}
                            isCurrent={index === guesses.length && !gameOver}
                            currentGuess={index === guesses.length && !gameOver ? currentGuess : ''}
                        />
                    ))}
                </div>
                <InputForm handleSubmit={handleSubmit} gameOver={gameOver} message={message} />
            </div>
             {gameOver && (
                    <button
                        onClick={resetGame}
                        className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 mt-2"
                    >
                        Play Again
                    </button>
                )}
            <div className='w-full h-64 flex justify-center items-end'>
                <Keyboard onKeyPress={handleKeyPress} letterColors={letterColors} />
               
            </div>
        </div>
    );
};

export default Game;