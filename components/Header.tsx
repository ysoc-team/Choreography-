import React from 'react';

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
  </svg>
);

const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.592c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.041.147.083.22.127.324.196.603.553.653.953l.022.139c.023.268.074.53.16.776l.104.318c.114.347.232.667.332.954.1.29.172.595.22.914l.004.012c.122.74-.122 1.498-.657 1.94-.531.44-1.211.456-1.815.118l-.224-.144a1.668 1.668 0 0 0-.895-.28c-.04 0-.08.003-.119.012a1.667 1.667 0 0 0-1.44 1.479l-.044.276c-.04.249-.106.487-.2.712l-.062.18c-.037.086-.074.171-.109.254-.206.484-.682.776-1.183.775h-.612c-.504.001-.977-.292-1.18-.779l-.044-.123c-.071-.19-.157-.38-.26-.56a1.668 1.668 0 0 0-1.704-.545l-.205.122c-.59.359-1.38.242-1.814-.232-.433-.474-.656-1.246-.228-1.97l.122-.207a1.668 1.668 0 0 0 .322-1.039v-.466c0-.529-.339-1.012-.vessels-1.306l-.123-.071c-.644-.38-1.011-1.064-.684-1.73.327-.666 1.029-.94 1.704-.675l.12.07a1.668 1.668 0 0 0 1.519-.286 1.668 1.668 0 0 0 .522-1.907l-.122-.224c-.231-.499-.226-1.063.166-1.556.392-.492.966-.714 1.564-.455l.216.128c.376.223.799.172 1.038-.066a1.668 1.668 0 0 0 .3-.66l.053-.162c.06-.206.12-.43.159-.657l.003-.016c.054-.329.246-.611.54-.759.29-.147.632-.163.95-.08l.162.041c.327.084.671 0 .943-.193a1.668 1.668 0 0 0 .572-.786l.051-.159.054-.159c.12-.359.276-.704.463-1.028l.062-.107c.117-.203.243-.397.377-.581Z" />
  </svg>
);

interface HeaderProps {
  onSettingsClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSettingsClick }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700/50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-center flex-1">
            <StarIcon className="w-8 h-8 text-cyan-400 mr-3" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
              ChoreoRockstar
            </h1>
          </div>
          {onSettingsClick && (
            <button
              onClick={onSettingsClick}
              className="ml-4 p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-slate-200"
              title="API Key Settings"
            >
              <SettingsIcon className="w-6 h-6" />
            </button>
          )}
        </div>
        <p className="text-center text-slate-400 text-sm mt-1">AI-Powered Dance Feedback</p>
      </div>
    </header>
  );
};

export default Header;
