import type { Meta, StoryObj } from '@storybook/react';
import { TranslationCard } from './TranslationCard';
import type { TranslationCardProps, GrammarAnalysis } from './TranslationCard';
import type { NewsToken } from './news';

const sampleText =
  'This is especially useful to a species that lives in so many different sorts of environments.';

const grammarAnalysis: GrammarAnalysis[] = [
  { type: 'subject', start: 0, end: 4, label: 'S', badge: 'below' },          // This
  { type: 'verb', start: 5, end: 7, label: 'V', badge: 'below' },             // is
  { type: 'complement', start: 8, end: 25, label: 'C', badge: 'below' },      // especially useful
  // 전치사구 (to a species)
  { type: 'adverbial', start: 26, end: 41, label: '전치사구', boundary: 'paren', badge: 'above' },
  // 관계절 [ that lives ( ... ) ]
  { type: 'modifier', start: 42, end: 46, label: '관계사', groupId: 'rel1', badge: 'above', modifies: 2 }, // that
  { type: 'verb', start: 47, end: 52, label: 'V', groupId: 'rel1', badge: 'below' },                       // lives
  { type: 'adverbial', start: 53, end: 100, label: '전치사구', boundary: 'paren', groupId: 'rel1', badge: 'above' }, // in ...
];

const meta: Meta<typeof TranslationCard> = {
  title: 'Features/TranslationCard',
  component: TranslationCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '뉴스 기사 번역을 위한 개별 카드 컴포넌트입니다. Title과 Sentence를 각각 별도 카드로 표시하며, 입력창과 북마크 기능을 제공합니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['title', 'sentence'],
      description: '카드 타입',
    },
    sentenceNumber: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: '문장 번호 (sentence 타입일 때만)',
    },
    originalText: {
      control: 'text',
      description: '원문 텍스트',
    },
    translatedText: {
      control: 'text',
      description: '번역된 텍스트',
    },
    isBookmarked: {
      control: 'boolean',
      description: '북마크 상태',
    },
    maxCharCount: {
      control: { type: 'range', min: 100, max: 500, step: 50 },
      description: '최대 글자 수',
    },
    placeholder: {
      control: 'text',
      description: '입력창 placeholder',
    },
    grammarAnalysis: {
      control: 'object',
      description: '문법 분석 데이터',
    },
    onToggleBookmark: { action: 'bookmark toggled' },
    onTranslationChange: { action: 'translation changed' },
    onHintClick: { action: 'hint clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 새로운 문법 분석 예시
export const GrammarAnalysisExample: Story = {
  args: {
    type: 'sentence',
    sentenceNumber: 1,
    originalText: sampleText,
    translatedText: '',
    isBookmarked: false,
    grammarAnalysis,
    maxCharCount: 200,
    placeholder: '문장을 번역하세요...',
  } as TranslationCardProps,
};

// Title 카드
export const TitleCard: Story = {
  args: {
    type: 'title',
    originalText: "CFO of Elon Musk's xAI leaves company after a few months on job in latest high-profile exit: report",
    translatedText: '',
    isBookmarked: false,
    maxCharCount: 200,
    placeholder: '제목을 번역하세요...',
    grammarAnalysis: [
      { type: 'subject', start: 0, end: 3, label: 'S', badge: 'below' },
      { type: 'modifier', start: 7, end: 21, label: 'M', badge: 'above', modifies: 0 },
      { type: 'verb', start: 25, end: 31, label: 'V', badge: 'below' },
      { type: 'object', start: 32, end: 39, label: 'O', badge: 'below' },
      { type: 'adverbial', start: 46, end: 68, label: 'A', badge: 'above' },
      { type: 'modifier', start: 72, end: 96, label: 'M', badge: 'above', modifies: 4 },
    ],
  },
};

// Title 카드 (번역 완료)
export const TitleCardTranslated: Story = {
  args: {
    type: 'title',
    originalText: "CFO of Elon Musk's xAI leaves company after a few months on job in latest high-profile exit: report",
    translatedText: '일론 머스크의 xAI CFO가 몇 달 만에 회사를 떠났다는 보고서가 나왔습니다.',
    isBookmarked: true,
    maxCharCount: 200,
    placeholder: '제목을 번역하세요...',
  },
};

// Sentence 카드 1 (문법 분석 포함)
export const SentenceCard1: Story = {
  args: {
    type: 'sentence',
    sentenceNumber: 1,
    originalText: "The chief financial officer of Elon Musk's xAI reportedly left the company after just a few months on the job.",
    translatedText: '',
    isBookmarked: false,
    maxCharCount: 200,
    placeholder: '문장을 번역하세요...',
    grammarAnalysis: [
      { type: 'subject', start: 0, end: 44, label: 'S', badge: 'below' },
      { type: 'modifier', start: 4, end: 9, label: 'M', badge: 'above', modifies: 0 },
      { type: 'modifier', start: 10, end: 19, label: 'M', badge: 'above', modifies: 0 },
      { type: 'modifier', start: 27, end: 44, label: 'M', badge: 'above', modifies: 0 },
      { type: 'adverbial', start: 45, end: 55, label: 'A', badge: 'above' },
      { type: 'verb', start: 56, end: 60, label: 'V', badge: 'below' },
      { type: 'object', start: 61, end: 72, label: 'O', badge: 'below' },
      { type: 'modifier', start: 73, end: 109, label: 'M', badge: 'above', modifies: 4 },
    ],
  },
};

// Sentence 카드 2
export const SentenceCard2: Story = {
  args: {
    type: 'sentence',
    sentenceNumber: 2,
    originalText: "This is the latest in a series of high-profile executive exits that have thinned out its ranks.",
    translatedText: '이는 회사의 고위 임원진을 얇게 만든 일련의 주요 임원 퇴사 중 최신 사례입니다.',
    isBookmarked: false,
    maxCharCount: 200,
    placeholder: '문장을 번역하세요...',
  },
};

// 긴 텍스트 (글자 수 제한 근처)
export const LongTextCard: Story = {
  args: {
    type: 'sentence',
    sentenceNumber: 3,
    originalText: "In a groundbreaking announcement today, a leading technology corporation revealed significant advancements in artificial intelligence capabilities that industry experts believe could fundamentally reshape multiple sectors of the global economy.",
    translatedText: '오늘 획기적인 발표에서, 주요 기술 기업이 업계 전문가들이 세계 경제의 여러 부문을 근본적으로 재편할 수 있다고 믿는 인공지능 역량의 중대한 발전을 공개했습니다. 이는 새로운 기회를 창출하는 동시에 일자리의 미래와 사회의 기술 통합에 대한 중요한 질문도 제기하고 있습니다.',
    isBookmarked: true,
    maxCharCount: 200,
    placeholder: '문장을 번역하세요...',
  },
};

// 토큰 클릭 테스트용 스토리 (토큰 데이터 포함)
export const WithNewsTokens: Story = {
  args: {
    type: 'sentence',
    sentenceNumber: 1,
    originalText: 'Advanced artificial intelligence systems are transforming modern education worldwide.',
    translatedText: '고급 인공지능 시스템이 전 세계의 현대 교육을 변화시키고 있습니다.',
    tokens: [
      { text: 'Advanced', lemma: 'advanced', nerTag: 'O', depTag: 'amod', headTokenText: 'systems' },
      { text: 'artificial', lemma: 'artificial', nerTag: 'O', depTag: 'amod', headTokenText: 'intelligence' },
      { text: 'intelligence', lemma: 'intelligence', nerTag: 'O', depTag: 'compound', headTokenText: 'systems' },
      { text: 'systems', lemma: 'system', nerTag: 'O', depTag: 'nsubj', headTokenText: 'transforming' },
      { text: 'are', lemma: 'be', nerTag: 'O', depTag: 'aux', headTokenText: 'transforming' },
      { text: 'transforming', lemma: 'transform', nerTag: 'O', depTag: 'ROOT', headTokenText: 'transforming' },
      { text: 'modern', lemma: 'modern', nerTag: 'O', depTag: 'amod', headTokenText: 'education' },
      { text: 'education', lemma: 'education', nerTag: 'O', depTag: 'obj', headTokenText: 'transforming' },
      { text: 'worldwide', lemma: 'worldwide', nerTag: 'O', depTag: 'advmod', headTokenText: 'transforming' },
    ] as NewsToken[],
    grammarAnalysis: [
      { type: 'subject', start: 0, end: 39, label: '주어', badge: 'below' },
      { type: 'verb', start: 44, end: 56, label: '동사', badge: 'below' },
      { type: 'object', start: 57, end: 73, label: '목적어', badge: 'below' },
      { type: 'advmod', start: 74, end: 83, label: '부사', badge: 'above' },
    ] as GrammarAnalysis[],
    isBookmarked: false,
    maxCharCount: 200,
    placeholder: '문장을 번역하세요...',
  },
};
