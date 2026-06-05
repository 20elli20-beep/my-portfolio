const CATEGORIES = [
  { value: 'activity', label: '대외활동/공모전' },
  { value: 'experiment', label: '전공 실험' },
  { value: 'club', label: '동아리/리더십' },
];

export default function FilterBar({ currentFilter, onFilterChange, activeTag, onClearTag }) {
  return (
    <div style={{ borderBottom: '1px solid #E2E8F0', padding: '1.25rem 1.5rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>

        {/* 전체 버튼 */}
        <button
          onClick={() => onFilterChange('all')}
          style={{
            padding: '0.45rem 1.25rem',
            borderRadius: '9999px',
            border: '2px solid',
            borderColor: currentFilter === 'all' ? '#1A202C' : '#CBD5E0',
            backgroundColor: currentFilter === 'all' ? '#1A202C' : '#FFFFFF',
            color: currentFilter === 'all' ? '#FFFFFF' : '#4A5568',
            fontSize: '0.875rem',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          전체
        </button>

        {/* 구분선 */}
        <span style={{ width: '1px', height: '20px', backgroundColor: '#E2E8F0', margin: '0 0.25rem' }} />

        {/* 카테고리 버튼 3개 */}
        {CATEGORIES.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            style={{
              padding: '0.45rem 1.25rem',
              borderRadius: '9999px',
              border: '1px solid',
              borderColor: currentFilter === f.value ? '#2F855A' : '#E2E8F0',
              backgroundColor: currentFilter === f.value ? '#2F855A' : '#FFFFFF',
              color: currentFilter === f.value ? '#FFFFFF' : '#1A202C',
              fontSize: '0.875rem',
              fontWeight: currentFilter === f.value ? '700' : '400',
              cursor: 'pointer',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {activeTag && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.75rem' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: '#EBF8FF',
            border: '1px solid #90CDF4',
            color: '#2B6CB0',
            fontSize: '0.8rem',
            fontWeight: '700',
            padding: '0.3rem 0.75rem',
            borderRadius: '9999px',
          }}>
            #{activeTag}
            <button
              onClick={onClearTag}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#2B6CB0',
                fontSize: '1rem',
                lineHeight: 1,
                padding: 0,
                marginLeft: '0.1rem',
              }}
              aria-label="태그 필터 해제"
            >
              ×
            </button>
          </span>
        </div>
      )}
    </div>
  );
}
