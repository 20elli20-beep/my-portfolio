import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import PostList from './components/PostList';
import Footer from './components/Footer';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('데이터 로딩 에러:', error.message);
        setError(error.message);
      } else {
        setPosts(data);
      }
      setLoading(false);
    }

    fetchPosts();
  }, []);

  function handleCategoryChange(newFilter) {
    setFilter(newFilter);
    setTagFilter(null);
  }

  function handleTagClick(tag) {
    setTagFilter(prev => prev === tag ? null : tag);
  }

  const filteredPosts = posts.filter(post => {
    const matchCategory = filter === 'all' || post.category === filter;
    const matchTag = !tagFilter || (post.tags && post.tags.includes(tagFilter));
    return matchCategory && matchTag;
  });

  return (
    <div>
      <Header />
      <FilterBar
        currentFilter={filter}
        onFilterChange={handleCategoryChange}
        activeTag={tagFilter}
        onClearTag={() => setTagFilter(null)}
      />
      {loading ? (
        <p style={{ textAlign: 'center', padding: '4rem', color: '#718096' }}>로딩 중...</p>
      ) : error ? (
        <p style={{ textAlign: 'center', padding: '4rem', color: '#E53E3E', fontSize: '0.9rem' }}>
          Supabase 오류: {error}
        </p>
      ) : (
        <PostList posts={filteredPosts} onTagClick={handleTagClick} activeTag={tagFilter} />
      )}
      <Footer />
    </div>
  );
}

export default App;
