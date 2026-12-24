import { ValidationStatus } from "../../types";
export interface IAccessibleSource {
    ariaLabel?: string;
    label?: string;
    helpMessage?: string;
    errorMessage?: string;
    $validationStatus?: ValidationStatus;
}
export interface IAccessibleAttributes {
    "aria-label": string | null;
    "aria-describedby": string | null;
    "aria-invalid": "true" | null;
}
export declare function getHelpMessageId(controlId: string): string;
export declare function getCaptionId(controlId: string): string;
export declare function findAccessibleName({ ariaLabel, label }: IAccessibleSource, text?: string): string | undefined;
export declare function getAccessibleAttributes(config: IAccessibleSource, controlId: string, text?: string): IAccessibleAttributes;
