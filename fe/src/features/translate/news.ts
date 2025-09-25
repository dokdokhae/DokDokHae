export interface NewsToken {
  text: string;
  lemma: string;
  nerTag: string;
  depTag: string; // e.g., nsubj, ROOT
  headTokenText: string;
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

// 구문 분석 함수 - Universal Dependencies 기반
export const buildGrammarAnalysis = (text: string, tokens: NewsToken[]): GrammarAnalysisForCard[] => {
  const grammar: GrammarAnalysisForCard[] = [];
  const tokenToGrammarIndexMap = new Map<NewsToken, number>();
  const tokenRanges = new Map<NewsToken, { start: number; end: number }>();

  // 토큰 위치 계산
  let currentIndex = 0;
  tokens.forEach((token) => {
    const index = text.indexOf(token.text, currentIndex);
    if (index !== -1) {
      tokenRanges.set(token, { start: index, end: index + token.text.length });
      currentIndex = index + token.text.length;
    } else {
      // 대소문자 문제 등으로 못찾는 경우 fallback
      const fallbackIndex = text.toLowerCase().indexOf(token.text.toLowerCase());
      if (fallbackIndex !== -1) {
        tokenRanges.set(token, { start: fallbackIndex, end: fallbackIndex + token.text.length });
      } else {
        tokenRanges.set(token, { start: -1, end: -1 });
      }
    }
  });

  // 1단계: 각 토큰을 순회하며 기본 문법 요소 생성
  tokens.forEach((token, index) => {
    let grammarProperties: Omit<GrammarAnalysisForCard, 'start' | 'end' | 'groupId'> | null = null;

    switch (token.depTag) {
      // 핵심 논항 (Core Arguments)
      case 'ROOT':
        grammarProperties = { 
          type: 'verb', 
          label: '서술어', 
          description: '문장의 핵심 동사 또는 서술어',
          badge: 'below',
          depTag: token.depTag
        };
        break;
      
      case 'nsubj':
        grammarProperties = { 
          type: 'subject', 
          label: '주어', 
          description: '동작의 주체 (명사 주어)',
          badge: 'below',
          depTag: token.depTag
        };
        break;
      
      case 'csubj':
        grammarProperties = { 
          type: 'subject', 
          label: '절주어', 
          description: '절이 주어 역할을 하는 경우',
          badge: 'below',
          depTag: token.depTag,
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
          depTag: token.depTag
        };
        break;
      
      case 'iobj':
        grammarProperties = { 
          type: 'object', 
          label: '간접목적어', 
          description: '동작의 간접적 대상',
          badge: 'below',
          depTag: token.depTag
        };
        break;
      
      case 'pobj': // Non-UD but in some data
        grammarProperties = { 
          type: 'object', 
          label: '전치사목적어', 
          description: '전치사의 목적어',
          badge: 'below',
          depTag: token.depTag
        };
        break;

      // 수식어들 (Modifiers)
      case 'amod':
        grammarProperties = { 
          type: 'amod', 
          label: '형용사수식', 
          description: '명사를 수식하는 형용사',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'advmod':
        grammarProperties = { 
          type: 'advmod', 
          label: '부사수식', 
          description: '동사, 형용사, 부사를 수식하는 부사',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'nmod':
        grammarProperties = { 
          type: 'nmod', 
          label: '명사수식', 
          description: '명사를 수식하는 명사구',
          badge: 'none',
          depTag: token.depTag
        };
        break;

      case 'compound':
        grammarProperties = { 
          type: 'compound', 
          label: '복합어', 
          description: '복합명사나 복합어의 구성 요소',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'det':
        grammarProperties = { 
          type: 'det', 
          label: '한정사', 
          description: '명사를 한정하는 관사, 지시사 등',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'conj':
        grammarProperties = { 
          type: 'conj', 
          label: '등위접속', 
          description: '등위접속으로 연결된 요소',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'appos':
        grammarProperties = { 
          type: 'appos', 
          label: '동격어', 
          description: '동격 관계의 명사구',
          badge: 'below',
          depTag: token.depTag
        };
        break;
      
      // 추가적인 구문 관계들
      case 'poss':
        grammarProperties = {
          type: 'amod',
          label: '소유격',
          description: '소유 관계를 나타내는 수식어',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'case':
        grammarProperties = {
          type: 'det',
          label: '격표지',
          description: '격을 표시하는 문법 요소',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'cc':
        grammarProperties = {
          type: 'conj',
          label: '접속사',
          description: '등위접속사 (and, or, but 등)',
          badge: 'none',
          depTag: token.depTag
        };
        break;
      
      case 'punct':
        // 구두점은 중요한 경우만 포함
        if (['.', '?', '!', ':', ';'].includes(token.text)) {
          grammarProperties = {
            type: 'det',
            label: '구두점',
            description: '문장 구조를 나타내는 구두점',
            badge: 'none',
            depTag: token.depTag
          };
        }
        break;

      // 기본 처리
      default:
        if (token.depTag.includes('subj')) {
          grammarProperties = { type: 'subject', label: '주어', badge: 'below', depTag: token.depTag };
        } else if (token.depTag.includes('obj')) {
          grammarProperties = { type: 'object', label: '목적어', badge: 'below', depTag: token.depTag };
        } else if (token.depTag.includes('mod')) {
          grammarProperties = { type: 'modifier', label: '수식어', badge: 'none', depTag: token.depTag };
        }
        break;
    }

    if (grammarProperties) {
      const range = tokenRanges.get(token);
      if (range && range.start !== -1) {
        const grammarItem: GrammarAnalysisForCard = {
          ...grammarProperties,
          ...range,
          groupId: `token-${index}`,
        };
        grammar.push(grammarItem);
        tokenToGrammarIndexMap.set(token, grammar.length - 1);
      }
    }
  });

  // 2단계: 수식어 관계 분석
  const modifierLikeTags = [
    'advmod', 'amod', 'compound', 'nmod', 'det', 'conj', 'appos', 
    'poss', 'case', 'cc'
  ];
  
  tokens.forEach((token) => {
    if (modifierLikeTags.includes(token.depTag)) {
      const headToken = tokens.find((t) => t.text === token.headTokenText);

      if (headToken && headToken !== token) {
        const modifierGrammarIndex = tokenToGrammarIndexMap.get(token);
        const headGrammarIndex = tokenToGrammarIndexMap.get(headToken);

        if (modifierGrammarIndex !== undefined && headGrammarIndex !== undefined) {
          grammar[modifierGrammarIndex].modifies = headGrammarIndex;
        }
      }
    }
  });

  return grammar;
};