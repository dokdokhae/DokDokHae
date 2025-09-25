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

// TranslationCard에서 바로 사용 가능한 카드 데이터 - Universal Dependencies 확장
export interface GrammarAnalysisForCard {
  // Universal Dependencies 기반 확장된 타입들
  type: 
    // 핵심 논항
    | 'subject' | 'verb' | 'object' | 'ccomp' | 'xcomp'
    // 수식어
    | 'amod' | 'advmod' | 'nmod' | 'acl' | 'advcl'
    // 기타 중요한 관계들
    | 'obl' | 'compound' | 'det' | 'prep' | 'conj' | 'appos'
    // 레거시 지원
    | 'complement' | 'adverbial' | 'modifier';
  
  start: number;
  end: number;
  label: string;
  description?: string;
  modifies?: number;
  boundary?: 'paren' | 'bracket' | 'curly';
  badge?: 'below' | 'above' | 'none';
  depTag?: string;
  clauseType?: 'finite' | 'nonfinite' | 'reported_speech' | 'control';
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

  // 1단계: 각 토큰을 순회하며 기본 문법 요소 생성 - Universal Dependencies 기반 상세 매핑
  s.tokens.forEach((token, index) => {
    let grammarProperties: Omit<GrammarAnalysisForCard, 'start' | 'end' | 'groupId'> | null = null;

    switch (token.dep_tag) {
      // 핵심 논항 (Core Arguments)
      case 'ROOT':
        grammarProperties = { 
          type: 'verb', 
          label: '서술어', 
          description: '문장의 핵심 동사 또는 서술어',
          badge: 'below',
          depTag: token.dep_tag
        };
        break;
      
      case 'nsubj':
        grammarProperties = { 
          type: 'subject', 
          label: '주어', 
          description: '동작의 주체 (명사 주어)',
          badge: 'below',
          depTag: token.dep_tag
        };
        break;
      
      case 'csubj':
        grammarProperties = { 
          type: 'subject', 
          label: '절주어', 
          description: '절이 주어 역할을 하는 경우',
          badge: 'below',
          depTag: token.dep_tag,
          clauseType: 'finite'
        };
        break;
      
      case 'obj':
      case 'dobj':
        grammarProperties = { 
          type: 'object', 
          label: '목적어', 
          description: '동작의 대상이 되는 명사',
          badge: 'below',
          depTag: token.dep_tag
        };
        break;
      
      case 'iobj':
        grammarProperties = { 
          type: 'object', 
          label: '간접목적어', 
          description: '동작의 간접적 대상',
          badge: 'below',
          depTag: token.dep_tag
        };
        break;
      
      case 'pobj': // Non-UD but in mock data
        grammarProperties = { 
          type: 'object', 
          label: '전치사목적어', 
          description: '전치사의 목적어',
          badge: 'below',
          depTag: token.dep_tag
        };
        break;

      // 절 보어 (Clausal Complements) - Universal Dependencies ccomp 정보 반영
      case 'ccomp':
        // reported speech 패턴 탐지
        const headToken = s.tokens.find(t => t.text === token.head_token_text);
        const isReportedSpeech = headToken && (
          // 발화동사들 (speech verbs)
          ['say', 'said', 'tell', 'told', 'ask', 'asked', 'answer', 'answered', 'explain', 'explained',
           'report', 'reported', 'claim', 'claimed', 'state', 'stated', 'mention', 'mentioned',
           '말하다', '하다', '묻다', '답하다', '설명하다', '보고하다', '주장하다', '언급하다'].some(verb => 
            headToken.lemma.toLowerCase().includes(verb.toLowerCase())
          ) ||
          // 따옴표나 인용문 패턴
          s.text.includes('"') || s.text.includes("'") ||
          token.text.includes('that') || token.text.includes('고') || token.text.includes('라고')
        );
        
        // 절의 유형 결정
        let clauseType: 'finite' | 'nonfinite' | 'reported_speech' = 'finite';
        if (isReportedSpeech) {
          clauseType = 'reported_speech';
        } else if (token.text.includes('to') || !token.text.includes('that')) {
          clauseType = 'nonfinite';
        }
        
        grammarProperties = { 
          type: 'ccomp', 
          label: isReportedSpeech ? '인용절' : '절보어', 
          description: isReportedSpeech ? 
            '발화동사의 인용 내용 (직접인용/간접인용)' : 
            '동사나 형용사의 의존절로서 핵심 논항 역할',
          badge: 'below',
          boundary: 'bracket',
          depTag: token.dep_tag,
          clauseType
        };
        break;
      
      case 'xcomp':
        grammarProperties = { 
          type: 'xcomp', 
          label: '제어절', 
          description: '주어가 상위절과 공유되는 절 보어 (예: "시작하다", "계속하다" 등)',
          badge: 'below',
          boundary: 'bracket',
          depTag: token.dep_tag,
          clauseType: 'control'
        };
        break;

      // 수식어들 (Modifiers)
      case 'amod':
        grammarProperties = { 
          type: 'amod', 
          label: '형용사수식', 
          description: '명사를 수식하는 형용사',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;
      
      case 'advmod':
        grammarProperties = { 
          type: 'advmod', 
          label: '부사수식', 
          description: '동사, 형용사, 부사를 수식하는 부사',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;
      
      case 'nmod':
        grammarProperties = { 
          type: 'nmod', 
          label: '명사수식', 
          description: '명사를 수식하는 명사구',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;

      // 절 수식어들
      case 'acl':
        grammarProperties = { 
          type: 'acl', 
          label: '관계절', 
          description: '명사를 수식하는 절 (관계절, 형용사절)',
          badge: 'above',
          boundary: 'bracket',
          depTag: token.dep_tag
        };
        break;
      
      case 'advcl':
        grammarProperties = { 
          type: 'advcl', 
          label: '부사절', 
          description: '동사를 수식하는 절 (시간, 조건, 원인 등)',
          badge: 'above',
          boundary: 'bracket',
          depTag: token.dep_tag
        };
        break;

      // 기타 중요한 관계들
      case 'obl':
        grammarProperties = { 
          type: 'obl', 
          label: '사격어', 
          description: '전치사구나 사격 명사구',
          badge: 'none',
          boundary: 'paren',
          depTag: token.dep_tag
        };
        break;
      
      case 'compound':
        grammarProperties = { 
          type: 'compound', 
          label: '복합어', 
          description: '복합명사나 복합어의 구성 요소',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;
      
      case 'det':
        grammarProperties = { 
          type: 'det', 
          label: '한정사', 
          description: '명사를 한정하는 관사, 지시사 등',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;
      
      case 'conj':
        grammarProperties = { 
          type: 'conj', 
          label: '등위접속', 
          description: '등위접속으로 연결된 요소',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;
      
      case 'appos':
        grammarProperties = { 
          type: 'appos', 
          label: '동격어', 
          description: '동격 관계의 명사구',
          badge: 'none',
          depTag: token.dep_tag
        };
        break;

      // 레거시 지원 (하위 호환성)
      default:
        // 알려지지 않은 태그들을 위한 기본 처리
        if (token.dep_tag.includes('subj')) {
          grammarProperties = { type: 'subject', label: '주어', badge: 'below', depTag: token.dep_tag };
        } else if (token.dep_tag.includes('obj')) {
          grammarProperties = { type: 'object', label: '목적어', badge: 'below', depTag: token.dep_tag };
        } else if (token.dep_tag.includes('mod')) {
          grammarProperties = { type: 'modifier', label: '수식어', badge: 'none', depTag: token.dep_tag };
        }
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

  // 2단계: 수식어 관계 및 절 구조 분석
  const modifierLikeTags = [
    'advmod', 'obl', 'advcl', 'amod', 'compound', 'acl', 'nmod',
    'ccomp', 'xcomp', 'det', 'conj', 'appos'
  ];
  
  // 절 그룹 맵 (clausal structures)
  const clauseGroups = new Map<string, GrammarAnalysisForCard[]>();
  
  s.tokens.forEach((token) => {
    if (modifierLikeTags.includes(token.dep_tag)) {
      const headToken = s.tokens.find((t) => t.text === token.head_token_text);

      // 자기 자신을 가리키지 않도록 방지
      if (headToken && headToken !== token) {
        const modifierGrammarIndex = tokenToGrammarIndexMap.get(token);
        const headGrammarIndex = tokenToGrammarIndexMap.get(headToken);

        if (modifierGrammarIndex !== undefined && headGrammarIndex !== undefined) {
          grammar[modifierGrammarIndex].modifies = headGrammarIndex;
          
          // 절 구조 그룹화 (acl, advcl, ccomp, xcomp)
          const modifierGrammar = grammar[modifierGrammarIndex];
          if (['acl', 'advcl', 'ccomp', 'xcomp'].includes(token.dep_tag)) {
            const groupId = `clause-${headToken.text}-${token.dep_tag}`;
            
            if (!clauseGroups.has(groupId)) {
              clauseGroups.set(groupId, []);
            }
            clauseGroups.get(groupId)!.push(modifierGrammar);
            modifierGrammar.groupId = groupId;
            
            // 절의 복잡도에 따른 경계 스타일 결정
            if (token.dep_tag === 'ccomp' && modifierGrammar.clauseType === 'reported_speech') {
              modifierGrammar.boundary = 'curly'; // 인용문은 중괄호로
            } else if (['acl', 'advcl'].includes(token.dep_tag)) {
              modifierGrammar.boundary = 'bracket'; // 관계절/부사절은 대괄호로
            }
          }
        }
      }
    }
  });

  // 3단계: 복합 절 구조의 추가 처리
  // 연속된 수식어나 등위접속된 절들을 하나의 그룹으로 묶기
  grammar.forEach((grammarItem, index) => {
    if (grammarItem.type === 'conj') {
      // 등위접속 요소들을 같은 그룹으로 묶기
      const conjGroupId = `conj-group-${index}`;
      grammarItem.groupId = conjGroupId;
      
      // 앞뒤 요소들도 같은 그룹에 포함
      const prevItem = grammar[index - 1];
      const nextItem = grammar[index + 1];
      
      if (prevItem && !prevItem.groupId) {
        prevItem.groupId = conjGroupId;
      }
      if (nextItem && !nextItem.groupId) {
        nextItem.groupId = conjGroupId;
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
