const BASE_URL = 'https://api.nokosocial.com'; // This will be mocked

// --- Mock Data ---
const mockPosts = [
  {
    id: 1,
    content: "This is a mock post from the local API module!",
    imageUrl: "/public/images/feed-1.jpg",
    author: {
      id: 2,
      username: "mockuser",
      avatar: "/public/images/profile-1.jpg"
    },
    likes: 15,
    comments: 3,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    content: "Another great day for coding.",
    imageUrl: "/public/images/feed-2.jpg",
    author: {
      id: 3,
      username: "dev_jules",
      avatar: "/public/images/profile-2.jpg"
    },
    likes: 25,
    comments: 8,
    createdAt: new Date().toISOString()
  }
];

const mockMessages = [
  {
    id: 1,
    lastMessage: "Lol, Really? 😂",
    isRead: true,
    sender: {
      id: 10,
      username: "Miranda",
      avatar: "/public/images/profile-10.jpg"
    }
  },
  {
    id: 2,
    lastMessage: "+2 new messages",
    isRead: false,
    sender: {
      id: 12,
      username: "Lucy Goggins",
      avatar: "/public/images/profile-12.jpg"
    }
  }
];

const mockStories = [
  {
    id: 1,
    imageUrl: "/public/images/story-1.jpg",
    author: {
      id: 2,
      username: "anotheruser",
      avatar: "/public/images/profile-2.jpg"
    }
  },
    {
    id: 2,
    imageUrl: "/public/images/story-2.jpg",
    author: {
      id: 3,
      username: "some_user",
      avatar: "/public/images/profile-3.jpg"
    }
  },
  {
    id: 3,
    imageUrl: "/public/images/story-3.jpg",
    author: {
      id: 4,
      username: "test_user",
      avatar: "/public/images/profile-4.jpg"
    }
  },
  {
    id: 4,
    imageUrl: "/public/images/story-4.jpg",
    author: {
      id: 5,
      username: "another_user",
      avatar: "/public/images/profile-5.jpg"
    }
  },
  {
    id: 5,
    imageUrl: "/public/images/story-5.jpg",
    author: {
      id: 6,
      username: "final_user",
      avatar: "/public/images/profile-6.jpg"
    }
  },
  {
    id: 6,
    imageUrl: "/public/images/story-6.jpg",
    author: {
      id: 7,
      username: "one_more_user",
      avatar: "/public/images/profile-7.jpg"
    }
  }
];

const mockFriendRequests = [
    {
      "id": 1,
      "fromUser": {
        "id": 14,
        "username": "Jeniffer Lowernce",
        "avatar": "/public/images/profile-1.jpg",
        "mutualFriends": 2
      }
    },
    {
      "id": 2,
      "fromUser": {
        "id": 4,
        "username": "Elena Rashidi",
        "avatar": "/public/images/profile-4.jpg",
        "mutualFriends": 6
      }
    }
];

const mockUser = {
    id: 1,
    username: "testuser",
    profile: {
      bio: "This is a test bio from mock data.",
      avatar: "/public/images/profile-8.jpg",
      cover: "/public/images/feed-5.jpg"
    }
};

// Function to get the token from localStorage
const getToken = () => localStorage.getItem('authToken');

// Function to set the token in localStorage
const setToken = (token) => localStorage.setItem('authToken', token);

// Function to remove the token from localStorage
const removeToken = () => localStorage.removeItem('authToken');

// --- Mocked API Request Function ---
const request = async (endpoint, method = 'GET', body = null) => {
  console.log(`Mock API request to: ${method} ${endpoint}`);

  // Simulate network delay
  await new Promise(res => setTimeout(res, 300));

  // --- MOCK LOGIC ---
  if (endpoint.startsWith('/api/posts') && method === 'GET') {
    return Promise.resolve(mockPosts);
  }
  if (endpoint.startsWith('/api/users/') && method === 'GET') {
    return Promise.resolve(mockUser);
  }
  if (endpoint === '/api/auth/login' || endpoint === '/api/auth/register') {
    return Promise.resolve({ token: 'mock-jwt-token', user: mockUser });
  }
   if (endpoint === '/api/bookmarks' && method === 'GET') {
    return Promise.resolve([mockPosts[0]]); // Return one post as bookmarked
  }
  if (endpoint === '/api/posts' && method === 'POST') {
    console.log("Creating new post with data:", body);
    return Promise.resolve({ ...body, id: Date.now(), likes: 0, comments: 0, createdAt: new Date().toISOString(), author: mockUser });
  }
  if (endpoint === '/api/stories' && method === 'GET') {
    return Promise.resolve(mockStories);
  }
  if (endpoint === '/api/messages' && method === 'GET') {
    return Promise.resolve(mockMessages);
  }
  if (endpoint === '/api/friend-requests' && method === 'GET') {
    return Promise.resolve(mockFriendRequests);
  }


  // Fallback for unhandled endpoints
  console.warn(`Unhandled mock endpoint: ${endpoint}`);
  return Promise.reject(new Error(`Endpoint ${endpoint} not mocked.`));
};


// Exporting specific API functions
export const api = {
  // --- Auth ---
  register: (userData) => request('/api/auth/register', 'POST', userData),
  login: (credentials) => request('/api/auth/login', 'POST', credentials),

  // --- Users & Profiles ---
  getUserProfile: (userId) => request(`/api/users/${userId}`),
  updateUserProfile: (userId, profileData) => request(`/api/users/${userId}`, 'PUT', profileData),

  // --- Posts ---
  getPosts: () => request('/api/posts'),
  createPost: (postData) => request('/api/posts', 'POST', postData),
  likePost: (postId) => request(`/api/posts/${postId}/like`, 'POST'),
  commentOnPost: (postId, commentData) => request(`/api/posts/${postId}/comment`, 'POST', commentData),

  // --- Bookmarks ---
  getBookmarks: () => request('/api/bookmarks'),
  addBookmark: (postId) => request(`/api/bookmarks/${postId}`, 'POST'),

  // --- Stories ---
  getStories: () => request('/api/stories'),

  // --- Messages ---
  getMessages: () => request('/api/messages'),

  // --- Friend Requests ---
  getFriendRequests: () => request('/api/friend-requests'),

  // --- Token Management ---
  setToken,
  getToken,
  removeToken,
};
