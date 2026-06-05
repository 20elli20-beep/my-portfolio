export default function PostCard({ post, onTagClick, activeTag }) {
  const { title, role, period, content, outcome, tags, thumbnail_url, thumbnail_rotation } = post;
  const rotation = thumbnail_rotation || 0;

  return (
    <article style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid #E2E8F0',
      borderRadius: '0.75rem',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {thumbnail_url && (
        <div style={{
          backgroundColor: '#F7FAFC',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          height: '220px',
        }}>
          <img
            src={thumbnail_url}
            alt={`${title} 대표 이미지`}
            style={{
              maxWidth: '100%',
              maxHeight: '220px',
              objectFit: 'contain',
              display: 'block',
              transform: rotation ? `rotate(${rotation}deg)` : 'none',
            }}
          />
        </div>
      )}

      <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>

        {outcome && (
          <span style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            alignItems: 'center',
            gap: '0.25rem',
            backgroundColor: '#C6F6D5',
            color: '#276749',
            fontSize: '0.72rem',
            fontWeight: '700',
            padding: '0.2rem 0.6rem',
            borderRadius: '9999px',
          }}>
            🏆 {outcome}
          </span>
        )}

        <h3 style={{
          fontSize: '1rem',
          fontWeight: 'bold',
          color: '#1A202C',
          margin: '0.2rem 0 0',
          lineHeight: 1.5,
          wordBreak: 'keep-all',
        }}>
          {title}
        </h3>

        {role && (
          <p style={{ fontSize: '0.875rem', color: '#2F855A', fontWeight: '700', margin: 0 }}>{role}</p>
        )}
        {period && (
          <p style={{ fontSize: '0.8rem', color: '#718096', margin: 0 }}>{period}</p>
        )}
        {content && (
          <p style={{
            fontSize: '0.875rem',
            color: '#4A5568',
            lineHeight: 1.65,
            margin: '0.25rem 0 0',
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {content}
          </p>
        )}

        {tags && tags.length > 0 && (
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            {tags.map((tag, i) => (
              <button
                key={i}
                onClick={() => onTagClick && onTagClick(tag)}
                style={{
                  backgroundColor: activeTag === tag ? '#EBF8FF' : '#F7FAFC',
                  border: `1px solid ${activeTag === tag ? '#90CDF4' : '#E2E8F0'}`,
                  color: activeTag === tag ? '#2B6CB0' : '#718096',
                  fontSize: '0.75rem',
                  fontWeight: activeTag === tag ? '700' : '400',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                }}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
