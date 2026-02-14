import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Task {
    id: bigint;
    reward: bigint;
    title: string;
    description: string;
    taskType: TaskType;
    isEnabled: boolean;
}
export interface UserProfile {
    name: string;
}
export enum TaskType {
    ai = "ai",
    micro = "micro",
    noteSelling = "noteSelling",
    freelancing = "freelancing"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createTask(title: string, description: string, reward: bigint, taskType: TaskType): Promise<bigint>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLeaderboard(): Promise<Array<[Principal, bigint]>>;
    getStudentBalance(student: Principal): Promise<bigint>;
    getTotalEarnings(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listTasks(): Promise<Array<Task>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleTaskEnable(taskId: bigint): Promise<void>;
    updateTask(taskId: bigint, title: string, description: string, reward: bigint, taskType: TaskType): Promise<void>;
}
