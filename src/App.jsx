import React, { useState } from 'react';
import Header from './components/Header';
import PostCard from './components/PostCard';
import CreatePost from './components/CreatePost';
import { mockPosts } from './data/mockData';
import './App.css';

function App() {
  const [posts, setPosts] = useState(mockPosts);
  const [showCreatePost, setShowCreatePost] = useState(false);

  const handleLike = (postId, reactionId = 'like') => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const wasLiked = post.isLiked;
        const isSameReaction = post.reaction === reactionId;
        
        if (wasLiked && isSameReaction) {
          // Unlike if clicking same reaction
          return {
            ...post,
            isLiked: false,
            reaction: null,
            likes: post.likes - 1
          };
        } else {
          // Like with new reaction or first time
          return {
            ...post,
            isLiked: true,
            reaction: reactionId,
            likes: wasLiked ? post.likes : post.likes + 1
          };
        }
      }
      return post;
    }));
  };

  const handleComment = (postId, commentText) => {
    const newComment = {
      id: Date.now(),
      userId: 1, // Current user
      text: commentText,
      timestamp: new Date().toISOString()
    };

    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));
  };

  const handleVote = (postId, optionId) => {
    setPosts(posts.map(post => {
      if (post.id === postId && post.poll) {
        const updatedOptions = post.poll.options.map(option => {
          if (option.id === optionId) {
            return { ...option, votes: option.votes + 1 };
          }
          return option;
        });

        return {
          ...post,
          poll: {
            ...post.poll,
            options: updatedOptions,
            userVote: optionId,
            totalVotes: post.poll.totalVotes + 1
          }
        };
      }
      return post;
    }));
  };

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCreatePost={() => setShowCreatePost(true)} />
      
      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Welcome Message */}
        <div className="card p-6 mb-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">V</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to Vibe Social
          </h2>
          <p className="text-gray-600 mb-4">
            Connect, share, and vibe with your community
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">📸 Photo Posts</span>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">👍 Reactions</span>
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">💬 Comments</span>
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">📊 Polls</span>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="card p-8 text-center">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-500 mb-4">Be the first to share something amazing!</p>
              <button
                onClick={() => setShowCreatePost(true)}
                className="btn-primary"
              >
                Create Your First Post
              </button>
            </div>
          ) : (
            posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
                onVote={handleVote}
              />
            ))
          )}
        </div>
      </main>

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePost
          onClose={() => setShowCreatePost(false)}
          onSubmit={handleCreatePost}
        />
      )}

      {/* Floating Action Button for Mobile */}
      <button
        onClick={() => setShowCreatePost(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center lg:hidden"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}

export default App;