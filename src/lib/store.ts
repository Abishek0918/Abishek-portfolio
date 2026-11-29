import { create } from "zustand";

interface PortfolioState {
  selectedProjectId: string | null;
  setSelectedProject: (id: string | null) => void;
  isVRMode: boolean;
  setVRMode: (v: boolean) => void;
  /** slug of the tech skill the user is hovering in SkillsSection */
  hoveredSkill: string | null;
  setHoveredSkill: (skill: string | null) => void;
}

export const useStore = create<PortfolioState>((set) => ({
  selectedProjectId: null,
  setSelectedProject: (id) => set({ selectedProjectId: id }),
  isVRMode: false,
  setVRMode: (v) => set({ isVRMode: v }),
  hoveredSkill: null,
  setHoveredSkill: (skill) => set({ hoveredSkill: skill }),
}));
