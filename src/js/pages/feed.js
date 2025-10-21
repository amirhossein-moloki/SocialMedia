import { api } from '../services/api.js';
import { renderPosts } from '../components/post.js';
import { renderStories } from '../components/story.js';
import { renderMessages } from '../components/message.js';
import { renderFriendRequests } from '../components/friendRequest.js';

const loadFeed = async () => {
  // Check for authentication token
  if (!api.getToken()) {
    window.location.href = '/src/Pages/Auth/Login/index.html';
    return;
  }

  try {
    // Fetch and render stories
    const stories = await api.getStories();
    renderStories(stories);

    // Fetch and render posts
    const posts = await api.getPosts();
    renderPosts(posts);

    // Fetch and render messages
    const messages = await api.getMessages();
    renderMessages(messages);

    // Fetch and render friend requests
    const requests = await api.getFriendRequests();
    renderFriendRequests(requests);

  } catch (error) {
    console.error('Failed to load feed:', error);
    // Optionally, redirect to login if the token is invalid (e.g., 401 error)
    if (error.message.includes('401')) {
      api.removeToken();
      window.location.href = '/src/Pages/Auth/Login/index.html';
    }
  }
};

export { loadFeed };
