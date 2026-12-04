import React from 'react';

const InputForm = ({ handleSubmit, gameOver, message }) => {
    return (
        <div className="mb-4">
            {message && <p className="text-center text-white mt-2">{message}</p>}
           
        </div>
    );
};

export default InputForm;