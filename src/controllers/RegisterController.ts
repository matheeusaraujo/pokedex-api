import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import prisma from '../../prisma/client'

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Dados incompletos' })
  }

  const userExists = await prisma.user.findUnique({
    where: { email }
  })

  if (userExists) {
    return res.status(400).json({ message: 'Usuário já existe' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword
    }
  })

  return res.status(201).json({
    id: user.id,
    name: user.name,
    email: user.email
  })
}
