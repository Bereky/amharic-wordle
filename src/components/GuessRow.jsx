import React from 'react';

const GuessRow = ({ guess, isCurrent, currentGuess }) => {
    const letters = isCurrent ? currentGuess.split('').concat(Array(4 - currentGuess.length).fill('')) : guess ? guess.word.split('') : Array(4).fill('');
    const colors = isCurrent ? Array(4).fill('bg-gray-400') : guess ? guess.colors : Array(4).fill('bg-gray-400');

    return (
        <div className="flex space-x-2 mb-2">
            {letters.map((letter, i) => (
                <div
                    key={i}
                    className={`w-20 h-15 flex items-center justify-center text-4xl font-bold border-2 border-gray-400 ${colors[i]} ${letter ? 'text-white' : ' bg-transparent'}`}
                >
                    {letter}
                </div>
            ))}
        </div>
    );
};

export default GuessRow;