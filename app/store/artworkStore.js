import { create } from "zustand";

export const useArtworkStore = create((set)=>({
       selectedIndex : 0,

       // actions
       setSelectedIndex : (index) =>
              set({selectedIndex : index}) //The user clicked artwork #4, make that the selected one.

}))