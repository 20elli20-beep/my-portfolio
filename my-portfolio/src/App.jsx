import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import PostList from './components/PostList';
import Footer from './components/Footer';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function fetchPosts() {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('데이터 로딩 에러:', error.message);
      } else {
        setPosts(data);
      }
      setLoading(false);
    }

    fetchPosts();
  }, []);

  function handleFilterChange(newFilter) {
    setFilter(newFilter);
  }

  const filteredPosts = filter === 'all' 
    ? posts
    : posts.filter(post => post.category === filter);

  return (
    <div className="App">
      <Header />
      <FilterBar currentFilter={filter} onFilterChange={handleFilterChange} />
      {loading ? (
        <p>로딩 중...</p>
      ) : (
        <PostList posts={filteredPosts} />
      )}
      <Footer />
    </div>
  );
}

export default App;