const messagesContainer = document.querySelector('#messages main');

const renderMessages = (messages) => {
  messagesContainer.innerHTML = ''; // Clear existing static messages
  messages.forEach(message => {
    const messageHTML = `
      <article class="direct-chat">
        <div class="w-12 flex-center">
          <img src="${message.sender.avatar}" class="rounded-full object-cover" alt="User avatar" />
        </div>
        <div>
          <p class="direct-username">
            <strong> ${message.sender.username} </strong>
          </p>
          <p class="direct-sm-message ${message.isRead ? 'readed-msg' : 'unread-messages'}">${message.lastMessage}</p>
        </div>
      </article>
    `;
    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
  });
};

export { renderMessages };
