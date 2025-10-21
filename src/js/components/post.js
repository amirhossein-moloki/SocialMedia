const feedsContainer = document.getElementById('feeds');

const renderPosts = (posts) => {
  feedsContainer.innerHTML = ''; // Clear existing static posts
  posts.forEach(post => {
    const postHTML = `
      <article class="feed-card shadow">
        <header>
          <a href="/src/Pages/Profiles/index.html?id=${post.author.id}" class="flex items-center gap-3">
            <div>
              <img src="${post.author.avatar || '/public/images/profile-1.jpg'}" alt="Profile card" class="w-8 rounded-full" />
            </div>
            <div>
              <p class="font-Poppins-Medium text-sm twitter-name">${post.author.username}</p>
              <p class="tweet-time">
                <span>${new Date(post.createdAt).toLocaleDateString()}</span>
              </p>
            </div>
          </a>
        </header>
        <main class="tweet-body">
          <p class="mb-2">${post.content}</p>
          ${post.imageUrl ? `<img src="${post.imageUrl}" class="tweet-image object-cover" alt="Post image" />` : ''}
        </main>
        <footer class="px-4">
          <!-- Like, Comment, Share buttons would go here -->
          <p>${post.likes} Likes | ${post.comments} Comments</p>
        </footer>
      </article>
    `;
    feedsContainer.insertAdjacentHTML('beforeend', postHTML);
  });
};

export { renderPosts };
