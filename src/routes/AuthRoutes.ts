import { Router } from 'express'
import {register} from '../controllers/RegisterController'
import {login} from '../controllers/LoginController'

const authRoutes = Router()

authRoutes.post('/register', register)
authRoutes.post('/login', login)

export default authRoutes
 