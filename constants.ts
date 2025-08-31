
import type { ReadingSkill } from './types';

export const READING_SKILLS: ReadingSkill[] = [
  {
    id: 'dependency_parsing',
    name: '係り受け解析',
    description: '文の構造を理解し、どの言葉がどの言葉を修飾しているかを把握する能力。',
  },
  {
    id: 'anaphora_resolution',
    name: '照応解決',
    description: '「これ」「それ」などの指示語や代名詞が何を指しているかを特定する能力。',
  },
  {
    id: 'paraphrase_recognition',
    name: '同義文判定',
    description: '異なる表現で書かれた二つの文が、同じ意味であるかどうかを判断する能力。',
  },
  {
    id: 'inference',
    name: '推論',
    description: '文章に直接書かれていない情報を、文脈や背景知識から論理的に導き出す能力。',
  },
  {
    id: 'image_identification',
    name: 'イメージ同定',
    description: '文章の内容と、それに対応する図やグラフ、イラストなどを正しく結びつける能力。',
  },
  {
    id: 'example_identification',
    name: '具体例同定',
    description: '抽象的な記述や定義を読み、それに合致する具体的な例を見分ける能力。',
  },
];
