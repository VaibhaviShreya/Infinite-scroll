import axios from 'axios';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';
const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchPosts = async (page: number, limit = 10) => {
  const postRes = await axios.get(POSTS_URL, {
    params: {
      _page: page,
      _limit: limit,
    },
  });

  const userRes = await axios.get(USERS_URL);

  const usersMap: Record<number, string> = {};
  userRes.data.forEach((user: any) => {
    usersMap[user.id] = user.username;
  });

  return postRes.data.map((post: any) => ({
    id: String(post.id),
    title: post.title,
    body: post.body,
    username: usersMap[post.userId] || 'unknown',
  }));
};
