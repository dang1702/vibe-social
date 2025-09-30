export const mockUsers = [
  {
    id: 1,
    username: 'Johnny_Dang',
    fullName: 'Johnny Dang',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    verified: true
  },
  {
    id: 2,
    username: 'jane_smith',
    fullName: 'Jane Smith',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    verified: false
  },
  {
    id: 3,
    username: 'alex_wilson',
    fullName: 'Alex Wilson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    verified: true
  },
  {
    id: 4,
    username: 'sarah_connor',
    fullName: 'Sarah Connor',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    verified: false
  }
];

export const mockPosts = [
  {
    id: 1,
    userId: 1,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop',
    caption: 'Beautiful sunset at the beach! 🌅 Perfect end to a wonderful day. #sunset #beach #nature',
    likes: 124,
    comments: [
      {
        id: 1,
        userId: 2,
        text: 'Absolutely stunning! Where is this?',
        timestamp: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        userId: 3,
        text: 'Amazing colors! 😍',
        timestamp: '2024-01-15T11:15:00Z'
      }
    ],
    timestamp: '2024-01-15T09:00:00Z',
    isLiked: false,
    reaction: null, // 'like', 'love', 'laugh', 'wow', 'sad', 'angry'
    poll: null
  },
  {
    id: 2,
    userId: 2,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=600&fit=crop',
    caption: 'Homemade pizza night! 🍕 What\'s your favorite topping?',
    likes: 89,
    comments: [
      {
        id: 3,
        userId: 1,
        text: 'Looks delicious! I love pepperoni',
        timestamp: '2024-01-14T20:45:00Z'
      }
    ],
    timestamp: '2024-01-14T19:30:00Z',
    isLiked: true,
    reaction: 'love',
    poll: {
      id: 1,
      question: 'What\'s your favorite pizza topping?',
      options: [
        { id: 1, text: 'Pepperoni', votes: 45 },
        { id: 2, text: 'Mushrooms', votes: 23 },
        { id: 3, text: 'Pineapple', votes: 12 },
        { id: 4, text: 'Extra Cheese', votes: 67 }
      ],
      userVote: 1,
      totalVotes: 147
    }
  },
  {
    id: 3,
    userId: 3,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop',
    caption: 'New office space setup complete! Ready to be productive 💪 #workspace #productivity #office',
    likes: 156,
    comments: [
      {
        id: 4,
        userId: 4,
        text: 'Love the minimalist design!',
        timestamp: '2024-01-13T14:20:00Z'
      },
      {
        id: 5,
        userId: 2,
        text: 'So clean and organized! Goals 🎯',
        timestamp: '2024-01-13T15:10:00Z'
      }
    ],
    timestamp: '2024-01-13T12:00:00Z',
    isLiked: true,
    reaction: 'like',
    poll: null
  },
  {
    id: 4,
    userId: 4,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=600&fit=crop',
    caption: 'Weekend hiking adventure! Nature therapy at its finest 🥾⛰️',
    likes: 203,
    comments: [
      {
        id: 6,
        userId: 1,
        text: 'Which trail is this? Looks amazing!',
        timestamp: '2024-01-12T16:30:00Z'
      }
    ],
    timestamp: '2024-01-12T15:00:00Z',
    isLiked: false,
    reaction: null,
    poll: {
      id: 2,
      question: 'Best time for hiking?',
      options: [
        { id: 1, text: 'Early Morning', votes: 78 },
        { id: 2, text: 'Late Afternoon', votes: 45 },
        { id: 3, text: 'Evening', votes: 23 }
      ],
      userVote: null,
      totalVotes: 146
    }
  }
];

export const reactions = [
  { id: 'like', emoji: '👍', label: 'Like' },
  { id: 'love', emoji: '❤️', label: 'Love' },
  { id: 'laugh', emoji: '😂', label: 'Laugh' },
  { id: 'wow', emoji: '😮', label: 'Wow' },
  { id: 'sad', emoji: '😢', label: 'Sad' },
  { id: 'angry', emoji: '😠', label: 'Angry' }
];

export const currentUser = mockUsers[0];
