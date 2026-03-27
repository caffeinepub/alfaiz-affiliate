import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
}
export interface Product {
    id: bigint;
    title: string;
    originalPrice: number;
    description: string;
    isActive: boolean;
    store: string;
    imageUrl: string;
    isFeatured: boolean;
    category: string;
    rating: number;
    affiliateLink: string;
    reviewCount: bigint;
    discountedPrice: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(product: Product): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteProduct(id: bigint): Promise<void>;
    getAllActiveProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProduct(id: bigint): Promise<Product | null>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getProductsByStore(store: string): Promise<Array<Product>>;
    getStoreStats(): Promise<Array<[string, bigint]>>;
    getTotalClicks(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    incrementClicks(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchProducts(keyword: string): Promise<Array<Product>>;
    toggleProductActive(id: bigint): Promise<boolean>;
    updateProduct(id: bigint, product: Product): Promise<void>;
}
