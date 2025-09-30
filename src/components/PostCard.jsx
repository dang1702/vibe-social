import React, { useState } from 'react';
import { mockUsers, reactions } from '../data/mockData';
import CommentSection from './CommentSection';
import PollComponent from './PollComponent';

const PostCard = ({ post, onLike, onComment, onVote }) => {
  const [showComments, setShowComments] = useState(false);
  const [showReactions, setShowReactions] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [hideTimeout, setHideTimeout] = useState(null);
  
  const user = mockUsers.find(u => u.id === post.userId);
  
  const handleLike = () => {
    onLike(post.id);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      onComment(post.id, newComment);
      setNewComment('');
    }
  };

  const handleReaction = (reactionId) => {
    onLike(post.id, reactionId);
    setShowReactions(false);
  };

  const handleMouseEnterReactions = () => {
    if (hideTimeout) {
      clearTimeout(hideTimeout);
      setHideTimeout(null);
    }
    setShowReactions(true);
  };

  const handleMouseLeaveReactions = () => {
    const timeout = setTimeout(() => {
      setShowReactions(false);
    }, 500); // Tăng delay lên 500ms
    setHideTimeout(timeout);
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInHours = Math.floor((now - postTime) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const getCurrentReactionEmoji = () => {
    if (!post.reaction) return null;
    const reaction = reactions.find(r => r.id === post.reaction);
    return reaction ? reaction.emoji : null;
  };

  return (
    <div className="card mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center space-x-3">
          <img
            src={user.avatar}
            alt={user.fullName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center space-x-1">
              <h3 className="font-semibold text-gray-900">{user.username}</h3>
              {user.verified && (
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <p className="text-sm text-gray-500">{formatTimeAgo(post.timestamp)}</p>
          </div>
        </div>
        
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      {/* Post Image */}
      <div className="relative">
        <img
          src={post.image}
          alt="Post content"
          className="w-full aspect-square object-cover"
          onDoubleClick={handleLike}
        />
        {/* Double-tap heart animation could be added here */}
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            {/* Like Button with Reactions */}
            <div className="relative">
              <button
                onClick={handleLike}
                onMouseEnter={handleMouseEnterReactions}
                onMouseLeave={handleMouseLeaveReactions}
                className={`flex items-center space-x-1 p-2 rounded-full transition-colors ${
                  post.isLiked ? 'text-red-500 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {getCurrentReactionEmoji() ? (
                  <span className="text-xl">{getCurrentReactionEmoji()}</span>
                ) : (
                  <svg
                    className={`w-6 h-6 ${post.isLiked ? 'fill-current' : 'fill-none'}`}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                )}
              </button>

              {/* Reactions Popup */}
              {showReactions && (
                <div
                  className="absolute bottom-full left-0 mb-1 bg-white rounded-full shadow-lg border border-gray-200 flex items-center space-x-1 px-4 py-3 z-10 reaction-popup"
                  onMouseEnter={handleMouseEnterReactions}
                  onMouseLeave={handleMouseLeaveReactions}
                  style={{ transform: 'translateY(-4px)' }}
                >
                  {reactions.map((reaction) => (
                    <button
                      key={reaction.id}
                      onClick={() => handleReaction(reaction.id)}
                      className="text-2xl hover:scale-125 transition-transform p-2 rounded-full hover:bg-gray-100"
                      title={reaction.label}
                    >
                      {reaction.emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Comment Button */}
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-1 p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </button>

            {/* Share Button */}
            <button className="flex items-center space-x-1 p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
            </button>
          </div>

          {/* Bookmark */}
          <button className="p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </button>
        </div>

        {/* Likes Count */}
        <div className="mb-2">
          <span className="font-semibold text-sm text-gray-900">
            {post.likes} likes
          </span>
        </div>

        {/* Caption */}
        <div className="mb-3">
          <span className="font-semibold text-gray-900 mr-2">{user.username}</span>
          <span className="text-gray-900">{post.caption}</span>
        </div>

        {/* Poll Component */}
        {post.poll && (
          <PollComponent poll={post.poll} onVote={(optionId) => onVote(post.id, optionId)} />
        )}

        {/* Comments Preview */}
        {post.comments.length > 0 && (
          <button
            onClick={() => setShowComments(!showComments)}
            className="text-sm text-gray-500 mb-3 hover:text-gray-700 transition-colors"
          >
            View all {post.comments.length} comments
          </button>
        )}

        {/* Add Comment */}
        <form onSubmit={handleComment} className="flex items-center space-x-3">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 bg-transparent border-0 text-sm placeholder-gray-400 focus:outline-none"
          />
          {newComment.trim() && (
            <button
              type="submit"
              className="text-blue-500 font-semibold text-sm hover:text-blue-600 transition-colors"
            >
              Post
            </button>
          )}
        </form>
      </div>

      {/* Comments Section */}
      {showComments && (
        <CommentSection
          comments={post.comments}
          onClose={() => setShowComments(false)}
        />
      )}
    </div>
  );
};

export default PostCard;
