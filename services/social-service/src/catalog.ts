import { comments, notifications, posts, users } from './data/social.data.js';

export const SOCIAL_CATALOG = [
  { name: 'users', label: 'Users', category: 'Social & Content', description: 'Developer & team profiles with roles, locations, avatars, and active status.', endpoint: '/api/v1/social/users', count: users.length, fields: Object.keys(users[0]), sampleQuery: '/api/v1/social/users?role=developer&limit=5' },
  { name: 'posts', label: 'Posts', category: 'Social & Content', description: 'Tech blog articles with tags, reactions, view counts, and publish state.', endpoint: '/api/v1/social/posts', count: posts.length, fields: Object.keys(posts[0]), sampleQuery: '/api/v1/social/posts?published=true&sort=reactions&order=desc' },
  { name: 'comments', label: 'Comments', category: 'Social & Content', description: 'Discussion comments linked to posts and users.', endpoint: '/api/v1/social/comments', count: comments.length, fields: Object.keys(comments[0]), sampleQuery: '/api/v1/social/comments?postId=1' },
  { name: 'notifications', label: 'Notifications', category: 'Social & Content', description: 'In-app user notifications with read state and type.', endpoint: '/api/v1/social/notifications', count: notifications.length, fields: Object.keys(notifications[0]), sampleQuery: '/api/v1/social/notifications?read=false' },
];
