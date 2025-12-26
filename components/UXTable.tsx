
import React from 'react';
import { UXCopyItem, StrategyType } from '../types';
import { STRATEGY_LABELS } from '../constants';

interface UXTableProps {
  data: UXCopyItem[];
  activeStrategy: StrategyType;
}

const UXTable: React.FC<UXTableProps> = ({ data, activeStrategy }) => {
  const strategies = Object.keys(STRATEGY_LABELS) as StrategyType[];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#DEE0E3] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-[#DEE0E3] bg-[#F9FAFB]">
        <h2 className="text-xl font-bold text-[#1F2329]">飞书 AI 智能会议摘要：高级 UX 策划方案</h2>
        <p className="text-sm text-[#646A73] mt-1 italic">
          核心目标：提升飞书用户在会议复盘中的“高效感”与“获得感”。
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse table-fixed">
          <thead>
            <tr className="bg-[#F2F3F5] text-[#646A73] text-[10px] font-bold uppercase tracking-wider">
              <th className="px-6 py-4 w-32">应用场景</th>
              {strategies.map(s => (
                <th key={s} className={`px-6 py-4 border-l border-[#DEE0E3] ${activeStrategy === s ? 'bg-[#3370FF08] text-[#3370FF]' : ''}`}>
                  {STRATEGY_LABELS[s]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DEE0E3]">
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors align-top">
                <td className="px-6 py-6 font-bold text-xs text-[#1F2329] bg-[#FAFBFC] border-r border-[#DEE0E3]">
                  {item.scenario.split('(')[0]}
                </td>
                {strategies.map(s => {
                  const content = item.strategies[s];
                  return (
                    <td key={s} className={`px-6 py-6 border-l border-[#DEE0E3] text-sm ${activeStrategy === s ? 'bg-[#3370FF03]' : ''}`}>
                      <div className="mb-4">
                        <div className="font-bold text-[#1F2329] mb-1">“{content.zhTitle}”</div>
                        <div className="text-[#646A73] leading-relaxed text-xs">{content.zhDescription}</div>
                      </div>
                      <div className="mb-4 pt-3 border-t border-dashed border-[#DEE0E3]">
                         <div className="font-bold text-[#1F2329] mb-1 text-xs opacity-60">{content.enTitle}</div>
                         <div className="text-[#8F959E] leading-relaxed text-[11px] italic">{content.enDescription}</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded border border-gray-100 mb-4">
                        <div className="text-[10px] text-[#8F959E] uppercase font-bold mb-1">Microcopy (Buttons)</div>
                        <div className="flex space-x-2">
                           <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded font-medium">{content.microcopy.confirm.zh}</span>
                           <span className="text-[10px] px-1.5 py-0.5 bg-gray-200 text-gray-700 rounded font-medium">{content.microcopy.cancel.zh}</span>
                        </div>
                      </div>
                      <div className="text-[11px] text-[#3370FF] leading-relaxed p-2 bg-[#EBF2FF] rounded border border-[#3370FF1A]">
                        <span className="font-bold">设计依据：</span>{content.rationale}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UXTable;
