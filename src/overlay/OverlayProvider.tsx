import type { ModalComponents, ModalProviderProps } from "@/modal/types";
import type { SidebarComponents, SidebarProviderProps } from "@/sidebar/types";

import ModalProvider from "@/modal/context/ModalContext";
import { SidebarProviderRoot } from "@/sidebar/context/SidebarContext";

export type OverlayProviderProps<Modals extends ModalComponents, Sidebars extends SidebarComponents> =
  ModalProviderProps<Modals> & SidebarProviderProps<Sidebars>;

export default function OverlayProvider<Modals extends ModalComponents, Sidebars extends SidebarComponents>({
  children,
  modals,
  sidebars,
  modalBackgroundColor,
  modalBackdropColor,
  modalBackdropClassName,
  sidebarBackgroundColor,
  sidebarBackdropColor,
  sidebarBackdropClassName,
}: OverlayProviderProps<Modals, Sidebars>) {
  return (
    <SidebarProviderRoot
      sidebars={sidebars}
      sidebarBackgroundColor={sidebarBackgroundColor}
      sidebarBackdropColor={sidebarBackdropColor}
      sidebarBackdropClassName={sidebarBackdropClassName}
    >
      {(sidebarStack) => (
        <ModalProvider
          modals={modals}
          modalBackgroundColor={modalBackgroundColor}
          modalBackdropColor={modalBackdropColor}
          modalBackdropClassName={modalBackdropClassName}
        >
          {children}
          {sidebarStack}
        </ModalProvider>
      )}
    </SidebarProviderRoot>
  );
}
