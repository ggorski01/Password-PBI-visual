import { IFilterColumnTarget } from "powerbi-models";

interface ITextSearchSlicerTarget extends IFilterColumnTarget {
    displayName: string;
    isNumeric?: boolean;
}

export default ITextSearchSlicerTarget;