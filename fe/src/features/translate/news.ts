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
      "text": "South Korea experienced a record hot day.",
      "tokens": [
        { "text": "South", "lemma": "South", "ner_tag": "GPE", "dep_tag": "compound", "head_token_text": "Korea" },
        { "text": "Korea", "lemma": "Korea", "ner_tag": "GPE", "dep_tag": "nsubj", "head_token_text": "experienced" },
        { "text": "experienced", "lemma": "experience", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "experienced" }
      ],
      "translation": "한국은 기록적인 더운 날을 경험했다.",
      "id": 0
    },
    {
      "text": "The company launched a new smartphone model.",
      "tokens": [
        { "text": "company", "lemma": "company", "ner_tag": "ORG", "dep_tag": "nsubj", "head_token_text": "launched" },
        { "text": "launched", "lemma": "launch", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "launched" },
        { "text": "smartphone", "lemma": "smartphone", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "launched" }
      ],
      "translation": "그 회사는 새로운 스마트폰 모델을 출시했다.",
      "id": 1
    },
    {
      "text": "NASA discovered water on Mars.",
      "tokens": [
        { "text": "NASA", "lemma": "NASA", "ner_tag": "ORG", "dep_tag": "nsubj", "head_token_text": "discovered" },
        { "text": "discovered", "lemma": "discover", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "discovered" },
        { "text": "Mars", "lemma": "Mars", "ner_tag": "LOC", "dep_tag": "pobj", "head_token_text": "on" }
      ],
      "translation": "NASA는 화성에서 물을 발견했다.",
      "id": 2
    },
    {
      "text": "The stock market showed signs of recovery.",
      "tokens": [
        { "text": "market", "lemma": "market", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "showed" },
        { "text": "showed", "lemma": "show", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "showed" },
        { "text": "recovery", "lemma": "recovery", "ner_tag": "O", "dep_tag": "pobj", "head_token_text": "of" }
      ],
      "translation": "주식 시장은 회복의 조짐을 보였다.",
      "id": 3
    },
    {
      "text": "Tokyo hosted the Olympic Games.",
      "tokens": [
        { "text": "Tokyo", "lemma": "Tokyo", "ner_tag": "GPE", "dep_tag": "nsubj", "head_token_text": "hosted" },
        { "text": "hosted", "lemma": "host", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "hosted" },
        { "text": "Games", "lemma": "game", "ner_tag": "EVENT", "dep_tag": "dobj", "head_token_text": "hosted" }
      ],
      "translation": "도쿄는 올림픽 경기를 개최했다.",
      "id": 4
    },
    {
      "text": "The teacher explained the problem clearly.",
      "tokens": [
        { "text": "teacher", "lemma": "teacher", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "explained" },
        { "text": "explained", "lemma": "explain", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "explained" },
        { "text": "problem", "lemma": "problem", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "explained" }
      ],
      "translation": "선생님은 문제를 명확하게 설명했다.",
      "id": 5
    },
    {
      "text": "She bought a cup of coffee at the cafe.",
      "tokens": [
        { "text": "She", "lemma": "she", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "bought" },
        { "text": "bought", "lemma": "buy", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "bought" },
        { "text": "coffee", "lemma": "coffee", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "bought" }
      ],
      "translation": "그녀는 카페에서 커피 한 잔을 샀다.",
      "id": 6
    },
    {
      "text": "The train arrived late due to heavy rain.",
      "tokens": [
        { "text": "train", "lemma": "train", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "arrived" },
        { "text": "arrived", "lemma": "arrive", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "arrived" },
        { "text": "rain", "lemma": "rain", "ner_tag": "O", "dep_tag": "pobj", "head_token_text": "due" }
      ],
      "translation": "기차는 폭우 때문에 늦게 도착했다.",
      "id": 7
    },
    {
      "text": "The cat slept on the warm sofa.",
      "tokens": [
        { "text": "cat", "lemma": "cat", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "slept" },
        { "text": "slept", "lemma": "sleep", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "slept" },
        { "text": "sofa", "lemma": "sofa", "ner_tag": "O", "dep_tag": "pobj", "head_token_text": "on" }
      ],
      "translation": "고양이는 따뜻한 소파에서 잠을 잤다.",
      "id": 8
    },
    {
      "text": "The scientist presented her research findings.",
      "tokens": [
        { "text": "scientist", "lemma": "scientist", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "presented" },
        { "text": "presented", "lemma": "present", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "presented" },
        { "text": "findings", "lemma": "finding", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "presented" }
      ],
      "translation": "그 과학자는 연구 결과를 발표했다.",
      "id": 9
    },
        {
      "text": "South Korea experienced a record hot day.",
      "tokens": [
        { "text": "South", "lemma": "South", "ner_tag": "GPE", "dep_tag": "compound", "head_token_text": "Korea" },
        { "text": "Korea", "lemma": "Korea", "ner_tag": "GPE", "dep_tag": "nsubj", "head_token_text": "experienced" },
        { "text": "experienced", "lemma": "experience", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "experienced" }
      ],
      "translation": "한국은 기록적인 더운 날을 경험했다.",
      "id": 10
    },
    {
      "text": "The company launched a new smartphone model.",
      "tokens": [
        { "text": "company", "lemma": "company", "ner_tag": "ORG", "dep_tag": "nsubj", "head_token_text": "launched" },
        { "text": "launched", "lemma": "launch", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "launched" },
        { "text": "smartphone", "lemma": "smartphone", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "launched" }
      ],
      "translation": "그 회사는 새로운 스마트폰 모델을 출시했다.",
      "id": 11
    },
    {
      "text": "NASA discovered water on Mars.",
      "tokens": [
        { "text": "NASA", "lemma": "NASA", "ner_tag": "ORG", "dep_tag": "nsubj", "head_token_text": "discovered" },
        { "text": "discovered", "lemma": "discover", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "discovered" },
        { "text": "Mars", "lemma": "Mars", "ner_tag": "LOC", "dep_tag": "pobj", "head_token_text": "on" }
      ],
      "translation": "NASA는 화성에서 물을 발견했다.",
      "id": 12
    },
    {
      "text": "The stock market showed signs of recovery.",
      "tokens": [
        { "text": "market", "lemma": "market", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "showed" },
        { "text": "showed", "lemma": "show", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "showed" },
        { "text": "recovery", "lemma": "recovery", "ner_tag": "O", "dep_tag": "pobj", "head_token_text": "of" }
      ],
      "translation": "주식 시장은 회복의 조짐을 보였다.",
      "id": 13
    },
    {
      "text": "Tokyo hosted the Olympic Games.",
      "tokens": [
        { "text": "Tokyo", "lemma": "Tokyo", "ner_tag": "GPE", "dep_tag": "nsubj", "head_token_text": "hosted" },
        { "text": "hosted", "lemma": "host", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "hosted" },
        { "text": "Games", "lemma": "game", "ner_tag": "EVENT", "dep_tag": "dobj", "head_token_text": "hosted" }
      ],
      "translation": "도쿄는 올림픽 경기를 개최했다.",
      "id": 14
    },
    {
      "text": "The teacher explained the problem clearly.",
      "tokens": [
        { "text": "teacher", "lemma": "teacher", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "explained" },
        { "text": "explained", "lemma": "explain", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "explained" },
        { "text": "problem", "lemma": "problem", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "explained" }
      ],
      "translation": "선생님은 문제를 명확하게 설명했다.",
      "id": 15
    },
    {
      "text": "She bought a cup of coffee at the cafe.",
      "tokens": [
        { "text": "She", "lemma": "she", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "bought" },
        { "text": "bought", "lemma": "buy", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "bought" },
        { "text": "coffee", "lemma": "coffee", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "bought" }
      ],
      "translation": "그녀는 카페에서 커피 한 잔을 샀다.",
      "id": 16
    },
    {
      "text": "The train arrived late due to heavy rain.",
      "tokens": [
        { "text": "train", "lemma": "train", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "arrived" },
        { "text": "arrived", "lemma": "arrive", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "arrived" },
        { "text": "rain", "lemma": "rain", "ner_tag": "O", "dep_tag": "pobj", "head_token_text": "due" }
      ],
      "translation": "기차는 폭우 때문에 늦게 도착했다.",
      "id": 17
    },
    {
      "text": "The cat slept on the warm sofa.",
      "tokens": [
        { "text": "cat", "lemma": "cat", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "slept" },
        { "text": "slept", "lemma": "sleep", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "slept" },
        { "text": "sofa", "lemma": "sofa", "ner_tag": "O", "dep_tag": "pobj", "head_token_text": "on" }
      ],
      "translation": "고양이는 따뜻한 소파에서 잠을 잤다.",
      "id": 18
    },
    {
      "text": "The scientist presented her research findings.",
      "tokens": [
        { "text": "scientist", "lemma": "scientist", "ner_tag": "O", "dep_tag": "nsubj", "head_token_text": "presented" },
        { "text": "presented", "lemma": "present", "ner_tag": "O", "dep_tag": "ROOT", "head_token_text": "presented" },
        { "text": "findings", "lemma": "finding", "ner_tag": "O", "dep_tag": "dobj", "head_token_text": "presented" }
      ],
      "translation": "그 과학자는 연구 결과를 발표했다.",
      "id": 19
    }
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

