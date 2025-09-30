import React from 'react';

const PollComponent = ({ poll, onVote }) => {
  const handleVote = (optionId) => {
    if (!poll.userVote) {
      onVote(optionId);
    }
  };

  const getPercentage = (votes) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  const getMaxVotes = () => {
    return Math.max(...poll.options.map(option => option.votes));
  };

  const maxVotes = getMaxVotes();

  return (
    <div className="bg-gray-50 rounded-xl p-4 mb-4">
      <h4 className="font-semibold text-gray-900 mb-3">{poll.question}</h4>
      
      <div className="space-y-3">
        {poll.options.map((option) => {
          const percentage = getPercentage(option.votes);
          const isWinning = option.votes === maxVotes && option.votes > 0;
          const hasVoted = poll.userVote === option.id;
          
          return (
            <div key={option.id} className="relative">
              <button
                onClick={() => handleVote(option.id)}
                disabled={poll.userVote !== null}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                  poll.userVote === null
                    ? 'hover:bg-blue-50 hover:border-blue-200 cursor-pointer'
                    : 'cursor-default'
                } ${
                  hasVoted
                    ? 'bg-blue-100 border-blue-300'
                    : 'bg-white border-gray-200'
                } ${
                  isWinning && poll.userVote !== null
                    ? 'ring-2 ring-green-200'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between relative z-10">
                  <span className={`font-medium ${hasVoted ? 'text-blue-900' : 'text-gray-900'}`}>
                    {option.text}
                  </span>
                  <div className="flex items-center space-x-2">
                    {poll.userVote !== null && (
                      <span className={`text-sm font-semibold ${hasVoted ? 'text-blue-700' : 'text-gray-600'}`}>
                        {percentage}%
                      </span>
                    )}
                    {hasVoted && (
                      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                    {isWinning && poll.userVote !== null && !hasVoted && (
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732L14.146 12.8l-1.179 4.456a1 1 0 01-1.934 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732L9.854 7.2l1.179-4.456A1 1 0 0112 2z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                
                {/* Progress Bar */}
                {poll.userVote !== null && (
                  <div className="absolute inset-0 bg-gray-200 rounded-lg overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        hasVoted
                          ? 'bg-blue-300'
                          : isWinning
                          ? 'bg-green-200'
                          : 'bg-gray-300'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 pt-3 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          {poll.totalVotes} {poll.totalVotes === 1 ? 'vote' : 'votes'}
          {poll.userVote && (
            <span className="ml-2 text-blue-600">• You voted</span>
          )}
        </p>
      </div>
    </div>
  );
};

export default PollComponent;
