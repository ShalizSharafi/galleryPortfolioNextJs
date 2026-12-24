import { create } from "zustand";

export const useArtworkStore = create((set)=>({
       selectedIndex : 0,
       selectedPackImage : null,

       // actions
       setSelectedIndex : (index) =>
              set({selectedIndex : index,
                     selectedPackImage :null,
              }), //The user clicked artwork #4, make that the selected one.

       setSelectedPackImage : (image) =>
              set({selectedPackImage : image}) ,      

       nextImage : (total) =>
              set((state)=>({
                     selectedIndex :(state.selectedIndex + 1) % total,
                      selectedPackImage: null,
              })),

       previousImage :(total) =>
              set((state)=>({
                     selectedIndex : (state.selectedIndex - 1 + total) % total,
                      selectedPackImage: null,
              })),

}))


// Why selectedPackImage?

// It stores the child artwork that the user clicks. When the user selects another main-gallery artwork, we reset it to null.

// - selectedIndex identifies the artwork selected in the main gallery.
// - We need a separate way to identify which image is displayed in the large image area.