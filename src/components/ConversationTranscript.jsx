import React, { useEffect, useRef } from 'react'

function ConversationTranscript({ transcript }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [transcript])

  const highlightKeywords = (text) => {
    const keywords = [
      'chest pain',
      'shortness of breath',
      'breathing',
      'dizziness',
      'fever',
      'cough',
      'abdominal pain',
      'nausea',
      'vomiting',
      'severe',
      'acute',
      'chronic',
      'emergency',
      'urgent',
    ]

    let highlighted = text
    keywords.forEach(keyword => {
      const regex = new RegExp(`(${keyword})`, 'gi')
      highlighted = highlighted.replace(
        regex,
        '<span class="text-cyan-300 font-medium">$1</span>'
      )
    })
    return highlighted
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-2">
      {transcript.length === 0 ? (
        <div className="flex items-center justify-center h-full text-slate-500">
          <div className="text-center">
            <p className="text-sm">Waiting for first message...</p>
            <p className="text-xs mt-2 text-slate-600">
              Conversation will appear here
            </p>
          </div>
        </div>
      ) : (
        <>
          {transcript.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 fade-in ${
                message.speaker === 'assistant' ? 'justify-start' : 'justify-end'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className={`flex gap-2 max-w-xs ${
                  message.speaker === 'assistant' ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-1 ${
                    message.speaker === 'assistant'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {message.speaker === 'assistant' ? '⊕' : 'P'}
                </div>

                {/* Message bubble */}
                <div className="flex flex-col gap-1">
                  <div
                    className={`px-3 py-2 rounded-lg text-sm leading-relaxed ${
                      message.speaker === 'assistant'
                        ? 'bg-blue-900/40 text-blue-100 border border-blue-700/30'
                        : 'bg-slate-700/50 text-slate-100 border border-slate-600/30'
                    }`}
                  >
                    <p
                      dangerouslySetInnerHTML={{
                        __html: highlightKeywords(message.text),
                      }}
                    />
                  </div>

                  {/* Timestamp */}
                  <p className="text-xs text-slate-500 px-2">
                    {message.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          <div className="flex gap-3 justify-start mt-4">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              ⊕
            </div>
            <div className="px-3 py-2 rounded-lg bg-blue-900/40 border border-blue-700/30 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
              <span
                className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"
                style={{ animationDelay: '100ms' }}
              ></span>
              <span
                className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"
                style={{ animationDelay: '200ms' }}
              ></span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ConversationTranscript
