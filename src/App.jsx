import React from 'react';
import Game from './components/Game';

function App() {
  return (
    <div className="relative w-full h-full flex justify-center items-center h-screen bg-gray-900 p-10">
      <Game />
      <div className="w-1/3 absolute right-32 top-0 p-10">
        <h1 className="text-xl font-bold" >ጨዋታ መመሪያ</h1>
        <div className="">
          <p className="text-white font-semibold">ግራጫ = ፊደሉ እና ቦታው ትክክል አይደለም</p>
          <p className="text-white font-medium"> <strong className='text-blue-400'>ሰማያዊ</strong> = ቦታው ትክክል አይደለም፤ ቤትሰብ ትክክል ነው</p>
          <p className="text-white font-medium"> <strong className='text-yellow-400'>ቢጫ</strong> = ፊደሉ ትክክል ነው፤ ቦታው ትክክል አይደለም</p>
          <p className="text-white font-medium"> <strong className='text-pink-400'>ሮዝ</strong> = ቦታው እና ቤትሰብ ትክክል ናቸው</p>
          <p className="text-white font-medium"> <strong className='text-green-500'>አረንጓዴ</strong> = ቦታው እና ፊደሉ ትክክል ናቸው</p>
        </div>
      </div>
    </div>
  );
}

export default App;