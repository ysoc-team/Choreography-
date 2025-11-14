
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="w-24 h-24 border-8 border-dashed rounded-full animate-spin border-cyan-500"></div>
    </div>
  );
};

export default Loader;
