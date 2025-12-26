
export enum ViewState {
  ONBOARDING = 'onboarding',
  EMPTY_STATE = 'empty_state',
  ERROR_STATE = 'error_state',
  DOCUMENTATION = 'documentation'
}

export enum StrategyType {
  MINIMALIST = 'minimalist',
  EMOTIONAL = 'emotional',
  EFFICIENCY = 'efficiency'
}

export interface Microcopy {
  confirm: { zh: string; en: string };
  cancel: { zh: string; en: string };
}

export interface UXCopyItem {
  scenario: string;
  strategies: {
    [key in StrategyType]: {
      zhTitle: string;
      zhDescription: string;
      enTitle: string;
      enDescription: string;
      microcopy: Microcopy;
      rationale: string;
    };
  };
}
