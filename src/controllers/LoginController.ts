import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import prisma from '../../prisma/client'
import { generateToken } from '../services/Token'

export async function login(req: Request, res: Response) {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user) {
    return res.status(401).json({ message: 'Email ou senha inválidos' })
  }

  const passwordMatch = await bcrypt.compare(password, user.password)

  if (!passwordMatch) {
    return res.status(401).json({ message: 'Email ou senha inválidos' })
  }

  const token = generateToken({ userId: user.id })

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  })
}
