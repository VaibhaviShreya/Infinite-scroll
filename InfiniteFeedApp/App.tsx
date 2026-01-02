import React, { useEffect, useState, memo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { fetchPosts } from './src/api/feedApi';


const INITIAL_DATA = Array.from({ length: 10 }, (_, index) => ({
  id: String(index + 1),
  title: `Post ${index + 1}`,
}));

const ITEM_HEIGHT = 140;

const PostItem = memo(
  ({ username, title, body }: { username: string; title: string; body: string }) => {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{username[0].toUpperCase()}</Text>
          </View>
          <View>
            <Text style={styles.username}>{username}</Text>
            <Text style={styles.time}>Just now</Text>
          </View>
        </View>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.content}>{body}</Text>

        <View style={styles.actions}>
          <Text style={styles.action}>❤️ Like</Text>
          <Text style={styles.action}>💬 Comment</Text>
          <Text style={styles.action}>↗ Share</Text>
        </View>
      </View>
    );
  }
);




export default function App() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    if (loading) return;
    setLoading(true);

    const newPosts = await fetchPosts(page);
    setData((prev) => [...prev, ...newPosts]);
    setPage((prev) => prev + 1);

    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setPage(1);
    const freshPosts = await fetchPosts(1);
    setData(freshPosts);
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
     keyExtractor={(item) => item._id}

        renderItem={({ item }) => (
          <PostItem
            username={item.username}
            title={item.title}
            body={item.body}
          />
        )}
        onEndReached={loadPosts}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListFooterComponent={
          loading ? <Text style={styles.loading}>Loading more...</Text> : null
        }
        initialNumToRender={10}
        windowSize={5}
        removeClippedSubviews
      />
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f2f6',
    paddingTop: 40,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 16,
    padding: 14,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#40739e',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  username: {
    fontWeight: '600',
    fontSize: 15,
  },
  time: {
    fontSize: 12,
    color: '#7f8fa6',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    color: '#2f3640',
  },
  content: {
    fontSize: 14,
    color: '#353b48',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  action: {
    color: '#40739e',
    fontWeight: '500',
  },
  loading: {
    textAlign: 'center',
    padding: 16,
    color: '#7f8fa6',
  },
});
