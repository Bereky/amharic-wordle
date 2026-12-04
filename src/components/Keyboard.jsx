import React, { useState, useEffect } from 'react';
import { letterFamilies } from '../utils/wordData';

const Keyboard = ({ onKeyPress, letterColors }) => {
    const [selectedFamily, setSelectedFamily] = useState(null);
    
    // Common Amharic characters for the keyboard (simplified set)
    const keyboardRows = [
        ['ሀ', 'ለ', 'ሐ', 'መ', 'ሠ', 'ረ', 'ሰ', 'ሸ', 'ቀ', 'በ'],
        ['ተ', 'ቸ', 'ኀ', 'ነ', 'ኘ', 'አ', 'ከ', 'ኸ', 'ወ', 'ዐ', 'ዘ', 'ዠ'],
        ['የ', 'ደ', 'ጀ', 'ገ', 'ጠ', 'ጨ', 'ጰ', 'ፀ', 'ፈ', 'ፐ', 'Backspace'],
        ['Enter'],
    ];

    const getKeyColor = (letter) => {
        return letterColors[letter] || 'bg-gray-400';
    };

    const findLetterFamily = (letter) => {
        for (const family in letterFamilies) {
            if (letterFamilies[family].includes(letter)) {
                return letterFamilies[family];
            }
        }
        return null;
    };

    const handleLetterClick = (key) => {
        if (key === 'Enter' || key === 'Backspace') {
            onKeyPress(key);
            setSelectedFamily(null);
        } else {
            const family = findLetterFamily(key);
            if (family) {
                setSelectedFamily(family);
            }
        }
    };

    const handleFamilyLetterClick = (letter) => {
        onKeyPress(letter);
        setSelectedFamily(null);
    };

    return (
        <div className="mt-4 flex flex-col items-center justify-center">
            {/* Family row */}
            {selectedFamily && (
                <div className="flex justify-center space-x-1 mb-2">
                    {selectedFamily.map((letter) => (
                        <button
                            key={letter}
                            onClick={() => handleFamilyLetterClick(letter)}
                            className={`w-10 h-10 p-2 rounded text-white font-bold ${getKeyColor(letter)} hover:bg-gray-200 duration-200 cursor-pointer`}
                        >
                            {letter}
                        </button>
                    ))}
                </div>
            )}
            
            {/* Main keyboard */}
            {keyboardRows.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center space-x-1 mb-1">
                    {row.map((key) => (
                        <button
                            key={key}
                            onClick={() => handleLetterClick(key)}
                            className={`p-2 rounded text-white font-bold ${
                                key === 'Enter' || key === 'Backspace'
                                    ? 'px-4 bg-gray-500 hover:bg-gray-600'
                                    : `w-10 h-10 ${getKeyColor(key)} hover:bg-gray-200 duration-200 cursor-pointer`
                            }`}
                        >
                            {key === 'Backspace' ? '⌫' : key}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Keyboard;