import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { usersRepository } from '../repositories/users.repository';
import { Role } from '@prisma/client';

export async function register(req: Request, res: Response) {
  const { email, password, name } = req.body;

  const existing = await usersRepository.findByEmail(email);
  if (existing) {
    return res.status(409).json({ message: 'E-mail já cadastrado' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await usersRepository.createParent({ email, passwordHash, name });

  const token = signToken(user.id, user.role);
  res.status(201).json({ token });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await usersRepository.findByEmail(email);
  if (!user) {
    return res.status(401).json({ message: 'E-mail ou senha inválidos' });
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ message: 'E-mail ou senha inválidos' });
  }

  const token = signToken(user.id, user.role);
  res.json({ token, role: user.role, userId: user.id, name: user.name });
}

export async function me(req: Request, res: Response) {
  const user = await usersRepository.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

  res.json({ id: user.id, name: user.name, role: user.role });
}

function signToken(userId: string, role: Role) {
  return jwt.sign({ sub: userId, role }, process.env.JWT_SECRET!, { expiresIn: '30d' });
}
