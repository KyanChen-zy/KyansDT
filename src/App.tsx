import { Resume } from './components/Resume/Resume';
import { SubtitleChat } from './components/Chat/SubtitleChat';
import { Avatar } from './components/Avatar/Avatar';
import { useChat } from './hooks/useChat';
import './styles/globals.css';

function App() {
  const { messages, isLoading, avatarState, currentSpeakingText, sendMessage } = useChat();

  return (
    <div className="container-fluid">
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-[#e6f4ff] via-[#f0f8ff] to-[#ffffff] p-4">
        <div className="h-full w-full max-w-[1600px] flex gap-4">
          <div className="w-[360px] flex-shrink-0 glass-card overflow-hidden">
            <Resume />
          </div>

          <div className="flex-1 flex flex-col min-w-0">
            <div className="flex-1 flex flex-col glass-card overflow-hidden border-none">
              <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-border)]/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-accent-primary)] animate-pulse shadow-[0_0_8px_var(--color-accent-primary)]" />
                  <span className="text-xs font-mono text-[var(--color-text-secondary)] tracking-wider">
                    AI DIGITAL AVATAR
                  </span>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col min-h-0">
                <Avatar
                  state={avatarState}
                  speakingText={currentSpeakingText}
                />
                <SubtitleChat
                  messages={messages}
                  onSendMessage={sendMessage}
                  isLoading={isLoading}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
