import { GeneratorConfig, ValidationWarning } from './types';
export declare class Generator {
    private config;
    private preprocessor;
    private parser;
    private warnings;
    private allPageIds;
    private highlightGrammar;
    private varCounters;
    constructor(config: GeneratorConfig);
    generateAll(): Promise<ValidationWarning[]>;
    generateFile(filename: string): Promise<void>;
    private generatePageCode;
    private generateNodeCode;
    private loadHighlightGrammar;
    private generateStaticTokenCode;
    private generatePrismTokenRendererCode;
    private generateInlineContainerCode;
    private generateInlineCode;
    private generateImageCode;
    private generateListCode;
    private generateBlockquoteCode;
    private generateCalloutCode;
    private generateTableCode;
    private generateLinkCode;
    private generateTypesFile;
    private generateCssFile;
    private generateIndex;
    private sanitizeVarName;
    private getSemanticVar;
    private hasInlineFormatting;
}
//# sourceMappingURL=generator.d.ts.map