export const titleCard = {
  type: 'title' as const,
  originalText: newsDoc.title,
  translatedText: undefined as string | undefined,
  grammarAnalysis: [] as GrammarAnalysisForCard[],
};

export const sentenceCards = newsDoc.sentences.map((s) => {
  const grammar: GrammarAnalysisForCard[] = [];
  const tokenToGrammarIndexMap = new Map<NewsToken, number>();
  const tokenRanges = new Map<NewsToken, { start: number; end: number }>();

  // 토큰 순서가 문장 순서와 같다고 가정하고, 각 토큰의 위치 계산
  let currentIndex = 0;
  s.tokens.forEach((token) => {
    const index = s.text.indexOf(token.text, currentIndex);
    if (index !== -1) {
      tokenRanges.set(token, { start: index, end: index + token.text.length });
      currentIndex = index + token.text.length;
    } else {
      // 대소문자 문제 등으로 못찾는 경우, 문장 처음부터 다시 검색 (최후의 수단)
      const fallbackIndex = s.text.toLowerCase().indexOf(token.text.toLowerCase());
      if (fallbackIndex !== -1) {
        tokenRanges.set(token, { start: fallbackIndex, end: fallbackIndex + token.text.length });
      } else {
        tokenRanges.set(token, { start: -1, end: -1 });
      }
    }
  });

  // 1단계: 각 토큰을 순회하며 기본 문법 요소 생성
  s.tokens.forEach((token, index) => {
    let grammarProperties: Omit<GrammarAnalysisForCard, 'start' | 'end' | 'groupId'> | null = null;

    switch (token.dep_tag) {
      case 'ROOT':
        grammarProperties = { type: 'verb', label: 'V', badge: 'below' };
        break;
      case 'nsubj':
      case 'csubj':
        grammarProperties = { type: 'subject', label: 'S', badge: 'below' };
        break;
      case 'obj':
      case 'dobj':
      case 'iobj':
      case 'pobj': // Non-UD but in mock data, kept as object
        grammarProperties = { type: 'object', label: 'O', badge: 'below' };
        break;
      case 'ccomp':
      case 'xcomp':
        grammarProperties = { type: 'complement', label: 'C', badge: 'below' };
        break;
      case 'advmod': // Adverbial modifier
      case 'obl': // Oblique nominal
      case 'advcl': // Adverbial clause modifier
        grammarProperties = { type: 'adverbial', label: '부사류', badge: 'none' };
        break;
      case 'amod': // Adjectival modifier
      case 'compound': // Compound
      case 'acl': // Adjectival clause
      case 'nmod': // Nominal modifier
        grammarProperties = { type: 'modifier', label: '수식어', badge: 'none' };
        break;
    }

    if (grammarProperties) {
      const range = tokenRanges.get(token);
      if (range && range.start !== -1) {
        const grammarItem: GrammarAnalysisForCard = {
          ...grammarProperties,
          ...range,
          groupId: `token-${s.id}-${index}`,
        };
        grammar.push(grammarItem);
        tokenToGrammarIndexMap.set(token, grammar.length - 1);
      }
    }
  });

  // 2단계: 수식어(modifier/adverbial) 요소에 대해 수식 대상 연결
  const modifierLikeTags = [
    'advmod',
    'obl',
    'advcl',
    'amod',
    'compound',
    'acl',
    'nmod',
  ];
  s.tokens.forEach((token) => {
    if (modifierLikeTags.includes(token.dep_tag)) {
      const headToken = s.tokens.find((t) => t.text === token.head_token_text);

      // 자기 자신을 가리키지 않도록 방지
      if (headToken && headToken !== token) {
        const modifierGrammarIndex = tokenToGrammarIndexMap.get(token);
        const headGrammarIndex = tokenToGrammarIndexMap.get(headToken);

        if (modifierGrammarIndex !== undefined && headGrammarIndex !== undefined) {
          grammar[modifierGrammarIndex].modifies = headGrammarIndex;
        }
      }
    }
  });

  return {
    sentenceNumber: s.id + 1,
    originalText: s.text,
    translatedText: s.translation,
    grammarAnalysis: grammar,
    tokens: s.tokens,
  };
});
