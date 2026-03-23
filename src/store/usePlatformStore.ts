import { create } from 'zustand';

interface PlatformState {
  selectedCodePath: string;
  selectedArtifactId: string;
  deepseekBaseUrl: string;
  deepseekModel: string;
  mockMode: boolean;
  setSelectedCodePath: (path: string) => void;
  setSelectedArtifactId: (id: string) => void;
  updateSettings: (settings: Partial<Pick<PlatformState, 'deepseekBaseUrl' | 'deepseekModel' | 'mockMode'>>) => void;
}

export const usePlatformStore = create<PlatformState>((set) => ({
  selectedCodePath: 'api/controller/CustomerController.java',
  selectedArtifactId: 'art-1',
  deepseekBaseUrl: import.meta.env.VITE_DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com',
  deepseekModel: import.meta.env.VITE_DEEPSEEK_MODEL ?? 'deepseek-chat',
  mockMode: (import.meta.env.VITE_MOCK_MODE ?? 'true') === 'true',
  setSelectedCodePath: (path) => set({ selectedCodePath: path }),
  setSelectedArtifactId: (id) => set({ selectedArtifactId: id }),
  updateSettings: (settings) => set((state) => ({ ...state, ...settings })),
}));
