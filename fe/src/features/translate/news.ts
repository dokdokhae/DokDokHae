export interface NewsToken {
  text: string;
  lemma: string;
  ner_tag: string;
  dep_tag: string; // e.g., nsubj, ROOT
  head_token_text: string;
}

export interface NewsSentence {
  text: string;
  tokens: NewsToken[];
  translation: string;
  id: number;
}

export interface NewsDoc {
  news_id: string;
  title: string;
  url: string;
  raw_content: string;
  source: string;
  published_at: string;
  status: string;
  processed_at: string | null;
  difficulty: string | null;
  sentences: NewsSentence[];
  category: string;
}

// 원본 더미 데이터 (문자열 그대로 유지)
export const newsDoc: NewsDoc = {
  news_id: 'world/2025/jul/31/mock-example-news',
  title: 'South Korea faces summer heat',
  url: 'https://www.theguardian.com/world/2025/jul/31/mock-example-news',
  raw_content:
    'South Korea experienced a record hot day. Japan also suffered from extreme heat. Authorities urged people to stay hydrated.',
  source: 'The Guardian',
  published_at: '2025-07-31T05:29:47Z',
  status: 'raw',
  processed_at: null,
  difficulty: null,
  sentences: [
    {
      text: 'South Korea experienced a record hot day.',
      tokens: [
        {
          text: 'South',
          lemma: 'South',
          ner_tag: 'GPE',
          dep_tag: 'compound',
          head_token_text: 'Korea',
        },
        {
          text: 'Korea',
          lemma: 'Korea',
          ner_tag: 'GPE',
          dep_tag: 'nsubj',
          head_token_text: 'experienced',
        },
        {
          text: 'experienced',
          lemma: 'experience',
          ner_tag: '0',
          dep_tag: 'ROOT',
          head_token_text: 'experienced',
        },
      ],
      translation: '한국은 기록적인 더운 날을 경험했다.',
      id: 0,
    },
    {
      text: 'Japan also suffered from extreme heat.',
      tokens: [
        {
          text: 'Japan',
          lemma: 'Japan',
          ner_tag: 'GPE',
          dep_tag: 'nsubj',
          head_token_text: 'suffered',
        },
        {
          text: 'suffered',
          lemma: 'suffer',
          ner_tag: '0',
          dep_tag: 'ROOT',
          head_token_text: 'suffered',
        },
      ],
      translation: '일본 역시 극심한 더위로 고통을 겪었다.',
      id: 1,
    },
    {
      text: 'Authorities urged people to stay hydrated.',
      tokens: [
        {
          text: 'Authorities',
          lemma: 'authority',
          ner_tag: '0',
          dep_tag: 'nsubj',
          head_token_text: 'urged',
        },
        {
          text: 'urged',
          lemma: 'urge',
          ner_tag: '0',
          dep_tag: 'ROOT',
          head_token_text: 'urged',
        },
      ],
      translation: '당국은 사람들이 수분을 충분히 섭취하도록 촉구했다.',
      id: 2,
    },
  ],
  category: 'News & Politics',
};

// TranslationCard에서 바로 사용 가능한 카드 데이터
export interface GrammarAnalysisForCard {
  type: 'subject' | 'verb' | 'object' | 'complement' | 'adverbial' | 'modifier';
  start: number;
  end: number;
  label: string;
  modifies?: number;
  boundary?: 'paren' | 'bracket';
  badge?: 'below' | 'above' | 'none';
  groupId?: string;
}

const rangeOf = (text: string, sub: string): { start: number; end: number } => {
  const start = text.indexOf(sub);
  return { start, end: start >= 0 ? start + sub.length : -1 };
};

export const titleCard = {
  type: 'title' as const,
  originalText: newsDoc.title,
  translatedText: undefined as string | undefined,
  grammarAnalysis: [] as GrammarAnalysisForCard[],
};

export const sentenceCards = newsDoc.sentences.map((s) => {
  const subjectToken = s.tokens.find((t) => t.dep_tag === 'nsubj');
  const verbToken = s.tokens.find((t) => t.dep_tag === 'ROOT');

  const subjectRange = subjectToken ? rangeOf(s.text, subjectToken.text) : { start: -1, end: -1 };
  const verbRange = verbToken ? rangeOf(s.text, verbToken.text) : { start: -1, end: -1 };

  const grammar: GrammarAnalysisForCard[] = [];
  if (subjectToken) {
    grammar.push({ type: 'subject', ...subjectRange, label: 'S', badge: 'below' });
  }
  if (verbToken) {
    grammar.push({ type: 'verb', ...verbRange, label: 'V', badge: 'below' });
  }

  return {
    sentenceNumber: s.id + 1,
    originalText: s.text,
    translatedText: s.translation,
    grammarAnalysis: grammar,
    tokens: s.tokens,
  };
});
