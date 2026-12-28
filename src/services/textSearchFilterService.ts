import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import { AdvancedFilter, IAdvancedFilter, IAdvancedFilterCondition, IFilterColumnTarget } from "powerbi-models";
import FilterAction = powerbi.FilterAction;
import ITextSearchSlicerTarget from "../models/ITextSearchSlicerTarget";

class TextSearchFilterService {
    private host: IVisualHost;

    constructor(host: IVisualHost) {
        this.host = host;
    }

    public setFilter(value: string, target: ITextSearchSlicerTarget) {
        if (!this.host.hostCapabilities.allowInteractions || !target || !value) {
            return;          
        }

        const conditions: IAdvancedFilterCondition[] = [];
        conditions.push({
            operator: "Is",
            value: target.isNumeric ? this.toNumber(value) : value
        });
        
        const filter : IAdvancedFilter = {
            $schema: "https://powerbi.com/product/schema#advanced",
            ...(new AdvancedFilter({ table: target.table, column: target.column } as IFilterColumnTarget, "And", conditions))
        };

        this.host.applyJsonFilter(
            filter,
            "general",
            "filter",
            FilterAction.merge
        );
    }

    // Numeric columns need a number. Text that can't be converted without losing digits stays as typed.
    private toNumber(value: string): number | string {
        const result = Number(value);
        const isExact = value.trim() !== "" && Number.isFinite(result) && (!Number.isInteger(result) || Number.isSafeInteger(result));
        return isExact ? result : value;
    }

    public clearFilter() {
        if (!this.host.hostCapabilities.allowInteractions) {
            return;
        }

        this.host.applyJsonFilter(
            null, 
            "general", 
            "filter", 
            FilterAction.merge
        );
    }
}

export default TextSearchFilterService;