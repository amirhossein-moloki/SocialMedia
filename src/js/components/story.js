const storiesContainer = document.getElementById('stories');

const renderStories = (stories) => {
  storiesContainer.innerHTML = ''; // Clear existing static stories
  stories.forEach(story => {
    const storyHTML = `
      <div class="story w-14 h-14 rounded-full overflow-hidden" style="background-image: url(${story.imageUrl});">
        <a href="#">
          <img src="${story.author.avatar}" alt="profile" class="w-full h-full object-cover">
        </a>
      </div>
    `;
    storiesContainer.insertAdjacentHTML('beforeend', storyHTML);
  });
};

export { renderStories };
