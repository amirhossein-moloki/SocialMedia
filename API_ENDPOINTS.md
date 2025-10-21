# API Endpoints for nokoSocial

This document outlines the RESTful API endpoints required for the nokoSocial web application.

## Authentication

### `POST /api/auth/register`

- **Description:** Registers a new user.
- **Request Body:**
  ```json
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "your_jwt_token",
    "user": {
      "id": 1,
      "username": "testuser",
      "email": "test@example.com"
    }
  }
  ```

### `POST /api/auth/login`

- **Description:** Logs in an existing user.
- **Request Body:**
  ```json
  {
    "email": "test@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "your_jwt_token",
    "user": {
      "id": 1,
      "username": "testuser",
      "email": "test@example.com"
    }
  }
  ```

## Users & Profiles

### `GET /api/users/:userId`

- **Description:** Retrieves a user's profile information.
- **Parameters:**
  - `userId`: The ID of the user.
- **Response:**
  ```json
  {
    "id": 1,
    "username": "testuser",
    "profile": {
      "bio": "This is a test bio.",
      "avatar": "/path/to/avatar.jpg"
    }
  }
  ```

### `PUT /api/users/:userId`

- **Description:** Updates a user's profile information. (Requires authentication)
- **Parameters:**
  - `userId`: The ID of the user.
- **Request Body:**
  ```json
  {
    "bio": "An updated bio.",
    "avatar": "/path/to/new/avatar.jpg"
  }
  ```
- **Response:**
  ```json
  {
    "id": 1,
    "username": "testuser",
    "profile": {
      "bio": "An updated bio.",
      "avatar": "/path/to/new/avatar.jpg"
    }
  }
  ```

## Posts

### `GET /api/posts`

- **Description:** Retrieves the main feed of posts.
- **Response:**
  ```json
  [
    {
      "id": 1,
      "content": "This is a sample post.",
      "imageUrl": "/path/to/image.jpg",
      "author": {
        "id": 2,
        "username": "anotheruser",
        "avatar": "/path/to/avatar.jpg"
      },
      "likes": 10,
      "comments": 5,
      "createdAt": "2023-10-27T10:00:00Z"
    }
  ]
  ```

## Friend Requests

### `GET /api/friend-requests`

- **Description:** Retrieves pending friend requests for the current user. (Requires authentication)
- **Response:**
  ```json
  [
    {
      "id": 1,
      "fromUser": {
        "id": 14,
        "username": "Jeniffer Lowernce",
        "avatar": "/path/to/avatar14.jpg",
        "mutualFriends": 2
      }
    },
    {
      "id": 2,
      "fromUser": {
        "id": 4,
        "username": "Elena Rashidi",
        "avatar": "/path/to/avatar4.jpg",
        "mutualFriends": 6
      }
    }
  ]
  ```

## Messages

### `GET /api/messages`

- **Description:** Retrieves the current user's primary messages. (Requires authentication)
- **Response:**
  ```json
  [
    {
      "id": 1,
      "lastMessage": "Lol, Really? 😂",
      "isRead": true,
      "sender": {
        "id": 10,
        "username": "Miranda",
        "avatar": "/path/to/avatar10.jpg"
      }
    },
    {
      "id": 2,
      "lastMessage": "+2 new messages",
      "isRead": false,
      "sender": {
        "id": 12,
        "username": "Lucy Goggins",
        "avatar": "/path/to/avatar12.jpg"
      }
    }
  ]
  ```

### `POST /api/posts`

- **Description:** Creates a new post. (Requires authentication)
- **Request Body:**
  ```json
  {
    "content": "My new post content.",
    "imageUrl": "/path/to/image.jpg",
    "hashtags": ["new", "post"]
  }
  ```
- **Response:**
  ```json
  {
    "id": 2,
    "content": "My new post content.",
    "imageUrl": "/path/to/image.jpg",
    "author": {
      "id": 1,
      "username": "testuser",
      "avatar": "/path/to/avatar.jpg"
    },
    "likes": 0,
    "comments": 0,
    "createdAt": "2023-10-27T11:00:00Z"
  }
  ```

### `POST /api/posts/:postId/like`

- **Description:** Likes a post. (Requires authentication)
- **Parameters:**
  - `postId`: The ID of the post to like.
- **Response:**
  ```json
  { "success": true }
  ```

## Stories

### `GET /api/stories`

- **Description:** Retrieves the latest stories.
- **Response:**
  ```json
  [
    {
      "id": 1,
      "imageUrl": "/path/to/story1.jpg",
      "author": {
        "id": 2,
        "username": "anotheruser",
        "avatar": "/path/to/avatar.jpg"
      }
    }
  ]
  ```

### `POST /api/posts/:postId/comment`

- **Description:** Adds a comment to a post. (Requires authentication)
- **Parameters:**
  - `postId`: The ID of the post to comment on.
- **Request Body:**
  ```json
  {
    "comment": "This is a comment."
  }
  ```
- **Response:**
  ```json
  {
    "id": 1,
    "comment": "This is a comment.",
    "author": {
      "id": 1,
      "username": "testuser",
      "avatar": "/path/to/avatar.jpg"
    },
    "createdAt": "2023-10-27T12:00:00Z"
  }
  ```

## Bookmarks

### `GET /api/bookmarks`

- **Description:** Retrieves the current user's bookmarked posts. (Requires authentication)
- **Response:**
  ```json
  [
    {
      "id": 1,
      "content": "This is a sample post.",
      "author": {
        "id": 2,
        "username": "anotheruser",
        "avatar": "/path/to/avatar.jpg"
      },
      "createdAt": "2023-10-27T10:00:00Z"
    }
  ]
  ```

### `POST /api/bookmarks/:postId`

- **Description:** Bookmarks a post. (Requires authentication)
- **Parameters:**
  - `postId`: The ID of the post to bookmark.
- **Response:**
  ```json
  { "success": true }
  ```
