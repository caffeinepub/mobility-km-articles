import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Article {
    id: string;
    subcategory?: string;
    name: string;
    englishKeywords: Array<string>;
    number: string;
    hindiKeywords: Array<string>;
    category: string;
    vocKeywords: Array<string>;
}
export interface backendInterface {
    getAllArticles(): Promise<Array<Article>>;
    getArticlesByCategory(category: string): Promise<Array<Article>>;
    getCategories(): Promise<Array<string>>;
    searchArticles(searchQuery: string): Promise<Array<Article>>;
}
