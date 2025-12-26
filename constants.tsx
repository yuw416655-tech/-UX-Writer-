
import React from 'react';
import { UXCopyItem, StrategyType } from './types';

export const STRATEGY_LABELS = {
  [StrategyType.MINIMALIST]: '方案 A：极简风 (Minimalist)',
  [StrategyType.EMOTIONAL]: '方案 B：情感化 (Emotional)',
  [StrategyType.EFFICIENCY]: '方案 C：效率导向 (Efficiency)',
};

export const UX_COPY_DATA: UXCopyItem[] = [
  {
    scenario: '功能引导弹窗 (Onboarding Pop-up)',
    strategies: {
      [StrategyType.MINIMALIST]: {
        zhTitle: '会议纪要，交给 AI',
        zhDescription: '智能提取核心议题与待办事项，让你专注于交流。',
        enTitle: 'AI-Powered Meeting Minutes',
        enDescription: 'Focus on the conversation. Let AI handle the notes and action items.',
        microcopy: { confirm: { zh: '立即体验', en: 'Try Now' }, cancel: { zh: '暂不开启', en: 'Not Now' } },
        rationale: '极简风通过短句降低认知负荷，适合移动端等快节奏场景，直击功能核心。'
      },
      [StrategyType.EMOTIONAL]: {
        zhTitle: '让 AI 替你记住每个灵感',
        zhDescription: '你的专属会议小助手已就位，不再错过任何一个讨论闪光点。',
        enTitle: 'Never Miss a Spark',
        enDescription: 'Your dedicated AI assistant is ready to capture every brilliant idea for you.',
        microcopy: { confirm: { zh: '开启智能助手', en: 'Meet my Assistant' }, cancel: { zh: '以后再说', en: 'Later' } },
        rationale: '侧重“陪伴”与“捕捉灵感”，赋予 AI 人性化色彩，提升用户使用时的愉悦感。'
      },
      [StrategyType.EFFICIENCY]: {
        zhTitle: '1 分钟看完 1 小时会议',
        zhDescription: '告别低效回放，AI 深度总结可为你平均节省 30 分钟复盘时间。',
        enTitle: '1-Hour Meeting in 1 Minute',
        enDescription: 'Stop re-watching recordings. Save up to 30 mins per review with AI summaries.',
        microcopy: { confirm: { zh: '立即提升效率', en: 'Boost Efficiency' }, cancel: { zh: '手动整理', en: 'Manual Review' } },
        rationale: '用数据（1min vs 1hr）量化收益，激发效率驱动型用户的强烈使用动机。'
      }
    }
  },
  {
    scenario: '空状态提示 (Empty State)',
    strategies: {
      [StrategyType.MINIMALIST]: {
        zhTitle: '暂无纪要摘要',
        zhDescription: '录制会议后，AI 摘要将在此显示。',
        enTitle: 'No summaries yet',
        enDescription: 'Summaries will appear here once you record a meeting.',
        microcopy: { confirm: { zh: '开始录制', en: 'Record' }, cancel: { zh: '了解更多', en: 'Learn More' } },
        rationale: '状态描述清晰准确，不占用过多视觉空间，维持界面整洁。'
      },
      [StrategyType.EMOTIONAL]: {
        zhTitle: '期待为你生成第一份纪要',
        zhDescription: '只需开启录制，剩下的繁杂整理请放心交给我。',
        enTitle: 'Waiting for your first insight',
        enDescription: 'Start recording and leave the heavy lifting to me.',
        microcopy: { confirm: { zh: '邀请 AI 加入', en: 'Invite AI' }, cancel: { zh: '暂不录制', en: 'Skip' } },
        rationale: '第一人称“我”的使用，建立 AI 与用户之间的信任契约。'
      },
      [StrategyType.EFFICIENCY]: {
        zhTitle: '这里可以更高效',
        zhDescription: '录制会议即可解锁 AI 摘要，即刻节省复盘时间。',
        enTitle: 'Productivity starts here',
        enDescription: 'Unlock AI summaries by recording your meeting to save time immediately.',
        microcopy: { confirm: { zh: '录制并提效', en: 'Record & Save Time' }, cancel: { zh: '保持现状', en: 'Keep Current' } },
        rationale: '将空状态视为“提效机会”，暗示不使用该功能是一种效率损失。'
      }
    }
  },
  {
    scenario: '报错提示 (Error Message)',
    strategies: {
      [StrategyType.MINIMALIST]: {
        zhTitle: '网络连接断开',
        zhDescription: '摘要生成中断，请检查网络后重试。',
        enTitle: 'Connection lost',
        enDescription: 'Summary paused. Please check your network and retry.',
        microcopy: { confirm: { zh: '重试', en: 'Retry' }, cancel: { zh: '取消', en: 'Cancel' } },
        rationale: '在错误场景下，用户情绪通常较为焦急，极简文案能最快告知现状并给出动作。'
      },
      [StrategyType.EMOTIONAL]: {
        zhTitle: '哎呀，网络开小差了',
        zhDescription: '总结暂时中断了，我会在这里等你回来重试。',
        enTitle: 'Oops, connection took a break',
        enDescription: 'The summary is on hold. I\'ll be here waiting for you to retry.',
        microcopy: { confirm: { zh: '回来说一声', en: 'I\'m back' }, cancel: { zh: '先这样吧', en: 'Never mind' } },
        rationale: '通过俏皮的拟人化表达（开小差）缓解技术故障带来的负面情绪。'
      },
      [StrategyType.EFFICIENCY]: {
        zhTitle: '摘要提取受阻',
        zhDescription: '检测到网络波动，建议重试以避免手动复盘。',
        enTitle: 'Extraction hindered',
        enDescription: 'Network detected. Retry now to avoid manual reviewing.',
        microcopy: { confirm: { zh: '立即修复', en: 'Fix Now' }, cancel: { zh: '稍后处理', en: 'Later' } },
        rationale: '强调“避免手动复盘”，促使用户积极修复连接以维持效率流。'
      }
    }
  }
];

export const Icons = {
  Meeting: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  AI: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" /><path d="m12 8-4 4 4 4 4-4-4-4Z" />
    </svg>
  ),
  Info: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  Table: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 3h18v18H3z" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" />
    </svg>
  )
};
