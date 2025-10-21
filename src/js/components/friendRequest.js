const requestsContainer = document.querySelector('#requests section');

const renderFriendRequests = (requests) => {
  requestsContainer.innerHTML = ''; // Clear existing static requests
  requests.forEach(request => {
    const requestHTML = `
      <article class="request-card">
        <div class="flex mb-3 items-center gap-3">
          <div class="w-10 h-10 rounded-full overflow-hidden">
            <img src="${request.fromUser.avatar}" class="object-cover w-full h-full" alt="User avatar" />
          </div>
          <div>
            <p class="text-sm font-Poppins-SemiBold">${request.fromUser.username}</p>
            <p class="text-xs text-gray-500">${request.fromUser.mutualFriends} Mutual friends</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button class="accept-button max-w-max">Accept</button>
          <button class="decline-button max-w-max">Decline</button>
        </div>
      </article>
    `;
    requestsContainer.insertAdjacentHTML('beforeend', requestHTML);
  });
};

export { renderFriendRequests };
