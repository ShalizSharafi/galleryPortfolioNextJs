import { create } from "zustand";

export const useArtworkStore = create((set)=>({
       selectedIndex : 0,

       // actions
       setSelectedIndex : (index) =>
              set({selectedIndex : index}), //The user clicked artwork #4, make that the selected one.

       nextImage : (total) =>
              set((state)=>({
                     selectedIndex :(state.selectedIndex + 1) % total,
              })),

       previousImage :(total) =>
              set((state)=>({
                     selectedIndex : (state.selectedIndex - 1 + total) % total,
              })),

}))