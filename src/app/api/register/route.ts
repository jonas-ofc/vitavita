import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/utils/auth'
import { isValidEmail, isValidPassword } from '@/utils/validation'
import type { CreateUserInput, ApiResponse } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CreateUserInput

    const { email, password, name } = body

    // Validation
    if (!email || !password) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Email and password are required'
      }, { status: 400 })
    }

    if (!isValidEmail(email)) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Invalid email format'
      }, { status: 400 })
    }

    if (!isValidPassword(password)) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Password must be at least 8 characters with uppercase, lowercase, and number'
      }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'User already exists with this email'
      }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true
      }
    })

    // Create default avatar for new user
    await prisma.avatar.create({
      data: {
        userId: user.id,
        name: `${name || 'My'} Avatar`
      }
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: user,
      message: 'User registered successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}