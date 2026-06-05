import PostCard from './PostCard';

export default function PostList({ posts, onTagClick, activeTag }) {
  if (posts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 1.5rem', color: '#718096' }}>
        게시물이 없습니다.
      </div>
    );
  }

  return (
    <main style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '2rem 1.5rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '1.5rem',
    }}>
      {posts.map(post => (
        <PostCard key={post.id} post={post} onTagClick={onTagClick} activeTag={activeTag} />
      ))}
    </main>
  );
}
