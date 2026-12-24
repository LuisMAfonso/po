import { Popup } from "../../../../ts-popup";
export declare function isFocusInside(container: HTMLElement | null): boolean;
export declare function isButton(target: EventTarget | null): boolean;
export declare function findPopupEntry(popup: Popup, field: HTMLInputElement, selector: string): HTMLElement | null;
export declare function isTabLeavingPopup(container: HTMLElement, event: KeyboardEvent): boolean;
export declare function restoreFocusOnHide(popup: Popup, getField: () => HTMLElement | undefined): void;
