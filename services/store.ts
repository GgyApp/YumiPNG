import { Post, User } from '../types';

const USERS_KEY = 'social_users';
const POSTS_KEY = 'social_posts';
const CURRENT_USER_KEY = 'social_current_user';

// Seed Data
const SEED_USERS: User[] = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    avatar: 'https://picsum.photos/id/64/200/200',
    bio: 'Digital artist & AI enthusiast. Exploring the boundaries of generative tech.'
  },
  {
    id: 'u2',
    name: 'David Miller',
    email: 'david@example.com',
    avatar: 'https://picsum.photos/id/91/200/200',
    bio: 'Coffee lover. Tech blogger. Always coding.'
  }
];

const SEED_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: 'Sarah Chen',
    userAvatar: 'https://picsum.photos/id/64/200/200',
    content: 'Just tried out the new AI generation features. Absolutely mind-blowing quality!',
    imageUrl: 'https://picsum.photos/id/26/800/600',
    likes: ['u2'],
    comments: [
      {
        id: 'c1',
        userId: 'u2',
        userName: 'David Miller',
        userAvatar: 'https://picsum.photos/id/91/200/200',
        text: 'Looks amazing, Sarah!',
        timestamp: Date.now() - 100000
      }
    ],
    timestamp: Date.now() - 3600000
  },
  {
    id: 'p2',
    userId: 'u2',
    userName: 'David Miller',
    userAvatar: 'https://picsum.photos/id/91/200/200',
    content: 'Working on a new React project. The ecosystem is moving so fast.',
    likes: [],
    comments: [],
    timestamp: Date.now() - 7200000
  }
];

// Initialize Storage
if (!localStorage.getItem(USERS_KEY)) {
  localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
}
if (!localStorage.getItem(POSTS_KEY)) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(SEED_POSTS));
}

export const store = {
  getUsers: (): User[] => {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },

  addUser: (user: User) => {
    const users = store.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getCurrentUser: (): User | null => {
    const u = localStorage.getItem(CURRENT_USER_KEY);
    return u ? JSON.parse(u) : null;
  },

  login: (email: string): User | null => {
    const users = store.getUsers();
    const user = users.find(u => u.email === email);
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getPosts: (): Post[] => {
    const posts = JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
    return posts.sort((a: Post, b: Post) => b.timestamp - a.timestamp);
  },

  addPost: (post: Post) => {
    const posts = store.getPosts();
    posts.unshift(post);
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  },

  updatePost: (updatedPost: Post) => {
    const posts = store.getPosts();
    const index = posts.findIndex(p => p.id === updatedPost.id);
    if (index !== -1) {
      posts[index] = updatedPost;
      localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    }
  }
};
