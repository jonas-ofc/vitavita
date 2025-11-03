import type { User, Avatar, Goal } from '@prisma/client'

// Export Prisma types
export type { User, Avatar, Goal }

// Extended types with relationships
export type UserWithAvatar = User & {
  avatar?: Avatar | null
}

export type UserWithGoals = User & {
  goals: Goal[]
}

export type UserWithAvatarAndGoals = User & {
  avatar?: Avatar | null
  goals: Goal[]
}

// Form input types
export interface CreateUserInput {
  email: string
  password: string
  name?: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface CreateGoalInput {
  title: string
  description?: string
  category: string
  priority: string
  dueDate?: Date
}

export interface UpdateGoalInput {
  id: string
  title?: string
  description?: string
  category?: string
  priority?: string
  status?: string
  progress?: number
  dueDate?: Date
}

export interface AvatarCustomization {
  name?: string
  skinColor?: string
  hairStyle?: string
  hairColor?: string
  eyeColor?: string
  clothing?: string
  accessories?: string
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Goal categories and priorities
export const GOAL_CATEGORIES = ['Health', 'Career', 'Learning', 'Personal'] as const
export const GOAL_PRIORITIES = ['Low', 'Medium', 'High'] as const
export const GOAL_STATUSES = ['Active', 'Completed', 'Paused'] as const

export type GoalCategory = typeof GOAL_CATEGORIES[number]
export type GoalPriority = typeof GOAL_PRIORITIES[number]
export type GoalStatus = typeof GOAL_STATUSES[number]