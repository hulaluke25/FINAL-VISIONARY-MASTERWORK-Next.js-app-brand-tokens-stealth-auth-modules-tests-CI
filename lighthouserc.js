module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:3000'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.90 }],
        'categories:accessibility': ['error', { minScore: 0.90 }],
        'categories:best-practices': ['error', { minScore: 1.00 }],
        'categories:seo': ['error', { minScore: 1.00 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};